// MENIPU TIMBANGAN — Part 4 "Deni Dipecat" (56.952 dtk). Naskah: 02-videos/menipu-timbangan-part-4/naskah.md
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Person, Lights, V3, facing, seg, lerp } from "../style/kit";
import { Cam, Key } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { talking, talkWin } from "../style/puppet";
import { CHAR } from "../style/characters";
import {
  LAYOUT, TokoRahmat, KiosHusein, DapurPelanggan, Lorong,
  Timbangan, BerasKemasan, PonselDeni, KardusBarang,
} from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "TimbanganPart4", durationInFrames: Math.ceil(56.952 * 30) };
const T = (i: number) => words[i]?.start ?? 0;
const PI = Math.PI;
const H = 3.4;
const at = (keys: Key[], dz = 0, dx = 0): Key[] =>
  keys.map((k) => ({ ...k, pos: [k.pos[0] + dx, k.pos[1], k.pos[2] + dz] as V3, look: [k.look[0] + dx, k.look[1], k.look[2] + dz] as V3 }));
const hw = (p: V3, h: number, tgt: [number, number], dz = 0.16): V3 => [p[0] + tgt[0] * h, p[1] + tgt[1] * h, p[2] + dz];
const Pack: React.FC<{ p: V3; s?: number; kg?: string; rot?: V3 }> = ({ p, s = 0.9, kg = "1 KG", rot }) =>
  <BerasKemasan p={[p[0], p[1] - 0.5 * s, p[2]]} s={s} kg={kg} rot={rot} />;

const R0: V3 = [4.8, 0, -0.9];
const D0: V3 = [-1.4, 0, -0.6];

/* 1. 0.00-2.40 — dutch: Pak Rahmat menunjuk marah ke Deni */
const S1 = ({ t, f }: Ctx) => {
  const keys = at(shot.dutch(0, 2.4, { x: 2.2, y: 2.2, ly: 2.1, z0: 8.6, z1: 6.4, dir: 1 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.3} pose={{ mood: "angry", arms: "point" }} />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.25} pose={{ mood: "shock", arms: "down", hunch: 0.15 }} /></>);
};

/* 2. 2.40-5.60 — ots: dari belakang Deni melindungi pelanggan */
const S2 = ({ t, f }: Ctx) => {
  const keys = shot.ots(2.4, 5.6, { fx: 1.4, fz: 0.2, tx: R0[0], tz: R0[2], back: 5.2, y: 2.9, ly: 2.2, side: 1.3 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={[1.4, 0, 0.2]} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(R0[0] - 1.4, R0[2] - 0.2)} pose={{ mood: "angry", arms: "point", armK: 0.8 }} />
    <Person p={[0.1, 0, 0.7]} h={H - 0.1} look={CHAR.siti} f={f} yaw={PI * 0.85} pose={{ mood: "worry", arms: "chest" }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.2} pose={{ mood: "angry", arms: "chest" }} /></>);
};

/* 3. 5.60-9.80 — track: Bu Siti datang membawa beras yang dibeli kemarin */
const S3 = ({ t, f }: Ctx) => {
  const keys = shot.track(5.6, 9.8, { x0: -4.2, x1: 1.6, z: 9.2, ly: 1.9 });
  const k = seg(t, 5.8, 9.5), x = lerp(-4.2, 1.6, k);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" /><Lorong />
    <Person p={[x, 0, 1.2]} h={H - 0.1} look={CHAR.siti} f={f} yaw={PI / 2} pose={{ mood: "angry", walk: (x + 4.2) * WALK, speed: 0.9, armR: [0.3, 0.48], armRK: 1 }} />
    <Pack p={hw([x, 0, 1.2], H - 0.1, [0.3, 0.48], 0.25)} kg="1 KG" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} /></>);
};

/* 4. 9.80-13.40 — plunge: flashback dapur Bu Siti, timbangan hanya 0.90 kg */
const S4 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(9.8, 13.4, { x: -0.2, y: 1.9, z: -2.4, h0: 7.4, h1: 4.2 });
  return (<><Cam t={t} keys={keys} /><Lights warm="#f4fbff" /><DapurPelanggan />
    <Timbangan p={[-0.2, 1.65, -2.4]} s={1.5} kg="0.90" />
    <BerasKemasan p={[-0.2, 2.3, -1.85]} s={0.9} kg="1 KG" rot={[-PI / 2, 0, 0]} />
    <Person p={[1.6, 0, -2.8]} h={H - 0.1} look={CHAR.siti} f={f} yaw={-PI * 0.3} pose={{ mood: "shock", arms: "down", sweat: 0.5 }} /></>);
};

