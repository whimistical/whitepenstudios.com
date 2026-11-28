import fs from 'fs';
import path from 'path';
import { minify } from 'html-minifier-terser';

const distDir = './dist';

async function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const relativePath = path.relative(distDir, filePath);

  // 1. Inline all local CSS <link> tags
  const cssRegex = /<link rel="stylesheet" href="\/([^"]+)">/g;
  content = content.replace(cssRegex, (match, p1) => {
    const fullPath = path.join(distDir, p1);
    if (fs.existsSync(fullPath)) {
      const cssContent = fs.readFileSync(fullPath, 'utf8');
      console.log(`✅ Inlining CSS in ${relativePath}: ${p1}`);
      return `<style>${cssContent}</style>`;
    }
    return match;
  });

  // 2. Inline all local JS <script src> tags
  const jsSrcRegex = /<script[^>]+src="\/([^"]+)"[^>]*><\/script>/g;
  content = content.replace(jsSrcRegex, (match, p1) => {
    const fullPath = path.join(distDir, p1);
    if (fs.existsSync(fullPath)) {
      const jsContent = fs.readFileSync(fullPath, 'utf8');
      console.log(`✅ Inlining JS in ${relativePath}: ${p1}`);
      return `<script type="module">${jsContent}</script>`;
    }
    return match;
  });

  // 3. Minify to 1 line
  const minified = await minify(content, {
    collapseWhitespace: true,
    removeComments: true,
    minifyCSS: true,
    minifyJS: true,
    removeAttributeQuotes: true,
    removeEmptyAttributes: true,
    removeRedundantAttributes: true,
    removeScriptTypeAttributes: true,
    removeStyleLinkTypeAttributes: true,
    useShortDoctype: true,
    collapseInlineTagWhitespace: true,
    minifyURLs: true,
    decodeEntities: true,
    processConditionalComments: true
  });

  const oneLine = minified.replace(/\n/g, '').replace(/\r/g, '');
  fs.writeFileSync(filePath, oneLine);
}

function getAllHtmlFiles(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      getAllHtmlFiles(fullPath, files);
    } else if (entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }
  return files;
}

async function inlineAndMinify() {
  console.log('🚀 Finalizing 1-line masterpieces for all pages...');
  
  const htmlFiles = getAllHtmlFiles(distDir);
  for (const file of htmlFiles) {
    await processFile(file);
  }

  // 4. Clean up: Delete all JS and CSS files in dist
  console.log('🧹 Cleaning up external assets...');
  function cleanDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      if (fs.lstatSync(fullPath).isDirectory()) {
        cleanDir(fullPath);
        if (fs.readdirSync(fullPath).length === 0) {
          fs.rmdirSync(fullPath);
        }
      } else if (file.endsWith('.js') || file.endsWith('.css') || file.endsWith('.map')) {
        fs.unlinkSync(fullPath);
        console.log(`🗑️ Deleted: ${file}`);
      }
    }
  }
  
  try {
    cleanDir(distDir);
  } catch (e) {
    console.warn('⚠️ Cleanup warning:', e.message);
  }

  console.log('✨ Success! All pages are now 100% self-contained 1-line masterpieces.');
}

inlineAndMinify().catch(console.error);
