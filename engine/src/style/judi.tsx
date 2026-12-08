// judi.tsx — properti & dunia TETAP untuk seri "Suami Penjudi" (v17). Bentuk/warna/posisi tidak boleh berubah antar part (lihat SERI.md).
// WadahBeras, Ponsel (notifikasi judi generik, nominal disamarkan), Ranjang + Tidur (Pak Deni tertidur), Sofa tua, MejaKecil, LemariKayu,
// MejaMakan + Piring, RakPiring, Catatan (buku catatan belanja Bu Rina), AmplopSekolah (untuk part berikutnya), Konter dapur.
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, INK } from "./toon";
import { V3 } from "./kit";
import { Txt } from "./minimarket";

/** Wadah beras: kotak biru muda dengan jendela depan; level 0..1 = tinggi beras di jendela. Label BERAS. */
export const WadahBeras: React.FC<{ p: V3; s?: number; level?: number }> = ({ p, s = 1, level = 0.15 }) => {
  const H = 1.0, lv = Math.max(0.02, level) * H;
  return (
    <group position={p} scale={s}>
      <Box p={[0, 0.78, 0]} s={[1.2, 1.56, 0.95]} color="#7fb0cf" line={4} />
      <Box p={[0, 1.62, 0]} s={[1.28, 0.14, 1.02]} color="#4f87ad" line={3} />
      <Box p={[0, 0.8, 0.49]} s={[0.78, H + 0.08, 0.03]} color="#e8f3f8" line={2} />
      <Box p={[0, 0.8 - H / 2 + lv / 2, 0.51]} s={[0.74, lv, 0.03]} color="#f4ecd2" line={0} />
      <Txt p={[0, 1.35, 0.52]} s={[0.8, 0.24]} text="BERAS" bg="#ffffff" fg="#1a3550" fs={0.2} frame="#0b0d1a" />
    </group>
  );
};

const AM = ["Rp ••• •••", "Rp •• •••", "Rp • ••• •••", "Rp ••• •••", "Rp •• •••", "Rp ••• •••"], JAM = ["07.45", "10.15", "11.30", "13.40", "14.05", "15.20"];
/** Ponsel Pak Deni: bodi hitam + casing biru tua. on>0.5 = layar menyala. Mode banner (part 1): notif 0..1. Mode riwayat (part 2): list = jumlah baris muncul 0..6, times = jam di tiap baris, hi = indeks baris disorot merah. Nominal SELALU disamarkan. */
export const Ponsel: React.FC<{ p: V3; s?: number; rot?: V3; on?: number; notif?: number; pulse?: number; list?: number; times?: boolean; hi?: number }> = ({ p, s = 1, rot, on = 0, notif = 0, pulse = 0, list, times = false, hi = -1 }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, 0]} s={[1.0, 1.9, 0.12]} color="#1c2548" line={4} />
    <Box p={[0, 0.04, 0.07]} s={[0.86, 1.62, 0.03]} color={on > 0.5 ? "#141a36" : "#05060d"} line={2} />
    {on > 0.5 && list === undefined ? <>
      <Txt p={[0, 0.62, 0.1]} s={[0.76, 0.2]} text="SLOT ONLINE" bg="#2a1a4a" fg="#ffd23a" fs={0.5} />
      <group position={[0, 0.2, 0.1]} scale={[1, Math.max(notif, 0.0001), 1]}>
        <Txt p={[0, 0.0, 0]} s={[0.78, 0.36]} text="TRANSAKSI" bg="#e5233a" fg="#fff" fs={0.34} frame="#0b0d1a" />
        <Txt p={[0, -0.4, 0]} s={[0.78, 0.34]} text="Rp ••• •••" bg="#f6f6fa" fg="#1a1a24" fs={0.42} frame="#0b0d1a" />
      </group>
      <Ball p={[0, -0.5, 0.1]} r={0.1 + 0.03 * pulse} color="#ffd23a" s={[1, 1, 0.2]} ink={0.02} />
    </> : null}
    {on > 0.5 && list !== undefined ? <>
      <Txt p={[0, 0.62, 0.1]} s={[0.76, 0.2]} text="RIWAYAT" bg="#2a1a4a" fg="#ffd23a" fs={0.5} />
      {AM.map((a, i) => {
        const k = Math.max(0.0001, Math.min(1, list - i)), h = hi === i;
        return <group key={i} position={[0, 0.36 - i * 0.215, 0.1]} scale={[k, k * (h ? 1.12 : 1), 1]}>
          <Txt p={[0, 0, 0]} s={[0.78, 0.19]} text={(times ? JAM[i] + "  " : "") + a} bg={h ? "#e5233a" : i % 2 ? "#e9ecf5" : "#f6f6fa"} fg={h ? "#fff" : "#1a1a24"} fs={times ? 0.4 : 0.5} frame="#0b0d1a" />
        </group>;
      })}
    </> : null}
  </group>
);

