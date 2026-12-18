// Copies the components and the built Makers tokens into dist/.
// Tokens come from the sibling design system repo, or from MAKERS_TOKENS_CSS.
import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = process.env.MAKERS_TOKENS_CSS ?? join(root, '../makers-design-system/dist/css/makers.css');
if (!existsSync(css)) {
  console.error(`Tokens not found at ${css}. Build makers-design-system first (npm run build there).`);
  process.exit(1);
}
mkdirSync(join(root, 'dist'), { recursive: true });
copyFileSync(css, join(root, 'dist/makers.css'));
copyFileSync(join(root, 'src/makers-web.js'), join(root, 'dist/makers-web.js'));
copyFileSync(join(root, 'src/demo.html'), join(root, 'dist/index.html'));
console.log('Built dist/: makers.css, makers-web.js, index.html');