/* 5. 13.40-16.60 — close: wajah Bu Siti kesal di dapur */
const S5 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(13.4, 16.6, { x: 1.6, ly: 2.4, z0: 5.8, z1: 4.7 }), -2.8);
  return (<><Cam t={t} keys={keys} /><Lights warm="#f4fbff" /><DapurPelanggan />
    <Timbangan p={[-0.2, 1.65, -2.4]} s={1.5} kg="0.90" />
    <Person p={[1.6, 0, -2.8]} h={H - 0.1} look={CHAR.siti} f={f} pose={{ mood: "angry", arms: "chest", lookX: -0.5 }} /></>);
};

/* 6. 16.60-19.80 — pan: di toko, Bu Siti meminta penjelasan Pak Rahmat */
const S6 = ({ t, f }: Ctx) => {
  const keys = at(shot.pan(16.6, 19.8, { x0: 1.8, x1: 4.6, z: 7.4, ly: 2.1 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={[1.8, 0, 0.4]} h={H - 0.1} look={CHAR.siti} f={f} yaw={PI * 0.85} pose={{ mood: "angry", armR: [0.42, 0.58], armRK: 1, talk: talking(t, [talkWin(words, 38, 44)]) }} />
    <Pack p={hw([1.8, 0, 0.4], H - 0.1, [0.42, 0.58], 0.25)} kg="1 KG" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "deadpan", arms: "chest" }} /></>);
};

/* 7. 19.80-22.80 — whip: Pak Rahmat langsung menyalahkan Deni */
const S7 = ({ t, f }: Ctx) => {
  const keys = at(shot.whip(19.8, 22.8, { x0: 4.8, x1: -1.2, z: 8.2, ly: 2.0 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.35} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 46, 50)]) }} />
    <Person p={[1.8, 0, 0.5]} h={H - 0.1} look={CHAR.siti} f={f} yaw={PI * 0.85} pose={{ mood: "suspicious", arms: "down" }} />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "shock", arms: "down" }} /></>);
};

/* 8. 22.80-27.00 — orbit: Rahmat menuduh Deni kurang teliti */
const S8 = ({ t, f }: Ctx) => {
  const keys = shot.orbit(22.8, 27.0, { cx: 3.0, cz: -0.4, r: 7.4, y: 2.4, ly: 2.0, a0: -0.35, a1: 0.35 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.25} pose={{ mood: "angry", arms: "shrug", armK: 0.9, talk: talking(t, [talkWin(words, 51, 58)]) }} />
    <Person p={[1.8, 0, 0.5]} h={H - 0.1} look={CHAR.siti} f={f} yaw={PI * 0.85} pose={{ mood: "angry", arms: "chest" }} /></>);
};

/* 9. 27.00-30.20 — rack: Deni langsung membantah tuduhan */
const S9 = ({ t, f }: Ctx) => {
  const keys = at(shot.rack(27.0, 30.2, { x0: 4.4, x1: -1.2, z: 8.2, ly: 2.1 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "chest" }} />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.28} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 59, 65)]) }} /></>);
};

/* 10. 30.20-33.40 — push: Deni menunjuk timbangan yang dimanipulasi */
const S10 = ({ t, f }: Ctx) => {
  const keys = at(shot.push(30.2, 33.4, { x: 0.2, z0: 8.4, z1: 5.8, ly: 2.0 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.35} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 66, 71)]) }} /></>);
};

/* 11. 33.40-36.20 — plunge: timbangan lampu merah menyala */
const S11 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(33.4, 36.2, { x: 2.0, y: 1.85, z: -1.2, h0: 7.8, h1: 4.3 });
  const fl = 0.5 + 0.5 * Math.sin(t * 14);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg={Math.sin(t * 7) > 0 ? "1.00" : "0.90"} flash={fl} /></>);
};

/* 12. 36.20-38.60 — low: Pak Rahmat semakin marah */
const S12 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(36.2, 38.6, { x: R0[0], z: 6.8, ly: 2.35, dir: 1 }), -0.9);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "up", armK: 0.85, sweat: 0.4 }} /></>);
};

/* 13. 38.60-42.40 — dutch: Rahmat memecat Deni */
const S13 = ({ t, f }: Ctx) => {
  const keys = at(shot.dutch(38.6, 42.4, { x: 1.8, y: 2.2, ly: 2.0, z0: 8.6, z1: 6.4, dir: -1 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.3} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 81, 91)]) }} />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.25} pose={{ mood: "sad", arms: "down", hunch: 0.25 }} />
    <HudTag t={t} keys={keys} at={T(90)} text="DIPECAT!" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

