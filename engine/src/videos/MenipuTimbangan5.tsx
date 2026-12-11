// MENIPU TIMBANGAN — Part 5 "Bukti Mulai Dikumpulkan". 12 shot, tiap shot ±4,3 detik (kepadatan 3,5-4,5 dtk).
// Subtitle VO <Captions /> wajib. Tanpa teks pembuka. Mulut bicara HANYA di shot dialog (Husein meminta/menyarankan, Rahmat menyuruh hapus, Deni menolak). Tanpa mushaf.
// Tokoh/lokasi/props terkunci (SERI.md). Prop lokal: Amplop, Kertas. Bu Siti hadir sebagai pelanggan yang bersedia memberi keterangan (tokoh utama, tampilan terkunci).
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Scene, WALK, Captions } from "../Main";
import { Person, V3, facing, seg, lerp, clamp, Lights } from "../style/kit";
import { Cam } from "../style/extra";
import { shot } from "../style/shots";
import { CHAR } from "../style/characters";
import { talking, talkWin } from "../style/puppet";
import { Box } from "../style/toon";
import { TokoRahmat, KiosHusein, Lorong, AnakTimbangan, BerasKemasan, PonselDeni } from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "MenipuTimbangan5", durationInFrames: 1546 };
const WD = words as { start: number; end: number }[];
const H = 3.4;
const yawTo = (a: V3, b: V3) => facing(b[0] - a[0], b[2] - a[2]);

const route = (t: number, t0: number, t1: number, pts: V3[], y0?: number, y1?: number) => {
  const k = clamp((t - t0) / (t1 - t0)), lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[2] - pts[i][2])), tot = lens.reduce((a, b) => a + b, 0);
  let d = k * tot, i = 0; while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
  const a = pts[i], b = pts[i + 1], u = lens[i] ? d / lens[i] : 0, mv = k > 0 && k < 1;
  return { p: [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)] as V3, walk: k * tot * WALK, speed: mv ? 0.85 * Math.min(1, k / 0.06, (1 - k) / 0.06) : 0, yaw: mv ? facing(b[0] - a[0], b[2] - a[2]) : k >= 1 ? y1 : y0 };
};

// Sore: material dunia tidak terpengaruh lampu -> lapisan multiply jingga (di atas adegan, di bawah subtitle)
const Tint: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return <AbsoluteFill style={{ background: "#ff9a5a", opacity: lerp(0.36, 0.44, clamp(t / 52)), mixBlendMode: "multiply", pointerEvents: "none" }} />;
};

const Flat: React.FC<{ p: V3; s?: number; kg: string }> = ({ p, s = 0.65, kg }) => <BerasKemasan p={[p[0], p[1] + 0.11, p[2] + 0.12 + 0.5 * s]} s={s} kg={kg} rot={[-Math.PI / 2, 0, 0]} />;
const Amplop: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot = [0, 0, 0] }) => (
  <group position={p} scale={s} rotation={rot}>
    <Box p={[0, 0, 0]} s={[0.9, 0.08, 0.6]} color="#f1e2c0" line={3} />
    <Box p={[0, 0.045, -0.12]} s={[0.9, 0.02, 0.3]} color="#d9c392" line={2} />
    <Box p={[0, 0.05, 0.2]} s={[0.25, 0.02, 0.1]} color="#c0483a" line={1} />
  </group>
);
const Kertas: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot = [0, 0, 0] }) => (
  <group position={p} scale={s} rotation={rot}>
    <Box p={[0, 0, 0]} s={[0.55, 0.03, 0.75]} color="#fbfbf4" line={2} />
    {[-0.2, -0.05, 0.1, 0.25].map((z, i) => <Box key={i} p={[0, 0.02, z]} s={[0.4, 0.005, 0.03]} color="#6b7388" line={0} />)}
  </group>
);

