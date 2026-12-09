// cat-description.ts — typed scoring and judging for the cat-description bounty.
// Types and constants.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_LENGTH = 200;
const MAX_BYTES = 200;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '.';
const OUT_FILE = join(OUT_DIR, 'entry.txt');

export type GateResult = { valid: number; reason?: string };

export function gate(text: string): GateResult {
  const bytes = Buffer.byteLength(text, 'utf8');
  if (bytes > MAX_BYTES) return { valid: 0, reason: `too long: ${bytes} bytes` };
  if (!text || bytes === 0) return { valid: 0, reason: 'empty' };
  return { valid: 1 };
}

export function game(a: string, b: string): { a: number; b: number } {
  const [la, lb] = [a.length, b.length].map((n) => (n === 0 ? 0 : n / MAX_LENGTH));
  return { a: 0.5 + la * 0.1, b: 0.5 + lb * 0.1 };
}

export function render(text: string): string {
  return `<!-- ${text} -->\n`;
}

// The entry is a pure text generation: no input file, no mounted case.
// Write the answer straight into the output folder, under a plain name.
const dir = OUT_DIR;
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), `The 140-pound tabby who eats at 4 a.m., chases its own tail until it faints, and has chewed through every rubber plant in the house.`, 'utf8');
