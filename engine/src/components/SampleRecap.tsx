import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {BODY, MONO} from '../fonts';
import {sampleCandles, sampleScript} from '../data/sample';
import {reveal} from '../timing';
import {theme} from '../styles/theme';

const CHART_WIDTH = 920;
const CHART_HEIGHT = 880;
const PAD_X = 44;
const PAD_Y = 54;

const Chart: React.FC<{visibleCandles: number}> = ({visibleCandles}) => {
  const min = Math.min(...sampleCandles.map((candle) => candle.low));
  const max = Math.max(...sampleCandles.map((candle) => candle.high));
  const plotHeight = CHART_HEIGHT - PAD_Y * 2;
  const slot = (CHART_WIDTH - PAD_X * 2) / sampleCandles.length;
  const y = (price: number) =>
    PAD_Y + ((max - price) / Math.max(max - min, 0.001)) * plotHeight;

  return (
    <svg width={CHART_WIDTH} height={CHART_HEIGHT} role="img" aria-label="Synthetic OHLC chart">
      <rect
        width={CHART_WIDTH}
        height={CHART_HEIGHT}
        rx={theme.radius}
        fill={theme.colors.panel}
        stroke={theme.colors.border}
      />
      {[0, 1, 2, 3, 4].map((line) => {
        const lineY = PAD_Y + (plotHeight / 4) * line;
        return (
          <line
            key={line}
            x1={PAD_X}
            y1={lineY}
            x2={CHART_WIDTH - PAD_X}
            y2={lineY}
            stroke={theme.colors.grid}
            strokeWidth={2}
          />
        );
      })}
      {sampleCandles.slice(0, visibleCandles).map((candle, index) => {
        const x = PAD_X + slot * index + slot / 2;
        const isBull = candle.close >= candle.open;
        const color = isBull ? theme.colors.bull : theme.colors.bear;
        const bodyTop = y(Math.max(candle.open, candle.close));
        const bodyBottom = y(Math.min(candle.open, candle.close));
        return (
          <g key={candle.time}>
            <line x1={x} y1={y(candle.high)} x2={x} y2={y(candle.low)} stroke={color} strokeWidth={5} />
            <rect
              x={x - slot * 0.27}
              y={bodyTop}
              width={slot * 0.54}
              height={Math.max(bodyBottom - bodyTop, 4)}
              rx={4}
              fill={color}
            />
            {index % 3 === 0 && (
              <text x={x} y={CHART_HEIGHT - 18} textAnchor="middle" fill={theme.colors.muted} fontSize={18}>
                {candle.time}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const SampleRecap: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const chartProgress = reveal(frame, 30, 240);
  const visibleCandles = Math.max(1, Math.ceil(chartProgress * sampleCandles.length));
  const cue =
    sampleScript.find(({fromFrame, toFrame}) => frame >= fromFrame && frame < toFrame) ??
    sampleScript[sampleScript.length - 1];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 20%, #172131 0%, ${theme.colors.background} 48%)`,
        color: theme.colors.text,
        fontFamily: BODY,
        padding: '110px 80px 90px',
      }}
    >
      <div style={{fontFamily: MONO, color: theme.colors.accent, fontSize: 24, letterSpacing: 5}}>
        ALPHATRADES / SAMPLE PIPELINE
      </div>
      <h1 style={{fontSize: 82, lineHeight: 1.02, margin: '28px 0 18px'}}>Synthetic market recap</h1>
      <p style={{fontSize: 30, color: theme.colors.muted, margin: '0 0 56px'}}>
        Fictional OHLC data • {fps} fps • deterministic render
      </p>

      <Chart visibleCandles={visibleCandles} />

      <div
        style={{
          marginTop: 54,
          borderLeft: `6px solid ${theme.colors.accent}`,
          padding: '12px 0 12px 30px',
          fontSize: 39,
          lineHeight: 1.3,
        }}
      >
        {cue.text}
      </div>

      <div style={{marginTop: 'auto', fontSize: 22, lineHeight: 1.5, color: theme.colors.muted}}>
        Illustrative sample only. Fictional data. Not trading advice.
      </div>
    </AbsoluteFill>
  );
};
