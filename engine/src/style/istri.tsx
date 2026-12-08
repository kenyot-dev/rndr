// Props baru (video istri-disembunyikan): Jas, Ring, Note (kertas dengan teks muncul per kata + bercak air mata), Hp (layar nama).
import React from "react";
import * as THREE from "three";
import { Box, Ball, CanvasPlane, INK } from "./toon";
import { Glow } from "./props";
import { Txt, POP } from "./minimarket";
import { V3 } from "./kit";

const ramp = (() => { const d = new Uint8Array([90, 170, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();

/** cincin emas bermata; rot x ~1.1 = rebah di meja. glow = halo emas */
export const Ring: React.FC<{ p: V3; r?: number; rot?: V3; glow?: number }> = ({ p, r = 0.5, rot = [1.1, 0, 0.15], glow = 0 }) => (
  <>
    <group position={p} rotation={rot} scale={r}>
      <mesh><torusGeometry args={[1, 0.24, 14, 32]} /><meshToonMaterial color="#ffc928" gradientMap={ramp} /></mesh>
      <mesh><torusGeometry args={[1, 0.34, 14, 32]} /><meshBasicMaterial color={INK} side={THREE.BackSide} /></mesh>
      <Ball p={[0, 1.2, 0]} r={0.3} color="#c9f3ff" ink={0.1} />
    </group>
    {glow > 0 ? <Glow p={[p[0], p[1] + 0.1, p[2] + 0.4]} r={r * 3} color="rgba(255,226,140,1)" o={0.65 * glow} /> : null}
  </>
);

/** jas: titik acuan = pusat badan; pegang dari kerah (tangan ~ +0.6*s di atas pusat) */
export const Jas: React.FC<{ p: V3; rot?: V3; s?: number; color?: string }> = ({ p, rot, s = 1, color = "#1d2a4a" }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, 0]} s={[1.0, 1.25, 0.22]} color={color} />
    <Box p={[-0.6, -0.12, 0.02]} s={[0.26, 1.05, 0.2]} color={color} rot={[0, 0, 0.07]} />
    <Box p={[0.6, -0.12, 0.02]} s={[0.26, 1.05, 0.2]} color={color} rot={[0, 0, -0.07]} />
    <Box p={[0, 0.5, 0.13]} s={[0.36, 0.26, 0.05]} color="#f4f4f4" line={2} />
    <Box p={[-0.24, 0.28, 0.14]} s={[0.2, 0.62, 0.05]} color="#2c3f6a" rot={[0, 0, 0.35]} line={2} />
    <Box p={[0.24, 0.28, 0.14]} s={[0.2, 0.62, 0.05]} color="#2c3f6a" rot={[0, 0, -0.35]} line={2} />
    <Ball p={[0, -0.12, 0.14]} r={0.05} color="#d8b24a" ink={0.02} /><Ball p={[0, -0.36, 0.14]} r={0.05} color="#d8b24a" ink={0.02} />
  </group>
);

/** kertas: words = token naskah (dengan tanda baca), shown = jumlah kata yang sudah tampil (boleh pecahan). shown<0 = coretan buram. blot = bercak air mata 0..1 */
export const Note: React.FC<{ p: V3; s?: [number, number]; rot?: V3; words?: string[]; shown?: number; blot?: number }> = ({ p, s = [3.2, 3.6], rot, words = [], shown = -1, blot = 0 }) => (
  <CanvasPlane p={p} s={s} rot={rot} px={[Math.round(s[0] * 160), Math.round(s[1] * 160)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#fbf3dc"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(60,80,140,.22)"; c.lineWidth = 2; for (let y = H * 0.14; y < H; y += H * 0.1) { c.beginPath(); c.moveTo(W * 0.06, y); c.lineTo(W * 0.94, y); c.stroke(); }
    if (shown < 0 || !words.length) { c.strokeStyle = "#1a2350"; c.lineWidth = 5; c.lineCap = "round"; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(W * 0.14, H * (0.3 + i * 0.14)); c.lineTo(W * (0.5 + 0.3 * ((i * 37) % 5) / 5), H * (0.3 + i * 0.14)); c.stroke(); } return; }
    const fs = H * 0.095; c.font = `800 ${fs}px ${POP}`; c.textBaseline = "middle"; c.textAlign = "left";
    const maxW = W * 0.84, sp = c.measureText(" ").width, lines: { w: string; i: number; x: number }[][] = [[]]; let x = 0;
    words.forEach((w, i) => { const ww = c.measureText(w).width; if (x > 0 && x + ww > maxW) { lines.push([]); x = 0; } lines[lines.length - 1].push({ w, i, x }); x += ww + sp; });
    lines.forEach((ln, r) => { const last = ln[ln.length - 1]; const tot = last.x + c.measureText(last.w).width, ox = (W - tot) / 2, y = H * 0.5 + (r - (lines.length - 1) / 2) * fs * 1.5;
      ln.forEach((q) => { const a = Math.max(0, Math.min(1, shown - q.i)); if (a <= 0) return; c.globalAlpha = a; c.fillStyle = "#1a2350"; c.fillText(q.w, ox + q.x, y); }); });
    c.globalAlpha = 1;
    if (blot > 0) { const g = c.createRadialGradient(W * 0.72, H * 0.8, 2, W * 0.72, H * 0.8, W * 0.2 * blot); g.addColorStop(0, "rgba(26,35,80,.55)"); g.addColorStop(1, "rgba(26,35,80,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  }} />
);

/** ponsel dengan nama penelepon di layar; lit=false -> layar mati */
export const Hp: React.FC<{ p: V3; s?: number; rot?: V3; name: string; lit?: boolean }> = ({ p, s = 1, rot, name, lit = true }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, 0]} s={[1.0, 1.9, 0.12]} color="#14172a" line={4} />
    <Txt p={[0, 0.05, 0.07]} s={[0.84, 1.5]} text={lit ? name : ""} bg={lit ? "#1fa85a" : "#0b0d1a"} fg="#fff" fs={0.12} />
  </group>
);
