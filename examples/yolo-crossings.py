"""Reproduce the line-crossing experiment at /blog/yolo-tracking/.

python -m pip install ultralytics==8.4.46 lap==0.5.12
python yolo-crossings.py traffic.mp4 --size 832 --tracker bytetrack
python yolo-crossings.py --probe
"""
import argparse
import json
from pathlib import Path

import cv2
import numpy as np
from ultralytics import YOLO
from ultralytics.engine.results import Boxes
from ultralytics.trackers import BYTETracker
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


def run(args):
    model = YOLO(args.weights)
    cap = cv2.VideoCapture(args.video)
    if not cap.isOpened():
        raise ValueError(f"Cannot open {args.video}")
    last, counted = {}, set()
    frame = 0
    events, frames = [], []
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
                    point = cx, cy, frame
                    if tid in last and tid not in counted:
                        hit = crossing(last[tid], point, args.gate, args.max_gap)
                        if hit is not None:
                            counted.add(tid)
                            events.append(dict(id=tid, at=hit[0], y=hit[1], seen=frame))
                    last[tid] = point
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
    args = parser.parse_args()
    if args.probe:
        probe()
    elif args.video:
        run(args)
    else:
        parser.error("Provide a video file or use --probe")
