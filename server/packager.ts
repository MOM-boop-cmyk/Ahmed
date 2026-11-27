import JSZip from 'jszip';
import zlib from 'node:zlib';
import type { Edition, GeneratedFile, OutputType } from '../src/types.ts';

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      const mask = -(crc & 1);
      crc = (crc >>> 1) ^ (0xedb88320 & mask);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

export function generatePixelPackIconPng(seedStr: string): Buffer {
  const size = 64;
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const accentHue = (hash >>> 0) % 3;
  const accent: [number, number, number] =
    accentHue === 0
      ? [16, 185, 129]
      : accentHue === 1
      ? [245, 158, 11]
      : [56, 189, 248];

  const rawRows: Buffer[] = [];
  for (let y = 0; y < size; y++) {
    const row = Buffer.alloc(1 + size * 4);
    row[0] = 0;
    const gy = Math.floor(y / 8);
    for (let x = 0; x < size; x++) {
      const gx = Math.floor(x / 8);
      const mirrorX = gx < 4 ? gx : 7 - gx;
      const isBorder = gx === 0 || gx === 7 || gy === 0 || gy === 7;
      const bit = ((hash >>> ((gy * 4 + mirrorX) % 24)) & 1) === 1;

      let r = 24;
      let g = 28;
      let b = 26;

      if (isBorder) {
        r = 41;
        g = 47;
        b = 44;
      } else if (bit) {
        r = accent[0];
        g = accent[1];
        b = accent[2];
      } else if ((gx + gy) % 2 === 0) {
        r = 30;
        g = 35;
        b = 33;
      }

      const offset = 1 + x * 4;
      row[offset] = r;
      row[offset + 1] = g;
      row[offset + 2] = b;
      row[offset + 3] = 255;
    }
    rawRows.push(row);
  }

  const compressed = zlib.deflateSync(Buffer.concat(rawRows));
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

export function getPackageExtension(
  edition: Edition,
  outputType: OutputType
): '.mcaddon' | '.mcpack' | '.mrpack' | '.zip' {
  if (edition === 'bedrock') {
    if (outputType === 'resourcepack' || outputType === 'shader') return '.mcpack';
    return '.mcaddon';
  }
  if (outputType === 'modpack') return '.mrpack';
  return '.zip';
}

export async function buildPackageBuffer(params: {
  projectName: string;
  namespace: string;
  edition: Edition;
  outputType: OutputType;
  files: GeneratedFile[];
  customIconBase64?: string;
}): Promise<{ buffer: Buffer; filename: string; contentType: string }> {
  const { projectName, namespace, edition, outputType, files, customIconBase64 } = params;
  const zip = new JSZip();

  let iconBuffer: Buffer;
  if (customIconBase64 && customIconBase64.includes('base64,')) {
    const b64 = customIconBase64.split('base64,')[1];
    iconBuffer = Buffer.from(b64, 'base64');
  } else {
    iconBuffer = generatePixelPackIconPng(`${namespace}:${projectName}`);
  }

  const hasBP = files.some((f) => f.path.replace(/^\/+/, '').startsWith('behavior_pack/'));
  const hasRP = files.some((f) => f.path.replace(/^\/+/, '').startsWith('resource_pack/'));

  for (const file of files) {
    const cleanPath = file.path.replace(/^\/+/, '');
    zip.file(cleanPath, file.content);
  }

  if (edition === 'bedrock') {
    if (hasBP) zip.file('behavior_pack/pack_icon.png', iconBuffer);
    if (hasRP) zip.file('resource_pack/pack_icon.png', iconBuffer);
    if (!hasBP && !hasRP) zip.file('pack_icon.png', iconBuffer);
  } else if (outputType === 'datapack' || outputType === 'resourcepack') {
    zip.file('pack.png', iconBuffer);
  } else if (outputType === 'mod') {
    zip.file(`src/main/resources/assets/${namespace}/icon.png`, iconBuffer);
  }

  const ext = getPackageExtension(edition, outputType);
  const safeName = (namespace || 'modcraft_pack').replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `ModCraft_${safeName}${ext}`;

  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  if (buffer.byteLength > 25 * 1024 * 1024) {
    throw new Error('Generated package exceeds 25 MB safety limit.');
  }

  return {
    buffer,
    filename,
    contentType: 'application/zip',
  };
}
