// KAMERA DRONE (v10): orbit + naik/turun mengelilingi target, dengan bank (roll) halus, dibangun di atas <Cam> (extra.tsx).
// Pakai HANYA bila adegan cocok: establishing shot lokasi/gedung baru, kendaraan datang/pergi, perjalanan, skala (tokoh kecil di dunia besar),
// pembuka/penutup. Jangan dipakai untuk dialog/ekspresi dekat. Tokoh = billboard tegak: jaga pitch <= ~45 derajat (h <= r) agar tokoh tidak gepeng.
// Pakai: <Drone t={t} t0={7.6} t1={13.3} center={[0,2,0]} r={[17,9]} h={[12,2.6]} a={[0.9,0]} fov={[60,54]} />
// a = sudut orbit (rad; 0 = kamera di +z menghadap -z), r = jarak horizontal, h = ketinggian kamera absolut. Ujung (a=0, h~2.6) = posisi kamera biasa,
// jadi drone bisa "mendarat" mulus ke shot normal. Untuk gabungan: droneKeys(...) mengembalikan Key[] yang bisa disambung dengan Key[] biasa.
import React from "react";
import { Cam, Key } from "./extra";
import { Box, Cyl, Ball } from "./toon";
type V3 = [number, number, number];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (x: number) => x * x * (3 - 2 * x);
export type DroneOpts = { t0: number; t1: number; center: V3; look?: V3; r: [number, number]; h: [number, number]; a: [number, number]; fov?: [number, number]; bank?: number; ease?: (x: number) => number; n?: number };
export const droneKeys = (o: DroneOpts): Key[] => {
  const n = o.n ?? 10, e = o.ease ?? smooth, fov = o.fov ?? [60, 56];
  return Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n, k = e(u), a = lerp(o.a[0], o.a[1], k);
    return {
      t: lerp(o.t0, o.t1, u), fov: lerp(fov[0], fov[1], k), look: o.look ?? o.center,
      pos: [o.center[0] + lerp(o.r[0], o.r[1], k) * Math.sin(a), lerp(o.h[0], o.h[1], k), o.center[2] + lerp(o.r[0], o.r[1], k) * Math.cos(a)] as V3,
      roll: (o.bank ?? 0.05) * Math.sin(u * Math.PI) * Math.sign(o.a[1] - o.a[0] || 1),
    };
  });
};
export const Drone: React.FC<DroneOpts & { t: number }> = ({ t, ...o }) => <Cam t={t} keys={droneKeys(o)} />;

// pelengkap dunia luas untuk shot drone
export const Pohon: React.FC<{ p: V3; s?: number; color?: string }> = ({ p, s = 1, color = "#3fae5a" }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.9, 0]} rt={0.18} rb={0.24} h={1.8} color="#7a5232" line={2} />
    <Ball p={[0, 2.3, 0]} r={1.0} color={color} /><Ball p={[-0.55, 1.9, 0.2]} r={0.7} color={color} /><Ball p={[0.55, 1.95, -0.1]} r={0.75} color={color} />
  </group>
);
export const Jalan: React.FC<{ p: V3; w?: number; d?: number }> = ({ p, w = 24, d = 3.2 }) => (
  <group position={p}>
    <Box p={[0, 0.02, 0]} s={[w, 0.04, d]} color="#4a4f5e" line={2} />
    {Array.from({ length: Math.floor(w / 2.4) }, (_, i) => <Box key={i} p={[-w / 2 + 1.2 + i * 2.4, 0.05, 0]} s={[1.2, 0.02, 0.12]} color="#f4f0d0" line={1} />)}
  </group>
);
