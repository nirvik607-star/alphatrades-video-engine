import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

const body = loadInter('normal', {
  weights: ['400', '600', '700'],
  subsets: ['latin'],
});
const mono = loadMono('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

export const BODY = body.fontFamily;
export const MONO = mono.fontFamily;
