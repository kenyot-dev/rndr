// v15 — prop sawah & akhirat untuk "Mencuri Sejengkal Tanah": Sawah (petak padi), Patok, Pematang, Gunung, Masjid, Rod (tali),
// LapisBumi (7 lempeng bumi), Timbangan, JamPasir, Nisan, BukuCatatan, Cangkul. Semua kode, tanpa aset.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane } from "./toon";
import { Extrude } from "./extra";
import type { V3 } from "./kit";

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** Petak sawah (tekstur kanvas): stage 0 = padi muda hijau, 1 = menguning. water = pantulan langit di lumpur. Diletakkan datar di tanah. */
export const Sawah: React.FC<{ p: V3; s: [number, number]; stage?: number; water?: string; seed?: number }> = ({ p, s, stage = 0.2, water = "#8fd0e8", seed = 1 }) => (
  <CanvasPlane p={[p[0], p[1] + 0.03, p[2]]} s={s} rot={[-Math.PI / 2, 0, 0]} px={[Math.round(s[0] * 40), Math.round(s[1] * 40)]} draw={(c, W, H) => {
    c.fillStyle = water; c.fillRect(0, 0, W, H);
    const rows = Math.max(4, Math.round(s[1] * 2.2)), cols = Math.max(4, Math.round(s[0] * 2.2));
    const g1 = [60 + stage * 150, 160 - stage * 20, 70 - stage * 20], g2 = [30 + stage * 190, 120 + stage * 30, 50 - stage * 10];
    for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
      const x = ((q + 0.5 + (rnd(r * 31 + q + seed) - 0.5) * 0.3) / cols) * W, y = ((r + 0.5) / rows) * H, k = rnd(r * 17 + q * 3 + seed);
      c.strokeStyle = `rgb(${(k > 0.5 ? g1 : g2).map(Math.round).join(",")})`; c.lineWidth = Math.max(2, W / cols / 7); c.lineCap = "round";
      for (const d of [-1, 0, 1]) { c.beginPath(); c.moveTo(x + d * 3, y + 6); c.lineTo(x + d * 6, y - 8 - k * 5 - stage * 3); c.stroke(); }
    }
  }} />
);

/** patok batas tanah: tiang kayu kecil, kepala dicat putih + pita merah. glow>0 = berpendar (adegan hadis). */
export const Patok: React.FC<{ p: V3; h?: number; lean?: number; glow?: number }> = ({ p, h = 1.3, lean = 0 }) => (
  <group position={p} rotation={[0, 0, lean]}>
    <Box p={[0, h / 2, 0]} s={[0.28, h, 0.28]} color="#8a5a32" line={3} />
    <Box p={[0, h + 0.03, 0]} s={[0.34, 0.22, 0.34]} color="#f4f1e6" line={3} />
    <Box p={[0, h * 0.62, 0]} s={[0.31, 0.14, 0.31]} color="#d8392f" line={2} />
  </group>
);

export const Pematang: React.FC<{ p: V3; w: number; d: number; color?: string }> = ({ p, w, d, color = "#9a7448" }) => <Box p={[p[0], p[1] + 0.07, p[2]]} s={[w, 0.16, d]} color={color} line={2} />;

/** gunung/bukit latar (segitiga lembut) */
export const Gunung: React.FC<{ p: V3; w: number; h: number; color: string }> = ({ p, w, h, color }) => (
  <Extrude pts={[[-w / 2, 0], [-w * 0.18, h * 0.82], [0, h], [w * 0.2, h * 0.78], [w / 2, 0]]} depth={0.6} color={color} p={p} line={3} />
);

export const Masjid: React.FC<{ p: V3; s?: number; wall?: string; dome?: string; lit?: number }> = ({ p, s = 1, wall = "#f2ead6", dome = "#2f8c6a", lit = 0 }) => (
  <group position={p} scale={s}>
    <Box p={[0, 1.0, 0]} s={[4.2, 2.0, 2.6]} color={wall} line={3} />
    <Ball p={[0, 2.35, 0]} r={1.15} color={dome} s={[1, 0.9, 1]} />
    <Cyl p={[0, 3.55, 0]} rt={0.05} rb={0.09} h={0.6} color="#e6c36a" line={2} />
    <Cyl p={[2.7, 2.0, 0]} rt={0.26} rb={0.32} h={4.0} color={wall} line={3} /><Cyl p={[2.7, 4.2, 0]} rt={0.05} rb={0.3} h={0.8} color={dome} line={3} />
    <Box p={[-0.9, 1.0, 1.32]} s={[0.9, 1.5, 0.1]} color={lit > 0 ? "#ffe08a" : "#6a8a7a"} line={2} /><Box p={[0.9, 1.0, 1.32]} s={[0.9, 1.5, 0.1]} color={lit > 0 ? "#ffe08a" : "#6a8a7a"} line={2} />
  </group>
);

