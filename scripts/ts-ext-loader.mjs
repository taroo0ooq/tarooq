import { existsSync } from "node:fs";
import { extname } from "node:path";

function typedPath(relative) {
  if (extname(relative)) return relative;
  const ts = new URL(`../${relative}.ts`, import.meta.url);
  const tsx = new URL(`../${relative}.tsx`, import.meta.url);
  if (existsSync(ts)) return `${relative}.ts`;
  if (existsSync(tsx)) return `${relative}.tsx`;
  return `${relative}.ts`;
}

/** Lets node:test import extensionless TypeScript modules in this repo. */
export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const relative = typedPath(specifier.slice(2));
    return nextResolve(new URL(`../${relative}`, import.meta.url).href, context);
  }
  const known = new Set([".ts", ".tsx", ".js", ".mjs", ".cjs", ".json", ".node"]);
  if ((specifier.startsWith("./") || specifier.startsWith("../")) && !known.has(extname(specifier))) {
    const parent = context.parentURL;
    if (parent && existsSync(new URL(`${specifier}.ts`, parent))) return nextResolve(`${specifier}.ts`, context);
    if (parent && existsSync(new URL(`${specifier}.tsx`, parent))) return nextResolve(`${specifier}.tsx`, context);
    return nextResolve(`${specifier}.ts`, context);
  }
  return nextResolve(specifier, context);
}