/** Ranjang (dilihat dari depan, kepala di kiri): rangka kayu, kasur krem, bantal putih. Selimut ada di <Tidur>. */
export const Ranjang: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.45, 0]} s={[5.2, 0.5, 2.5]} color="#6a4a30" line={4} />
    <Box p={[0, 0.88, 0]} s={[5.0, 0.38, 2.3]} color="#e9e2d0" line={3} />
    <Box p={[-2.6, 1.5, 0]} s={[0.3, 2.1, 2.7]} color="#5a3c26" line={4} />
    <Box p={[-1.85, 1.2, 0]} s={[1.2, 0.3, 1.2]} color="#ffffff" line={3} />
  </group>
);
/** Pak Deni tertidur di <Ranjang p>: kepala + rambut + selimut biru. Posisi relatif ke p ranjang. breath = napas halus. */
export const Tidur: React.FC<{ p: V3; breath?: number }> = ({ p, breath = 0 }) => (
  <group position={p}>
    <Ball p={[-1.85, 1.62, 0.05]} r={0.46} color="#c78a5a" s={[1, 1, 0.9]} />
    <Ball p={[-1.9, 1.84, 0.03]} r={0.47} color="#16110f" s={[1, 0.62, 0.95]} ink={0.06} />
    <Box p={[-1.62, 1.68, 0.5]} s={[0.22, 0.04, 0.02]} color="#16110f" line={0} />
    <Box p={[0.35, 1.3 + 0.025 * breath, 0.05]} s={[3.5, 0.56, 2.4]} color="#4f78b4" line={4} />
    <Box p={[-1.28, 1.32 + 0.025 * breath, 0.05]} s={[0.4, 0.6, 2.46]} color="#8fb0dc" line={3} />
  </group>
);

/** Sofa tua: cokelat pudar, bantalan ada tambalan. Menghadap +z. */
export const Sofa: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.45, 0]} s={[4.4, 0.9, 1.5]} color="#8a5a3a" line={4} />
    <Box p={[0, 1.35, -0.55]} s={[4.4, 1.1, 0.4]} color="#7a4c30" line={4} />
    <Box p={[-2.25, 0.85, 0]} s={[0.4, 1.3, 1.5]} color="#6f4429" line={4} />
    <Box p={[2.25, 0.85, 0]} s={[0.4, 1.3, 1.5]} color="#6f4429" line={4} />
    <Box p={[-0.9, 1.0, 0.2]} s={[1.6, 0.2, 1.0]} color="#9a6a46" line={2} />
    <Box p={[0.9, 1.0, 0.2]} s={[1.6, 0.2, 1.0]} color="#9a6a46" line={2} />
    <Box p={[1.2, 1.02, 0.5]} s={[0.5, 0.2, 0.02]} color="#b98a52" line={2} />
  </group>
);
export const MejaKecil: React.FC<{ p: V3; w?: number }> = ({ p, w = 1.8 }) => (
  <group position={p}>
    <Box p={[0, 0.9, 0]} s={[w, 0.14, 1.1]} color="#8a5a30" line={3} />
    {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[a * (w / 2 - 0.1), 0.42, b * 0.42]} s={[0.12, 0.84, 0.12]} color="#6a4220" line={2} />))}
  </group>
);
export const LemariKayu: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1.7, 0]} s={[2.6, 3.4, 1.1]} color="#7a4a26" line={4} />
    <Box p={[-0.65, 1.7, 0.57]} s={[1.15, 3.0, 0.04]} color="#8a5630" line={2} />
    <Box p={[0.65, 1.7, 0.57]} s={[1.15, 3.0, 0.04]} color="#8a5630" line={2} />
    <Ball p={[-0.15, 1.7, 0.63]} r={0.07} color="#e6c36a" ink={0.02} /><Ball p={[0.15, 1.7, 0.63]} r={0.07} color="#e6c36a" ink={0.02} />
  </group>
);

