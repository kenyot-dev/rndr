// MENIPU TIMBANGAN — Part 2 "Bukti Terbongkar" (52.464 dtk). Naskah: 02-videos/menipu-timbangan-part-2/naskah.md
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Person, Lights, V3, facing, seg, lerp } from "../style/kit";
import { Cam, camAt, Key } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { talking, talkWin } from "../style/puppet";
import { CHAR } from "../style/characters";
import {
  LAYOUT, TokoRahmat, KiosHusein, Lorong, Timbangan, AnakTimbangan,
  KomputerCCTV, TimbanganTerbuka, Obeng, PonselDeni, KarungBeras,
} from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "TimbanganPart2", durationInFrames: Math.ceil(52.464 * 30) };
const T = (i: number) => words[i]?.start ?? 0;
const PI = Math.PI;
const H = 3.4;
const at = (keys: Key[], dz = 0, dx = 0): Key[] =>
  keys.map((k) => ({ ...k, pos: [k.pos[0] + dx, k.pos[1], k.pos[2] + dz] as V3, look: [k.look[0] + dx, k.look[1], k.look[2] + dz] as V3 }));
const hw = (p: V3, h: number, tgt: [number, number], dz = 0.14): V3 => [p[0] + tgt[0] * h, p[1] + tgt[1] * h, p[2] + dz];
const mid = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

const R0: V3 = [4.8, 0, -0.9];
const D0: V3 = [-2.4, 0, -2.2];
const DVR: V3 = [-5.0, 0, -3.6];

/* 1. 0.00-2.40 — low: Deni menatap curiga timbangan */
const S1 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(0, 2.4, { x: 0.4, z: 7.4, ly: 2.2, dir: 1 }), -1.0);
  const fl = 0.5 + 0.5 * Math.sin(t * 10);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" flash={fl} />
    <Person p={[-0.6, 0, -1.0]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.15} pose={{ mood: "suspicious", lookX: 0.6, arms: "down", nerv: 0.2 }} /></>);
};

/* 2. 2.40-4.90 — rack: dari timbangan ke Pak Rahmat yang tersenyum licik */
const S2 = ({ t, f }: Ctx) => {
  const keys = at(shot.rack(2.4, 4.9, { x0: 2.0, x1: 4.8, z: 7.6, ly: 2.1 }), -1.0);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.90" flash={0.8} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smirk", arms: "chest" }} /></>);
};

/* 3. 4.90-7.20 — crane: toko mulai sepi, pembeli terakhir berjalan menjauh */
const S3 = ({ t, f }: Ctx) => {
  const keys = shot.crane(4.9, 7.2, { x: 1.0, z: 9.2, ly: 1.9, dir: 1 });
  const x = -1.5 + (t - 4.9) * 2.2;
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><TokoRahmat t={t} kg="0.00" /><Lorong />
    <Person p={[x, 0, 2.2]} h={H} look={CHAR.pembeli} f={f} yaw={PI / 2} pose={{ mood: "deadpan", walk: (t - 4.9) * 2.2 * WALK, speed: 0.9 }} />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5 }} /></>);
};

/* 4. 7.20-9.80 — track: Deni berjalan membawa anak timbangan 1 kg ke meja kasir */
const S4 = ({ t, f }: Ctx) => {
  const keys = at(shot.track(7.2, 9.8, { x0: -2.4, x1: 1.0, z: 7.8, ly: 1.9 }), -1.2);
  const k = seg(t, 7.2, 9.6), x = lerp(-2.4, 1.0, k), z = lerp(-2.2, -0.8, k);
  const dist = Math.hypot(x + 2.4, z + 2.2);
  const tgt: [number, number] = [0.35, 0.48];
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><TokoRahmat t={t} kg="0.00" />
    <Person p={[x, 0, z]} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(3.4, 1.4)} pose={{ mood: "suspicious", walk: dist * WALK, speed: 0.9, armR: tgt, armRK: 1 }} />
    <AnakTimbangan p={hw([x, 0, z], H, tgt, 0.2)} s={0.95} /></>);
};

/* 5. 9.80-12.00 — plunge: anak timbangan diletakkan, layar menunjuk 1.12 kg */
const S5 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(9.8, 12.0, { x: 2.0, y: 1.85, z: -1.2, h0: 8.2, h1: 4.5 });
  const put = seg(t, 9.9, 10.6), handP: V3 = [1.2, 2.2, -0.7], scaleP: V3 = [2.0, 1.95, -1.2];
  const wP = mid(handP, scaleP, put);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><TokoRahmat t={t} kg={put > 0.85 ? "1.12" : "0.00"} flash={put > 0.85 ? 1 : 0} />
    <AnakTimbangan p={wP} s={0.95} />
    <Person p={[0.8, 0, -0.9]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.42} pose={{ mood: "suspicious", armR: [0.35, 0.52], armRK: 1 - seg(t, 10.6, 11.1) }} /></>);
};

