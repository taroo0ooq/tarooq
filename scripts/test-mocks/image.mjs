import { createElement } from "react";

export default function Image({ src, alt, width, height }) {
  return createElement("img", { src: typeof src === "string" ? src : "", alt, width, height });
}
