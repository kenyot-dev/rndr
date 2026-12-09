// MENIPU TIMBANGAN — Part 2 "Pegawai Menemukan Bukti". 13 shot, tiap shot 3,5-4,5 detik (aturan kepadatan baru dari pengguna).
// Subtitle VO <Captions /> wajib (ATURAN-PACK §9). Tanpa teks pembuka. Mulut tidak bicara (tidak ada dialog di naskah). Tanpa mushaf.
// Tokoh/lokasi/props terkunci dari SERI.md. Prop baru hanya lokal di file ini (Bawah = bagian bawah timbangan) -> bukan style baru.
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import * as THREE from "three";
import { Scene, WALK, Captions } from "../Main";
import { Person, V3, facing, seg, lerp, clamp, Lights } from "../style/kit";
import { Cam, StreetLamp, Stars } from "../style/extra";
import { shot, Hud } from "../style/shots";
import { CHAR } from "../style/characters";
import { Look } from "../style/puppet";
import { Box, Cyl } from "../style/toon";
import { Txt } from "../style/minimarket";
import { TokoRahmat, KiosHusein, Lorong, AnakTimbangan, LayarRekaman, PonselDeni, CCTV } from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "MenipuTimbangan2", durationInFrames: 1574 };
void words;
const H = 3.4;

// figuran (bukan tokoh utama) — pelanggan yang pulang di sore hari
const EX: Record<string, Look> = {
  ibu: { skin: "#d6a070", body: "#d8a23a", trim: "#b0801f", outfit: "gamis", bottom: "skirt", pants: "#b0801f", shoe: "#5a4030", hijab: "#2b3f6e", hijabInner: "#d9def0", pin: "#e8e8f0" },
  bpk: { skin: "#b98055", body: "#c0483a", sleeve: "#cf5a4b", trim: "#8f3026", outfit: "shirt", shirt: "#c0483a", bottom: "jeans", pants: "#2d4a7a", shoe: "#2a2a34", hair: "short", hairColor: "#17120f" },
};

// jalan lewat titik-titik, kecepatan tetap; fase langkah = jarak * WALK (kaki tidak meluncur); yaw mengikuti arah jalan
const route = (t: number, t0: number, t1: number, pts: V3[], y0?: number, y1?: number) => {
  const k = clamp((t - t0) / (t1 - t0)), lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[2] - pts[i][2])), tot = lens.reduce((a, b) => a + b, 0);
  let d = k * tot, i = 0; while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
  const a = pts[i], b = pts[i + 1], u = lens[i] ? d / lens[i] : 0, mv = k > 0 && k < 1;
  return { p: [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)] as V3, walk: k * tot * WALK, speed: mv ? 0.85 * Math.min(1, k / 0.06, (1 - k) / 0.06) : 0, yaw: mv ? facing(b[0] - a[0], b[2] - a[2]) : k >= 1 ? y1 : y0 };
};
const mix = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();

// cahaya: sore (hangat -> jingga) dan malam (biru)
const Night: React.FC<{ glow?: string }> = ({ glow = "#7da4ff" }) => (<><ambientLight intensity={0.46} color="#6f84c8" /><directionalLight position={[4, 8, 5]} intensity={0.55} color="#8aa8f0" /><pointLight position={[2, 4, 4]} intensity={0.55} color={glow} distance={14} /></>);

