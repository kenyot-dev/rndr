// MENIPU TIMBANGAN — Part 7 "Harga Kecurangan" (60.144 dtk). Naskah: 02-videos/menipu-timbangan-part-7/naskah.md
// ATURAN 16: Adegan Al-Qur'an (S14 & S15) TIDAK ADA KARAKTER SAMA SEKALI (hanya MushafQuran + suasana ruangan).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Person, Lights, V3, facing, seg, lerp } from "../style/kit";
import { Cam, Key } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { CHAR } from "../style/characters";
import { Shaft } from "../style/props";
import {
  TokoRahmat, KiosHusein, RumahRahmat, MasjidPasar, MasjidDalam, Lorong,
  TimbanganTerbuka, BukuTransaksi, Uang, MushafQuran,
} from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "TimbanganPart7", durationInFrames: Math.ceil(60.144 * 30) };
const T = (i: number) => words[i]?.start ?? 0;
const PI = Math.PI;
const H = 3.4;
const at = (keys: Key[], dz = 0, dx = 0): Key[] =>
  keys.map((k) => ({ ...k, pos: [k.pos[0] + dx, k.pos[1], k.pos[2] + dz] as V3, look: [k.look[0] + dx, k.look[1], k.look[2] + dz] as V3 }));
const hw = (p: V3, h: number, tgt: [number, number], dz = 0.16): V3 => [p[0] + tgt[0] * h, p[1] + tgt[1] * h, p[2] + dz];
const mid = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

const R0: V3 = [4.8, 0, -0.9];

/* 1. 0.00-2.80 — pull: Rahmat kehilangan kepercayaan pelanggan */
const S1 = ({ t, f }: Ctx) => {
  const keys = at(shot.pull(0, 2.8, { x: 2.0, z0: 6.2, z1: 11.4, ly: 2.0, y: 2.3 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.90" /><Lorong />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.25 }} /></>);
};

/* 2. 2.80-6.00 — orbit: pedagang pasar berkerumun menunjuk toko Rahmat */
const S2 = ({ t, f }: Ctx) => {
  const keys = shot.orbit(2.8, 6.0, { cx: 1.5, cz: 1.2, r: 8.4, y: 2.6, ly: 2.0, a0: -0.35, a1: 0.35 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.90" /><Lorong />
    <Person p={[0.4, 0, 1.4]} h={H} look={CHAR.bapakTopi} f={f} yaw={PI * 0.8} pose={{ mood: "angry", arms: "point" }} />
    <Person p={[2.4, 0, 1.8]} h={H - 0.1} look={CHAR.ibuHijab} f={f} yaw={PI * 0.9} pose={{ mood: "shock", arms: "chest" }} />
    <Person p={[-1.4, 0, 1.6]} h={H} look={CHAR.pembeli} f={f} yaw={PI * 0.85} pose={{ mood: "angry", arms: "shrug", armK: 0.7 }} /></>);
};

/* 3. 6.00-10.30 — plunge: pemeriksaan timbangan & buku transaksi */
const S3 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(6.0, 10.3, { x: 2.4, y: 1.9, z: -1.2, h0: 7.4, h1: 4.1 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} withScale={false} />
    <TimbanganTerbuka p={[2.0, 2.05, -1.2]} s={1.15} rot={[0.7, 0, 0]} flash={1} />
    <BukuTransaksi p={[3.7, 1.95, -1.1]} s={0.26} rot={[-0.8, 0, 0]} />
    <Person p={[0.7, 0, -0.8]} h={H} look={CHAR.pengelola} f={f} yaw={PI * 0.35} pose={{ mood: "deadpan", arms: "point" }} /></>);
};

/* 4. 10.30-13.40 — low: Rahmat diminta mempertanggungjawabkan perbuatannya */
const S4 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(10.3, 13.4, { x: 3.0, z: 7.4, ly: 2.2, dir: -1 }), -0.6);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.90" />
    <Person p={[1.6, 0, 0.2]} h={H} look={CHAR.pengelola} f={f} yaw={PI * 0.8} pose={{ mood: "angry", arms: "point" }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.3, sweat: 0.6 }} /></>);
};

/* 5. 13.40-16.80 — pan: Rahmat mengembalikan kerugian uang pelanggan */
const S5 = ({ t, f }: Ctx) => {
  const keys = at(shot.pan(13.4, 16.8, { x0: 4.6, x1: 2.4, z: 7.4, ly: 2.0 }), -0.4);
  const k = seg(t, 13.8, 15.6);
  const rH = hw(R0, H, [-0.4, 0.52]), cH = hw([2.4, 0, 0.4], H - 0.1, [0.35, 0.52]);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", armL: [-0.4, 0.52], armLK: 1 - seg(t, 15.6, 16.2), hunch: 0.2 }} />
    <Person p={[2.4, 0, 0.4]} h={H - 0.1} look={CHAR.ibuPasar} f={f} yaw={PI * 0.85} pose={{ mood: "deadpan", armR: [0.35, 0.52], armRK: seg(t, 14.4, 15.2) }} />
    <Uang p={mid(rH, cH, k)} s={1.2} n={6} /></>);
};

