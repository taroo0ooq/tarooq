import { closeSync, fstatSync, openSync, readSync } from "node:fs";
import path from "node:path";

const publicDir = path.join(process.cwd(), "public");
const fallback = { width: 1200, height: 630 };

export function coverSize(src: string) {
  return localCoverSize(src) ?? fallback;
}

export function localCoverSize(src: string) {
  if (!src.startsWith("/") || src.startsWith("//") || src.includes("\\") || src.includes("\0")) return null;
  const relative = src.slice(1);
  const parts = relative.split("/");
  if (!relative || parts.some((part) => part === "" || part === "." || part === "..")) return null;
  const full = path.resolve(publicDir, relative);
  if (full !== publicDir && !full.startsWith(`${publicDir}${path.sep}`)) return null;
  let fd: number | null = null;
  try {
    fd = openSync(full, "r");
    const header = Buffer.alloc(32);
    const read = readSync(fd, header, 0, header.length, 0);
    if (read >= 24 && header[0] === 0x89 && header.toString("ascii", 1, 4) === "PNG") {
      return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
    }
    if (read >= 2 && header[0] === 0xff && header[1] === 0xd8) return jpegSize(fd);
    return null;
  } catch {
    return null;
  } finally {
    if (fd != null) closeSync(fd);
  }
}

/** SOF dimensions. The scan is capped so a huge file cannot be read whole. */
function jpegSize(fd: number) {
  const length = Math.min(fstatSync(fd).size, 512 * 1024);
  const buffer = Buffer.alloc(length);
  const read = readSync(fd, buffer, 0, length, 0);
  let offset = 2;
  while (offset + 8 < read) {
    if (buffer[offset] !== 0xff) return null;
    let marker = buffer[offset + 1];
    while (marker === 0xff && offset + 2 < read) {
      offset += 1;
      marker = buffer[offset + 1];
    }
    if (marker === 0xd9 || marker === 0xda) return null;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const segment = buffer.readUInt16BE(offset + 2);
    if (segment < 2 || offset + 2 + segment > read) return null;
    if (marker >= 0xc0 && marker <= 0xc3) {
      return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
    }
    offset += 2 + segment;
  }
  return null;
}
