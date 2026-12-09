import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      {
        name: 'copy-pwa-root-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          const rootFiles = ['manifest.json', 'sw.js', 'icon.svg', 'icon-maskable.svg'];
          for (const file of rootFiles) {
            const srcFile = path.resolve(rootDir, file);
            const destFile = path.resolve(distDir, file);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, destFile);
            }
          }
          const audioSrcDir = path.resolve(rootDir, 'audio');
          const audioDestDir = path.resolve(distDir, 'audio');
          if (fs.existsSync(audioSrcDir)) {
            fs.mkdirSync(audioDestDir, { recursive: true });
            for (const entry of fs.readdirSync(audioSrcDir)) {
              if (entry.endsWith('.mp3')) {
                fs.copyFileSync(path.join(audioSrcDir, entry), path.join(audioDestDir, entry));
              }
            }
          }
        },
      },
    ],
    server: {
      allowedHosts: true as const,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      allowedHosts: true as const,
    },
  };
});
