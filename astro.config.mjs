import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';

export default defineConfig({
  site: 'https://rspdan.com',
  output: 'hybrid',
  adapter: vercel(),
  vite: {
    plugins: [{
      name: 'nest-server-search-index',
      resolveId(id) {
        if (id === 'virtual:nest-server-search-index') return '\0' + id;
      },
      load(id) {
        if (id !== '\0virtual:nest-server-search-index') return;
        const index = JSON.parse(readFileSync(new URL('./public/api/search-index.json', import.meta.url), 'utf8'));
        if (!Array.isArray(index.docs)) throw new Error('Missing search index docs');
        return 'export default ' + JSON.stringify(index) + ';';
      },
    }],
  },
});
