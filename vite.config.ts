import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({command}) => {
  return {
    base: command === 'build' ? './' : '/',
    plugins: [
      react(),
      tailwindcss(),
      // Produces a self-contained static build in dist/ (inlined CSS & JS,
      // 404.html fallback, .nojekyll, relative ./ asset paths) so the site opens
      // reliably on GitHub Pages, any static host, and local file://.
      {
        name: 'universal-static-build',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const indexHtmlPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            let html = fs.readFileSync(indexHtmlPath, 'utf-8');

            const cssMatch = html.match(
              /<link\s+rel="stylesheet"(?:\s+crossorigin)?\s+href="(\.\/assets\/[^"]+\.css)">/,
            );
            if (cssMatch) {
              const relCssPath = cssMatch[1].replace(/^\.\//, '');
              const absCssPath = path.resolve(distDir, relCssPath);
              if (fs.existsSync(absCssPath)) {
                const cssCode = fs
                  .readFileSync(absCssPath, 'utf-8')
                  .replace(/<\/style/gi, '<\\/style');
                html = html.replace(cssMatch[0], () => `<style>${cssCode}</style>`);
                fs.rmSync(absCssPath, {force: true});
              }
            }

            const scriptMatch = html.match(
              /<script\s+type="module"(?:\s+crossorigin)?\s+src="(\.\/assets\/[^"]+\.js)"><\/script>/,
            );
            if (scriptMatch) {
              const relJsPath = scriptMatch[1].replace(/^\.\//, '');
              const absJsPath = path.resolve(distDir, relJsPath);
              if (fs.existsSync(absJsPath)) {
                const rawJs = fs.readFileSync(absJsPath, 'utf-8');
                const hasModuleSyntax = /^\s*(import|export)\b/m.test(rawJs);
                if (!hasModuleSyntax) {
                  const jsCode = rawJs.replace(/<\/script/gi, '<\\/script');
                  html = html.replace(scriptMatch[0], '');
                  html = html.replace(
                    '</body>',
                    () =>
                      `  <script>(function(){"use strict";\n${jsCode}\n})();</script>\n  </body>`,
                  );
                  fs.rmSync(absJsPath, {force: true});
                }
              }
            }

            fs.writeFileSync(indexHtmlPath, html);
            fs.copyFileSync(indexHtmlPath, path.resolve(distDir, '404.html'));
            fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': rootDir,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
