export type Candle = {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
};

export type ScriptCue = {
  fromFrame: number;
  toFrame: number;
  text: string;
};

export const SAMPLE_FPS = 30;
export const SAMPLE_DURATION_FRAMES = 360;

// Entirely fictional values for demonstrating chart rendering and timing.
export const sampleCandles: Candle[] = [
  {time: '09:30', open: 100.0, high: 101.2, low: 99.6, close: 100.8},
  {time: '09:31', open: 100.8, high: 101.5, low: 100.4, close: 101.1},
  {time: '09:32', open: 101.1, high: 101.3, low: 100.1, close: 100.4},
  {time: '09:33', open: 100.4, high: 100.9, low: 99.8, close: 100.7},
  {time: '09:34', open: 100.7, high: 102.0, low: 100.5, close: 101.7},
  {time: '09:35', open: 101.7, high: 102.4, low: 101.2, close: 101.4},
  {time: '09:36', open: 101.4, high: 102.1, low: 100.9, close: 101.9},
  {time: '09:37', open: 101.9, high: 102.8, low: 101.6, close: 102.5},
  {time: '09:38', open: 102.5, high: 102.7, low: 101.5, close: 101.8},
  {time: '09:39', open: 101.8, high: 102.3, low: 101.2, close: 102.1},
  {time: '09:40', open: 102.1, high: 103.0, low: 101.9, close: 102.7},
  {time: '09:41', open: 102.7, high: 103.2, low: 102.0, close: 102.3},
];

export const sampleScript: ScriptCue[] = [
  {
    fromFrame: 0,
    toFrame: 105,
    text: 'Synthetic chart data enters a deterministic Remotion timeline.',
  },
  {
    fromFrame: 105,
    toFrame: 240,
    text: 'Each candle preserves its fictional open, high, low, and close values.',
  },
  {
    fromFrame: 240,
    toFrame: 360,
    text: 'Replace this sample module with your own validated data adapter.',
  },
];
