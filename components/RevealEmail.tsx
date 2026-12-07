"use client";

import { useEffect, useRef, useState } from "react";

const user = [99, 111, 110, 116, 97, 99, 116];
const host = [97, 108, 103, 104, 97, 122, 122, 105, 46, 111, 114, 103];

function address() {
  return `${String.fromCharCode(...user)}${String.fromCharCode(64)}${String.fromCharCode(...host)}`;
}

export function RevealEmail({ label }: { label: string }) {
  const [email, setEmail] = useState("");
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (email) linkRef.current?.focus();
  }, [email]);

  if (!email) {
    return (
      <button type="button" className="biz-email" onClick={() => setEmail(address())}>
        {label}
      </button>
    );
  }

  return (
    <a ref={linkRef} className="biz-email" href={`mailto:${email}`} dir="ltr">
      {email}
    </a>
  );
}