// BAWAH TIMBANGAN (prop lokal): pelat bawah timbangan menghadap +z (putar dengan rotY). Panel kalibrasi; k=0 normal (hijau), k=1 diubah (zona merah).
const Bawah: React.FC<{ p: V3; s?: number; k?: number; rotY?: number }> = ({ p, s = 1, k = 0, rotY = 0 }) => {
  const ang = lerp(-0.9, 0.9, k);
  return (
    <group position={p} scale={s} rotation={[0, rotY, 0]}>
      <Box p={[0, 0.95, 0]} s={[1.6, 1.9, 0.22]} color="#c9ced8" line={4} />
      {[[-0.65, 0.2], [0.65, 0.2], [-0.65, 1.7], [0.65, 1.7]].map(([x, y], i) => <Cyl key={i} p={[x, y, 0.16]} rt={0.1} h={0.1} color="#2b3350" line={2} rot={[Math.PI / 2, 0, 0]} />)}
      <Box p={[-0.35, 1.25, 0.13]} s={[0.62, 0.48, 0.05]} color="#aab2c4" line={3} />
      <Box p={[0.32, 1.0, 0.13]} s={[0.62, 0.62, 0.05]} color="#2b3350" line={3} />
      <Box p={[0.14, 1.2, 0.17]} s={[0.1, 0.06, 0.02]} color="#4cd96f" line={1} />
      <Box p={[0.5, 1.2, 0.17]} s={[0.1, 0.06, 0.02]} color="#ff4b4b" line={1} />
      <Cyl p={[0.32, 0.92, 0.2]} rt={0.17} h={0.1} color="#e9edf5" line={3} rot={[Math.PI / 2, 0, 0]} />
      <Box p={[0.32 + 0.12 * Math.sin(ang), 0.92 + 0.12 * Math.cos(ang), 0.27]} s={[0.05, 0.14, 0.04]} color="#d83030" line={2} rot={[0, 0, -ang]} />
      <Box p={[-0.35, 0.62, 0.13]} s={[0.55, 0.16, 0.03]} color={k > 0.5 ? "#ffd23a" : "#f5f8fb"} line={2} rot={[0, 0, k > 0.5 ? 0.12 : 0]} />
    </group>
  );
};