export const Piring: React.FC<{ p: V3; s?: number; nasi?: number }> = ({ p, s = 1, nasi = 0 }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.04, 0]} rt={0.5} h={0.08} color="#f4f6fa" line={3} />
    <Cyl p={[0, 0.09, 0]} rt={0.34} h={0.03} color="#dfe6f2" line={0} />
    {nasi > 0 ? <Ball p={[0, 0.14, 0]} r={0.26 * nasi} color="#fffdf0" s={[1, 0.6, 1]} ink={0.05} /> : null}
  </group>
);
/** Meja makan kecil (empat kaki). Atas di y≈1.0. */
export const MejaMakan: React.FC<{ p: V3; w?: number }> = ({ p, w = 3.0 }) => (
  <group position={p}>
    <Box p={[0, 1.0, 0]} s={[w, 0.14, 1.5]} color="#c9a46a" line={4} />
    {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[a * (w / 2 - 0.12), 0.47, b * 0.58]} s={[0.14, 0.94, 0.14]} color="#9a7442" line={3} />))}
  </group>
);
/** Rak piring di dinding: sedikit piring (kebutuhan dapur menipis). */
export const RakPiring: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0, 0]} s={[2.4, 0.1, 0.5]} color="#9a7442" line={3} />
    <Box p={[0, 0.6, 0]} s={[2.4, 0.1, 0.5]} color="#9a7442" line={3} />
    {[-0.7, -0.35, 0.0].map((x, i) => <Cyl key={i} p={[x, 0.45, 0.05]} rt={0.3} h={0.06} color="#f4f6fa" line={2} rot={[Math.PI / 2, 0, 0]} />)}
    <Cyl p={[0.8, 0.14, 0]} rt={0.16} h={0.2} color="#e5483f" line={2} />
  </group>
);
/** Konter dapur: lemari bawah + permukaan. Atas di y=1.6. */
export const Konter: React.FC<{ p: V3; w?: number }> = ({ p, w = 3.2 }) => (
  <group position={p}>
    <Box p={[0, 0.78, 0]} s={[w, 1.56, 1.2]} color="#b9a27a" line={4} />
    <Box p={[0, 1.6, 0]} s={[w + 0.1, 0.1, 1.3]} color="#e6e1d2" line={3} />
    <Box p={[-w / 4, 0.75, 0.61]} s={[w / 2 - 0.1, 1.3, 0.03]} color="#a58e66" line={2} />
    <Box p={[w / 4, 0.75, 0.61]} s={[w / 2 - 0.1, 1.3, 0.03]} color="#a58e66" line={2} />
  </group>
);

