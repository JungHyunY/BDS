import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'bds-assets-packager',
      closeBundle() {
        // 1. Copy TypeScript d.ts
        const srcDts = path.resolve(__dirname, 'src/index.d.ts');
        const dstDts = path.resolve(__dirname, 'dist/index.d.ts');
        if (fs.existsSync(srcDts)) {
          fs.copyFileSync(srcDts, dstDts);
          console.log('Copied src/index.d.ts -> dist/index.d.ts');
        }

        // 2. Generate pure CSS tokens for Vue, Svelte, Angular, Vanilla
        const tokensCssContent = `@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css");
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');

:root {
  --bds-primary: #0066FF;
  --bds-primary-rgb: 0, 102, 255;
  --bds-electric: #00C2FF;
  --bds-dark-bg: #060B18;
  --bds-dark-surface: #0B132B;
  --bds-light-bg: #F8FAFC;
  --bds-radius: 12px;
  --bds-radius-pill: 20px;
  --bds-radius-card: 12px;
  --bds-font-sans: "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --bds-font-mono: "JetBrains Mono", monospace;

  /* BDS v1.1 Editorial & Tactile Tokens */
  --bds-marker: #FF6F1E;
  --bds-marker-soft: #FFF4ED;
  --bds-sienna: #CE500A;
  --bds-dew-drop: #F7EFE9;
  --bds-cocoa-ink: #2B1A07;
  --bds-charcoal: #171717;
}
`;
        fs.writeFileSync(path.resolve(__dirname, 'dist/tokens.css'), tokensCssContent, 'utf-8');
        console.log('Generated dist/tokens.css');
      }
    }
  ],
  build: {
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(__dirname, 'src/index.js'),
      name: 'BluewardDesignSystem',
      fileName: (format) => `index.${format === 'es' ? 'js' : 'cjs'}`
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'lucide-react',
        'clsx',
        'tailwind-merge'
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'jsxRuntime',
          'react/jsx-dev-runtime': 'jsxDevRuntime',
          'lucide-react': 'LucideReact',
          clsx: 'clsx',
          'tailwind-merge': 'tailwindMerge'
        }
      }
    }
  }
});