/** batang/tali antara dua titik (bidang x-y) */
export const Rod: React.FC<{ a: V3; b: V3; r?: number; color?: string }> = ({ a, b, r = 0.04, color = "#6a4a2a" }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  return <Cyl p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} rt={r} h={L} color={color} line={2} rot={[0, 0, -Math.atan2(dx, dy)]} />;
};

export const LAPIS = ["#6a4a2a", "#8a6a3a", "#a98550", "#7a7a80", "#5a5a66", "#8a3a2a", "#2a2a36"]; // tanah, lempung, pasir, batu, batu gelap, magma, inti
/** tujuh lempeng bumi bertumpuk. n = berapa lempeng sudah muncul (float, 0..7); tiap lempeng membesar saat muncul. */
export const LapisBumi: React.FC<{ p: V3; n: number; w?: number; th?: number; numbers?: boolean }> = ({ p, n, w = 1.6, th = 0.3 }) => (
  <group position={p}>
    {LAPIS.map((col, i) => { const k = clamp01(n - i); return k <= 0.001 ? null : <Box key={i} p={[0, th * i + th / 2, 0]} s={[w * (1 - i * 0.02), th * k, w * 0.7]} color={col} line={3} />; })}
  </group>
);

/** timbangan: ang > 0 = sisi KANAN naik. left/right = isi piringan. */
export const Timbangan: React.FC<{ p: V3; ang: number; L?: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ p, ang, L = 2.0, left, right }) => {
  const ex = Math.cos(ang) * L, ey = Math.sin(ang) * L, top = 3.2, drop = 1.3;
  const lp: V3 = [-ex, top - ey, 0], rp: V3 = [ex, top + ey, 0];
  return (
    <group position={p}>
      <Cyl p={[0, 0.12, 0]} rt={0.9} rb={1.0} h={0.24} color="#6a4a2a" line={3} /><Cyl p={[0, top / 2, 0]} rt={0.1} rb={0.14} h={top} color="#c9a050" line={3} />
      <Box p={[0, top, 0]} s={[L * 2, 0.14, 0.16]} color="#e6c36a" line={3} rot={[0, 0, ang]} /><Ball p={[0, top, 0.02]} r={0.2} color="#b88418" />
      {([[lp, left], [rp, right]] as [V3, React.ReactNode][]).map(([e, ch], i) => (
        <group key={i}>
          <Rod a={e} b={[e[0] - 0.7, e[1] - drop, 0]} r={0.025} color="#444" /><Rod a={e} b={[e[0] + 0.7, e[1] - drop, 0]} r={0.025} color="#444" />
          <Cyl p={[e[0], e[1] - drop - 0.06, 0]} rt={0.85} rb={0.7} h={0.12} color="#e6c36a" line={3} />
          <group position={[e[0], e[1] - drop, 0]}>{ch}</group>
        </group>
      ))}
    </group>
  );
};

/** jam pasir: k 0..1 = pasir turun. */
export const JamPasir: React.FC<{ p: V3; k: number; s?: number }> = ({ p, k, s = 1 }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.08, 0]} rt={0.75} h={0.16} color="#7a4a2a" line={3} /><Cyl p={[0, 3.0, 0]} rt={0.75} h={0.16} color="#7a4a2a" line={3} />
    <Cyl p={[-0.65, 1.55, 0]} rt={0.05} h={2.9} color="#7a4a2a" line={2} /><Cyl p={[0.65, 1.55, 0]} rt={0.05} h={2.9} color="#7a4a2a" line={2} />
    <Cyl p={[0, 2.25, 0]} rt={0.6} rb={0.05} h={1.4} color="#cfeaff" line={2} /><Cyl p={[0, 0.85, 0]} rt={0.05} rb={0.6} h={1.4} color="#cfeaff" line={2} />
    {1 - k > 0.02 ? <Cyl p={[0, 1.55 + (1 - k) * 0.65, 0]} rt={0.05 + 0.55 * (1 - k)} rb={0.05} h={(1 - k) * 1.3} color="#e8b84a" line={0} /> : null}
    {k > 0.02 ? <Cyl p={[0, 0.16 + k * 0.4, 0]} rt={0.03} rb={Math.min(0.55, 0.2 + 0.5 * k)} h={k * 0.8} color="#e8b84a" line={0} /> : null}
    {k > 0.02 && k < 0.98 ? <Cyl p={[0, 1.2, 0]} rt={0.02} h={0.7} color="#e8b84a" line={0} /> : null}
  </group>
);

