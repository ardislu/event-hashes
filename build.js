import { readFileSync } from 'node:fs';
import { build } from 'esbuild';

await build({
  stdin: {
    contents: "export { keccak_256 as keccak256 } from '@noble/hashes/sha3.js'",
    resolveDir: '.',
  },
  bundle: true,
  minify: true,
  format: 'esm',
  outfile: 'public/keccak256.js',
  footer: { js: `/*${readFileSync('node_modules/@noble/hashes/LICENSE', 'utf8')}*/` },
});
