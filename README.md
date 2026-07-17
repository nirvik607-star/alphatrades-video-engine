# AlphaTrades Video Engine — Sample

This repository is a sanitized, sample-only Remotion project. It demonstrates an
illustrative pipeline that maps fictional OHLC candle data and timed script cues
to a chart-accurate video composition.

Only one composition is registered: `SampleRecap`. The included candles,
timestamps, and narration are synthetic. This package contains no account
results, trade decisions, day packages, voice-over media, or performance claims.

## Run locally

```sh
cd engine
npm install
npm run typecheck
npm run studio
```

Render the sample with:

```sh
npm run render
```

The generated video is written to `engine/out/sample-recap.mp4`.

## Scope

The sample focuses on deterministic chart geometry, progressive candle reveal,
caption timing, reusable styling, and a minimal Remotion entry point. It does
not include private production data adapters, day-lock workflows, media
generation, or publishing automation.

This project is illustrative software, not trading advice. It makes no claims
about profitability, win rate, payouts, or future performance.

## Licensing

Original sample code is MIT licensed, Copyright (c) 2026 Nirvik Patel.
Remotion and its packages are third-party software governed by the Remotion
License. See `NOTICE` and the upstream license terms before commercial use.
