// Node 22.22+ · no dependencies. Run: node agent-lab.mjs [--sweep | --live]
// Frozen snapshot of yolo-tracking/data/*.json at 8ebf409.
// Triples: [track ID, confirmation frame (seen), interpolated crossing y].
// Review labels are separate from the filter. The nine visible vehicles are
// counted once per run. Only #678 in the first run is an extra event.
export const runs = [
	{
		name: 'ByteTrack 832', extra: [678],
		events: [[11,24,180.6], [16,46,208.3], [84,54,191.4], [7,93,175.4],
			[158,98,198.2], [47,144,186.1], [678,146,184.8], [19,147,207.9]],
	},
	{
		name: 'ByteTrack 1024', extra: [],
		events: [[12,25,180.8], [10,45,206.9], [93,54,190.6], [446,87,185.4],
			[17,90,175.2], [40,97,198.8], [31,145,185.6], [16,146,206.9]],
	},
	{
		name: 'BoT-SORT 832', extra: [],
		events: [[11,24,180.6], [16,45,208.2], [83,54,191.4], [7,90,175.5],
			[166,97,198.1], [46,144,185.8], [19,147,207.9]],
	},
];

// Each input stream is ordered by confirmation frame. Compare only with
// previously KEPT events. This lab uses one camera and one direction.
export function filterEvents(events, frames, pixels) {
	const kept = [];
	for (const event of events) {
		const [, f, y] = event;
		const duplicate = kept.some(([, t, h]) =>
			f - t <= frames && Math.abs(Math.round(10 * y) - Math.round(10 * h)) <= 10 * pixels
		);
		if (!duplicate) kept.push(event);
	}
	return kept.map(([id]) => id);
}

export function evaluate(frames, pixels) {
	if (!Number.isInteger(frames) || frames < 0 || frames > 12 ||
		!Number.isInteger(pixels) || pixels < 0 || pixels > 40) {
		throw new RangeError('Expected integers: frames 0..12, pixels 0..40');
	}
	const results = runs.map(({ name, events, extra }) => {
		const kept = filterEvents(events, frames, pixels);
		const removed = events.map(([id]) => id).filter(id => !kept.includes(id));
		const lost = removed.filter(id => !extra.includes(id));
		const fp = kept.filter(id => extra.includes(id)).length;
		const tp = kept.length - fp;
		return { name, removed, lost, tp, fp, fn: 9 - tp };
	});
	const pass = results.every(r => r.fp === 0 && r.lost.length === 0);
	return { frames, pixels, pass, results };
}

const tool = {
	type: 'function',
	name: 'evaluate',
	description: 'Suppress later events within BOTH inclusive thresholds of a kept event. Check all three runs. lost lists previously correct IDs removed by this filter.',
	strict: true,
	parameters: {
		type: 'object',
		properties: {
			frames: { type: 'integer', minimum: 0, maximum: 12 },
			pixels: { type: 'integer', minimum: 0, maximum: 40 },
		},
		required: ['frames', 'pixels'],
		additionalProperties: false,
	},
};

// The host owns the tool list, argument checks, evaluation and stop rule.
export async function runAgent(choose, log = console.log) {
	const history = [];
	for (let step = 0; step < 4; step++) {
		const call = await choose(history);
		if (call?.name !== tool.name) throw new Error('Unexpected tool');
		const args = JSON.parse(call.arguments);
		if (!args || Array.isArray(args) || Object.keys(args).length !== 2) {
			throw new Error('Expected exactly two fields');
		}
		const result = evaluate(args.frames, args.pixels);
		log(result);
		history.push({ call, result });
		if (result.pass) return result;
	}
	throw new Error('Budget exhausted without a passing candidate');
}

// Offline branch: a scripted policy, NOT a model benchmark.
export function replay(history) {
	const last = history.at(-1)?.result;
	const frames = last ? last.frames : 3;
	const pixels = last?.results.some(r => r.lost.length) ? 5 : 40;
	return { name: tool.name, arguments: JSON.stringify({ frames, pixels }) };
}

// Opt-in. Uses the Responses API's stored response chain. Only the lab
// instructions, tool definition, and evaluation output go to the model.
function livePolicy() {
	const { OPENAI_API_KEY: key, OPENAI_MODEL: model } = process.env;
	if (!key || !model) throw new Error('Set OPENAI_API_KEY and OPENAI_MODEL first');
	let previous;
	return async history => {
		const last = history.at(-1);
		const input = last ? [{
			type: 'function_call_output',
			call_id: last.call.call_id,
			output: JSON.stringify(last.result),
		}] : 'Start with frames=3, pixels=40. Then adapt to the reported errors.';
		const response = await fetch('https://api.openai.com/v1/responses', {
			method: 'POST',
			headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
			signal: AbortSignal.timeout(30000),
			body: JSON.stringify({
				model, input, previous_response_id: previous, store: true,
				instructions: 'Choose one threshold pair per turn. Remove all extra events (fp) without losing any correct ID (lost). Existing misses are allowed. Never repeat a failed pair.',
				tools: [tool], tool_choice: 'required', parallel_tool_calls: false,
				max_output_tokens: 1024,
			}),
		});
		if (!response.ok) throw new Error('Responses HTTP ' + response.status);
		const body = await response.json();
		const calls = body.output.filter(item => item.type === 'function_call');
		if (body.status !== 'completed' || !body.id || calls.length !== 1 || !calls[0].call_id) {
			throw new Error('Expected one complete function call');
		}
		previous = body.id;
		return calls[0];
	};
}

if (import.meta.main) {
	const [mode] = process.argv.slice(2);
	if (mode === '--sweep') {
		let passed = 0, total = 0;
		for (let f = 0; f <= 12; f++) {
			for (let y = 0; y <= 40; y++) {
				total++;
				if (evaluate(f, y).pass) passed++;
			}
		}
		console.log({ passed, total });
	} else if (!mode || mode === '--live') {
		runAgent(mode ? livePolicy() : replay, result => console.log(JSON.stringify(result, null, 2)))
			.catch(error => {
				console.error(error.message);
				process.exitCode = 1;
			});
	} else {
		throw new Error('Usage: node agent-lab.mjs [--sweep | --live]');
	}
}
