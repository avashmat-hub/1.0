import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({command}) => {
  return {
    base: command === 'build' ? './' : '/',
    plugins: [
      react(),
      tailwindcss(),
      // Prepares universal static builds in both dist/ and docs/ so the site opens
      // everywhere immediately: GitHub Pages (Actions, /docs, or root fallback),
      // any static host, and even directly via file:// without CORS errors.
      {
        name: 'universal-github-pages-build',
        apply: 'build',
        transformIndexHtml(html: string): string {
          return html.replace(
            /\s*<script data-gh-root-fallback>[\s\S]*?<\/script>/g,
            '',
          );
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const docsDir = path.resolve(__dirname, 'docs');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const indexHtmlPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            let html = fs.readFileSync(indexHtmlPath, 'utf-8');

            // Inline compiled CSS directly into <head> so there are zero external
            // stylesheet requests (no CORS, MIME, or stale-cache failures).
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

            // Inline compiled JS as a classic IIFE <script> right after <div id="root">
            // so the site opens cleanly everywhere (GitHub Pages, any host, and file://).
            const scriptMatch = html.match(
              /<script\s+type="module"(?:\s+crossorigin)?\s+src="(\.\/assets\/[^"]+\.js)"><\/script>/,
            );
            if (scriptMatch) {
              const relJsPath = scriptMatch[1].replace(/^\.\//, '');
              const absJsPath = path.resolve(distDir, relJsPath);
              if (fs.existsSync(absJsPath)) {
                const jsCode = fs
                  .readFileSync(absJsPath, 'utf-8')
                  .replace(/<\/script/gi, '<\\/script');
                html = html.replace(scriptMatch[0], '');
                html = html.replace(
                  '</body>',
                  () =>
                    `  <script>(function(){"use strict";\n${jsCode}\n})();</script>\n  </body>`,
                );
                fs.rmSync(absJsPath, {force: true});
              }
            }

            fs.writeFileSync(indexHtmlPath, html);
            fs.copyFileSync(indexHtmlPath, path.resolve(distDir, '404.html'));
            fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '');
          }

          // Mirror dist/ into tracked docs/ so GitHub Pages works immediately from
          // Branch: main -> /docs, Branch: main -> / (root), or GitHub Actions.
          if (fs.existsSync(distDir)) {
            fs.rmSync(docsDir, {recursive: true, force: true});
            fs.cpSync(distDir, docsDir, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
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