const SCL: V3 = [2.0, 1.65, -1.2]; // timbangan toko (LAYOUT)
const KIOS_SC: V3 = [10.8, 1.65, -1.2]; // timbangan kios Pak Husein
const SCREEN: V3 = [2.8, 2.95, -0.8]; // layar DVR di meja kasir (malam)

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {/* A | 0.00-4.40 | close-up Deni memegang ponsel berisi salinan bukti (hijau = salinan ponsel) */}
    <Scene first start={0} end={4.4} bg="#1b2038">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(0, 4.4, { x: 0, ly: 2.7, z0: 6.0, z1: 4.4 })} />
      <Night glow="#5cf08e" /><TokoRahmat t={t} />
      <Person p={[0, 0, 0]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "relief", arms: "chest", nerv: 0.15 }} />
      <PonselDeni p={[0.75, 1.9, 1.0]} s={0.95} t={t * 3} rot={[0, -0.35, 0.06]} />
    </>)}</Scene>

    {/* B | 4.40-8.60 | drone: sore, pelanggan terakhir pulang, Pak Rahmat meninggalkan toko, Deni tinggal sendirian */}
    <Scene start={4.4} end={8.6} bg="#f2b27a" trans="zoom">{({ t, f }) => {
      const L = mix("#fff3d8", "#ff9a50", seg(t, 4.4, 8.4)), r = route(t, 5.2, 8.5, [[0.1, 0, -1.3], [0.1, 0, 6.2], [-8.0, 0, 6.2]], 0, -1.5);
      const a = route(t, 4.4, 8.0, [[1.4, 0, 3.0], [1.4, 0, 6.8], [-6.0, 0, 6.8]], 0, -1.5), b = route(t, 4.8, 8.4, [[3.2, 0, 3.4], [3.2, 0, 7.4], [10.0, 0, 7.4]], 0, 1.5);
      return (<>
        <Cam t={t} keys={shot.drone(4.4, 8.6, { x: 3.0, ly: 2.2, z0: 12, z1: 22, y0: 3.0, y1: 9.5 })} />
        <Lights warm={L} /><Lorong /><TokoRahmat t={t} /><KiosHusein />
        <Person p={r.p} h={H} look={CHAR.rahmat} f={f} yaw={r.yaw} pose={{ mood: "smile", walk: r.walk, speed: r.speed, arms: "down" }} />
        <Person p={a.p} h={H} look={EX.ibu} f={f + 4} yaw={a.yaw} pose={{ mood: "smile", walk: a.walk, speed: a.speed, arms: "down" }} />
        <Person p={b.p} h={H} look={EX.bpk} f={f + 9} yaw={b.yaw} pose={{ mood: "smile", walk: b.walk, speed: b.speed, arms: "down" }} />
        <Person p={[-2.0, 0, -1.0]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.5} pose={{ mood: "deadpan", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* C | 8.60-13.00 | plunge ke timbangan: Deni menurunkan anak timbangan 1 kg, layar naik melewati 1.00 sampai 1.11 */}
    <Scene start={8.6} end={13.0} bg="#e9c690" trans="flash">{({ t, f }) => {
      const drop = seg(t, 9.3, 10.1, Easing.in(Easing.quad)), y = lerp(3.4, 2.0, drop), n = seg(t, 10.4, 12.2, Easing.out(Easing.cubic)), bounce = t > 10.1 ? 0.05 * Math.exp(-(t - 10.1) * 9) * Math.sin((t - 10.1) * 40) : 0;
      return (<>
        <Cam t={t} keys={shot.plunge(8.6, 13.0, { x: 2.0, y: 2.1, z: -1.2, h0: 7.8, h1: 4.0 })} />
        <Lights warm="#ff9a50" /><TokoRahmat t={t} kg={t < 10.3 ? "0.00" : (1.11 * n).toFixed(2)} flash={t > 12.3 ? 0.5 + 0.5 * Math.sin(t * 14) : 0.2} />
        <AnakTimbangan p={[SCL[0], y + bounce, SCL[2] + 0.02]} s={0.9} />
        <Person p={[0.5, 0, -0.5]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.5} pose={{ mood: "deadpan", armR: [0.46, y / 3.4 + 0.12], armRK: 1, arms: "chest" }} />
      </>);
    }}</Scene>

    {/* D | 13.00-17.00 | track: Deni membawa anak timbangan menyusuri lorong dari toko ke kios Pak Husein */}
    <Scene start={13.0} end={17.0} bg="#f2b27a" trans="zoom">{({ t, f }) => {
      const w = route(t, 13.2, 16.6, [[3.2, 0, 4.6], [9.0, 0, 4.6]], 0.6, 0.6);
      return (<>
        <Cam t={t} keys={shot.track(13.0, 17.0, { x0: 3.2, x1: 9.0, z: 13.0, y: 2.3, ly: 1.7 })} />
        <Lights warm="#ff9a50" /><Lorong /><TokoRahmat t={t} /><KiosHusein />
        <Person p={[13.4, 0, -1.4]} h={H} look={CHAR.husein} f={f} pose={{ mood: "smile", arms: "chest" }} />
        <Person p={w.p} h={H} look={CHAR.deniPegawai} f={f} yaw={w.yaw} pose={{ mood: "deadpan", walk: w.walk, speed: w.speed, arms: "hold" }} />
        <AnakTimbangan p={[w.p[0] + 0.5, 1.2, w.p[2] + 0.15]} s={0.6} />
      </>);
    }}</Scene>

    {/* E | 17.00-21.00 | whip dari timbangan Pak Husein (1.00) ke timbangan toko (1.11): hasilnya berbeda jauh */}
    <Scene start={17.0} end={21.0} bg="#e9dcb8" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.whip(17.0, 21.0, { x0: 10.8, x1: 2.0, z: 9.4, y: 2.4, ly: 1.9 })} />
      <Lights warm="#ffb878" /><TokoRahmat t={t} kg="1.11" flash={0.5 + 0.5 * Math.sin(t * 12)} /><KiosHusein kg="1.00" />
      <AnakTimbangan p={[SCL[0], 1.99, SCL[2] + 0.02]} s={0.9} /><AnakTimbangan p={[KIOS_SC[0], 1.99, KIOS_SC[2] + 0.02]} s={0.9} />
      <Person p={[13.4, 0, -1.4]} h={H} look={CHAR.husein} f={f} pose={{ mood: "deadpan", arms: "chest" }} />
      {t < 19.0 ? <Person p={[8.9, 0, 0.0]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "chest" }} /> : <Person p={[0.6, 0, -0.1]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.6} pose={{ mood: "suspicious", arms: "chest" }} />}
    </>)}</Scene>

    {/* F | 21.00-25.00 | push: Deni memeriksa bagian bawah timbangan, dorong ke panel kalibrasi yang sengaja diubah */}
    <Scene start={21.0} end={25.0} bg="#d9cfae" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.push(21.0, 25.0, { x: 2.1, y: 2.5, ly: 2.5, z0: 7.0, z1: 3.4, drift: 0.2 })} />
      <Lights warm="#ffb878" /><TokoRahmat t={t} withScale={false} />
      <Bawah p={[2.0, 1.65, -0.9]} s={1.3} k={seg(t, 22.4, 23.6, Easing.inOut(Easing.cubic))} />
      <Person p={[0.4, 0, -0.1]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.6} pose={{ mood: "suspicious", arms: "point", hunch: 0.35 }} />
    </>)}</Scene>

    {/* G | 25.00-29.00 | crane naik: Deni menatap ke atas, kamera CCTV di sudut toko terungkap (butuh bukti siapa pelakunya) */}
    <Scene start={25.0} end={29.0} bg="#9aa7c8" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.crane(25.0, 29.0, { x: -3.2, ly: 4.6, z: 9.4, dir: 1 })} />
      <Lights warm={mix("#ffb878", "#8aa0e8", seg(t, 25, 29))} /><TokoRahmat t={t} />
      <Person p={[-2.4, 0, 0.0]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "suspicious", arms: "chest", lookX: -0.6 }} />
    </>)}</Scene>

    {/* H | 29.00-33.00 | pull: malam, pasar sepi, lampu jalan menyala; hanya toko Pak Rahmat yang masih bercahaya biru */}
    <Scene start={29.0} end={33.0} bg="#0f1530" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pull(29.0, 33.0, { x: 2.0, ly: 2.2, z0: 8.0, z1: 17.0, drift: 0.4 })} />
      <Night glow="#6ea2ff" /><Lorong /><TokoRahmat t={t} /><KiosHusein />
      <StreetLamp p={[-3, 0, 7]} /><StreetLamp p={[16, 0, 7]} flip />
      <Stars p={[7, 18, -9]} s={[60, 22]} t={t} />
      <Person p={[1.0, 0, 0.8]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.7} pose={{ mood: "deadpan", arms: "chest" }} />
    </>)}</Scene>

    {/* I | 33.00-37.00 | over-the-shoulder: Deni membuka rekaman CCTV asli (bingkai biru) di layar DVR, lalu mempercepat */}
    <Scene start={33.0} end={37.0} bg="#141a33" trans="flash">{({ t, f }) => {
      const D: V3 = [1.0, 0, 1.0], S: V3 = [2.8, 0, -1.0], rt = t < 35.5 ? t * 8 : 35.5 * 8 + (t - 35.5) * 70;
      return (<>
        <Cam t={t} keys={shot.ots(33.0, 37.0, { fx: D[0], fz: D[2], tx: S[0], tz: S[2], back: 4.2, side: -1.6, y: 2.8, ly: 2.5 })} />
        <Night glow="#6ea2ff" /><TokoRahmat t={t} withScale={false} />
        <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={rt} />
        <Person p={D} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(S[0] - D[0], S[2] - D[2])} pose={{ mood: "deadpan", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* J | 37.00-41.20 | dutch: Deni memeriksa banyak hari; tiba-tiba menghentikan video, terlonjak, layar membeku */}
    <Scene start={37.0} end={41.2} bg="#141a33" trans="zoom">{({ t, f }) => {
      const j = t > 40.8 ? Math.exp(-(t - 40.8) * 3.2) : 0, rt = t < 40.8 ? 35.5 * 8 + (t - 35.5) * 90 : 35.5 * 8 + (40.8 - 35.5) * 90;
      return (<>
        <Cam t={t} keys={shot.dutch(37.0, 41.2, { x: 1.4, ly: 2.5, z0: 9.4, z1: 7.0, dir: 1 })} impacts={[[40.9, 0.01]]} />
        <Night glow="#6ea2ff" /><TokoRahmat t={t} withScale={false} />
        <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={rt} tamper={t > 40.8 ? 1 : 0} />
        <Person p={[0.7 - 0.3 * j, 0, 0.8]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.6} pose={{ mood: t > 40.8 ? "shock" : "suspicious", arms: t > 40.8 ? "head" : "chest", squash: 0.12 * j, air: 0.4 * j, lookX: 0.5 }} />
      </>);
    }}</Scene>

    {/* K | 41.20-45.40 | orbit360: rekaman CCTV, sosok dari belakang membongkar bagian bawah timbangan; kamera mengitari, Pak Rahmat berbalik di akhir */}
    <Scene start={41.2} end={45.4} bg="#0c1a14" trans="flash">{({ t, f }) => {
      const turn = seg(t, 44.4, 45.2, Easing.inOut(Easing.quad)), keys = shot.orbit360(41.2, 45.4, { cx: 0.9, cz: -0.9, r: 6.4, y0: 3.4, y1: 2.5, ly: 2.3, a0: -2.0, a1: 0.35 });
      return (<>
        <Cam t={t} keys={keys} />
        <Lights warm="#bfffd0" /><TokoRahmat t={t} withScale={false} />
        <Bawah p={[1.7, 1.65, -0.9]} s={1.0} k={seg(t, 42.6, 43.8, Easing.inOut(Easing.quad))} rotY={-Math.PI / 2} />
        <Person p={[0.2, 0, -0.9]} h={H} look={CHAR.rahmat} f={f} yaw={lerp(Math.PI / 2, 0.35, turn)} pose={{ mood: turn > 0.5 ? "grin" : "deadpan", armR: [0.4, 0.74 + 0.03 * Math.sin(t * 10)], armRK: 1 - turn, arms: "chest", hunch: 0.15 * (1 - turn) }} />
        <Hud t={t} keys={keys} nx={-0.62} ny={0.9}><Txt p={[0, 0, 0]} s={[1.2, 0.5]} text="REC" bg="#10151f" fg="#ff3b3b" fs={0.62} frame="#0b0d1a" /></Hud>
      </>);
    }}</Scene>

    {/* L | 45.40-49.00 | pull: dari layar DVR yang membeku, mundur memperlihatkan Deni merekam ke ponsel (ponsel = salinan HIJAU) */}
    <Scene start={45.4} end={49.0} bg="#141a33" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pull(45.4, 49.0, { x: 1.6, ly: 2.6, z0: 5.6, z1: 9.0, drift: 0.3, y: 2.6 })} />
      <Night glow="#6ea2ff" /><TokoRahmat t={t} withScale={false} />
      <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={35.5 * 8 + 5.3 * 90} tamper={1} />
      <Person p={[0.9, 0, 0.8]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.5} pose={{ mood: "gulp", arms: "chest", armR: [0.42, 0.62], armRK: seg(t, 46.2, 46.9), nerv: 0.4 }} />
      <group position={[1.9 + 0.3 * seg(t, 46.2, 46.9), 2.1 + 0.2 * seg(t, 46.2, 46.9), 0.9]}><PonselDeni p={[0, 0, 0]} s={0.9} t={t * 4} rot={[0, -0.3, 0]} /><LayarRekaman p={[0.9, 0.05, 0]} s={[0.9, 0.58]} asli={false} t={t * 2} /></group>
    </>)}</Scene>

    {/* M | 49.00-akhir | hold: Deni berdiri di toko malam memegang ponsel; lampu merah CCTV berkedip di sudut (penutup, ajakan part tiga) */}
    <Scene start={49.0} end={52.9} bg="#0f1530" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.hold(49.0, 52.9, { x: 0.2, ly: 2.2, z: 6.4, y: 2.2 })} />
      <Night glow="#5cf08e" /><TokoRahmat t={t} />
      <Person p={[0.2, 0, 0.2]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.25 }} />
      <PonselDeni p={[1.0, 1.9, 0.9]} s={0.9} t={t * 3} rot={[0, -0.4, 0.05]} />
    </>)}</Scene>

    <Captions />
  </AbsoluteFill>
);
void Stars; void CCTV; void KIOS_SC;
