import { createElement } from "react";

export default function Link({ href, children, ...rest }) {
  const url = typeof href === "string" ? href : "";
  return createElement("a", { ...rest, href: url }, children);
}