/* 6. 12.00-14.20 — close: wajah Deni kaget melihat angka tidak sesuai */
const S6 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(12.0, 14.2, { x: 0.8, ly: 2.45, z0: 6.0, z1: 4.9 }), -0.9);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><TokoRahmat t={t} kg="1.12" flash={1} />
    <AnakTimbangan p={[2.0, 1.95, -1.2]} s={0.95} />
    <Person p={[0.8, 0, -0.9]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.15} pose={{ mood: "shock", arms: "head", armK: seg(t, 12.1, 12.6), sweat: 0.7, lookX: 0.5 }} /></>);
};

/* 7. 14.20-16.70 — pan: Deni berjalan ke Kios Pak Husein di sebelah */
const S7 = ({ t, f }: Ctx) => {
  const keys = at(shot.pan(14.2, 16.7, { x0: 4.5, x1: 12.0, z: 11.5, ly: 2.0 }), 0.2);
  const k = seg(t, 14.3, 16.4), x = lerp(4.2, 11.4, k);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><TokoRahmat t={t} kg="1.12" /><KiosHusein kg="0.00" /><Lorong />
    <Person p={[x, 0, 1.5]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI / 2} pose={{ mood: "worry", walk: (x - 4.2) * WALK, speed: 1.0, armR: [0.3, 0.48], armRK: 1 }} />
    <AnakTimbangan p={hw([x, 0, 1.5], H, [0.3, 0.48], 0.2)} s={0.9} />
    <Person p={[12.8, 0, -0.6]} h={H} look={CHAR.husein} f={f} yaw={-PI * 0.2} pose={{ mood: "deadpan", arms: "chest" }} /></>);
};

/* 8. 16.70-19.60 — ots: di Kios Husein, timbangan normal menunjuk 1.00 kg pas */
const S8 = ({ t, f }: Ctx) => {
  const keys = shot.ots(16.7, 19.6, { fx: 11.6, fz: 0.8, tx: 10.8, tz: -1.2, back: 5.5, y: 3.1, ly: 2.0, side: 1.4 });
  const put = seg(t, 16.8, 17.5);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><KiosHusein kg={put > 0.8 ? "1.00" : "0.00"} />
    <AnakTimbangan p={[10.8, 1.95, -1.2]} s={0.95} />
    <Person p={[11.6, 0, 0.8]} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(-0.8, -2.0)} pose={{ mood: "shock", arms: "point", armK: seg(t, 17.7, 18.2), sweat: 0.6 }} />
    <Person p={[12.8, 0, -0.8]} h={H} look={CHAR.husein} f={f} yaw={-PI * 0.25} pose={{ mood: "deadpan", arms: "chest", talk: talking(t, [talkWin(words, 38, 40)]) }} /></>);
};

/* 9. 19.60-22.40 — dutch: Deni memeriksa bagian bawah timbangan pakai obeng */
const S9 = ({ t, f }: Ctx) => {
  const keys = at(shot.dutch(19.6, 22.4, { x: 1.6, y: 2.2, ly: 1.9, z0: 7.4, z1: 5.6, dir: -1 }), -1.0);
  const tgt: [number, number] = [0.38, 0.48];
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><TokoRahmat t={t} kg="1.12" withScale={false} />
    <TimbanganTerbuka p={[2.0, 2.05, -1.2]} s={1.15} rot={[0.7, -0.2, 0]} flash={0.8} />
    <Person p={[0.9, 0, -0.9]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.35} pose={{ mood: "suspicious", hunch: 0.25, armR: tgt, armRK: 1 }} />
    <Obeng p={hw([0.9, 0, -0.9], H, tgt, 0.15)} s={1.1} rot={[0.2, 0, -0.7]} /></>);
};

/* 10. 22.40-25.20 — plunge: close ke bagian bawah timbangan yang dimanipulasi */
const S10 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(22.4, 25.2, { x: 2.0, y: 2.05, z: -1.2, h0: 6.4, h1: 3.9 });
  const fl = 0.5 + 0.5 * Math.sin(t * 14);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><TokoRahmat t={t} withScale={false} />
    <TimbanganTerbuka p={[2.0, 2.05, -1.2]} s={1.3} rot={[0.85, 0, 0]} flash={fl} />
    <Obeng p={[2.35, 2.2, -0.95]} s={1.0} rot={[0.3, 0.2, -0.8]} /></>);
};

