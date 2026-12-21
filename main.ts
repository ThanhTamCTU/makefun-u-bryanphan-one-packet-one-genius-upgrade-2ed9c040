import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Fry an egg until the edges crisp to lacy brown around a molten-gold yolk, ' +
  'then break it through the instant noodles so the custardy yolk coats every strand in a rich, silky sauce.';

const ENV_OUT = process.env.MAKEFUN_OUTPUT_DIR;
const OUT_DIR = ENV_OUT
  ? ENV_OUT
  : existsSync('/work')
    ? join('/work', '.worker-contract-output')
    : join(process.cwd(), '.worker-contract-output');

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, 'entry.txt'), ENTRY, 'utf8');