/** Buku catatan belanja Bu Rina (sampul navy, halaman krem). Menghadap +z. k = centang muncul 0..1 (4 baris). */
export const Catatan: React.FC<{ p: V3; s?: number; rot?: V3; k?: number }> = ({ p, s = 1, rot, k = 1 }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, -0.06]} s={[2.4, 3.0, 0.1]} color="#24336a" line={4} />
    <CanvasPlane p={[0, 0, 0]} s={[2.2, 2.8]} px={[330, 420]} draw={(c, W, H) => {
      c.fillStyle = "#fbf3dc"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#c0463a"; c.fillRect(0, 62, W, 4);
      c.fillStyle = "#24336a"; c.font = "800 34px Poppins, Arial"; c.fillText("BELANJA", 22, 46);
      const rows = ["Beras", "Minyak", "Telur", "Listrik"];
      rows.forEach((r, i) => {
        const y = 120 + i * 74;
        c.strokeStyle = "rgba(60,80,140,.35)"; c.lineWidth = 2; c.beginPath(); c.moveTo(18, y + 16); c.lineTo(W - 18, y + 16); c.stroke();
        c.fillStyle = "#222"; c.font = "700 36px Poppins, Arial"; c.fillText(r, 24, y);
        const kk = Math.max(0, Math.min(1, k * rows.length - i));
        if (kk > 0) {
          c.strokeStyle = "#1fa85a"; c.lineWidth = 9; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath();
          const x0 = W - 92, y0 = y - 12;
          c.moveTo(x0, y0); c.lineTo(x0 + 22 * Math.min(1, kk * 2), y0 + 24 * Math.min(1, kk * 2));
          if (kk > 0.5) c.lineTo(x0 + 22 + 50 * (kk - 0.5) * 2, y0 + 24 - 62 * (kk - 0.5) * 2);
          c.stroke();
        }
      });
    }} />
  </group>
);

/** Amplop uang sekolah Dimas (putih, strip biru, label SEKOLAH) — dipakai part berikutnya. */
export const AmplopSekolah: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, 0]} s={[1.5, 1.0, 0.1]} color="#fafaf6" line={4} />
    <Box p={[0, 0.34, 0.07]} s={[1.5, 0.12, 0.02]} color="#2f66c9" line={0} />
    <Txt p={[0, -0.1, 0.08]} s={[1.0, 0.3]} text="SEKOLAH" bg="#2f66c9" fg="#fff" fs={0.2} frame="#0b0d1a" />
  </group>
);
void INK;

/** Tumpukan uang kertas (hijau). n = jumlah lembar (boleh pecahan -> dibulatkan ke bawah). */
export const TumpukUang: React.FC<{ p: V3; n: number; w?: number }> = ({ p, n, w = 1.3 }) => (
  <group position={p}>
    {Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => <Box key={i} p={[((i * 37) % 5 - 2) * 0.02, 0.07 + i * 0.15, ((i * 53) % 5 - 2) * 0.02]} s={[w, 0.12, w * 0.55]} color={i % 2 ? "#5fae7a" : "#6dbb88"} line={2} />)}
  </group>
);
/** Jendela kamar (pagi): bingkai cokelat, kaca biru muda, matahari. Menghadap +z. */
export const Jendela: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0, 0]} s={[2.8, 3.0, 0.12]} color="#7a5230" line={4} />
    <Box p={[0, 0, 0.07]} s={[2.4, 2.6, 0.04]} color="#bfe3ff" line={2} />
    <Ball p={[0.5, 0.5, 0.12]} r={0.4} color="#ffd23a" s={[1, 1, 0.2]} ink={0.04} />
    <Box p={[0, 0, 0.1]} s={[0.1, 2.6, 0.03]} color="#7a5230" line={0} /><Box p={[0, 0, 0.1]} s={[2.4, 0.1, 0.03]} color="#7a5230" line={0} />
  </group>
);

