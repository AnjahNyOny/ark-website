"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "../data";
import styles from "./page.module.css";

interface Props {
  lang: Lang;
}

/**
 * Instrument interactif du Hero A :
 * Arches concentriques sans clé de voûte, déformées par le curseur et pilotées par 3 contrôles matériels.
 */
export function ArchInstrument({ lang }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointer = useRef({ x: 0.5, y: 0.5, active: false });

  const [tension, setTension] = useState(54);
  const [rings, setRings] = useState(7);
  const [aperture, setAperture] = useState(32);

  const paramsRef = useRef({ tension, rings, aperture });
  paramsRef.current = { tension, rings, aperture };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let time = 0;
    let smoothX = 0.5;
    let smoothY = 0.5;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      time += 0.012;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      const targetX = pointer.current.active ? pointer.current.x : 0.5 + Math.sin(time * 0.6) * 0.08;
      const targetY = pointer.current.active ? pointer.current.y : 0.52 + Math.cos(time * 0.4) * 0.05;
      smoothX += (targetX - smoothX) * 0.07;
      smoothY += (targetY - smoothY) * 0.07;

      ctx.clearRect(0, 0, w, h);

      // Subtle architectural coordinate grid
      ctx.strokeStyle = "rgba(244, 242, 238, 0.045)";
      ctx.lineWidth = 1;
      const step = 48;
      ctx.beginPath();
      for (let x = (w % step) / 2; x < w; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = (h % step) / 2; y < h; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // Warm radial sheen anchored softly to pointer
      const cx = w * 0.5 + (smoothX - 0.5) * 44;
      const cy = h * 0.78 + (smoothY - 0.5) * 28;
      const grad = ctx.createRadialGradient(cx, cy - h * 0.25, 10, cx, cy - h * 0.2, Math.max(w, h) * 0.55);
      grad.addColorStop(0, "rgba(214, 199, 174, 0.11)");
      grad.addColorStop(1, "rgba(214, 199, 174, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Concentric Missing-Keystone Arches
      const { tension: tVal, rings: rCount, aperture: apVal } = paramsRef.current;
      const baseR = Math.min(w * 0.38, h * 0.62);
      const minR = baseR * 0.26;
      const warpX = (smoothX - 0.5) * (tVal * 0.65);
      const warpY = (smoothY - 0.5) * (tVal * 0.4);
      const gapRad = 0.03 + (apVal / 100) * 0.22;

      for (let i = 0; i < rCount; i++) {
        const ratio = rCount === 1 ? 1 : i / (rCount - 1);
        const radius = minR + (baseR - minR) * ratio;
        const ox = w * 0.5 + warpX * (0.3 + ratio * 0.9);
        const oy = h * 0.84 + warpY * (0.2 + ratio * 0.7);
        const legBottom = h + 12;

        const isOuter = i === rCount - 1;
        const isMiddle = i === Math.floor(rCount / 2);
        ctx.strokeStyle = isMiddle
          ? "rgba(214, 199, 174, 0.55)"
          : isOuter
            ? "rgba(244, 242, 238, 0.26)"
            : `rgba(244, 242, 238, ${0.07 + ratio * 0.14})`;
        ctx.lineWidth = isMiddle ? 1.4 : 1;

        // Left arch pillar + curve stopping before keystone gap
        ctx.beginPath();
        ctx.moveTo(ox - radius, legBottom);
        ctx.lineTo(ox - radius, oy);
        ctx.arc(ox, oy, radius, Math.PI, -Math.PI / 2 - gapRad, false);
        ctx.stroke();

        // Right arch pillar + curve stopping after keystone gap
        ctx.beginPath();
        ctx.moveTo(ox + radius, legBottom);
        ctx.lineTo(ox + radius, oy);
        ctx.arc(ox, oy, radius, 0, -Math.PI / 2 + gapRad, true);
        ctx.stroke();
      }

      // Vertical missing-keystone laser hairline
      ctx.save();
      ctx.setLineDash([2, 6]);
      ctx.strokeStyle = "rgba(214, 199, 174, 0.35)";
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + warpX * 0.6, 0);
      ctx.lineTo(w * 0.5 + warpX * 0.6, h * 0.32);
      ctx.stroke();
      ctx.restore();

      // Subtle cursor reticle
      if (pointer.current.active) {
        const px = pointer.current.x * w;
        const py = pointer.current.y * h;
        ctx.strokeStyle = "rgba(214, 199, 174, 0.38)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - 8, py);
        ctx.lineTo(px + 8, py);
        ctx.moveTo(px, py - 8);
        ctx.lineTo(px, py + 8);
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className={styles.instrumentWrap}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (e.clientX - r.left) / r.width,
          y: (e.clientY - r.top) / r.height,
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointer.current.active = false;
      }}
    >
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      {/* Contrôles matériels interactifs (façon Teenage Engineering) */}
      <div className={styles.deck}>
        <label className={styles.control}>
          <span className={styles.controlMeta}>
            <span>{lang === "en" ? "TENSION" : "TENSION"}</span>
            <span className={styles.val}>{tension.toString().padStart(2, "0")}</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={tension}
            onChange={(e) => setTension(Number(e.target.value))}
          />
        </label>

        <label className={styles.control}>
          <span className={styles.controlMeta}>
            <span>{lang === "en" ? "ARCHES" : "ARCHES"}</span>
            <span className={styles.val}>{rings.toString().padStart(2, "0")}</span>
          </span>
          <input
            type="range"
            min={3}
            max={12}
            value={rings}
            onChange={(e) => setRings(Number(e.target.value))}
          />
        </label>

        <label className={styles.control}>
          <span className={styles.controlMeta}>
            <span>{lang === "en" ? "KEYSTONE GAP" : "OUVERTURE"}</span>
            <span className={styles.val}>{aperture.toString().padStart(2, "0")}</span>
          </span>
          <input
            type="range"
            min={6}
            max={90}
            value={aperture}
            onChange={(e) => setAperture(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}
