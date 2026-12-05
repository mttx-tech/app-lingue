// Crea le icone PNG a partire da public/icon.svg.
import sharp from 'sharp';

const targets = [
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['icon-maskable-512.png', 512], // il disegno sta già nella zona sicura centrale
  ['apple-touch-icon.png', 180],
] as const;

for (const [name, size] of targets) {
  await sharp('public/icon.svg').resize(size, size).png().toFile(`public/${name}`);
  console.log(`creata public/${name}`);
}
