// Reusable props (v6). Daftar komponen: lihat rules/ACTION-LIBRARY.md.
// Semua teks di dunia 3D memakai Txt (Poppins ExtraBold) dari minimarket.tsx.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3 } from "./kit";
import { Glow } from "./props";
import { Txt } from "./minimarket";

/** old rusty motorbike, side view facing +x. ang = wheel rotation (radians) */
export const Motor: React.FC<{ p: V3; ang?: number; rotY?: number; body?: string; s?: number }> = ({ p, ang = 0, rotY = 0, body = "#9a4a2a", s = 1 }) => (
  <group position={p} rotation={[0, rotY, 0]} scale={s}>
    {[-0.95, 0.95].map((x) => (
      <group key={x} position={[x, 0.45, 0]}>
        <Cyl p={[0, 0, 0]} rt={0.45} h={0.14} color="#1b1b2a" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[0, 0, 0]} rt={0.2} h={0.18} color="#b8bcc8" rot={[Math.PI / 2, 0, 0]} line={2} />
        <Box p={[0, 0, 0.1]} s={[0.7, 0.05, 0.03]} color="#b8bcc8" rot={[0, 0, ang]} line={1} /><Box p={[0, 0, 0.1]} s={[0.7, 0.05, 0.03]} color="#b8bcc8" rot={[0, 0, ang + Math.PI / 2]} line={1} />
      </group>
    ))}
    <Box p={[0, 0.85, 0]} s={[1.7, 0.16, 0.2]} color="#5a5f70" line={3} /><Box p={[0.1, 0.62, 0]} s={[0.62, 0.5, 0.36]} color="#3a3f50" />
    <Box p={[0.4, 1.12, 0]} s={[0.6, 0.3, 0.36]} color={body} /><Box p={[0.55, 1.14, 0.19]} s={[0.22, 0.14, 0.02]} color="#6b3a1f" line={1} />
    <Box p={[-0.4, 1.02, 0]} s={[0.95, 0.15, 0.42]} color="#4a2f22" /><Box p={[-1.0, 0.9, 0]} s={[0.3, 0.06, 0.38]} color={body} />
    <Box p={[0.98, 0.88, 0]} s={[0.1, 0.95, 0.1]} color="#5a5f70" rot={[0, 0, -0.3]} line={2} /><Box p={[0.8, 1.38, 0]} s={[0.1, 0.1, 0.85]} color="#2a2a3a" line={2} />
    <Ball p={[1.12, 1.2, 0]} r={0.14} color="#fff6c0" ink={0.03} /><Cyl p={[-0.75, 0.5, 0.22]} rt={0.08} h={0.9} color="#8a8f9e" rot={[0, 0, Math.PI / 2]} line={2} />
  </group>
);

/** simple car facing +x (no taxi light) */
export const Car: React.FC<{ p: V3; rotY?: number; color?: string; ang?: number }> = ({ p, rotY = 0, color = "#d9333f", ang = 0 }) => (
  <group position={p} rotation={[0, rotY, 0]}>
    <Box p={[0, 0.75, 0]} s={[4.4, 0.9, 1.9]} color={color} /><Box p={[-0.2, 1.55, 0]} s={[2.4, 0.75, 1.7]} color={color} />
    <Box p={[-0.2, 1.55, 0.86]} s={[2.1, 0.5, 0.02]} color="#9fd4ff" line={2} /><Box p={[-0.2, 1.55, -0.86]} s={[2.1, 0.5, 0.02]} color="#9fd4ff" line={2} />
    <Box p={[0, 0.85, 0.96]} s={[4.2, 0.1, 0.02]} color="#fff" line={1} />
    {[-1.3, 1.3].map((x) => [-0.9, 0.9].map((z) => (
      <group key={x + "," + z} position={[x, 0.42, z]}><Cyl p={[0, 0, 0]} rt={0.42} h={0.3} color="#1b1b2a" rot={[Math.PI / 2, 0, 0]} /><Box p={[0, 0, z > 0 ? 0.17 : -0.17]} s={[0.5, 0.06, 0.02]} color="#d8d8e0" rot={[0, 0, ang]} line={1} /></group>
    )))}
    <Box p={[2.22, 0.85, 0.6]} s={[0.06, 0.2, 0.35]} color="#fff6c0" line={2} /><Box p={[2.22, 0.85, -0.6]} s={[0.06, 0.2, 0.35]} color="#fff6c0" line={2} />
  </group>
);

