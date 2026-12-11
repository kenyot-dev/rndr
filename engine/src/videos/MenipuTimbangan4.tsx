// MENIPU TIMBANGAN — Part 4 "Pelanggan Menjadi Korban". 13 shot, tiap shot 4,1-4,5 detik (kepadatan 3,5-4,5 dtk).
// Subtitle VO <Captions /> wajib. Tanpa teks pembuka. Mulut bicara HANYA di shot dialog (Bu Siti meminta, Pak Rahmat menyalahkan/memarahi, Deni membantah). Tanpa mushaf.
// Tokoh/lokasi/props terkunci (SERI.md). Prop lokal: Tas (tas kecil Deni). Bu Siti muncul pertama kali di part ini (CHAR.siti).
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Scene, WALK, Captions } from "../Main";
import { Person, V3, facing, seg, lerp, clamp, Lights, Room } from "../style/kit";
import { Cam } from "../style/extra";
import { shot } from "../style/shots";
import { CHAR } from "../style/characters";
import { talking, talkWin } from "../style/puppet";
import { Box, Ball } from "../style/toon";
import { TokoRahmat, KiosHusein, Lorong, Timbangan, BerasKemasan, MejaMakan, PonselDeni } from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "MenipuTimbangan4", durationInFrames: 1709 };
const WD = words as { start: number; end: number }[];
const H = 3.4;
const yawTo = (a: V3, b: V3) => facing(b[0] - a[0], b[2] - a[2]);

// jalan lewat titik-titik, kecepatan tetap; fase langkah = jarak * WALK; yaw mengikuti arah jalan
const route = (t: number, t0: number, t1: number, pts: V3[], y0?: number, y1?: number) => {
  const k = clamp((t - t0) / (t1 - t0)), lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[2] - pts[i][2])), tot = lens.reduce((a, b) => a + b, 0);
  let d = k * tot, i = 0; while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
  const a = pts[i], b = pts[i + 1], u = lens[i] ? d / lens[i] : 0, mv = k > 0 && k < 1;
  return { p: [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)] as V3, walk: k * tot * WALK, speed: mv ? 0.85 * Math.min(1, k / 0.06, (1 - k) / 0.06) : 0, yaw: mv ? facing(b[0] - a[0], b[2] - a[2]) : k >= 1 ? y1 : y0 };
};

// Sore: material dunia tidak terpengaruh lampu -> lapisan multiply jingga (di atas adegan, di bawah subtitle)
const SORE_KEYS: [number, number][] = [[0, 0.4], [4.0, 0.4], [4.6, 0], [39.6, 0], [44.0, 0.4], [60, 0.45]];
const Tint: React.FC = () => {
  const t = useCurrentFrame() / 30; let o = 0;
  for (let i = 0; i < SORE_KEYS.length - 1; i++) { const [a, x] = SORE_KEYS[i], [b, y] = SORE_KEYS[i + 1]; if (t >= a && t <= b) o = lerp(x, y, (t - a) / (b - a)); }
  return <AbsoluteFill style={{ background: "#ff9a5a", opacity: o, mixBlendMode: "multiply", pointerEvents: "none" }} />;
};

// beras kemasan terbaring di piringan timbangan (layar tetap terlihat)
const Flat: React.FC<{ p: V3; s?: number; kg: string }> = ({ p, s = 0.65, kg }) => <BerasKemasan p={[p[0], p[1] + 0.11, p[2] + 0.12 + 0.5 * s]} s={s} kg={kg} rot={[-Math.PI / 2, 0, 0]} />;
// Tas kecil Deni (barang yang dibawa saat dipecat)
const Tas: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Box p={[0, 0, 0]} s={[0.7, 0.55, 0.3]} color="#7a5a3a" line={3} />
    <Box p={[0, 0.34, 0]} s={[0.4, 0.06, 0.06]} color="#4a3320" line={2} />
    <Ball p={[0, 0.02, 0.17]} r={0.05} color="#e6c36a" ink={0.02} />
  </group>
);

