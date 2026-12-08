// Reusable props (v10 / uang-yatim): api, uang, kotak donasi, tas. Daftar komponen: rules/ACTION-LIBRARY.md
import React from "react";
import { Box, Cyl, Ball } from "./toon";
import { Glow } from "./props";
import { Txt } from "./minimarket";
type V3 = [number, number, number];

/** api kartun (aman, tanpa gore). k = skala tumbuh 0..1, t = waktu (berkedip) */
export const Api: React.FC<{ p: V3; s?: number; t?: number; k?: number }> = ({ p, s = 1, t = 0, k = 1 }) => {
  const q = Math.max(k, 0.0001) * s;
  return (<group position={p} scale={[q, q, q]}>
    <Glow p={[0, 0.7, 0.15]} r={1.7} color="rgba(255,140,40,1)" o={0.55} />
    {([[0, 0.5, 0.55, "#ff7a1a"], [-0.34, 0.34, 0.38, "#ff9a2a"], [0.34, 0.32, 0.4, "#ffb52e"]] as [number, number, number, string][]).map(([x, y, r, c], i) => (
      <Ball key={i} p={[x, y + 0.05 * Math.sin(t * 9 + i * 2.1), 0]} r={r} s={[0.62, 1.35 + 0.14 * Math.sin(t * 11 + i), 0.3]} color={c} ink={0.03} />
    ))}
    <Ball p={[0, 0.3, 0.14]} r={0.26} s={[0.6, 1.2, 0.3]} color="#fff0a0" ink={0.02} />
  </group>);
};

/** tumpukan uang kertas (hijau, pita krem). n = jumlah lembar visual, h = tinggi paksa (opsional) */
export const Uang: React.FC<{ p: V3; n?: number; s?: number; h?: number; rot?: V3 }> = ({ p, n = 4, s = 1, h, rot }) => {
  const H = Math.max(h ?? 0.09 * n, 0.03);
  return (<group position={p} scale={s} rotation={rot}>
    <Box p={[0, H / 2, 0]} s={[1.0, H, 0.55]} color="#4da863" line={2} />
    <Box p={[0, H / 2, 0]} s={[0.26, H + 0.02, 0.57]} color="#f2e6b0" line={1} />
  </group>);
};

/** kotak donasi merah bertuliskan DONASI. glow 0..1 = berkilau */
export const Kotak: React.FC<{ p: V3; s?: number; glow?: number }> = ({ p, s = 1, glow = 0 }) => (
  <group position={p} scale={s}>
    <Box p={[0, 0.75, 0]} s={[1.1, 1.5, 0.8]} color="#e5483f" line={3} />
    <Box p={[0, 1.55, 0]} s={[1.22, 0.12, 0.92]} color="#b8322c" line={3} />
    <Box p={[0, 1.62, 0.1]} s={[0.6, 0.04, 0.08]} color="#0b0d1a" line={1} />
    <Txt p={[0, 0.8, 0.41]} s={[0.95, 0.36]} text="DONASI" bg="#ffffff" fg="#1b1b2a" fs={0.5} />
    {glow > 0 ? <Glow p={[0, 1.0, 0.5]} r={1.8} color="rgba(255,226,140,1)" o={0.5 * glow} /> : null}
  </group>
);

/** tas sekolah (merah) di lantai */
export const TasSekolah: React.FC<{ p: V3; s?: number; color?: string }> = ({ p, s = 1, color = "#c0463a" }) => (
  <group position={p} scale={s}>
    <Box p={[0, 0.5, 0]} s={[0.8, 1.0, 0.36]} color={color} line={3} />
    <Box p={[0, 0.78, 0.2]} s={[0.7, 0.4, 0.06]} color="#a23a30" line={2} />
    <Box p={[0, 0.36, 0.2]} s={[0.5, 0.3, 0.06]} color="#a23a30" line={2} />
  </group>
);

/** kantong belanja mewah (tanpa merek) */
export const Belanja: React.FC<{ p: V3; s?: number; color?: string }> = ({ p, s = 1, color = "#1b1b2a" }) => (
  <group position={p} scale={s}>
    <Box p={[0, 0.5, 0]} s={[0.8, 1.0, 0.4]} color={color} line={3} />
    <Box p={[0, 0.5, 0.21]} s={[0.4, 0.04, 0.02]} color="#f6c945" line={1} />
    <Cyl p={[-0.2, 1.08, 0]} rt={0.03} h={0.3} color="#f6c945" line={1} /><Cyl p={[0.2, 1.08, 0]} rt={0.03} h={0.3} color="#f6c945" line={1} />
  </group>
);