/* 11. 25.20-27.80 — high: Deni terpojok berpikir siapa pelakunya */
const S11 = ({ t, f }: Ctx) => {
  const keys = at(shot.high(25.2, 27.8, { x: 1.0, ly: 1.4, z: 6.6 }), -0.9);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><TokoRahmat t={t} kg="1.12" />
    <Person p={[1.0, 0, -0.9]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.2, lookY: 0.4, sweat: 0.5 }} /></>);
};

/* 12. 27.80-29.70 — whip: dari Deni menyapu ke CCTV di sudut atas */
const S12 = ({ t, f }: Ctx) => {
  const keys = at(shot.whip(27.8, 29.7, { x0: 1.0, x1: -5.0, z: 7.4, y: 2.8, ly: 5.5 }), -3.0);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe9c8" /><TokoRahmat t={t} kg="1.12" />
    <Person p={[1.0, 0, -0.9]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "suspicious", lookX: -0.7, lookY: 0.5, arms: "down" }} /></>);
};

/* 13. 29.70-32.50 — drone: malam tiba, pedagang pulang di lorong pasar */
const S13 = ({ t, f }: Ctx) => {
  const keys = shot.drone(29.7, 32.5, { x: 4.0, ly: 2.2, z0: 8.0, z1: 22.0, y0: 2.8, y1: 10.5 });
  const dx = (t - 29.7) * 1.8;
  return (<><Cam t={t} keys={keys} /><Lights warm="#9ab4e8" /><TokoRahmat t={t} kg="0.00" /><KiosHusein /><Lorong />
    <Person p={[-2.0 - dx, 0, 2.4]} h={H} look={CHAR.bapakTopi} f={f} yaw={-PI / 2} pose={{ mood: "deadpan", walk: dx * WALK, speed: 0.9 }} />
    <Person p={[10.0 + dx, 0, 3.0]} h={H} look={CHAR.ibuHijab} f={f} yaw={PI / 2} pose={{ mood: "deadpan", walk: dx * WALK, speed: 0.85 }} /></>);
};

/* 14. 32.50-35.10 — push: Deni membuka komputer CCTV di toko malam */
const S14 = ({ t, f }: Ctx) => {
  const keys = at(shot.push(32.5, 35.1, { x: DVR[0] + 0.5, z0: 8.2, z1: 5.4, ly: 2.0, y: 2.3 }), -3.4);
  return (<><Cam t={t} keys={keys} /><Lights warm="#a8c2ff" /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.25} />
    <Person p={[DVR[0] + 1.5, 0, DVR[2] + 0.7]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.62} pose={{ mood: "suspicious", armL: [-0.35, 0.5], armLK: 1 }} /></>);
};

/* 15. 35.10-37.80 — orbit: Deni mempercepat rekaman CCTV */
const S15 = ({ t, f }: Ctx) => {
  const keys = shot.orbit(35.1, 37.8, { cx: DVR[0] + 0.4, cz: DVR[2], r: 6.4, y: 2.6, ly: 2.0, a0: -0.35, a1: 0.35 });
  return (<><Cam t={t} keys={keys} /><Lights warm="#a8c2ff" /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t * 6} rotY={0.2} />
    <Person p={[DVR[0] + 1.4, 0, DVR[2] + 0.7]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.58} pose={{ mood: "suspicious", armL: [-0.35, 0.5], armLK: 0.8 + 0.2 * Math.sin(t * 10), nerv: 0.3 }} /></>);
};

/* 16. 37.80-40.40 — close: Deni menghentikan video, mata terbelalak */
const S16 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(37.8, 40.4, { x: DVR[0] + 1.4, ly: 2.45, z0: 5.8, z1: 4.8 }), DVR[2] + 0.7);
  const stop = seg(t, T(81), T(83));
  return (<><Cam t={t} keys={keys} /><Lights warm="#a8c2ff" /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.2} tamper={1} />
    <Person p={[DVR[0] + 1.4, 0, DVR[2] + 0.7]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.15} pose={{ mood: stop > 0.5 ? "shock" : "suspicious", arms: stop > 0.5 ? "point" : "down", armK: stop, sweat: stop }} /></>);
};

/* 17. 40.40-43.20 — plunge: layar DVR memperlihatkan aksi membongkar bagian bawah timbangan */
const S17 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(40.4, 43.2, { x: DVR[0], y: 2.15, z: DVR[2], h0: 5.5, h1: 3.1 });
  return (<><Cam t={t} keys={keys} /><Lights warm="#a8c2ff" /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.1} tamper={1} /></>);
};

