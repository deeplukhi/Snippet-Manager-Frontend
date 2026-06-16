import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const sizes = [16, 32, 48, 96, 144, 180, 192, 512];
const publicDir = path.resolve('public');
const svgBuffer = fs.readFileSync(path.join(publicDir, 'favicon.svg'));

async function generate() {
  for (const size of sizes) {
    const name = `favicon-${size}x${size}.png`;
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(path.join(publicDir, name));
    console.log(`Created ${name}`);
  }

  await sharp(svgBuffer)
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('Created apple-touch-icon.png');

  const buffers = await Promise.all(
    [16, 32, 48].map(s => sharp(svgBuffer).resize(s, s).png().toBuffer())
  );
  const ico = encodeIco(buffers, [16, 32, 48]);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), ico);
  console.log('Created favicon.ico');
}

function encodeIco(pngBuffers, sizes) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngBuffers.length, 4);

  let offset = 6 + pngBuffers.length * 16;
  const dirEntries = [];
  const imageData = [];

  for (let i = 0; i < pngBuffers.length; i++) {
    const buf = pngBuffers[i];
    const s = sizes[i];
    const entry = Buffer.alloc(16);
    entry.writeUInt8(s >= 256 ? 0 : s, 0);
    entry.writeUInt8(s >= 256 ? 0 : s, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buf.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    imageData.push(buf);
    offset += buf.length;
  }

  return Buffer.concat([header, ...dirEntries, ...imageData]);
}

generate().catch(console.error);
