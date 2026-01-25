import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { viteStaticCopy } from 'vite-plugin-static-copy'

const alias: Record<string, string> = {
  'embla-carousel-react@8.6.0': 'embla-carousel-react',
  'lucide-react@0.487.0': 'lucide-react',
  'input-otp@1.4.2': 'input-otp',
  '@radix-ui/react-dialog@1.1.6': '@radix-ui/react-dialog',
  '@radix-ui/react-slider@1.2.3': '@radix-ui/react-slider',
  'recharts@2.15.2': 'recharts',
  '@radix-ui/react-switch@1.1.3': '@radix-ui/react-switch',
  '@radix-ui/react-label@2.1.2': '@radix-ui/react-label',
  '@radix-ui/react-slot@1.1.2': '@radix-ui/react-slot',
  'react-hook-form@7.55.0': 'react-hook-form',
  '@radix-ui/react-progress@1.1.2': '@radix-ui/react-progress',
  '@radix-ui/react-popover@1.1.6': '@radix-ui/react-popover',
  '@radix-ui/react-navigation-menu@1.2.5': '@radix-ui/react-navigation-menu',
  'class-variance-authority@0.7.1': 'class-variance-authority',
  '@radix-ui/react-hover-card@1.1.6': '@radix-ui/react-hover-card',
  '@radix-ui/react-tabs@1.1.3': '@radix-ui/react-tabs',
  '@radix-ui/react-separator@1.1.2': '@radix-ui/react-separator',
  '@radix-ui/react-radio-group@1.2.3': '@radix-ui/react-radio-group',
  '@radix-ui/react-toggle@1.1.2': '@radix-ui/react-toggle',
  '@radix-ui/react-dropdown-menu@2.1.6': '@radix-ui/react-dropdown-menu',
  'cmdk@1.1.1': 'cmdk',
  '@radix-ui/react-checkbox@1.1.4': '@radix-ui/react-checkbox',
  '@radix-ui/react-menubar@1.1.6': '@radix-ui/react-menubar',
  '@radix-ui/react-avatar@1.1.3': '@radix-ui/react-avatar',
  'react-day-picker@8.10.1': 'react-day-picker',
  '@radix-ui/react-scroll-area@1.2.3': '@radix-ui/react-scroll-area',
  '@radix-ui/react-accordion@1.2.3': '@radix-ui/react-accordion',
  '@radix-ui/react-aspect-ratio@1.1.2': '@radix-ui/react-aspect-ratio',
  'next-themes@0.4.6': 'next-themes',
  'sonner@2.0.3': 'sonner',
  'vaul@1.1.2': 'vaul',
  '@radix-ui/react-toggle-group@1.1.2': '@radix-ui/react-toggle-group',
  'react-resizable-panels@2.1.7': 'react-resizable-panels',
}

export default defineConfig({
  root: path.resolve(__dirname, 'project'),
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        {
          src: path.resolve(__dirname, 'node_modules/katex/dist/fonts/*'),
          dest: 'assets/fonts',
        },
      ],
    }),
  ],
  resolve: { alias },
  server: { open: true },
  // Use DEPLOY_BASE (e.g. "/<repo>/") when building for GitHub Pages.
  // Defaults to "/" for local/dev and non-Pages hosting.
  base: process.env.DEPLOY_BASE || '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          katex: ['katex'],
          hljs: ['highlight.js'],
          recharts: ['recharts'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
})
