// Reusable props (v9 / makanan-ibu): meja makan & cucian. Daftar komponen: rules/ACTION-LIBRARY.md
import React from "react";
import { Box, Cyl, Ball } from "./toon";
import { Glow } from "./props";
type V3 = [number, number, number];
const fr = (x: number) => x - Math.floor(x);

/** piring nasi. rice 0..1 = sisa gundukan (0 = piring kosong), steam 0..1 = uap (butuh t), lauk = tempe + kerupuk */
export const Nasi: React.FC<{ p: V3; s?: number; rice?: number; steam?: number; t?: number; lauk?: boolean }> = ({ p, s = 1, rice = 1, steam = 0, t = 0, lauk }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0, 0]} rt={0.46} h={0.06} color="#ffffff" line={2} />
    <Cyl p={[0, 0.04, 0]} rt={0.33} h={0.04} color="#d9e2f2" line={1} />
    {rice > 0.03 ? <Ball p={[-0.04, 0.07 + 0.1 * rice, 0]} r={0.27} s={[1, 0.3 + 0.55 * rice, 1]} color="#fffaf0" ink={0.04} /> : null}
    {lauk && rice > 0.03 ? <><Box p={[0.26, 0.1, 0.08]} s={[0.2, 0.07, 0.14]} color="#b9793a" line={1} rot={[0, 0.4, 0]} /><Box p={[0.3, 0.17, -0.1]} s={[0.22, 0.03, 0.18]} color="#f3d37a" line={1} rot={[0.2, -0.3, 0.2]} /></> : null}
    {steam > 0 ? [0, 1, 2].map((i) => { const u = fr(t * 0.45 + i / 3); return <Glow key={i} p={[Math.sin(t * 2 + i * 2.1) * 0.07, 0.4 + u * 0.55, 0]} r={0.17} color="rgba(255,255,255,1)" o={0.4 * steam * (1 - u)} />; }) : null}
  </group>
);

/** gelas air putih. level 0..1 isi air */
export const Gelas: React.FC<{ p: V3; s?: number; level?: number; rot?: V3 }> = ({ p, s = 1, level = 0.7, rot }) => (
  <group position={p} scale={s} rotation={rot}>
    <Cyl p={[0, 0.26, 0]} rt={0.2} rb={0.16} h={0.52} color="#dff2ff" line={2} />
    {level > 0.02 ? <Cyl p={[0, 0.04 + 0.22 * level, 0]} rt={0.185 - 0.02 * (1 - level)} rb={0.16} h={0.44 * level} color="#8fd0ff" line={1} /> : null}
  </group>
);

/** ember cucian berbusa. foam 0..1 tinggi busa, t = waktu (busa bergoyang) */
export const Ember: React.FC<{ p: V3; s?: number; foam?: number; t?: number; color?: string }> = ({ p, s = 1, foam = 1, t = 0, color = "#2f7bd9" }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.45, 0]} rt={0.72} rb={0.56} h={0.9} color={color} line={3} />
    <Cyl p={[0, 0.9, 0]} rt={0.66} h={0.05} color="#bfe6ff" line={1} />
    {[[-0.3, 0.1, 0.3], [0.25, 0.14, 0.2], [0, 0.2, -0.2], [0.32, 0.08, -0.15], [-0.28, 0.12, -0.2], [0.02, 0.1, 0.38]].map(([x, y, z], i) => (
      <Ball key={i} p={[x, 0.95 + (y + 0.05 * Math.sin(t * 3 + i * 1.7)) * foam, z]} r={0.2 * (0.45 + 0.55 * foam)} color="#ffffff" ink={0.03} />
    ))}
  </group>
);

/** jemuran: dua tiang + tali + n baju tergantung (urutan muncul), t = waktu (ayun halus) */
export const Jemuran: React.FC<{ p: V3; w?: number; n?: number; t?: number; colors?: string[] }> = ({ p, w = 7, n = 6, t = 0, colors = ["#ffd23a", "#ff6a5a", "#7ec8ff", "#ffffff", "#7be0a0", "#c9a0ff", "#ffa94d"] }) => (
  <group position={p}>
    <Cyl p={[-w / 2, 1.7, 0]} rt={0.07} h={3.4} color="#8a6a4a" line={2} /><Cyl p={[w / 2, 1.7, 0]} rt={0.07} h={3.4} color="#8a6a4a" line={2} />
    <Box p={[0, 3.3, 0]} s={[w, 0.04, 0.04]} color="#d9d2c0" line={1} />
    {Array.from({ length: 7 }, (_, i) => {
      if (i >= n) return null;
      const x = -w / 2 + 0.7 + (i * (w - 1.4)) / 6, sw = 0.05 * Math.sin(t * 1.6 + i * 1.3), shirt = i % 2 === 0;
      return (<group key={i} position={[x, 3.3, 0]} rotation={[0, 0, sw]}>
        {shirt ? <><Box p={[0, -0.5, 0]} s={[0.62, 0.7, 0.05]} color={colors[i % colors.length]} line={2} /><Box p={[-0.42, -0.18, 0]} s={[0.26, 0.2, 0.05]} color={colors[i % colors.length]} line={2} /><Box p={[0.42, -0.18, 0]} s={[0.26, 0.2, 0.05]} color={colors[i % colors.length]} line={2} /></>
          : <><Box p={[-0.16, -0.62, 0]} s={[0.3, 1.0, 0.05]} color={colors[i % colors.length]} line={2} /><Box p={[0.16, -0.62, 0]} s={[0.3, 1.0, 0.05]} color={colors[i % colors.length]} line={2} /><Box p={[0, -0.18, 0]} s={[0.62, 0.2, 0.05]} color={colors[i % colors.length]} line={2} /></>}
      </group>);
    })}
  </group>
);

/** nasi bungkus (kertas cokelat + tali) — bisa dipegang lewat FaceGroup + hand() */
export const Bungkus: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot }) => (
  <group position={p} scale={s} rotation={rot}>
    <Box p={[0, 0.14, 0]} s={[0.5, 0.28, 0.4]} color="#c9a46a" line={2} />
    <Box p={[0, 0.3, 0]} s={[0.44, 0.04, 0.34]} color="#b88d52" line={1} />
    <Box p={[0, 0.15, 0.21]} s={[0.06, 0.3, 0.02]} color="#e2554a" line={1} />
  </group>
);
