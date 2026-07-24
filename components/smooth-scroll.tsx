"use client";
import { useEffect } from "react";
import Lenis from "lenis";
export function SmoothScroll() { useEffect(() => { const lenis = new Lenis({ lerp: 0.09 }); let id = 0; const loop = (time: number) => { lenis.raf(time); id = requestAnimationFrame(loop); }; id = requestAnimationFrame(loop); return () => { cancelAnimationFrame(id); lenis.destroy(); }; }, []); return null; }
