import {defineConfig} from 'vite';
import tailwind from '@tailwindcss/vite';
import {resolve} from 'node:path';
export default defineConfig({base:'./',plugins:[tailwind()],resolve:{alias:{'next/link':resolve('src/shims/link.tsx'),'next/navigation':resolve('src/shims/navigation.ts'),'@':resolve('src')}}});
