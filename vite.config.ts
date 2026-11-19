import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function copyStaticFilesPlugin() {
  const htmlPages = [
    'index.html',
    'about.html',
    'services.html',
    'shop.html',
    'classes.html',
    'gallery.html',
    'custom-orders.html',
    'reviews.html',
    'offers.html',
    'contact.html',
    '404.html',
    'robots.txt',
    'sitemap.xml',
  ];
  const dirs = ['css', 'js', 'images', 'videos'];

  return {
    name: 'copy-static-site-files',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, {recursive: true});

      const buildVersion = Date.now().toString(36);

      for (const file of htmlPages) {
        const srcPath = path.resolve(__dirname, file);
        if (fs.existsSync(srcPath)) {
          let html = fs.readFileSync(srcPath, 'utf8');
          html = html
            .replace(/href="css\/styles\.css(?:\?[^"]*)?"/g, `href="css/styles.css?v=${buildVersion}"`)
            .replace(/src="js\/site-data\.js(?:\?[^"]*)?"/g, `src="js/site-data.js?v=${buildVersion}"`)
            .replace(/src="js\/main\.js(?:\?[^"]*)?"/g, `src="js/main.js?v=${buildVersion}"`);
          fs.writeFileSync(path.join(distDir, file), html, 'utf8');
        }
      }

      for (const dir of dirs) {
        const srcDir = path.resolve(__dirname, dir);
        if (fs.existsSync(srcDir)) {
          fs.cpSync(srcDir, path.join(distDir, dir), {recursive: true});
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), copyStaticFilesPlugin()],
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