/** Pakaian terlipat Dimas (v18). kind "kaos" = kuning (kaos Dimas), "celana" = biru (jeans Dimas). */
export const Baju: React.FC<{ p: V3; s?: number; rot?: V3; kind?: "kaos" | "celana" }> = ({ p, s = 1, rot, kind = "kaos" }) => (
  <group position={p} rotation={rot} scale={s}>
    {kind === "kaos" ? <>
      <Box p={[0, 0, 0]} s={[0.9, 0.2, 0.7]} color="#f2c92e" line={3} />
      <Box p={[-0.5, 0.02, 0]} s={[0.22, 0.14, 0.5]} color="#d4a91a" line={2} /><Box p={[0.5, 0.02, 0]} s={[0.22, 0.14, 0.5]} color="#d4a91a" line={2} />
    </> : <>
      <Box p={[0, 0, 0]} s={[0.95, 0.22, 0.7]} color="#2f66c9" line={3} />
      <Box p={[0, 0.12, 0]} s={[0.95, 0.03, 0.06]} color="#1f4a96" line={0} />
    </>}
  </group>
);
/** Tas pakaian Dimas (v18): duffel merah bata, tali hitam, resleting krem. open 0..1 = tutup terbuka; fill = jumlah baju yang terlihat di dalam (0..3, boleh pecahan -> pop). Menghadap +z, dasar di y=0. */
export const TasPakaian: React.FC<{ p: V3; s?: number; open?: number; fill?: number }> = ({ p, s = 1, open = 1, fill = 0 }) => {
  const k = (i: number) => Math.max(0.0001, Math.min(1, fill - i));
  return (
    <group position={p} scale={s}>
      <Box p={[0, 0.5, 0]} s={[2.2, 1.0, 1.1]} color="#b8443a" line={4} />
      <Box p={[0, 0.62, 0.56]} s={[2.0, 0.07, 0.03]} color="#e8dcc0" line={0} />
      <Box p={[-0.78, 0.42, 0.57]} s={[0.12, 0.7, 0.03]} color="#2a1a18" line={0} /><Box p={[0.78, 0.42, 0.57]} s={[0.12, 0.7, 0.03]} color="#2a1a18" line={0} />
      <group position={[0, 1.0, -0.5]} rotation={[-open * 1.1, 0, 0]}><Box p={[0, 0.0, 0.5]} s={[2.2, 0.1, 1.1]} color="#a33a31" line={3} /></group>
      <group position={[0, 1.02, 0]}>
        <group scale={k(0)}><Baju p={[-0.35, 0.02, 0.1]} kind="kaos" s={0.95} rot={[0, 0.2, 0]} /></group>
        <group scale={k(1)}><Baju p={[0.3, 0.1, -0.05]} kind="celana" s={0.95} rot={[0, -0.15, 0]} /></group>
        <group scale={k(2)}><Baju p={[-0.1, 0.22, 0.12]} kind="kaos" s={0.8} rot={[0, 0.5, 0]} /></group>
      </group>
      <Box p={[-0.5, 1.2, 0.35]} s={[0.08, 0.3, 0.08]} color="#2a1a18" line={1} /><Box p={[0.5, 1.2, 0.35]} s={[0.08, 0.3, 0.08]} color="#2a1a18" line={1} />
      <Box p={[0, 1.37, 0.35]} s={[1.08, 0.08, 0.1]} color="#2a1a18" line={1} />
    </group>
  );
};

/** Surat Bu Rina (v20): kertas krem bergaris tulisan tangan; k = tulisan muncul 0..1 (garis demi garis). Menghadap +z. */
export const Surat: React.FC<{ p: V3; s?: number; rot?: V3; k?: number }> = ({ p, s = 1, rot, k = 1 }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, -0.05]} s={[1.6, 2.1, 0.07]} color="#e3d9c0" line={3} />
    <CanvasPlane p={[0, 0, 0]} s={[1.5, 2.0]} px={[300, 400]} draw={(c, W, H) => {
      c.fillStyle = "#fffdf3"; c.fillRect(0, 0, W, H); c.strokeStyle = "#4a4a5c"; c.lineWidth = 7; c.lineCap = "round";
      const n = 7; for (let i = 0; i < n; i++) { const y = 60 + i * 46, kk = Math.max(0, Math.min(1, k * n - i)); if (kk <= 0) continue; c.beginPath(); c.moveTo(36, y); c.lineTo(36 + (W - 72) * (i === n - 1 ? 0.45 : 1 - 0.07 * (i % 3)) * kk, y); c.stroke(); }
    }} />
  </group>
);
