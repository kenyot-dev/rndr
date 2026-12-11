// MENIPU TIMBANGAN — Part 6 "Bukti Tidak Bisa Dihapus". 12 shot, tiap shot 4,4-4,7 detik (kepadatan 3,5-4,5 dtk).
// Subtitle VO <Captions /> wajib. Tanpa teks pembuka. Mulut bicara HANYA di shot dialog (Rahmat membujuk/mengancam, Deni menolak). Tanpa mushaf.
// ATURAN TABRAKAN: tokoh tidak boleh menembus tembok/objek. Meja kasir toko x 0.9..4.3, kios x 9.7..13.1, keduanya z -1.9..-0.5; dinding sekat x=7 (z<4).
// Tokoh berdiri di sisi pelanggan (z >= 0.3) atau di balik meja (z <= -2.6) atau di luar jangkauan meja (x <= 0.2). Jarak antar tokoh >= 1.2.
// Prop lokal: Amplop, Bawah (bagian bawah timbangan, untuk tayangan ulang CCTV). Pengelola pasar = figuran (tokoh baru kecil, bukan tokoh utama).
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Scene, WALK, Captions } from "../Main";
import { Person, V3, facing, seg, lerp, clamp, Lights } from "../style/kit";
import { Cam } from "../style/extra";
import { shot, Hud } from "../style/shots";
import { CHAR } from "../style/characters";
import { talking, talkWin, Look } from "../style/puppet";
import { Box, Cyl } from "../style/toon";
import { Txt, Bill } from "../style/minimarket";
import { TokoRahmat, KiosHusein, Lorong, PonselDeni, LayarRekaman } from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "MenipuTimbangan6", durationInFrames: 1594 };
const WD = words as { start: number; end: number }[];
const H = 3.4;
const yawTo = (a: V3, b: V3) => facing(b[0] - a[0], b[2] - a[2]);

// pengelola pasar (figuran): kemeja putih rapi
const OFF: Record<string, Look> = {
  a: { skin: "#c99568", body: "#f1f3f6", sleeve: "#ffffff", trim: "#cfd5de", outfit: "shirt", shirt: "#f1f3f6", bottom: "slacks", pants: "#2b3350", shoe: "#2a2a34", hair: "short", hairColor: "#1b1410" },
  b: { skin: "#d6a070", body: "#e6eef6", sleeve: "#f5f9fd", trim: "#bcc9d8", outfit: "shirt", shirt: "#e6eef6", bottom: "slacks", pants: "#3a3550", shoe: "#2a2a34", hair: "grey", hairColor: "#9a9aa2" },
};

const route = (t: number, t0: number, t1: number, pts: V3[], y0?: number, y1?: number) => {
  const k = clamp((t - t0) / (t1 - t0)), lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[2] - pts[i][2])), tot = lens.reduce((a, b) => a + b, 0);
  let d = k * tot, i = 0; while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
  const a = pts[i], b = pts[i + 1], u = lens[i] ? d / lens[i] : 0, mv = k > 0 && k < 1;
  return { p: [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)] as V3, walk: k * tot * WALK, speed: mv ? 0.85 * Math.min(1, k / 0.06, (1 - k) / 0.06) : 0, yaw: mv ? facing(b[0] - a[0], b[2] - a[2]) : k >= 1 ? y1 : y0 };
};

// Warna dunia: material dunia tidak terpengaruh lampu -> lapisan multiply di atas adegan, di bawah subtitle.
// Sore jingga (0-34 dtk), siang normal, lalu hijau CCTV selama tayangan ulang rekaman (44.0-48.4).
const Tint: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const sore = t < 34 ? 0.42 : t < 34.6 ? lerp(0.42, 0, (t - 34) / 0.6) : 0;
  const hijau = t < 43.8 ? 0 : t < 44.2 ? lerp(0, 0.55, (t - 43.8) / 0.4) : t < 48.2 ? 0.55 : t < 48.6 ? lerp(0.55, 0, (t - 48.2) / 0.4) : 0;
  return (<>
    <AbsoluteFill style={{ background: "#ff9a5a", opacity: sore, mixBlendMode: "multiply", pointerEvents: "none" }} />
    <AbsoluteFill style={{ background: "#7fe0a0", opacity: hijau, mixBlendMode: "multiply", pointerEvents: "none" }} />
  </>);
};