/* 6. 16.80-20.50 — track: Bu Siti datang meminta haknya kembali */
const S6 = ({ t, f }: Ctx) => {
  const keys = shot.track(16.8, 20.5, { x0: -2.0, x1: 2.2, z: 8.6, ly: 2.0 });
  const k = seg(t, 17.0, 19.6), x = lerp(-2.0, 2.2, k);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.00" /><Lorong />
    <Person p={[x, 0, 0.6]} h={H - 0.1} look={CHAR.siti} f={f} yaw={PI / 2} pose={{ mood: "angry", walk: (x + 2.0) * WALK, speed: 0.9, arms: "point" }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.3 }} /></>);
};

/* 7. 20.50-23.80 — ots: Deni mendapat tawaran bekerja di kios Pak Husein */
const S7 = ({ t, f }: Ctx) => {
  const keys = shot.ots(20.5, 23.8, { fx: 11.4, fz: 0.4, tx: 13.2, tz: -0.6, back: 5.0, y: 2.7, ly: 2.2, side: 1.2 });
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[11.4, 0, 0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(1.8, -1.0)} pose={{ mood: "smile", armR: [0.35, 0.5], armRK: 1 }} />
    <Person p={[13.2, 0, -0.6]} h={H} look={CHAR.husein} f={f} yaw={-PI * 0.25} pose={{ mood: "smile", armL: [-0.35, 0.5], armLK: 1 }} /></>);
};

/* 8. 23.80-27.20 — high: toko Pak Rahmat kosong dan sepi */
const S8 = ({ t, f }: Ctx) => {
  const keys = at(shot.high(23.8, 27.2, { x: 2.6, ly: 1.5, z: 8.6 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.00" curang={false} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.35 }} /></>);
};

/* 9. 27.20-31.60 — crane: toko Rahmat sepi, sementara kios Husein ramai pelanggan */
const S9 = ({ t, f }: Ctx) => {
  const keys = shot.crane(27.2, 31.6, { x: 7.0, z: 12.0, ly: 2.0, dir: 1 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.00" curang={false} /><KiosHusein kg="1.00" /><Lorong />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.3 }} />
    <Person p={[13.2, 0, -0.6]} h={H} look={CHAR.husein} f={f} pose={{ mood: "smile", arms: "chest" }} />
    <Person p={[11.4, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "smile", arms: "up", armK: 0.5 }} />
    <Person p={[11.6, 0, 1.0]} h={H - 0.1} look={CHAR.siti} f={f} yaw={PI * 0.88} pose={{ mood: "smile", arms: "down" }} />
    <Person p={[10.0, 0, 1.4]} h={H} look={CHAR.pembeli} f={f} yaw={PI * 0.9} pose={{ mood: "smile", arms: "down" }} />
    <Person p={[13.4, 0, 1.2]} h={H - 0.1} look={CHAR.ibuPasar} f={f} yaw={PI * 0.9} pose={{ mood: "smile", arms: "down" }} /></>);
};

/* 10. 31.60-35.40 — push: di rumah, Bu Aminah mengetahui kenyataan usaha suaminya */
const S10 = ({ t, f }: Ctx) => {
  const keys = at(shot.push(31.6, 35.4, { x: -2.0, z0: 8.6, z1: 5.8, ly: 2.0 }), -1.8);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe0b8" /><RumahRahmat />
    <Person p={[-1.4, 0, -2.0]} h={H - 0.1} look={CHAR.aminah} f={f} yaw={-PI * 0.25} pose={{ mood: "sad", arms: "head", armK: 0.7, hunch: 0.2 }} />
    <Person p={[-3.6, 0, -2.2]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.25} pose={{ mood: "sad", arms: "down", hunch: 0.35 }} /></>);
};

/* 11. 35.40-39.40 — dutch: Pak Rahmat tertunduk di rumah, Bu Aminah berpaling */
const S11 = ({ t, f }: Ctx) => {
  const keys = at(shot.dutch(35.4, 39.4, { x: -2.6, y: 2.1, ly: 1.9, z0: 7.4, z1: 5.6, dir: -1 }), -1.8);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffd5a8" /><RumahRahmat />
    <Person p={[-3.6, 0, -2.2]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.45 }} />
    <Person p={[-1.2, 0, -2.0]} h={H - 0.1} look={CHAR.aminah} f={f} yaw={PI * 0.65} pose={{ mood: "sad", arms: "chest", hunch: 0.15 }} /></>);
};

/* 12. 39.40-43.60 — close: Pak Rahmat penuh penyesalan */
const S12 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(39.4, 43.6, { x: -3.6, ly: 2.35, z0: 5.8, z1: 4.7 }), -2.2);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffd5a8" /><RumahRahmat />
    <Person p={[-3.6, 0, -2.2]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.3, sweat: 0.5 }} /></>);
};

