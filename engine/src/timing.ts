import {interpolate, useCurrentFrame} from 'remotion';

export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export const useSeconds = (fps: number) => useCurrentFrame() / fps;

export const reveal = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
