"use client";

import { useEffect, useRef } from "react";
import { createRiversideScene } from "./riverside-art.js";

export function RiversideBackdrop({ theme, room = false, paused = false }: { theme: "day" | "night"; room?: boolean; paused?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createRiversideScene> | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    scene.current = createRiversideScene(canvas);
    scene.current.switchLight(theme === "night");
    return () => {
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.switchLight(theme === "night");
  }, [theme]);

  useEffect(() => {
    scene.current?.pause(paused);
  }, [paused]);

  return <div className={"riverside-scene" + (room ? " riverside-room" : "")} aria-hidden="true"><canvas ref={ref} /></div>;
}
