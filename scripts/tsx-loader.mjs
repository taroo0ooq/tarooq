import { readFile } from "node:fs/promises";
import { transpileModule, JsxEmit, ModuleKind, ScriptTarget } from "typescript";

const mocks = new Map([
  ["next/link", new URL("./test-mocks/link.mjs", import.meta.url).href],
  ["next/image", new URL("./test-mocks/image.mjs", import.meta.url).href],
]);

export async function resolve(specifier, context, nextResolve) {
  const mock = mocks.get(specifier);
  if (mock) return nextResolve(mock, context);
  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (!url.endsWith(".tsx")) return nextLoad(url, context);
  const source = await readFile(new URL(url), "utf8");
  const { outputText } = transpileModule(source, {
    compilerOptions: {
      jsx: JsxEmit.ReactJSX,
      module: ModuleKind.ESNext,
      target: ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: url,
  });
  return { format: "module", source: outputText, shortCircuit: true };
}