const RAH_C: V3 = [0.1, 0, -1.3];
const HU: V3 = [11.8, 0, -2.6]; // Pak Husein di BALIK kasir kios (meja z -1.9..-0.5; tidak menembus meja)
const R_K: V3 = [7.9, 0, 1.2]; // Pak Rahmat di sisi kios (x > 7: tidak menembus dinding sekat x=7)
const R_CTR: V3 = [12.9, 0, 0.3]; // Pak Rahmat di depan meja kios, sisi kanan
const DENI_K: V3 = [9.2, 0, 0.9]; // Deni di depan kios
const SITI_K: V3 = [10.7, 0, 1.3]; // Bu Siti di depan kios
const SC_TOKO: V3 = [2.0, 1.65, -1.2];
const COUNTER_K: V3 = [10.6, 1.72, -0.3]; // meja kasir kios (permukaan, dekat timbangan kios)
const ENV_K: V3 = [12.0, 1.72, -0.3]; // tempat amplop diletakkan (bagian meja yang kosong, jauh dari timbangan)

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {/* 1 | 0.00-4.30 | close: Pak Husein menyimak rekaman di ponsel Deni; ia menyadari ini bukan kesalahan timbangan biasa */}
    <Scene first start={0} end={4.3} bg="#f2b27a">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(0, 4.3, { x: 11.8, ly: 2.7, z0: 6.2, z1: 4.4 })} />
      <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Person p={[11.8, 0, 0.3]} h={H} look={CHAR.husein} f={f} pose={{ mood: t > 2.6 ? "worry" : "suspicious", arms: "chest", lookX: -0.5 }} />
      <PonselDeni p={[10.5, 2.0, 1.4]} s={0.8} t={t * 3} rot={[0, 0.5, 0.05]} />
    </>)}</Scene>

    {/* 2 | 4.30-8.60 | pan: Deni memperlihatkan ponsel; kamera bergeser ke Pak Husein yang mulai bicara */}
    <Scene start={4.3} end={8.6} bg="#f2b27a" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pan(4.3, 8.6, { x0: 8.6, x1: 12.0, z: 8.0, y: 2.3, ly: 1.9 })} />
      <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Person p={DENI_K} h={H} look={CHAR.deniPegawai} f={f} yaw={0.5} pose={{ mood: "deadpan", arms: "chest", armR: [0.24, 0.58], armRK: 1 }} />
      <PonselDeni p={[DENI_K[0] + 0.6, 2.0, DENI_K[2] + 0.1]} s={0.6} t={t * 3} rot={[0, -0.4, 0]} />
      <Person p={HU} h={H} look={CHAR.husein} f={f} yaw={-0.3} pose={{ mood: "deadpan", arms: "chest", talk: talking(t, [talkWin(WD, 19, 29)]) }} />
    </>)}</Scene>

    {/* 3 | 8.60-12.90 | push: Pak Husein menyerahkan alat ukurnya (anak timbangan) kepada Deni untuk menguji timbangan toko (Husein bicara) */}
    <Scene start={8.6} end={12.9} bg="#f2b27a" trans="zoom">{({ t, f }) => {
      const m = seg(t, 10.4, 11.8, Easing.inOut(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.push(8.6, 12.9, { x: 10.5, y: 2.5, ly: 2.2, z0: 10.4, z1: 7.4, drift: 0.2 })} />
        <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
        <Person p={HU} h={H} look={CHAR.husein} f={f} yaw={-0.3} pose={{ mood: "deadpan", arms: "chest", armL: [-0.3, 0.55], armLK: 1, talk: talking(t, [talkWin(WD, 19, 29)]) }} />
        <AnakTimbangan p={[lerp(11.2, 9.75, m), lerp(2.0, 1.75, m), lerp(0.1, 0.5, m)]} s={0.8} />
        <Person p={DENI_K} h={H} look={CHAR.deniPegawai} f={f} yaw={0.4} pose={{ mood: "relief", arms: "chest", armR: [0.2, 0.52], armRK: seg(t, 10.8, 11.8) }} />
      </>);
    }}</Scene>

    {/* 4 | 12.90-17.20 | orbit: di toko, Deni dan Pak Husein menimbang beberapa sampel beras pada timbangan toko */}
    <Scene start={12.9} end={17.2} bg="#e9c690" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.orbit(12.9, 17.2, { cx: 1.3, cz: -0.6, r: 7.6, y: 2.4, ly: 1.9, a0: -0.45, a1: 0.45 })} />
      <Lights warm="#ffb878" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} kg="0.90" />
      <Flat p={[SC_TOKO[0], 1.99, SC_TOKO[2]]} kg="1 KG" />
      <BerasKemasan p={[3.4, 1.7, 0.1]} s={0.6} kg="1 KG" /><BerasKemasan p={[3.9, 1.7, 0.2]} s={0.6} kg="1 KG" />
      <Person p={[0.4, 0, 0.5]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.6} pose={{ mood: "deadpan", arms: "chest", armR: [0.36, 0.58], armRK: 1 }} />
      <Person p={[2.6, 0, 1.0]} h={H} look={CHAR.husein} f={f} yaw={-0.5} pose={{ mood: "suspicious", arms: "chest" }} />
    </>)}</Scene>

    {/* 5 | 17.20-21.50 | plunge: layar timbangan toko menunjukkan angka kurang yang sama (0.90) untuk tiga sampel: selisih konsisten */}
    <Scene start={17.2} end={21.5} bg="#d9cfae" trans="zoom">{({ t }) => {
      const sample = t < 18.9 ? 0 : t < 20.2 ? 1 : 2, on = (t > 17.5 && t < 18.8) || (t > 19.0 && t < 20.1) || (t > 20.3 && t < 21.4);
      const kg = on ? (sample === 1 ? "0.91" : "0.90") : "0.00";
      return (<>
        <Cam t={t} keys={shot.plunge(17.2, 21.5, { x: 2.0, y: 2.1, z: -1.2, h0: 7.8, h1: 4.0 })} />
        <Lights warm="#ffb878" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} kg={kg} flash={on ? 0.5 + 0.5 * Math.sin(t * 10) : 0.1} />
        {on ? <Flat p={[SC_TOKO[0], 1.99, SC_TOKO[2]]} kg="1 KG" /> : null}
      </>);
    }}</Scene>

    {/* 6 | 21.50-25.80 | close: Pak Husein mengingat pelanggan lain yang pernah mengeluh hal serupa */}
    <Scene start={21.5} end={25.8} bg="#cfc7a8" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(21.5, 25.8, { x: 0.6, ly: 2.7, z0: 6.0, z1: 4.5 })} />
      <Lights warm="#ffe9c4" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={[0.2, 0, 0.3]} h={H} look={CHAR.husein} f={f} pose={{ mood: t > 23.2 ? "suspicious" : "worry", arms: "chest", lookX: 0.4 }} />
    </>)}</Scene>

    {/* 7 | 25.80-30.00 | track: di kios, mengumpulkan bukti transaksi dan keterangan pelanggan (Bu Siti bersedia membantu); Husein mulai menyarankan */}
    <Scene start={25.8} end={30.0} bg="#f2b27a" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.track(25.8, 30.0, { x0: 8.8, x1: 12.4, z: 8.6, y: 2.3, ly: 1.9 })} />
      <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Kertas p={[COUNTER_K[0] + 0.4, 1.7, COUNTER_K[2]]} s={0.9} rot={[0, 0.2, 0]} /><Kertas p={[COUNTER_K[0] - 0.4, 1.7, COUNTER_K[2] + 0.1]} s={0.9} rot={[0, -0.3, 0]} />
      <Person p={DENI_K} h={H} look={CHAR.deniPegawai} f={f} yaw={0.5} pose={{ mood: "deadpan", arms: "chest" }} />
      <Person p={SITI_K} h={H} look={CHAR.siti} f={f} yaw={0.2} pose={{ mood: "angry", arms: "chest" }} />
      <Person p={HU} h={H} look={CHAR.husein} f={f} yaw={-0.3} pose={{ mood: "deadpan", arms: "chest", talk: talking(t, [talkWin(WD, 66, 75)]) }} />
    </>)}</Scene>

    {/* 8 | 30.00-34.30 | low: Pak Husein menyarankan melapor ke pengelola pasar (menunjuk), lalu semua menoleh waspada */}
    <Scene start={30.0} end={34.3} bg="#f2b27a" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.low(30.0, 34.3, { x: 11.6, ly: 2.7, z: 9.4, dir: 1 })} />
      <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Person p={[11.8, 0, 0.3]} h={H} look={CHAR.husein} f={f} pose={{ mood: "deadpan", arms: "point", talk: talking(t, [talkWin(WD, 66, 75)]) }} />
      <Person p={[9.6, 0, 0.2]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.5} pose={{ mood: t > 33.0 ? "worry" : "deadpan", arms: "chest", lookX: t > 33.0 ? -0.6 : 0 }} />
      <Person p={[13.8, 0, 0.5]} h={H} look={CHAR.siti} f={f} yaw={-0.4} pose={{ mood: t > 33.0 ? "worry" : "angry", arms: "chest", lookX: t > 33.0 ? -0.6 : 0 }} />
    </>)}</Scene>

    {/* 9 | 34.30-38.60 | track: Pak Rahmat berjalan dari toko ke kios sebelah dan melihat ponsel Deni masih menampilkan rekaman CCTV */}
    <Scene start={34.3} end={38.6} bg="#f2b27a" trans="zoom">{({ t, f }) => {
      const r = route(t, 34.5, 37.6, [[3.6, 0, 4.8], [8.0, 0, 4.8], [R_K[0], 0, R_K[2]]], 0.4, 1.1);
      return (<>
        <Cam t={t} keys={shot.track(34.3, 38.6, { x0: 3.4, x1: 9.4, z: 13.0, y: 2.3, ly: 1.7 })} />
        <Lights warm="#ff9a50" /><Lorong /><TokoRahmat t={t} /><KiosHusein />
        <Person p={DENI_K} h={H} look={CHAR.deniPegawai} f={f} yaw={-0.3} pose={{ mood: "worry", arms: "chest", armR: [0.24, 0.58], armRK: 1 }} />
        <PonselDeni p={[DENI_K[0] + 0.6, 2.0, DENI_K[2] + 0.1]} s={0.55} t={t * 3} rot={[0, -0.4, 0]} />
        <Person p={SITI_K} h={H} look={CHAR.siti} f={f} yaw={-0.2} pose={{ mood: "worry", arms: "chest" }} />
        <Person p={HU} h={H} look={CHAR.husein} f={f} yaw={-0.3} pose={{ mood: "worry", arms: "chest" }} />
        <Person p={r.p} h={H} look={CHAR.rahmat} f={f} yaw={r.yaw} pose={{ mood: t > 37.4 ? "angry" : "smile", walk: r.walk, speed: r.speed, arms: "down" }} />
      </>);
    }}</Scene>

    {/* 10 | 38.60-42.90 | ots: Pak Rahmat langsung menyuruh Deni menghapus video (Rahmat bicara) */}
    <Scene start={38.6} end={42.9} bg="#e1c9a0" trans="flash">{({ t, f }) => {
      const R: V3 = R_K;
      return (<>
        <Cam t={t} keys={shot.ots(38.6, 42.9, { fx: R[0], fz: R[2], tx: DENI_K[0], tz: DENI_K[2], back: 7.0, side: -3.4, y: 2.8, ly: 2.4 })} />
        <Lights warm="#ffd4a0" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
        <Person p={R} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(R, DENI_K)} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(WD, 95, 102)]) }} />
        <Person p={DENI_K} h={H} look={CHAR.deniPegawai} f={f} yaw={yawTo(DENI_K, R)} pose={{ mood: "worry", arms: "chest", armR: [0.24, 0.58], armRK: 1 }} />
        <PonselDeni p={[DENI_K[0] - 0.6, 2.0, DENI_K[2] - 0.1]} s={0.55} t={t * 3} rot={[0, 0.6, 0]} />
        <Person p={SITI_K} h={H} look={CHAR.siti} f={f} yaw={-0.8} pose={{ mood: "shock", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 11 | 42.90-47.20 | rack: Deni menolak (bicara), lalu fokus bergeser ke Pak Rahmat yang mengeluarkan amplop dari sakunya */}
    <Scene start={42.9} end={47.2} bg="#e1c9a0" trans="zoom">{({ t, f }) => {
      const pull = seg(t, 44.4, 45.6, Easing.inOut(Easing.quad)), R: V3 = R_K;
      return (<>
        <Cam t={t} keys={shot.rack(42.9, 47.2, { x0: 9.4, x1: 8.0, z: 8.6, y: 2.3, ly: 2.2 })} />
        <Lights warm="#ffd4a0" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
        <Person p={DENI_K} h={H} look={CHAR.deniPegawai} f={f} yaw={-0.7} pose={{ mood: "angry", arms: "chest", talk: talking(t, [talkWin(WD, 103, 104)]) }} />
        <Person p={R} h={H} look={CHAR.rahmat} f={f} yaw={0.7} pose={{ mood: "suspicious", arms: "chest", armR: [0.28, lerp(0.42, 0.62, pull)], armRK: seg(t, 44.2, 44.8) }} />
        <Amplop p={[R[0] + 1.15, lerp(1.3, 1.85, pull), R[2] + 0.3]} s={t > 44.8 ? 0.7 : 0.001} rot={[0.3, 0.2, 0]} />
        <Person p={[12.0, 0, 0.6]} h={H} look={CHAR.siti} f={f} yaw={-0.6} pose={{ mood: "shock", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 12 | 47.20-akhir | push: Pak Rahmat meletakkan amplop di meja kios (tangannya terlihat), Deni menatap; ajakan part enam */}
    <Scene start={47.2} end={51.6} bg="#cfc7a8" trans="flash">{({ t, f }) => {
      const d = seg(t, 47.6, 48.5, Easing.inOut(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.push(47.2, 51.6, { x: 12.0, y: 2.4, ly: 2.0, z0: 8.2, z1: 5.6, drift: 0.2 })} impacts={[[48.5, 0.01]]} />
        <Lights warm="#ffd4a0" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
        <Kertas p={[ENV_K[0] - 1.1, 1.7, ENV_K[2]]} s={0.9} rot={[0, -0.3, 0]} />
        <Amplop p={[lerp(12.3, ENV_K[0], d), lerp(2.0, ENV_K[1] + 0.05, d), lerp(0.4, ENV_K[2], d)]} s={0.8} rot={[0.2, 0.25, 0]} />
        <Person p={R_CTR} h={H} look={CHAR.rahmat} f={f} yaw={-0.5} pose={{ mood: "smirk", arms: "chest", armL: [-0.24, lerp(0.6, 0.5, d)], armLK: 1 }} />
        <Person p={[10.9, 0, 0.3]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.6} pose={{ mood: "worry", arms: "chest" }} />
      </>);
    }}</Scene>

    <Tint />
    <Captions />
  </AbsoluteFill>
);
void Lorong; void yawTo; void RAH_C;
