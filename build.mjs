import { cp, mkdir } from 'node:fs/promises';
const src = new URL('./src/', import.meta.url);
const dist = new URL('./dist/', import.meta.url);
await mkdir(dist, { recursive: true });
await cp(src, dist, { recursive: true, force: true });
console.log('Built static site into dist/');