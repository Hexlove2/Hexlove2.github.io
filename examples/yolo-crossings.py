"""Reproduce the line-crossing experiment at /blog/yolo-tracking/.

python -m pip install ultralytics==8.4.46 lap==0.5.12
python yolo-crossings.py traffic.mp4 --size 832 --tracker bytetrack
python yolo-crossings.py --probe
python yolo-crossings.py traffic.mp4 --compare association.json
"""
import argparse
import json
from pathlib import Path

import cv2
import numpy as np
from ultralytics import YOLO
from ultralytics.engine.results import Boxes
from ultralytics.trackers import BOTSORT, BYTETracker
from ultralytics.utils import ROOT, YAML, IterableSimpleNamespace


def probe():
    """Feed exactly the same box four times. Only its score changes."""
    for fuse in (True, False):
        cfg = YAML.load(ROOT / "cfg/trackers/bytetrack.yaml")
        cfg["fuse_score"] = fuse
        tracker = BYTETracker(IterableSimpleNamespace(**cfg))
        ids = []
        for score in (0.9, 0.9, 0.2, 0.9):
            box = np.array([[10, 20, 50, 60, score, 2]], np.float32)
            tracks = tracker.update(Boxes(box, (100, 100)))
            ids.append(int(tracks[0, 4]) if len(tracks) else None)
        print(f"fuse_score={fuse}: {ids}")


def crossing(previous, current, gate, max_gap):
    """Interpolate (frame, y) on a vertical segment. Positive x only."""
    x0, y0, f0 = previous
    x1, y1, f1 = current
    x, top, bottom = gate
    if not (x0 < x <= x1 and 0 < f1 - f0 <= max_gap):
        return None
    t = (x - x0) / (x1 - x0)
    y = y0 + t * (y1 - y0)
    if top <= y <= bottom:
        return round(f0 + t * (f1 - f0), 2), round(y, 1)


class Counter:
    def __init__(self, args):
        self.gate, self.max_gap = args.gate, args.max_gap
        self.last, self.counted, self.events = {}, set(), []

    def observe(self, tid, point):
        if tid in self.last and tid not in self.counted:
            hit = crossing(self.last[tid], point, self.gate, self.max_gap)
            if hit is not None:
                self.counted.add(tid)
                self.events.append(dict(id=tid, at=hit[0], y=hit[1], seen=point[2]))
        self.last[tid] = point


# Optional instrumentation for the minibus in the article's clip, Ultralytics 8.4.46.
# The window limits logging only. All detections and tracks compete as usual.
def near_bus(track):
    x, y = track.xywh[:2]
    return 330 < x < 380 and 170 < y < 200


class Trace:
    step = None

    def get_dists(self, tracks, boxes):
        costs = super().get_dists(tracks, boxes)
        if self.step is not None and "costs" not in self.step:
            # First association only. get_dists() runs again for tentative tracks.
            rows = [i for i, track in enumerate(tracks) if near_bus(track)]
            cols = [j for j, box in enumerate(boxes) if near_bus(box)]
            self.step["boxes"] = [[int(boxes[j].cls), round(float(boxes[j].score), 4)]
                                  for j in cols]
            self.step["costs"] = [[tracks[i].track_id, *[round(float(costs[i, j]), 5)
                                                         for j in cols]] for i in rows]
        return costs

    def remove_duplicate_stracks(self, active, lost):
        kept, retained = super().remove_duplicate_stracks(active, lost)
        if self.step is not None:
            self.step["removed"] = [t.track_id for t in active + lost
                                    if near_bus(t) and t not in kept + retained]
        return kept, retained


class TraceByte(Trace, BYTETracker):
    pass


class TraceBoT(Trace, BOTSORT):
    pass


