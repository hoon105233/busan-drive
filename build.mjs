import { build } from 'esbuild';
import { cpSync, readFileSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
// 새로 올릴 때마다 브라우저가 옛 파일을 쓰지 않도록 주소에 해시를 붙인다
const h = (...f) => { const x = createHash('sha1'); f.forEach((p) => x.update(readFileSync(p))); return x.digest('hex').slice(0, 8); };
cpSync('public', 'docs', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2020', outfile: 'docs/game.js', define: { BUILD: JSON.stringify(h('docs/map/city.bin')) } });
let s = readFileSync('docs/index.html', 'utf8');
s = s.replace(/game\.js(\?v=\w+)?/, 'game.js?v=' + h('docs/game.js')).replace(/style\.css(\?v=\w+)?/, 'style.css?v=' + h('docs/style.css'));
writeFileSync('docs/index.html', s);