const Amplop: React.FC<{ p: V3; s?: number; rot?: V3; open?: number }> = ({ p, s = 1, rot = [0, 0, 0], open = 0 }) => (
  <group position={p} scale={s} rotation={rot}>
    <Box p={[0, 0, 0]} s={[0.9, 0.08, 0.6]} color="#f1e2c0" line={3} />
    <Box p={[0, 0.045 + 0.1 * open, -0.12 - 0.2 * open]} s={[0.9, 0.02, 0.3]} color="#d9c392" line={2} rot={[-0.9 * open, 0, 0]} />
    {open < 0.1 ? <Box p={[0, 0.05, 0.2]} s={[0.25, 0.02, 0.1]} color="#c0483a" line={1} /> : null}
  </group>
);

// Bawah timbangan (tayangan ulang CCTV): pelat bawah dengan panel kalibrasi
const Bawah: React.FC<{ p: V3; s?: number; k?: number; rotY?: number }> = ({ p, s = 1, k = 1, rotY = 0 }) => {
  const ang = lerp(-0.9, 0.9, k);
  return (
    <group position={p} scale={s} rotation={[0, rotY, 0]}>
      <Box p={[0, 0.95, 0]} s={[1.6, 1.9, 0.22]} color="#c9ced8" line={4} />
      <Box p={[0.32, 1.0, 0.13]} s={[0.62, 0.62, 0.05]} color="#2b3350" line={3} />
      <Cyl p={[0.32, 0.92, 0.2]} rt={0.17} h={0.1} color="#e9edf5" line={3} rot={[Math.PI / 2, 0, 0]} />
      <Box p={[0.32 + 0.12 * Math.sin(ang), 0.92 + 0.12 * Math.cos(ang), 0.27]} s={[0.05, 0.14, 0.04]} color="#d83030" line={2} rot={[0, 0, -ang]} />
      <Box p={[-0.35, 1.25, 0.13]} s={[0.62, 0.48, 0.05]} color="#aab2c4" line={3} />
    </group>
  );
};