const RAH_C: V3 = [0.1, 0, -1.3]; // Pak Rahmat di ujung kiri kasir (posisi tetap seri)
const CUS: V3 = [2.3, 0, 0.8]; // posisi pelanggan di depan kasir
const DENI_BACK: V3 = [-2.6, 0, -3.4]; // Deni di dekat karung
const HU: V3 = [11.8, 0, -2.6]; // Pak Husein di BALIK kasir kios (meja z -1.9..-0.5; tidak menembus meja)
const SC_HOME: V3 = [0.6, 1.07, -0.6]; // timbangan di meja rumah Bu Siti

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {/* 1 | 0.00-4.40 | pull: (teaser) Deni berdiri sendirian di depan toko membawa tas kecil, baru saja dipecat */}
    <Scene first start={0} end={4.4} bg="#f2b27a">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pull(0, 4.4, { x: 1.4, ly: 2.2, z0: 11.4, z1: 15.0, drift: 0.3, y: 2.5 })} />
      <Lights warm="#ff9a50" /><Lorong /><TokoRahmat t={t} />
      <Person p={[1.4, 0, 5.8]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.25 }} />
      <Tas p={[2.0, 0.6, 5.9]} />
    </>)}</Scene>

    {/* 2 | 4.40-8.80 | follow: Bu Siti berjalan menuju toko membawa beras 1 KG yang dibelinya kemarin */}
    <Scene start={4.4} end={8.8} bg="#8ed0ff" trans="flash">{({ t, f }) => {
      const w = route(t, 4.5, 8.5, [[CUS[0], 0, 10.2], [CUS[0], 0, 5.2]], Math.PI, Math.PI);
      return (<>
        <Cam t={t} keys={shot.follow(4.4, 8.8, { x: CUS[0] + 0.1, z0: 10.2, z1: 5.2, gap: 5.6, y: 2.4, ly: 2.0 })} />
        <Lights warm="#fff7e0" /><Lorong /><TokoRahmat t={t} />
        <Person p={w.p} h={H} look={CHAR.siti} f={f} yaw={Math.PI} pose={{ mood: "angry", walk: w.walk, speed: w.speed, arms: "down" }} />
        <BerasKemasan p={[w.p[0] + 0.5, 1.0, w.p[2] - 0.1]} s={0.7} kg="1 KG" rot={[0, Math.PI, 0]} />
      </>);
    }}</Scene>

    {/* 3 | 8.80-13.20 | push: di rumah, Bu Siti meletakkan beras di timbangan dapur; angka mulai naik */}
    <Scene start={8.8} end={13.2} bg="#f0e2c0" trans="zoom">{({ t, f }) => {
      const put = seg(t, 10.6, 11.4, Easing.out(Easing.quad)), kg = (0.9 * seg(t, 11.6, 13.0, Easing.out(Easing.cubic))).toFixed(2);
      return (<>
        <Cam t={t} keys={shot.push(8.8, 13.2, { x: 0.0, y: 2.6, ly: 1.9, z0: 8.0, z1: 5.2, drift: 0.3 })} />
        <Lights warm="#fff4d2" /><Room wall={["#e6d9b8", "#d8c9a2"]} floor="#a8774a" plain />
        <MejaMakan p={[0.6, 0, -0.6]} w={3.0} />
        <Timbangan p={SC_HOME} s={1.0} kg={kg} />
        <Flat p={[SC_HOME[0], lerp(1.9, 1.41, put), SC_HOME[2] + 0.02]} kg="1 KG" />
        <Person p={[-0.6, 0, 0.9]} h={H} look={CHAR.siti} f={f} yaw={0.6} pose={{ mood: "suspicious", arms: "chest", armR: [0.35, lerp(1.9, 1.41, put) / 3.4 + 0.1], armRK: 1 }} />
      </>);
    }}</Scene>

    {/* 4 | 13.20-17.60 | plunge: layar timbangan menunjukkan 0.90 (sekitar sembilan ratus gram), Bu Siti terperanjat */}
    <Scene start={13.2} end={17.6} bg="#ead6b0" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.plunge(13.2, 17.6, { x: 0.6, y: 1.6, z: -0.6, h0: 7.4, h1: 4.0 })} />
      <Lights warm="#fff0c8" /><Room wall={["#e6d9b8", "#d8c9a2"]} floor="#a8774a" plain />
      <MejaMakan p={[0.6, 0, -0.6]} w={3.0} />
      <Timbangan p={SC_HOME} s={1.0} kg="0.90" flash={t > 15.0 ? 0.5 + 0.5 * Math.sin(t * 12) : 0} />
      <Flat p={[SC_HOME[0], 1.41, SC_HOME[2] + 0.02]} kg="1 KG" />
      <Person p={[-1.9, 0, 0.0]} h={H} look={CHAR.siti} f={f} yaw={0.7} pose={{ mood: t > 15.6 ? "shock" : "suspicious", arms: t > 15.6 ? "head" : "chest" }} />
    </>)}</Scene>

    {/* 5 | 17.60-22.00 | ots: Bu Siti meminta Pak Rahmat menjelaskan; Pak Rahmat mulai menyalahkan (dialog) */}
    <Scene start={17.6} end={22.0} bg="#d9cfae" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.ots(17.6, 22.0, { fx: CUS[0], fz: CUS[2], tx: RAH_C[0], tz: RAH_C[2], back: 5.4, side: -2.8, y: 2.7, ly: 2.3 })} />
      <Lights /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <BerasKemasan p={[CUS[0] + 0.55, 1.1, CUS[2] + 0.1]} s={0.7} kg="1 KG" />
      <Person p={CUS} h={H} look={CHAR.siti} f={f} yaw={yawTo(CUS, RAH_C)} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(WD, 39, 44)]) }} />
      <Person p={RAH_C} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(RAH_C, CUS)} pose={{ mood: t > 20.0 ? "angry" : "worry", arms: "chest", talk: talking(t, [talkWin(WD, 46, 49)]) }} />
      <Person p={DENI_BACK} h={H} look={CHAR.deniPegawai} f={f} yaw={0.2} pose={{ mood: "worry", arms: "chest" }} />
    </>)}</Scene>

    {/* 6 | 22.00-26.40 | rack: Pak Rahmat menunjuk Deni (salah menimbang, kurang teliti); fokus bergeser ke Deni yang terpukul */}
    <Scene start={22.0} end={26.4} bg="#e1c9a0" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.rack(22.0, 26.4, { x0: 0.4, x1: -2.4, z: 8.6, y: 2.2, ly: 1.9 })} />
      <Lights warm="#ffe9c4" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={RAH_C} h={H} look={CHAR.rahmat} f={f} yaw={-0.5} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(WD, 50, 58)]) }} />
      <Person p={CUS} h={H} look={CHAR.siti} f={f} yaw={-0.7} pose={{ mood: "angry", arms: "chest" }} />
      <Person p={[-2.4, 0, -1.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.4} pose={{ mood: "shock", arms: "chest" }} />
    </>)}</Scene>

    {/* 7 | 26.40-30.80 | close: Deni langsung membantah tuduhan itu (dialog) */}
    <Scene start={26.4} end={30.8} bg="#cfc7a8" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(26.4, 30.8, { x: -0.6, ly: 2.7, z0: 6.0, z1: 4.5 })} />
      <Lights /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={[-0.6, 0, 0]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: t > 29.2 ? "angry" : "shock", arms: "chest", nerv: 0.2, talk: talking(t, [talkWin(WD, 64, 65)]) * 1 }} />
    </>)}</Scene>

    {/* 8 | 30.80-35.20 | orbit: Deni tahu masalahnya bukan pegawai, melainkan timbangan yang sengaja dimanipulasi; ia menunjuk timbangan (lampu merah) */}
    <Scene start={30.8} end={35.2} bg="#d9cfae" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.orbit(30.8, 35.2, { cx: 1.3, cz: -0.6, r: 7.6, y: 2.4, ly: 1.9, a0: -0.45, a1: 0.45 })} />
      <Lights /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} flash={t > 33.3 ? 0.5 + 0.5 * Math.sin(t * 12) : 0.15} />
      <Person p={[0.0, 0, 0.3]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.7} pose={{ mood: "angry", arms: "point", armR: [0.5, 0.58], armRK: seg(t, 32.6, 33.4) }} />
      <Person p={RAH_C} h={H} look={CHAR.rahmat} f={f} yaw={0.6} pose={{ mood: "worry", arms: "chest" }} />
      <Person p={CUS} h={H} look={CHAR.siti} f={f} yaw={-0.6} pose={{ mood: "shock", arms: "chest" }} />
    </>)}</Scene>

    {/* 9 | 35.20-39.60 | low: Pak Rahmat semakin marah, menuduh Deni merusak nama baik toko (sudut rendah, dialog) */}
    <Scene start={35.2} end={39.6} bg="#e1c9a0" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.low(35.2, 39.6, { x: 0.3, ly: 2.7, z: 5.4, dir: -1 })} impacts={[[37.4, 0.012]]} />
      <Lights warm="#ffdba8" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={[0.0, 0, 0.0]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(WD, 79, 88)]), squash: 0.06 * Math.sin(t * 9) }} />
    </>)}</Scene>

    {/* 10 | 39.60-44.00 | dutch: Pak Rahmat langsung memecat; Deni terpukul tanpa diberi kesempatan membela diri (dialog Rahmat) */}
    <Scene start={39.6} end={44.0} bg="#d9cfae" trans="flash">{({ t, f }) => {
      const j = t > 41.6 ? Math.exp(-(t - 41.6) * 3) : 0;
      return (<>
        <Cam t={t} keys={shot.dutch(39.6, 44.0, { x: 0.8, ly: 2.3, z0: 9.4, z1: 7.0, dir: 1 })} impacts={[[41.6, 0.01]]} />
        <Lights /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
        <Person p={RAH_C} h={H} look={CHAR.rahmat} f={f} yaw={-0.4} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(WD, 89, 91)]) }} />
        <Person p={[1.8 - 0.3 * j, 0, 0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.6} pose={{ mood: t > 41.6 ? "sad" : "shock", arms: t > 41.6 ? "down" : "head", squash: 0.1 * j, hunch: 0.2 * (1 - j) }} />
      </>);
    }}</Scene>

    {/* 11 | 44.00-48.40 | track: Deni keluar dari toko membawa tas kecil dan berjalan menyusuri lorong ke kios Pak Husein */}
    <Scene start={44.0} end={48.4} bg="#f2b27a" trans="zoom">{({ t, f }) => {
      const w = route(t, 44.2, 48.0, [[2.6, 0, 3.2], [3.2, 0, 4.8], [8.8, 0, 4.8]], 0.4, 0.4);
      return (<>
        <Cam t={t} keys={shot.track(44.0, 48.4, { x0: 2.6, x1: 8.8, z: 13.0, y: 2.3, ly: 1.7 })} />
        <Lights warm="#ff9a50" /><Lorong /><TokoRahmat t={t} /><KiosHusein />
        <Person p={HU} h={H} look={CHAR.husein} f={f} pose={{ mood: "smile", arms: "chest" }} />
        <Person p={w.p} h={H} look={CHAR.deniPegawai} f={f} yaw={w.yaw} pose={{ mood: "sad", walk: w.walk, speed: w.speed, arms: "down", hunch: 0.2 }} />
        <Tas p={[w.p[0] + 0.55, 0.6, w.p[2] + 0.1]} s={0.8} />
      </>);
    }}</Scene>

    {/* 12 | 48.40-52.80 | ots: di kios, Deni menunjukkan rekaman di ponsel (salinan hijau) kepada Pak Husein */}
    <Scene start={48.4} end={52.8} bg="#cfc7a8" trans="flash">{({ t, f }) => {
      const D: V3 = [8.6, 0, 1.0], up = seg(t, 48.9, 49.6, Easing.out(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.ots(48.4, 52.8, { fx: D[0], fz: D[2], tx: HU[0], tz: HU[2], back: 4.6, side: -2.2, y: 2.8, ly: 2.4 })} />
        <Lights /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
        <Person p={D} h={H} look={CHAR.deniPegawai} f={f} yaw={yawTo(D, HU)} pose={{ mood: "deadpan", arms: "chest", armR: [0.4, lerp(0.4, 0.62, up)], armRK: 1 }} />
        <PonselDeni p={[D[0] + 1.2, lerp(1.7, 2.2, up), D[2] - 0.5]} s={0.75} t={t * 3} rot={[0, -1.1, 0]} />
        <Person p={HU} h={H} look={CHAR.husein} f={f} yaw={yawTo(HU, D)} pose={{ mood: t > 51.2 ? "shock" : "worry", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 13 | 52.80-akhir | close: Pak Husein langsung mengenali wajah orang dalam video; ponsel di latar depan (penutup, ajakan part lima) */}
    <Scene start={52.8} end={57.0} bg="#cfc7a8" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(52.8, 57.0, { x: 11.8, ly: 2.7, z0: 6.0, z1: 4.4 })} />
      <Lights /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
      <Person p={[11.8, 0, 0.3]} h={H} look={CHAR.husein} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.5 }} />
      <PonselDeni p={[10.6, 2.0, 1.4]} s={0.8} t={t * 3} rot={[0, 0.5, 0.05]} />
    </>)}</Scene>

    <Tint />
    <Captions />
  </AbsoluteFill>
);
void Easing;
