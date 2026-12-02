"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { VerticalId } from "@/config/verticals";

const Stage = dynamic(() => import("./Stage"), { ssr: false });

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/* The 3D bundle loads after the page is usable, so it never delays the headline. */
export function LazyStage({ id }: { id: VerticalId }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!hasWebGL()) return;
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const handle = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(handle);
    }
    const handle = setTimeout(start, 400);
    return () => clearTimeout(handle);
  }, []);
  return (
    <>
      <div aria-hidden className="scene-glow pointer-events-none fixed inset-0 z-0" />
      {ready && <Stage id={id} />}
    </>
  );
}