// ---------- posisi (tanpa tembus objek) ----------
const DENI6: V3 = [10.9, 0, 0.3]; // depan meja kios (meja z -1.9..-0.5 -> jarak 0.8)
const RAH6: V3 = [12.9, 0, 0.3];
const ENV: V3 = [12.0, 1.72, -0.3]; // amplop di meja kios, bagian kosong (timbangan kios di x 10.8)
const SC_TOKO: V3 = [2.0, 1.65, -1.2];
const SCREEN: V3 = [2.8, 2.95, -0.8];
const OFF_A: V3 = [1.6, 0, 0.9]; // pengelola pasar di sisi pelanggan toko
const OFF_B: V3 = [3.4, 0, 0.9];
const RAH_T: V3 = [0.0, 0, -0.9]; // Pak Rahmat di sisi kiri meja kasir toko (x+0.6 < 0.9)

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {/* 1 | 0.00-4.40 | crane turun: di depan meja kios, Pak Rahmat menggeser amplop ke arah Deni (menawarkan uang) */}
    <Scene first start={0} end={4.4} bg="#f2b27a">{({ t, f }) => {
      const m = seg(t, 1.6, 3.2, Easing.inOut(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.crane(0, 4.4, { x: 11.9, ly: 2.0, z: 10.0, dir: -1 })} />
        <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
        <Amplop p={[lerp(12.5, ENV[0], m), ENV[1] + 0.05, ENV[2]]} s={0.8} rot={[0, 0.25, 0]} />
        <Person p={RAH6} h={H} look={CHAR.rahmat} f={f} yaw={-0.5} pose={{ mood: "smile", arms: "chest", armL: [-0.22, lerp(0.5, 0.52, m)], armLK: 1 }} />
        <Person p={DENI6} h={H} look={CHAR.deniPegawai} f={f} yaw={0.6} pose={{ mood: "deadpan", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 2 | 4.40-8.80 | plunge: amplop terbuka memperlihatkan tumpukan uang yang cukup besar */}
    <Scene start={4.4} end={8.8} bg="#cfc7a8" trans="flash">{({ t }) => {
      const o = seg(t, 5.0, 6.2, Easing.out(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.plunge(4.4, 8.8, { x: ENV[0], y: ENV[1], z: ENV[2], h0: 7.0, h1: 3.8 })} />
        <Lights warm="#ffd4a0" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
        <Amplop p={[ENV[0], ENV[1] + 0.05, ENV[2]]} s={1.3} rot={[0, 0.25, 0]} open={o} />
        {[0, 1, 2, 3].map((i) => <Bill key={i} p={[ENV[0] - 0.05 + i * 0.06, ENV[1] + 0.12 + i * 0.07 * o, ENV[2] - 0.05 + i * 0.03]} s={0.5} rot={[-Math.PI / 2, 0, 0.12 * (i - 1.5)]} color={i % 2 ? "#d84a4a" : "#4a9ad8"} text="100.000" />)}
      </>);
    }}</Scene>

    {/* 3 | 8.80-13.20 | ots: Pak Rahmat membujuk Deni melupakan kejadian dan berhenti menyebarkan rekaman (Rahmat bicara) */}
    <Scene start={8.8} end={13.2} bg="#f2b27a" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.ots(8.8, 13.2, { fx: DENI6[0], fz: DENI6[2], tx: RAH6[0], tz: RAH6[2], back: 5.4, side: -2.4, y: 2.7, ly: 2.4 })} />
      <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Amplop p={[ENV[0], ENV[1] + 0.05, ENV[2]]} s={0.8} rot={[0, 0.25, 0]} />
      <Person p={DENI6} h={H} look={CHAR.deniPegawai} f={f} yaw={yawTo(DENI6, RAH6)} pose={{ mood: "worry", arms: "chest" }} />
      <Person p={RAH6} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(RAH6, DENI6)} pose={{ mood: "smile", arms: "chest", talk: talking(t, [talkWin(WD, 24, 37)]) }} />
    </>)}</Scene>

    {/* 4 | 13.20-17.60 | close: Deni mendengarkan, lalu menolak (Deni bicara) */}
    <Scene start={13.2} end={17.6} bg="#f2b27a" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(13.2, 17.6, { x: DENI6[0], ly: 2.7, z0: 6.0, z1: 4.5 })} />
      <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Person p={DENI6} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: t > 15.6 ? "angry" : "worry", arms: "chest", talk: talking(t, [talkWin(WD, 38, 40)]) }} />
    </>)}</Scene>

    {/* 5 | 17.60-22.00 | orbit: Deni menjelaskan bahwa uang tidak mengembalikan kerugian pelanggan; kedua tokoh berhadapan (Deni bicara) */}
    <Scene start={17.6} end={22.0} bg="#e9c690" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.orbit(17.6, 22.0, { cx: 11.9, cz: 0.3, r: 8.0, y: 2.4, ly: 1.9, a0: -0.45, a1: 0.45 })} />
      <Lights warm="#ffb878" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Amplop p={[ENV[0], ENV[1] + 0.05, ENV[2]]} s={0.8} rot={[0, 0.25, 0]} />
      <Person p={DENI6} h={H} look={CHAR.deniPegawai} f={f} yaw={yawTo(DENI6, RAH6)} pose={{ mood: "angry", arms: "chest", talk: talking(t, [talkWin(WD, 41, 55)]) }} />
      <Person p={RAH6} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(RAH6, DENI6)} pose={{ mood: "worry", arms: "chest" }} />
    </>)}</Scene>

    {/* 6 | 22.00-26.40 | low: Pak Rahmat semakin emosi (sudut rendah, dialog) */}
    <Scene start={22.0} end={26.4} bg="#f2b27a" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.low(22.0, 26.4, { x: RAH6[0], ly: 2.7, z: 6.0, dir: 1 })} impacts={[[24.0, 0.012]]} />
      <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Person p={RAH6} h={H} look={CHAR.rahmat} f={f} yaw={-0.4} pose={{ mood: "angry", arms: "chest", talk: talking(t, [talkWin(WD, 56, 59)]), squash: 0.06 * Math.sin(t * 9) }} />
    </>)}</Scene>

    {/* 7 | 26.40-30.80 | dutch: ia mengancam menuduh Deni mencuri uang toko; Deni terperanjat (Rahmat bicara) */}
    <Scene start={26.4} end={30.8} bg="#e1c9a0" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.dutch(26.4, 30.8, { x: 11.9, ly: 2.3, z0: 9.6, z1: 7.2, dir: -1 })} impacts={[[27.1, 0.01]]} />
      <Lights warm="#ffd4a0" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Person p={RAH6} h={H} look={CHAR.rahmat} f={f} yaw={-0.5} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(WD, 60, 71)]) }} />
      <Person p={DENI6} h={H} look={CHAR.deniPegawai} f={f} yaw={0.6} pose={{ mood: "shock", arms: "chest" }} />
    </>)}</Scene>

    {/* 8 | 30.80-35.20 | push: ponsel Deni menampilkan salinan (hijau) terkirim ke Pak Husein; bilah progres penuh */}
    <Scene start={30.8} end={35.2} bg="#f2b27a" trans="flash">{({ t, f }) => {
      const n = seg(t, 31.2, 33.4, Easing.inOut(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.push(30.8, 35.2, { x: 11.6, y: 2.3, ly: 2.2, z0: 7.6, z1: 5.0, drift: 0.2 })} />
        <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
        <Person p={DENI6} h={H} look={CHAR.deniPegawai} f={f} yaw={0.3} pose={{ mood: "relief", arms: "chest", armR: [0.28, 0.6], armRK: 1 }} />
        <PonselDeni p={[DENI6[0] - 0.05, 2.1, DENI6[2] + 0.9]} s={0.95} t={t * 3} rot={[0, -0.25, 0]} />
        <Box p={[DENI6[0] - 0.05 - 0.55 + 0.55 * n, 1.2, DENI6[2] + 1.15]} s={[1.1 * n + 0.02, 0.1, 0.1]} color="#4cd96f" line={2} />
        <Person p={RAH6} h={H} look={CHAR.rahmat} f={f} yaw={-0.5} pose={{ mood: t > 33.4 ? "shock" : "angry", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 9 | 35.20-39.60 | follow: keesokan harinya, dua pengelola pasar berjalan menuju toko Pak Rahmat */}
    <Scene start={35.2} end={39.6} bg="#8ed0ff" trans="zoom">{({ t, f }) => {
      const a = route(t, 35.3, 39.2, [[2.0, 0, 10.2], [2.0, 0, 5.6]], Math.PI, Math.PI), b = route(t, 35.3, 39.2, [[3.7, 0, 10.2], [3.7, 0, 5.6]], Math.PI, Math.PI);
      return (<>
        <Cam t={t} keys={shot.follow(35.2, 39.6, { x: 2.9, z0: 10.2, z1: 5.6, gap: 5.6, y: 2.4, ly: 2.0 })} />
        <Lights warm="#fff7e0" /><Lorong /><TokoRahmat t={t} />
        <Person p={a.p} h={H} look={OFF.a} f={f} yaw={Math.PI} pose={{ mood: "deadpan", walk: a.walk, speed: a.speed, arms: "down" }} />
        <Person p={b.p} h={H} look={OFF.b} f={f + 5} yaw={Math.PI} pose={{ mood: "deadpan", walk: b.walk + 1.2, speed: b.speed, arms: "down" }} />
      </>);
    }}</Scene>

    {/* 10 | 39.60-44.00 | rack: pengelola memeriksa timbangan (lampu merah, angka tidak sesuai) lalu meminta penjelasan; fokus bergeser ke Pak Rahmat */}
    <Scene start={39.6} end={44.0} bg="#d9cfae" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.rack(39.6, 44.0, { x0: 2.6, x1: 0.2, z: 8.6, y: 2.3, ly: 2.2 })} />
      <Lights /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} kg="1.11" flash={0.5 + 0.5 * Math.sin(t * 10)} />
      <Person p={OFF_A} h={H} look={OFF.a} f={f} yaw={-0.2} pose={{ mood: "suspicious", arms: "chest" }} />
      <Person p={OFF_B} h={H} look={OFF.b} f={f + 4} yaw={-0.4} pose={{ mood: "deadpan", arms: "point" }} />
      <Person p={RAH_T} h={H} look={CHAR.rahmat} f={f} yaw={0.5} pose={{ mood: "worry", arms: "chest", nerv: 0.4, sweat: seg(t, 41.0, 43.0) }} />
    </>)}</Scene>

    {/* 11 | 44.00-48.40 | close: tayangan ulang CCTV (hijau, REC): wajah Pak Rahmat terlihat jelas saat mengubah pengaturan timbangan */}
    <Scene start={44.0} end={48.4} bg="#0c1a14" trans="flash">{({ t, f }) => {
      const keys = shot.close(44.0, 48.4, { x: 0.0, ly: 2.7, z0: 6.0, z1: 4.4 });
      return (<>
        <Cam t={t} keys={keys} />
        <Lights warm="#bfffd0" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} withScale={false} />
        <Bawah p={[1.5, 1.65, -0.4]} s={0.9} k={seg(t, 45.0, 46.4, Easing.inOut(Easing.quad))} rotY={-0.6} />
        <Person p={[0.0, 0, 0]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "grin", arms: "chest", armR: [0.36, 0.55 + 0.03 * Math.sin(t * 10)], armRK: 1, lookX: 0.3 }} />
        <Hud t={t} keys={keys} nx={-0.62} ny={0.9}><Txt p={[0, 0, 0]} s={[1.2, 0.5]} text="REC" bg="#10151f" fg="#ff3b3b" fs={0.62} frame="#0b0d1a" /></Hud>
      </>);
    }}</Scene>

    {/* 12 | 48.40-akhir | pull: layar membeku pada wajah Pak Rahmat; kamera mundur, ia terdiam di antara pengelola pasar (penutup, ajakan part tujuh) */}
    <Scene start={48.4} end={53.2} bg="#d9cfae" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pull(48.4, 53.2, { x: 1.6, ly: 2.6, z0: 6.6, z1: 9.8, drift: 0.3, y: 2.6 })} />
      <Lights /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} withScale={false} />
      <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={300} tamper={1} />
      <Person p={OFF_A} h={H} look={OFF.a} f={f} yaw={0.5} pose={{ mood: "deadpan", arms: "chest" }} />
      <Person p={OFF_B} h={H} look={OFF.b} f={f + 4} yaw={-0.3} pose={{ mood: "suspicious", arms: "chest" }} />
      <Person p={RAH_T} h={H} look={CHAR.rahmat} f={f} yaw={0.4} pose={{ mood: "sad", arms: "down", hunch: 0.25 }} />
    </>)}</Scene>

    <Tint />
    <Captions />
  </AbsoluteFill>
);
void SC_TOKO;
