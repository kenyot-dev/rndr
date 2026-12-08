// Reusable props (v13) — dunia kampung + ruang untuk cerita gosip/fitnah. Daftar komponen: rules/ACTION-LIBRARY.md.
// Semua teks di dunia 3D memakai Txt (Poppins ExtraBold) dari minimarket.tsx.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3 } from "./kit";
import { Glow } from "./props";
import { Extrude } from "./extra";
import { Txt } from "./minimarket";

/** langit gradien lebar (tanpa bintang). Taruh jauh di belakang (z ~ -30). */
export const SkyGrad: React.FC<{ p?: V3; s?: [number, number]; top: string; bottom: string }> = ({ p = [0, 12, -32], s = [90, 50], top, bottom }) => (
  <CanvasPlane p={p} s={s} px={[8, 128]} draw={(c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H); }} />
);

/** rumah kampung sederhana: badan + atap pelana + pintu + jendela bercahaya. face = menghadap +z. */
export const Rumah: React.FC<{ p: V3; w?: number; h?: number; wall?: string; roof?: string; door?: string; lit?: number }> = ({ p, w = 5, h = 3.2, wall = "#f1e2c0", roof = "#c0492f", door = "#7a4a2a", lit = 1 }) => (
  <group position={p}>
    <Box p={[0, h / 2, 0]} s={[w, h, 3]} color={wall} />
    <Extrude pts={[[-w / 2 - 0.3, 0], [w / 2 + 0.3, 0], [0, 1.6]]} depth={3.4} color={roof} p={[0, h, 0]} line={3} />
    <Box p={[-w * 0.22, 1.05, 1.52]} s={[1.1, 2.1, 0.1]} color={door} line={3} />
    <Box p={[w * 0.22, 1.9, 1.52]} s={[1.3, 1.1, 0.1]} color={lit > 0 ? "#ffe08a" : "#5a6a8a"} line={3} />
    <Box p={[w * 0.22, 1.9, 1.6]} s={[0.08, 1.1, 0.04]} color={INK} line={0} /><Box p={[w * 0.22, 1.9, 1.6]} s={[1.3, 0.08, 0.04]} color={INK} line={0} />
    {lit > 0 ? <Glow p={[w * 0.22, 1.9, 2.0]} r={1.5} color="rgba(255,220,120,1)" o={0.35 * lit} /> : null}
  </group>
);

/** pohon kampung (batang + tajuk bulat) */
export const PohonK: React.FC<{ p: V3; s?: number; color?: string }> = ({ p, s = 1, color = "#3fae5a" }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 1.2, 0]} rt={0.2} rb={0.3} h={2.4} color="#7a5232" line={2} />
    <Ball p={[0, 3.0, 0]} r={1.3} color={color} /><Ball p={[-0.8, 2.5, 0.2]} r={0.9} color={color} /><Ball p={[0.8, 2.6, -0.1]} r={1.0} color={color} />
  </group>
);

/** latar kampung siap pakai (tanah, jalan tanah, deret rumah, pohon, pagar). Atur warna per adegan. */
export const KampungBG: React.FC<{ sky: [string, string]; grass: string; wall?: string; roofs?: string[]; tint?: string; zRow?: number; lit?: number }> = ({ sky, grass, wall = "#f1e2c0", roofs = ["#c0492f", "#2f6fb0", "#7a5a8a"], zRow = -9, lit = 1 }) => (
  <group>
    <SkyGrad top={sky[0]} bottom={sky[1]} />
    <Box p={[0, -0.1, -6]} s={[70, 0.2, 40]} color={grass} line={0} />
    <Box p={[0, 0.02, 0.5]} s={[70, 0.06, 3.4]} color="#c9a46e" line={0} />
    {[-14, -6.5, 1, 8.5, 16].map((x, i) => <Rumah key={i} p={[x, 0, zRow - (i % 2) * 2]} w={4.6 + (i % 3) * 0.6} wall={i % 2 ? "#e8d6a8" : wall} roof={roofs[i % roofs.length]} lit={lit} />)}
    {[-9.5, -3, 4.5, 12].map((x, i) => <PohonK key={i} p={[x, 0, zRow + 1.6]} s={1 + (i % 2) * 0.25} color={i % 2 ? "#3fae5a" : "#2f9a4e"} />)}
    {[-5, 5].map((x, i) => <Box key={"b" + i} p={[x, 0.45, zRow + 4.5]} s={[3.4, 0.9, 0.2]} color="#a9764a" line={2} />)}
  </group>
);

