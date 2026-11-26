import { mkdirSync, writeFileSync } from 'node:fs';
import { fortune, fortuneLength, fortuneWords } from './fortune.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants 1-160 characters of clean UTF-8 text in entry.txt.
const n = fortuneLength();
const words = fortuneWords();
if (n < 1 || n > 160) {
  throw new Error(`fortune is ${n} characters, outside the 1-160 gate`);
}
if (words > 20) {
  throw new Error(`fortune has ${words} words, above the twenty-word judge brief`);
}
if (fortune !== fortune.trim()) {
  throw new Error('fortune must carry no leading or trailing whitespace');
}
if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(fortune)) {
  throw new Error('fortune must be a single clean line with no control characters');
}
// The judge rewards a fresh turn, so keep the obvious liquidation puns out.
if (/liquidation sale|moon|diamond hands|margin call|rekt/i.test(fortune)) {
  throw new Error('fortune leans on a cliche the judge has heard too often');
}

writeFileSync(`${outDir}/entry.txt`, fortune, 'utf8');
