import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const baseDir = path.resolve(__dirname, '../public/images');

let errorCount = 0;

function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  
  // 1. Check for unescaped ampersand (even in comments, some strict XML engines can choke)
  const ampMatch = content.match(/&(?!(amp|lt|gt|quot|apos);)/);
  if (ampMatch) {
    console.error(`[ERROR] Unescaped '&' found in: ${filePath}`);
    errorCount++;
  }

  // 2. Check for filter="blur(...)
  if (content.includes('filter="blur(') || content.includes("filter='blur(")) {
    console.warn(`[WARN] Invalid SVG filter attribute syntax (should use <filter> def or style) in: ${filePath}`);
    errorCount++;
  }

  // 3. Simple XML tag closure test
  const openTags = [];
  const tagRegex = /<\/?([a-zA-Z0-9:-]+)[^>]*>/g;
  let match;
  while ((match = tagRegex.exec(content)) !== null) {
    const raw = match[0];
    const tagName = match[1];
    if (raw.startsWith('<?') || raw.startsWith('<!')) continue;
    if (raw.endsWith('/>')) continue;
    if (raw.startsWith('</')) {
      const last = openTags.pop();
      if (last !== tagName) {
        console.error(`[ERROR] Mismatched closing tag </${tagName}> in ${filePath}, expected </${last}>`);
        errorCount++;
        break;
      }
    } else {
      openTags.push(tagName);
    }
  }
  if (openTags.length > 0) {
    console.error(`[ERROR] Unclosed tags [${openTags.join(', ')}] in ${filePath}`);
    errorCount++;
  }
}

function scanDir(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) {
      scanDir(full);
    } else if (item.endsWith('.svg')) {
      checkFile(full);
    }
  }
}

scanDir(baseDir);
console.log(`Scan complete. Found ${errorCount} potential SVG issues.`);