/** dinding + lantai ruang tamu hangat. Pintu opsional. */
export const RuangTamu: React.FC<{ wall: string; floor: string; trim?: string }> = ({ wall, floor, trim = "#5a2e18" }) => (
  <group>
    <Box p={[0, -0.1, -2]} s={[30, 0.2, 24]} color={floor} line={0} />
    <Box p={[0, 4.5, -7]} s={[30, 9, 0.3]} color={wall} line={0} />
    <Box p={[0, 0.3, -6.8]} s={[30, 0.6, 0.2]} color={trim} line={2} />
    <Box p={[-9, 4.5, -2]} s={[0.3, 9, 24]} color={wall} line={0} />
  </group>
);

/** gelembung gosip: awan teks kecil yang melayang (k = skala, t = detik untuk goyang) */
export const Gosip: React.FC<{ p: V3; k?: number; t?: number; text?: string }> = ({ p, k = 1, t = 0, text = "…" }) => (
  <group position={[p[0], p[1] + Math.sin(t * 3 + p[0]) * 0.06, p[2]]} scale={Math.max(k, 0.0001)}>
    <Ball p={[0, 0, 0]} r={0.62} color="#fff" s={[1.5, 1, 0.3]} /><Ball p={[-0.55, 0.2, 0]} r={0.36} color="#fff" s={[1, 1, 0.3]} /><Ball p={[0.6, 0.18, 0]} r={0.38} color="#fff" s={[1, 1, 0.3]} />
    <Ball p={[-0.5, -0.7, 0]} r={0.1} color="#fff" s={[1, 1, 0.5]} />
    <Txt p={[0, 0, 0.2]} s={[1.3, 0.6]} text={text} fg="#1b1b2a" fs={0.8} />
  </group>
);

/** pita gosip berantai (bola-bola kecil) yang tumbuh dari titik asal ke luar: k 0..1 */
export const Riak: React.FC<{ p: V3; k: number; color?: string }> = ({ p, k, color = "rgba(255,120,120,1)" }) => (k <= 0 ? null : <Glow p={p} r={0.5 + k * 9} color={color} o={0.6 * (1 - k * 0.7)} />);

/** rak mushaf + Al-Qur'an tertutup di atas meja rendah (abstrak: tanpa teks Arab) */
export const MejaRendah: React.FC<{ p: V3; w?: number; top?: string }> = ({ p, w = 5, top = "#8a5a32" }) => (
  <group position={p}>
    <Box p={[0, 0.7, 0]} s={[w, 0.18, 2.4]} color={top} line={3} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <Box key={i} p={[a * (w / 2 - 0.2), 0.34, b * 0.95]} s={[0.2, 0.7, 0.2]} color="#6a3f20" line={2} />)}
  </group>
);

/** kain batik/taplak berpola abstrak di atas meja */
export const Taplak: React.FC<{ p: V3; s?: [number, number]; a?: string; b?: string }> = ({ p, s = [4.4, 2.0], a = "#0f5a44", b = "#e6c36a" }) => (
  <CanvasPlane p={p} rot={[-Math.PI / 2, 0, 0]} s={s} px={[Math.round(s[0] * 100), Math.round(s[1] * 100)]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = a; c.fillRect(0, 0, W, H); c.strokeStyle = b; c.lineWidth = 5; c.strokeRect(10, 10, W - 20, H - 20);
    c.fillStyle = b; for (let x = 36; x < W - 20; x += 44) for (let y = 36; y < H - 20; y += 44) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
  }} />
);

/** kalender sobek sederhana (Poppins ExtraBold): header + angka besar. */
export const Kalender: React.FC<{ p: V3; head: string; day: string; s?: number; rot?: V3 }> = ({ p, head, day, s = 1.8, rot }) => (
  <CanvasPlane p={p} s={[s, s * 1.15]} rot={rot} px={[400, 460]} frame={INK} draw={(c, W, H) => {
    c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#e23b3b"; c.fillRect(0, 0, W, 120);
    c.fillStyle = "#fff"; c.font = "800 70px Poppins, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(head, W / 2, 62);
    c.fillStyle = INK; c.font = "800 230px Poppins, Arial"; c.fillText(day, W / 2, 280);
  }} />
);

/** langit malam di jendela: gradien + bintang kecil berkelip (resolusi tinggi). */
export const LangitMalam: React.FC<{ p: V3; s: [number, number]; t: number }> = ({ p, s, t }) => (
  <CanvasPlane p={p} s={s} px={[Math.round(s[0] * 100), Math.round(s[1] * 100)]} frame="#e6c36a" draw={(c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0a0f2e"); g.addColorStop(1, "#2a3a7a"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { const x = ((i * 7919) % 1000) / 1000 * W, y = ((i * 104729) % 1000) / 1000 * H * 0.9, tw = 0.5 + 0.5 * Math.sin(t * 2.5 + i); c.fillStyle = `rgba(255,255,240,${0.4 + 0.6 * tw})`; c.beginPath(); c.arc(x, y, 1.2 + (i % 3) * 0.6, 0, 7); c.fill(); }
    c.strokeStyle = "#e6c36a"; c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke();
  }} />
);
