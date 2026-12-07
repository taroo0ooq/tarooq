import { register } from "node:module";

register("./ts-ext-loader.mjs", import.meta.url);
register("./tsx-loader.mjs", import.meta.url);