def compare(args):
    """One detection pass, then sequential runs so global track IDs reset independently."""
    cases = {
        "byte": (TraceByte, {}),
        "bot": (TraceBoT, {}),
        "noGmc": (TraceBoT, dict(gmc_method="none")),
        "birth": (TraceByte, dict(new_track_thresh=0.40)),
        "high": (TraceByte, dict(track_high_thresh=0.40)),
    }
    model = YOLO(args.weights)
    detections = []
    cap = cv2.VideoCapture(args.video)
    try:
        while True:
            ok, image = cap.read()
            if not ok:
                break
            result = model.predict(image, classes=[2, 3, 5, 7], conf=0.1, imgsz=832,
                                   device="cpu", verbose=False)[0]
            detections.append(result.boxes.cpu().numpy())
    finally:
        cap.release()
    if len(detections) != 165 or detections[0].orig_shape != (352, 832):
        raise ValueError("--compare expects the 165-frame article clip at 832 x 352")
    runs = {}
    for name, (tracker_cls, settings) in cases.items():
        config = "bytetrack.yaml" if tracker_cls is TraceByte else "botsort.yaml"
        cfg = YAML.load(ROOT / "cfg/trackers" / config)
        cfg.update(settings)
        tracker = tracker_cls(IterableSimpleNamespace(**cfg))
        counter = Counter(args)
        steps = []
        cap = cv2.VideoCapture(args.video)
        try:
            for frame, boxes in enumerate(detections):
                ok, image = cap.read()
                if not ok:
                    raise ValueError(f"Missing frame {frame}")
                step = tracker.step = {} if 138 <= frame <= 147 else None
                output = tracker.update(boxes, image)
                if step is not None:
                    step["pending"] = [t.track_id for t in tracker.tracked_stracks
                                       if not t.is_activated and near_bus(t)]
                    step["lost"] = [t.track_id for t in tracker.lost_stracks if near_bus(t)]
                    step["out"] = []
                    steps.append(step)
                for x, y, u, v, tid, score, cls, idx in output.tolist():
                    cx, cy = (x + u) / 2, (y + v) / 2
                    counter.observe(int(tid), (cx, cy, frame))
                    if step is not None and 330 < cx < 380 and 170 < cy < 200:
                        step["out"].append([int(tid), round(cx, 2), int(cls)])
        finally:
            cap.release()
        runs[name] = dict(events=counter.events, steps=steps)
        print(name, len(counter.events), "crossings")
    args.compare.write_text(json.dumps(runs, separators=(",", ":")) + "\n")


def run(args):
    model = YOLO(args.weights)
    cap = cv2.VideoCapture(args.video)
    if not cap.isOpened():
        raise ValueError(f"Cannot open {args.video}")
    counter = Counter(args)
    frame = 0
    frames = []
    try:
        while True:
            ok, image = cap.read()
            if not ok:
                break
            result = model.track(
                image, persist=True, tracker=args.tracker + ".yaml",
                classes=[2, 3, 5, 7], conf=0.1, imgsz=args.size,
                agnostic_nms=args.agnostic_nms, device="cpu", verbose=False,
            )[0]
            boxes = result.boxes
            overlay = []
            if boxes.id is not None:
                for tid, box, cls in zip(boxes.id.int().tolist(), boxes.xyxy.tolist(),
                                         boxes.cls.int().tolist()):
                    x1, y1, x2, y2 = box
                    cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
                    counter.observe(tid, (cx, cy, frame))
                    # The blog only displays tracks close to the gate. Never
                    # filter the observations by this window before counting.
                    x, top, bottom = args.gate
                    if args.replay and abs(cx - x) <= 65 and top <= cy <= bottom:
                        overlay.append([tid, *map(round, box), cls])
            if args.replay:
                frames.append(overlay)
            frame += 1
    finally:
        cap.release()
    events = counter.events
    print(f"{frame} frames, {len(events)} crossings")
    for event in events:
        print(event)
    if args.replay:
        args.replay.write_text(json.dumps(dict(events=events, frames=frames), separators=(",", ":")))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("video", nargs="?")
    parser.add_argument("--probe", action="store_true", help="Run the four-frame test")
    parser.add_argument("--weights", default="yolov8n.pt")
    parser.add_argument("--size", type=int, default=832)
    parser.add_argument("--agnostic-nms", action="store_true", help="Suppress overlaps across vehicle classes")
    parser.add_argument("--tracker", choices=("bytetrack", "botsort"), default="bytetrack")
    parser.add_argument("--gate", type=int, nargs=3, default=(360, 150, 225),
                        metavar=("X", "TOP", "BOTTOM"))
    parser.add_argument("--max-gap", type=int, default=8)
    parser.add_argument("--replay", type=Path, help="Optional JSON for the article player")
    parser.add_argument("--compare", type=Path, help="Run five fixed tracker configurations on the article clip")
    args = parser.parse_args()
    if args.probe:
        probe()
    elif args.video and args.compare:
        compare(args)
    elif args.video:
        run(args)
    else:
        parser.error("Provide a video file or use --probe")