/** long restaurant table with white cloth, plates, glasses, candle */
export const DiningTable: React.FC<{ p: V3; w?: number; plates?: number[]; cloth?: string; empty?: boolean }> = ({ p, w = 7, plates = [-2.6, -0.6, 1.4, 3.0], cloth = "#ffffff", empty }) => (
  <group position={p}>
    <Box p={[0, 0.6, 0]} s={[w, 1.2, 1.7]} color={cloth} /><Box p={[0, 1.22, 0]} s={[w + 0.15, 0.1, 1.8]} color={cloth} line={3} />
    {!empty ? plates.map((x, i) => (<group key={i} position={[x, 1.3, 0.45]}><Cyl p={[0, 0, 0]} rt={0.42} h={0.06} color="#fff" line={2} /><Cyl p={[0, 0.04, 0]} rt={0.3} h={0.04} color="#cfd8ec" line={1} /><Ball p={[0.05, 0.16, 0]} r={0.16} color={["#e5483f", "#ffc928", "#2fd46a", "#ff7a29"][i % 4]} ink={0.03} /><Cyl p={[0.6, 0.18, -0.2]} rt={0.1} h={0.34} color="#9fd4ff" line={2} /></group>)) : null}
    <Cyl p={[0, 1.5, -0.3]} rt={0.09} h={0.5} color="#fff6c0" line={2} />{!empty ? <Glow p={[0, 1.9, -0.2]} r={1.1} color="rgba(255,210,120,1)" o={0.5} /> : null}
  </group>
);

export const Phone: React.FC<{ p: V3; s?: number; text: string; bg?: string; rot?: V3 }> = ({ p, s = 1, text, bg = "#1fa85a", rot }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, 0]} s={[1.0, 1.9, 0.12]} color="#14172a" line={4} />
    <Txt p={[0, 0.05, 0.07]} s={[0.84, 1.5]} text={text} bg={bg} fg="#fff" fs={0.3} />
  </group>
);

/** roller shutter hanging from top y = p[1]+h; k 0=open .. 1=closed */
export const Shutter: React.FC<{ p: V3; w: number; h: number; k: number }> = ({ p, w, h, k }) => {
  const hh = Math.max(0.01, h * k);
  return (<group position={[p[0], p[1] + h - hh / 2, p[2]]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, hh]} px={[Math.round(w * 60), Math.max(4, Math.round(hh * 60))]} frame={INK} draw={(c, W, H) => { c.fillStyle = "#9aa0b0"; c.fillRect(0, 0, W, H); c.strokeStyle = "#6a7080"; c.lineWidth = 3; for (let y = 0; y < H; y += 14) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }} />
  </group>);
};

export const Tire: React.FC<{ p: V3; n?: number }> = ({ p, n = 3 }) => (
  <group position={p}>{Array.from({ length: n }, (_, i) => (<group key={i} position={[0, 0.2 + i * 0.4, 0]}><Cyl p={[0, 0, 0]} rt={0.62} h={0.38} color="#1b1b2a" /><Cyl p={[0, 0.02, 0]} rt={0.3} h={0.4} color="#6b7080" line={2} /></group>))}</group>
);

export const Wrench: React.FC<{ p: V3; rot?: V3; s?: number }> = ({ p, rot, s = 1 }) => (
  <group position={p} rotation={rot} scale={s}><Box p={[0, 0, 0]} s={[0.12, 0.7, 0.07]} color="#c8ccd8" line={2} /><Cyl p={[0, 0.4, 0]} rt={0.14} h={0.08} color="#c8ccd8" rot={[Math.PI / 2, 0, 0]} line={2} /><Box p={[0, 0.5, 0]} s={[0.1, 0.12, 0.09]} color="#6b7080" line={1} /></group>
);

/** peg-board wall of tools */
export const ToolBoard: React.FC<{ p: V3; s: [number, number] }> = ({ p, s }) => (
  <CanvasPlane p={p} s={s} px={[Math.round(s[0] * 90), Math.round(s[1] * 90)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#7a5a3a"; c.fillRect(0, 0, W, H); c.fillStyle = "rgba(0,0,0,.25)";
    for (let y = 12; y < H; y += 20) for (let x = 12; x < W; x += 20) { c.beginPath(); c.arc(x, y, 2, 0, 7); c.fill(); }
    const cols = ["#e5483f", "#ffc928", "#2f8cff", "#c8ccd8"]; c.lineWidth = 7; c.lineCap = "round";
    for (let i = 0; i < 9; i++) { const x = 30 + (i % 3) * (W - 60) / 2, y = 40 + Math.floor(i / 3) * (H - 80) / 2; c.strokeStyle = cols[i % 4]; c.beginPath(); c.moveTo(x, y - 24); c.lineTo(x, y + 24); c.stroke(); c.fillStyle = cols[i % 4]; c.beginPath(); c.arc(x, y - 28, 9, 0, 7); c.fill(); }
  }} />
);

export const Rain: React.FC<{ t: number; n?: number; area: [number, number, number]; top?: number }> = ({ t, n = 60, area, top = 8 }) => (
  <group>{Array.from({ length: n }, (_, i) => {
    const x = (((i * 7919) % 1000) / 1000 - 0.5) * area[0], z = (((i * 104729) % 1000) / 1000 - 0.5) * area[2] + area[1], y = top - ((t * 11 + (i * 1.7) % top) % top);
    return <Box key={i} p={[x + y * 0.08, y, z]} s={[0.03, 0.5, 0.03]} color="#bfe0ff" line={0} rot={[0, 0, 0.08]} />;
  })}</group>
);

/** expanding knock ring (k 0..1) */
export const KnockRing: React.FC<{ p: V3; k: number }> = ({ p, k }) => (k <= 0 || k >= 1 ? null : <Glow p={p} r={0.5 + k * 2.2} color="rgba(255,240,200,1)" o={0.7 * (1 - k)} />);
