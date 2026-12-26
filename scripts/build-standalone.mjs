import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
fs.mkdirSync(DIST, { recursive: true });

let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');

// Strip ES import/export syntax cleanly into a single offline IIFE
const stripModule = (code) =>
  code
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];\s*$/gm, '')
    .replace(/^\s*export\s+(?=(const|let|var|class|function)\b)/gm, '');

let dataJs = stripModule(fs.readFileSync(path.join(ROOT, 'src/data.js'), 'utf8'));
const foilJs = stripModule(fs.readFileSync(path.join(ROOT, 'src/foil-shader.js'), 'utf8'));
const hwJs = stripModule(fs.readFileSync(path.join(ROOT, 'src/handwriting.js'), 'utf8'));
const audioJs = stripModule(fs.readFileSync(path.join(ROOT, 'src/audio.js'), 'utf8'));
const appJs = stripModule(fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8'));

let inlinedCount = 0;
dataJs = dataJs.replace(/portrait:\s*'assets\/portraits\/([a-z0-9_-]+\.webp)(?:\?[^']*)?'/g, (match, filename) => {
  const fullPath = path.join(ROOT, 'assets/portraits', filename);
  const b64 = fs.readFileSync(fullPath).toString('base64');
  inlinedCount += 1;
  return `portrait: 'data:image/webp;base64,${b64}'`;
});

const bundledJs = `(() => {\n${dataJs}\n\n${foilJs}\n\n${hwJs}\n\n${audioJs}\n\n${appJs}\n})();`;

html = html
  .replace(/<link rel="stylesheet" href="styles\.css(?:\?[^"]*)?" \/>/, () => `<style>\n${css}\n</style>`)
  .replace(/<script type="module" src="src\/app\.js(?:\?[^"]*)?"><\/script>/, () => `<script>\n${bundledJs}\n</script>`);

const outPath = path.join(DIST, 'grandmaster-cards-standalone.html');
fs.writeFileSync(outPath, html, 'utf8');
const sizeKB = Math.round(fs.statSync(outPath).size / 1024);
console.log(`Built ${outPath} (${sizeKB} KB, ${inlinedCount} portraits inlined)`);
