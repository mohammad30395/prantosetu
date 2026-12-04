import { stageSeconds, storyDuration } from "./story-config";

export function easeBetween(value: number, start: number, end: number) {
  const progress = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return progress * progress * (3 - 2 * progress);
}

function cue(time: number, start: number, end: number) {
  return easeBetween(time, start, start + 0.85) * (1 - easeBetween(time, end - 0.95, end));
}

export function createStoryTimeline() {
  const frame = {
    time: 0,
    stage: 0,
    needs: 0,
    allocation: 0,
    assets: 0,
    livelihoods: 0,
    livelihoodTurn: 0,
    impact: 0,
  };

  return (elapsed: number) => {
    const time = elapsed % storyDuration;
    frame.time = time;
    frame.stage = Math.floor(time / stageSeconds);
    frame.needs = cue(time, 0, 4.7);
    frame.allocation = cue(time, 3.55, 8.6);
    frame.assets = cue(time, 7.5, 12.6);
    frame.livelihoods = cue(time, 11.55, 16.6);
    frame.livelihoodTurn = easeBetween(time, 11.65, 16.45) * 4 * Math.PI * 2;
    frame.impact = cue(time, 15.45, storyDuration);
    return frame;
  };
}

export type StoryFrame = ReturnType<ReturnType<typeof createStoryTimeline>>;