/* 14. 42.40-46.20 — follow: Deni keluar membawa kardus kecil */
const S14 = ({ t, f }: Ctx) => {
  const keys = shot.follow(42.4, 46.2, { x: 0.2, z0: 2.0, z1: 8.0, gap: 4.8, ly: 1.9 });
  const k = seg(t, 42.5, 46.0), z = lerp(0.5, 6.5, k);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" /><Lorong />
    <Person p={[0.2, 0, z]} h={H} look={CHAR.deniPegawai} f={f} yaw={0} pose={{ mood: "sad", walk: (z - 0.5) * WALK, speed: 0.85, armR: [0.22, 0.45], armL: [-0.22, 0.45], armRK: 1, armLK: 1 }} />
    <KardusBarang p={[0.2, 1.35, z + 0.35]} s={0.8} /></>);
};

/* 15. 46.20-50.60 — ots: Deni menemui Pak Husein dan menunjukkan rekaman di ponsel */
const S15 = ({ t, f }: Ctx) => {
  const keys = shot.ots(46.2, 50.6, { fx: 11.4, fz: 0.8, tx: 13.2, tz: -0.6, back: 5.0, y: 2.8, ly: 2.2, side: 1.2 });
  const Dp: V3 = [11.4, 0, 0.8];
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={Dp} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(13.2 - 11.4, -0.6 - 0.8)} pose={{ mood: "worry", armR: [0.35, 0.56], armRK: 1 }} />
    <PonselDeni p={hw(Dp, H, [0.35, 0.56], -0.1)} s={0.48} rot={[0, -0.5, 0]} t={t} />
    <Person p={[13.2, 0, -0.6]} h={H} look={CHAR.husein} f={f} yaw={-PI * 0.25} pose={{ mood: "shock", arms: "chest" }} /></>);
};

/* 16. 50.60-53.80 — close: Pak Husein langsung mengenali wajah Pak Rahmat */
const S16 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(50.6, 53.8, { x: 13.2, ly: 2.45, z0: 5.8, z1: 4.7 }), -0.6);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[13.2, 0, -0.6]} h={H} look={CHAR.husein} f={f} pose={{ mood: "angry", arms: "down", lookX: -0.4, sweat: 0.4 }} /></>);
};

/* 17. 53.80-57.00 — drone: toko Rahmat dan kios Husein dari atas, BERSAMBUNG */
const S17 = ({ t, f }: Ctx) => {
  const keys = shot.drone(53.8, 57.0, { x: 6.0, ly: 2.2, z0: 9.0, z1: 24.0, y0: 3.0, y1: 11.5 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" /><KiosHusein kg="1.00" /><Lorong />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "chest" }} />
    <Person p={[11.4, 0, 0.4]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "down" }} />
    <Person p={[13.2, 0, -0.6]} h={H} look={CHAR.husein} f={f} pose={{ mood: "deadpan", arms: "chest" }} />
    <HudTag t={t} keys={keys} at={T(120)} text="BERSAMBUNG" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

const SC: [number, number, string, React.FC<Ctx>, ("ghost" | "zoom" | "flash")?][] = [
  [0, 2.4, "#e8dcc0", S1], [2.4, 5.6, "#e8dcc0", S2], [5.6, 9.8, "#8ed0ff", S3], [9.8, 13.4, "#d6ebe2", S4, "zoom"],
  [13.4, 16.6, "#d6ebe2", S5], [16.6, 19.8, "#e8dcc0", S6], [19.8, 22.8, "#e8dcc0", S7], [22.8, 27.0, "#e8dcc0", S8],
  [27.0, 30.2, "#e8dcc0", S9], [30.2, 33.4, "#e8dcc0", S10], [33.4, 36.2, "#e8dcc0", S11, "zoom"], [36.2, 38.6, "#e8dcc0", S12],
  [38.6, 42.4, "#e8dcc0", S13, "flash"], [42.4, 46.2, "#8ed0ff", S14], [46.2, 50.6, "#e3ead6", S15], [50.6, 53.8, "#e3ead6", S16],
  [53.8, 57.0, "#8ed0ff", S17],
];

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SC.map(([a, b, bg, C, tr], i) => <Scene key={i} first={i === 0} start={a} end={b} bg={bg} trans={tr}>{(c) => <C {...c} />}</Scene>)}
    <Captions />
  </AbsoluteFill>
);