/* 13. 43.60-47.00 — rack: dari Rahmat menoleh ke masa lalunya / bayangan */
const S13 = ({ t, f }: Ctx) => {
  const keys = at(shot.rack(43.6, 47.0, { x0: -3.6, x1: 3.6, z: 8.0, ly: 1.8 }), -2.2);
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffd5a8" /><RumahRahmat />
    <Person p={[-3.6, 0, -2.2]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.35 }} /></>);
};

/* 14. 47.00-50.80 — push: ADEGAN AL-QUR'AN (WAJIB TANPA KARAKTER!) — Mushaf Al-Qur'an terbuka di masjid */
const S14 = ({ t }: Ctx) => {
  const keys = at(shot.push(47.0, 50.8, { x: 0, z0: 6.2, z1: 3.8, ly: 1.25, y: 2.3 }), -2.6);
  return (<><Cam t={t} keys={keys} /><Lights warm="#fff2cc" /><MasjidDalam />
    <Shaft p={[0, 3.8, -2.6]} s={[3.6, 8.0]} rot={[0.15, 0, -0.15]} o={0.22} />
    <MushafQuran p={[0, 0.45, -2.6]} s={1.55} />
    <HudTag t={t} keys={keys} at={T(109)} text="QS. AL-MUTAFFIFIN : 1-3" slot="C" major bg="#1d5a3a" wf={0.85} /></>);
};

/* 15. 50.80-54.20 — orbit: ADEGAN AL-QUR'AN (WAJIB TANPA KARAKTER!) — orbit lembut mengelilingi mushaf */
const S15 = ({ t }: Ctx) => {
  const keys = shot.orbit(50.8, 54.2, { cx: 0, cz: -2.6, r: 4.0, y: 2.4, ly: 1.25, a0: -0.35, a1: 0.35 });
  return (<><Cam t={t} keys={keys} /><Lights warm="#fff2cc" /><MasjidDalam />
    <Shaft p={[0, 3.8, -2.6]} s={[3.6, 8.0]} rot={[0.15, 0, -0.15]} o={0.22} />
    <MushafQuran p={[0, 0.45, -2.6]} s={1.55} />
    <HudTag t={t} keys={keys} at={50.8} text="QS. AL-MUTAFFIFIN : 1-3" slot="C" major bg="#1d5a3a" wf={0.85} /></>);
};

/* 16. 54.20-60.20 — drone: Masjid Pasar di pagi yang cerah, TAMAT */
const S16 = ({ t }: Ctx) => {
  const keys = shot.drone(54.2, 60.2, { x: 0, ly: 2.6, z0: 8.5, z1: 23.0, y0: 2.6, y1: 11.5 });
  return (<><Cam t={t} keys={keys} /><Lights warm="#fff6e0" /><MasjidPasar />
    <HudTag t={t} keys={keys} at={T(124)} text="TAMAT" slot="C" major bg="#1d5a3a" wf={0.7} /></>);
};

const SC: [number, number, string, React.FC<Ctx>, ("ghost" | "zoom" | "flash")?][] = [
  [0, 2.8, "#e8dcc0", S1], [2.8, 6.0, "#8ed0ff", S2], [6.0, 10.3, "#e8dcc0", S3, "zoom"], [10.3, 13.4, "#e8dcc0", S4],
  [13.4, 16.8, "#e8dcc0", S5], [16.8, 20.5, "#8ed0ff", S6], [20.5, 23.8, "#e3ead6", S7], [23.8, 27.2, "#e8dcc0", S8],
  [27.2, 31.6, "#8ed0ff", S9], [31.6, 35.4, "#cfe0cf", S10], [35.4, 39.4, "#cfe0cf", S11], [39.4, 43.6, "#cfe0cf", S12],
  [43.6, 47.0, "#cfe0cf", S13], [47.0, 50.8, "#f3e7c8", S14, "zoom"], [50.8, 54.2, "#f3e7c8", S15], [54.2, 60.2, "#a9dcff", S16],
];

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SC.map(([a, b, bg, C, tr], i) => <Scene key={i} first={i === 0} start={a} end={b} bg={bg} trans={tr}>{(c) => <C {...c} />}</Scene>)}
    <Captions />
  </AbsoluteFill>
);
