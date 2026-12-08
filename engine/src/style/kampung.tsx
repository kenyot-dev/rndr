// Reusable props (v12): hati retak, pagar, bola pahala, pecahan. Daftar komponen: rules/ACTION-LIBRARY.md
import React from "react";
import { Box, Ball } from "./toon";
import { Glow } from "./props";
type V3 = [number, number, number];

/** hati merah kartun. crack 0..1 = retakan zig-zag membesar, k = skala/denyut */
export const HatiRetak: React.FC<{ p: V3; s?: number; crack?: number; k?: number; color?: string }> = ({ p, s = 1, crack = 0, k = 1, color = "#e5483f" }) => {
  const q = Math.max(k, 0.0001) * s;
  return (<group position={p} scale={[q, q, q]}>
    <Ball p={[-0.33, 0.3, 0]} r={0.44} color={color} /><Ball p={[0.33, 0.3, 0]} r={0.44} color={color} />
    <Box p={[0, -0.02, 0]} s={[0.78, 0.78, 0.7]} rot={[0, 0, Math.PI / 4]} color={color} />
    {crack > 0 ? <group position={[0, 0.1, 0.48]}>
      <Box p={[0.02, 0.38 * crack, 0]} s={[0.07, 0.34 * crack, 0.06]} rot={[0, 0, 0.35]} color="#1b1b2a" line={1} />
      <Box p={[-0.06, 0.1 * crack, 0]} s={[0.07, 0.34 * crack, 0.06]} rot={[0, 0, -0.45]} color="#1b1b2a" line={1} />
      <Box p={[0.05, -0.2 * crack, 0]} s={[0.07, 0.4 * crack, 0.06]} rot={[0, 0, 0.3]} color="#1b1b2a" line={1} />
    </group> : null}
    <Glow p={[0, 0.2, 0.3]} r={1.5} color="rgba(255,90,90,1)" o={0.3} />
  </group>);
};

/** pagar kayu rendah (tokoh berdiri di belakangnya) */
export const Pagar: React.FC<{ p: V3; w?: number; h?: number; color?: string }> = ({ p, w = 4, h = 1.1, color = "#a9764a" }) => (
  <group position={p}>
    {Array.from({ length: Math.max(2, Math.round(w / 0.55)) }, (_, i) => <Box key={i} p={[-w / 2 + (i * w) / (Math.max(2, Math.round(w / 0.55)) - 1), h / 2, 0]} s={[0.22, h, 0.12]} color={color} line={2} />)}
    <Box p={[0, h * 0.78, 0.08]} s={[w + 0.2, 0.14, 0.1]} color="#8a5a32" line={2} /><Box p={[0, h * 0.3, 0.08]} s={[w + 0.2, 0.14, 0.1]} color="#8a5a32" line={2} />
  </group>
);

/** bola cahaya emas = pahala. t = waktu (berkedip) */
export const OrbPahala: React.FC<{ p: V3; s?: number; t?: number }> = ({ p, s = 1, t = 0 }) => (
  <group position={p} scale={s * (1 + 0.08 * Math.sin(t * 8 + p[0] * 3))}>
    <Ball p={[0, 0, 0]} r={0.2} color="#ffd23a" ink={0.03} /><Glow p={[0, 0, 0.1]} r={0.85} color="rgba(255,210,70,1)" o={0.55} />
  </group>
);

/** pecahan kaca/bingkai (kepingan tipis) */
export const Pecahan: React.FC<{ p: V3; rot?: V3; s?: number; color?: string }> = ({ p, rot, s = 1, color = "#cfe3ff" }) => (
  <group position={p} rotation={rot} scale={s}><Box p={[0, 0, 0]} s={[0.34, 0.2, 0.03]} color={color} line={2} /></group>
);
