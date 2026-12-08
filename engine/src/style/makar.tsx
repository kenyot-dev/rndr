// makar.tsx — props baru untuk video "Makar" (v16). Semua kode, tanpa aset.
// Lup (kaca pembesar), Palu (palu hakim + alas), Berkas (map berkas, bisa ditumpuk), Karpet (karpet merah bergaris yang bisa "ditarik"),
// Lingkar (lingkaran spidol merah yang tergambar per k), Tangga (tangga naik ke kanan).
import React from "react";
import * as THREE from "three";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3 } from "./kit";
import { Txt } from "./minimarket";

/** Kaca pembesar. Origin = genggaman; kaca di +y lokal. rot untuk mengarahkan (mis. [0,0,-1.1] menghadap kanan). */
export const Lup: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot }) => (
  <group position={p} rotation={rot} scale={s}>
    <Cyl p={[0, 0.3, 0]} rt={0.06} h={0.6} color="#6a4a2a" line={2} />
    <mesh position={[0, 0.98, -0.03]}><torusGeometry args={[0.4, 0.1, 10, 28]} /><meshBasicMaterial color={INK} /></mesh>
    <mesh position={[0, 0.98, 0]}><torusGeometry args={[0.4, 0.06, 10, 28]} /><meshBasicMaterial color="#d9a521" /></mesh>
    <Ball p={[0, 0.98, -0.01]} r={0.36} color="#cfeaff" s={[1, 1, 0.06]} ink={0.02} />
  </group>
);

/** Palu hakim di atas alas. hit 0 = terangkat, 1 = menghantam alas. */
export const Palu: React.FC<{ p: V3; hit?: number; s?: number }> = ({ p, hit = 1, s = 1 }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.12, 0]} rt={0.55} rb={0.62} h={0.24} color="#6a3a1e" line={3} />
    <group position={[0.9, 0.5, 0]} rotation={[0, 0, -(1 - hit) * 1.0]}>
      <Cyl p={[-0.8, 0, 0]} rt={0.07} h={1.6} color="#8a5a32" line={2} rot={[0, 0, Math.PI / 2]} />
      <Cyl p={[-1.6, 0, 0]} rt={0.24} h={0.62} color="#5a2e18" line={3} rot={[Math.PI / 2, 0, 0]} />
    </group>
  </group>
);

/** Map berkas (manila) dengan label di tutup. n = jumlah map ditumpuk. */
export const Berkas: React.FC<{ p: V3; s?: number; rot?: V3; text?: string; n?: number; color?: string }> = ({ p, s = 1, rot, text = "", n = 1, color = "#e6c27a" }) => (
  <group position={p} rotation={rot} scale={s}>
    {Array.from({ length: Math.max(1, Math.round(n)) }, (_, i) => (
      <group key={i} position={[Math.sin(i * 2.3) * 0.05, i * 0.13, Math.cos(i * 1.9) * 0.04]} rotation={[0, Math.sin(i * 1.7) * 0.08, 0]}>
        <Box p={[0, 0.06, 0]} s={[1.3, 0.12, 1.7]} color={i % 2 ? "#d8b268" : color} line={3} />
        <Box p={[-0.35, 0.06, 0.9]} s={[0.5, 0.12, 0.12]} color="#c9a050" line={2} />
      </group>
    ))}
    {text ? <Txt p={[0, 0.13 * Math.max(1, Math.round(n)) + 0.02, 0.1]} rot={[-Math.PI / 2, 0, 0]} s={[1.1, 0.5]} text={text} bg="#fffaf0" fg="#b3122e" fs={0.5} /> : null}
  </group>
);

/** Karpet merah memanjang sepanjang z, garis emas melintang bergeser sebesar off (animasi "ditarik"). */
export const Karpet: React.FC<{ p: V3; w?: number; d?: number; off?: number; color?: string }> = ({ p, w = 2.8, d = 14, off = 0, color = "#b3122e" }) => {
  const step = 1.4, nBars = Math.ceil(d / step);
  return (
    <group position={p}>
      <Box p={[0, 0.03, 0]} s={[w, 0.06, d]} color={color} line={2} />
      <Box p={[-w / 2 + 0.1, 0.07, 0]} s={[0.12, 0.03, d]} color="#e6c36a" line={0} /><Box p={[w / 2 - 0.1, 0.07, 0]} s={[0.12, 0.03, d]} color="#e6c36a" line={0} />
      {Array.from({ length: nBars }, (_, i) => { const z = ((((i * step + off) % d) + d) % d) - d / 2; return <Box key={i} p={[0, 0.075, z]} s={[w - 0.5, 0.03, 0.14]} color="#e6c36a" line={0} />; })}
    </group>
  );
};

/** Lingkaran spidol merah yang tergambar mengikuti k (0..1) di atas bidang berukuran sama dengan Kalender (px 400x460). */
export const Lingkar: React.FC<{ p: V3; s: number; k: number; cy?: number; rx?: number; ry?: number }> = ({ p, s, k, cy = 280, rx = 175, ry = 135 }) => (
  <CanvasPlane p={p} s={[s, s * 1.15]} px={[400, 460]} draw={(c, W, H) => {
    c.clearRect(0, 0, W, H); if (k <= 0) return;
    c.strokeStyle = "#e5233a"; c.lineWidth = 16; c.lineCap = "round";
    c.beginPath(); c.ellipse(W / 2, cy, rx, ry, -0.08, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2.08 * Math.min(1, k)); c.stroke();
  }} />
);

/** Tangga naik ke kanan: n anak tangga, tiap anak tangga selebar dx, setinggi dy. Permukaan anak tangga ke-i berada di y = (i+1)*dy. */
export const Tangga: React.FC<{ p: V3; n: number; dx: number; dy: number; d?: number; color?: string; top?: string }> = ({ p, n, dx, dy, d = 3, color = "#9aa3bd", top = "#d9dff0" }) => (
  <group position={p}>
    {Array.from({ length: n }, (_, i) => <React.Fragment key={i}><Box p={[i * dx, ((i + 1) * dy) / 2 - 0.05, 0]} s={[dx, (i + 1) * dy, d]} color={color} line={3} /><Box p={[i * dx, (i + 1) * dy + 0.01, 0]} s={[dx * 0.98, 0.04, d * 0.98]} color={top} line={0} /></React.Fragment>)}
  </group>
);
void THREE;