/** nisan kayu sederhana (kuburan kampung). peci = tersangkut di atasnya. */
export const Nisan: React.FC<{ p: V3; peci?: boolean }> = ({ p, peci }) => (
  <group position={p}>
    <Box p={[0, 0.06, 0]} s={[1.4, 0.12, 2.4]} color="#8a6a3a" line={2} />
    <Box p={[0, 0.7, -1.05]} s={[0.5, 1.3, 0.14]} color="#d9c9a0" line={3} /><Box p={[0, 1.4, -1.05]} s={[0.6, 0.18, 0.16]} color="#d9c9a0" line={3} />
    {peci ? <Cyl p={[0, 1.62, -1.05]} rt={0.2} rb={0.24} h={0.3} color="#1a1a24" line={2} /> : null}
  </group>
);

/** buku catatan terbuka: garis tulisan tangan (tidak terbaca) + sketsa dua petak + patok bertanda silang. */
export const BukuCatatan: React.FC<{ p: V3; rot?: V3; s?: number; face?: boolean }> = ({ p, rot, s = 1, face }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, -0.04]} s={[4.3, 2.8, 0.08]} color="#5a3a22" line={3} />
    <CanvasPlane p={[0, 0, 0.02]} s={[4.0, 2.55]} px={[640, 408]} face={face} draw={(c, W, H) => {
      c.fillStyle = "#f6ecd2"; c.fillRect(0, 0, W, H); c.fillStyle = "#c9a96a"; c.fillRect(W / 2 - 3, 0, 6, H);
      c.strokeStyle = "rgba(60,40,20,.8)"; c.lineWidth = 3.5; c.lineCap = "round";
      for (let l = 0; l < 9; l++) { c.beginPath(); let x = 28, y = 50 + l * 38; c.moveTo(x, y); const len = 120 + rnd(l * 9) * 130; while (x < 28 + len) { x += 12; c.lineTo(x, y + Math.sin(x * 0.7 + l) * 5); } c.stroke(); }
      c.strokeStyle = "rgba(40,30,20,.9)"; c.lineWidth = 4; c.strokeRect(360, 70, 110, 90); c.strokeRect(480, 70, 110, 90);
      c.setLineDash([8, 7]); c.beginPath(); c.moveTo(470, 60); c.lineTo(470, 170); c.stroke(); c.setLineDash([]);
      c.strokeStyle = "#c0392b"; c.lineWidth = 6; c.beginPath(); c.moveTo(438, 112); c.lineTo(458, 134); c.moveTo(458, 112); c.lineTo(438, 134); c.stroke();
      c.beginPath(); c.moveTo(500, 210); c.lineTo(468, 190); c.lineTo(478, 215); c.stroke();
      for (let l = 0; l < 4; l++) { c.strokeStyle = "rgba(60,40,20,.75)"; c.lineWidth = 3.5; c.beginPath(); let x = 360, y = 250 + l * 34; c.moveTo(x, y); const len = 100 + rnd(l * 5 + 3) * 140; while (x < 360 + len) { x += 12; c.lineTo(x, y + Math.sin(x * 0.6 + l) * 5); } c.stroke(); }
    }} />
  </group>
);

export const Cangkul: React.FC<{ p: V3; rot?: V3; s?: number }> = ({ p, rot, s = 1 }) => (
  <group position={p} rotation={rot} scale={s}>
    <Cyl p={[0, 1.2, 0]} rt={0.05} h={2.4} color="#8a5a32" line={2} /><Box p={[0.16, 0.12, 0]} s={[0.42, 0.34, 0.06]} color="#8a8f9a" line={2} rot={[0, 0, -0.5]} />
  </group>
);
