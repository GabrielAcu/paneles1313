"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";

export default function SecretLogoTap({ children, className = "" }) {
  const router = useRouter();
  const tapState = useRef({ count: 0, lastAt: 0 });

  function handleTap() {
    const now = Date.now();
    if (now - tapState.current.lastAt > 2500) {
      tapState.current.count = 1;
    } else {
      tapState.current.count += 1;
    }
    tapState.current.lastAt = now;

    if (tapState.current.count >= 5) {
      tapState.current.count = 0;
      router.push("/admin");
    }
  }

  return (
    <div onClick={handleTap} className={className}>
      {children}
    </div>
  );
}