/* 18. 43.20-46.40 — low: reveal Pak Rahmat sendiri pelakunya! */
const S18 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(43.2, 46.4, { x: R0[0] - 0.5, z: 7.2, ly: 2.3, dir: 1 }), -1.0);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffd59e" /><TokoRahmat t={t} kg="0.90" withScale={false} />
    <TimbanganTerbuka p={[2.0, 2.05, -1.2]} s={1.1} rot={[0.7, 0, 0]} flash={1} />
    <Person p={[3.3, 0, -0.9]} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.3} pose={{ mood: "smirk", armL: [-0.4, 0.52], armLK: 1 }} />
    <Obeng p={hw([3.3, 0, -0.9], H, [-0.4, 0.52], 0.15)} s={1.1} rot={[0.2, 0, 0.6]} />
    <HudTag t={t} keys={keys} at={T(93)} text="TERBUKTI!" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

/* 19. 46.40-49.60 — ots: Deni menyimpan salinan rekaman ke ponselnya */
const S19 = ({ t, f }: Ctx) => {
  const keys = shot.ots(46.4, 49.6, { fx: DVR[0] + 1.3, fz: DVR[2] + 0.9, tx: DVR[0], tz: DVR[2], back: 4.5, y: 2.7, ly: 2.0, side: 1.1 });
  const Dp: V3 = [DVR[0] + 1.3, 0, DVR[2] + 0.9];
  return (<><Cam t={t} keys={keys} /><Lights warm="#a8c2ff" /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.15} tamper={1} />
    <Person p={Dp} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(-1.3, -0.9)} pose={{ mood: "worry", armR: [0.3, 0.55], armRK: 1, sweat: 0.6 }} />
    <PonselDeni p={[DVR[0] + 0.85, 1.95, DVR[2] + 0.4]} s={0.48} rot={[0, -0.4, 0]} t={t} /></>);
};

/* 20. 49.60-52.50 — pull: kamera mundur di toko malam, Deni pegang ponsel erat, BERSAMBUNG */
const S20 = ({ t, f }: Ctx) => {
  const keys = at(shot.pull(49.6, 52.5, { x: DVR[0] + 1.0, z0: 5.5, z1: 11.0, ly: 2.0, y: 2.4 }), DVR[2]);
  const Dp: V3 = [DVR[0] + 1.3, 0, DVR[2] + 0.7];
  return (<><Cam t={t} keys={keys} /><Lights warm="#a8c2ff" /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.15} tamper={1} />
    <Person p={Dp} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", armR: [0.25, 0.5], armRK: 1, nerv: 0.4, sweat: 0.5 }} />
    <PonselDeni p={hw(Dp, H, [0.25, 0.5], 0.25)} s={0.42} t={t} />
    <KarungBeras p={[-3.4, 0, -4.9]} s={0.9} />
    <HudTag t={t} keys={keys} at={T(103)} text="BERSAMBUNG" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

const SC: [number, number, string, React.FC<Ctx>, ("ghost" | "zoom" | "flash")?][] = [
  [0, 2.4, "#e8dcc0", S1], [2.4, 4.9, "#e8dcc0", S2], [4.9, 7.2, "#f2c99e", S3], [7.2, 9.8, "#f0d4b2", S4],
  [9.8, 12.0, "#f0d4b2", S5, "zoom"], [12.0, 14.2, "#f0d4b2", S6], [14.2, 16.7, "#f2c99e", S7], [16.7, 19.6, "#e3ead6", S8],
  [19.6, 22.4, "#f0d4b2", S9], [22.4, 25.2, "#f0d4b2", S10, "zoom"], [25.2, 27.8, "#e8dcc0", S11], [27.8, 29.7, "#e8dcc0", S12],
  [29.7, 32.5, "#1d243b", S13], [32.5, 35.1, "#182036", S14], [35.1, 37.8, "#182036", S15], [37.8, 40.4, "#182036", S16, "flash"],
  [40.4, 43.2, "#182036", S17], [43.2, 46.4, "#2c2220", S18, "flash"], [46.4, 49.6, "#182036", S19], [49.6, 52.5, "#182036", S20],
];

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SC.map(([a, b, bg, C, tr], i) => <Scene key={i} first={i === 0} start={a} end={b} bg={bg} trans={tr}>{(c) => <C {...c} />}</Scene>)}
    <Captions />
  </AbsoluteFill>
);
