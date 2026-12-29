"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, wrap } from "framer-motion";

const SPEED = -45; // px per second

/** Endless strip: it moves by itself, and you can swipe, drag, wheel or arrow it both ways. */
export default function Strip({ label, children }: { label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const set = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const speed = useRef(0); // eases up to SPEED
  const held = useRef(false);
  const hovered = useRef(false);
  const still = useReducedMotion();
  const live = useInView(box);

  const move = (by: number) => x.set(wrap(-(set.current?.offsetWidth || 1), 0, x.get() + by));

  useAnimationFrame((_, delta) => {
    if (held.current || !live) return;
    const seconds = Math.min(delta, 50) / 1000;
    const rest = still || hovered.current ? 0 : SPEED;
    speed.current += (rest - speed.current) * Math.min(1, seconds * 2.4);
    if (Math.abs(speed.current) > 1) move(speed.current * seconds);
  });

  useEffect(() => {
    const el = box.current;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      move(-e.deltaX);
    };
    el?.addEventListener("wheel", onWheel, { passive: false });
    return () => el?.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `move` only reads refs and a motion value
  }, []);

  const release = () => { held.current = false; };

  return (
    <motion.div
      ref={box}
      className="strip"
      role="group"
      aria-label={label}
      tabIndex={0}
      onPointerEnter={(e) => { hovered.current = e.pointerType === "mouse"; }}
      onPointerLeave={() => { hovered.current = false; }}
      onPointerDown={() => { held.current = true; speed.current = 0; }}
      onPointerUp={release}
      onPointerCancel={release}
      onPan={(_, info) => move(info.delta.x)}
      onPanEnd={(_, info) => { release(); speed.current = info.velocity.x; }}
      onKeyDown={(e) => {
        const way = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : 0;
        if (!way) return;
        e.preventDefault();
        speed.current = way * 700;
      }}
    >
      <motion.div className="strip-track" style={{ x }}>
        <div className="strip-set" ref={set}>{children}</div>
        <div className="strip-set" aria-hidden="true">{children}</div>
      </motion.div>
    </motion.div>
  );
}
