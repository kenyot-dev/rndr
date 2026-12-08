// MENIPU TIMBANGAN — Part 6 "Tak Bisa Mengelak" (53.112 dtk). Naskah: 02-videos/menipu-timbangan-part-6/naskah.md
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Person, Lights, V3, facing, seg, lerp } from "../style/kit";
import { Cam, Key } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { talking, talkWin } from "../style/puppet";
import { CHAR } from "../style/characters";
import {
  TokoRahmat, KiosHusein, Lorong, TimbanganTerbuka, PonselDeni, AmplopUang,
} from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "TimbanganPart6", durationInFrames: Math.ceil(53.112 * 30) };
const T = (i: number) => words[i]?.start ?? 0;
const PI = Math.PI;
const H = 3.4;
const at = (keys: Key[], dz = 0, dx = 0): Key[] =>
  keys.map((k) => ({ ...k, pos: [k.pos[0] + dx, k.pos[1], k.pos[2] + dz] as V3, look: [k.look[0] + dx, k.look[1], k.look[2] + dz] as V3 }));
const hw = (p: V3, h: number, tgt: [number, number], dz = 0.16): V3 => [p[0] + tgt[0] * h, p[1] + tgt[1] * h, p[2] + dz];

const R0: V3 = [4.8, 0, -0.9];

/* 1. 0.00-2.60 — ots: Rahmat menawarkan amplop uang kepada Deni */
const S1 = ({ t, f }: Ctx) => {
  const keys = shot.ots(0, 2.6, { fx: 9.8, fz: -0.2, tx: 12.6, tz: -0.4, back: 4.8, y: 2.7, ly: 2.0, side: 1.2 });
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <AmplopUang p={[11.2, 1.66, -1.1]} s={1.1} rot={[0, 0.2, 0]} />
    <Person p={[9.8, 0, -0.2]} h={H} look={CHAR.rahmat} f={f} yaw={facing(2.8, -0.2)} pose={{ mood: "smirk", armR: [0.35, 0.48], armRK: 1 }} />
    <Person p={[12.6, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.25} pose={{ mood: "deadpan", arms: "chest" }} /></>);
};

/* 2. 2.60-5.50 — rack: dari amplop ke wajah Deni yang menatap tajam */
const S2 = ({ t, f }: Ctx) => {
  const keys = at(shot.rack(2.6, 5.5, { x0: 11.2, x1: 12.6, z: 6.4, ly: 2.0 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <AmplopUang p={[11.2, 1.66, -1.1]} s={1.1} rot={[0, 0.2, 0]} />
    <Person p={[12.6, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "angry", arms: "chest" }} /></>);
};

/* 3. 5.50-9.20 — plunge: close ke amplop uang di meja */
const S3 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(5.5, 9.2, { x: 11.2, y: 1.7, z: -1.1, h0: 6.2, h1: 3.4 });
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <AmplopUang p={[11.2, 1.66, -1.1]} s={1.3} rot={[0, 0.25, 0]} /></>);
};

/* 4. 9.20-13.50 — orbit: Rahmat membujuk Deni melupakan kejadian */
const S4 = ({ t, f }: Ctx) => {
  const keys = shot.orbit(9.2, 13.5, { cx: 11.2, cz: -0.4, r: 7.0, y: 2.4, ly: 2.0, a0: -0.35, a1: 0.35 });
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <AmplopUang p={[11.2, 1.66, -1.1]} s={1.1} />
    <Person p={[9.8, 0, -0.2]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.3} pose={{ mood: "smile", arms: "shrug", armK: 0.7, talk: talking(t, [talkWin(words, 24, 37)]) }} />
    <Person p={[12.6, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.25} pose={{ mood: "deadpan", arms: "chest" }} /></>);
};

/* 5. 13.50-16.30 — close: Deni tegas menolak */
const S5 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(13.5, 16.3, { x: 12.6, ly: 2.45, z0: 5.8, z1: 4.7 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[12.6, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "angry", arms: "chest", tilt: Math.sin(t * 7) * 0.04, talk: talking(t, [talkWin(words, 39, 40)]) }} /></>);
};

/* 6. 16.30-20.40 — push: Deni mengingatkan kerugian pelanggan */
const S6 = ({ t, f }: Ctx) => {
  const keys = at(shot.push(16.3, 20.4, { x: 11.8, z0: 8.2, z1: 5.8, ly: 2.1 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[12.6, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.25} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 41, 50)]) }} />
    <Person p={[9.8, 0, -0.2]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.3} pose={{ mood: "angry", arms: "down" }} /></>);
};

/* 7. 20.40-23.80 — low: Deni berdiri teguh */
const S7 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(20.4, 23.8, { x: 12.4, z: 6.8, ly: 2.3, dir: -1 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[12.6, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "angry", arms: "chest", talk: talking(t, [talkWin(words, 51, 55)]) }} /></>);
};

/* 8. 23.80-27.00 — dutch: Rahmat emosi mengancam Deni */
const S8 = ({ t, f }: Ctx) => {
  const keys = at(shot.dutch(23.8, 27.0, { x: 10.2, y: 2.2, ly: 2.1, z0: 7.4, z1: 5.6, dir: 1 }), -0.3);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[9.8, 0, -0.2]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.3} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 56, 67)]), sweat: 0.6 }} /></>);
};

/* 9. 27.00-30.20 — whip: dari Rahmat ke Deni yang tenang */
const S9 = ({ t, f }: Ctx) => {
  const keys = at(shot.whip(27.0, 30.2, { x0: 9.8, x1: 12.6, z: 7.4, ly: 2.1 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[9.8, 0, -0.2]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.3} pose={{ mood: "angry", arms: "point" }} />
    <Person p={[12.6, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.25} pose={{ mood: "deadpan", arms: "chest" }} /></>);
};

/* 10. 30.20-34.10 — pan: Deni menunjuk Pak Husein yang sudah pegang salinan bukti */
const S10 = ({ t, f }: Ctx) => {
  const keys = at(shot.pan(30.2, 34.1, { x0: 12.6, x1: 14.4, z: 7.4, ly: 2.1 }), -0.4);
  const Hp: V3 = [14.4, 0, -0.6];
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[12.6, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.25} pose={{ mood: "deadpan", arms: "point" }} />
    <Person p={Hp} h={H} look={CHAR.husein} f={f} yaw={-PI * 0.2} pose={{ mood: "deadpan", armL: [-0.32, 0.55], armLK: 1 }} />
    <PonselDeni p={hw(Hp, H, [-0.32, 0.55], 0.22)} s={0.45} t={t} /></>);
};

/* 11. 34.10-38.30 — track: pengelola pasar datang ke toko Pak Rahmat */
const S11 = ({ t, f }: Ctx) => {
  const keys = shot.track(34.1, 38.3, { x0: -4.4, x1: 1.6, z: 9.2, ly: 1.9 });
  const k = seg(t, 34.3, 38.0), x = lerp(-4.4, 1.4, k);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" /><Lorong />
    <Person p={[x, 0, 1.0]} h={H} look={CHAR.pengelola} f={f} yaw={PI / 2} pose={{ mood: "deadpan", walk: (x + 4.4) * WALK, speed: 0.9 }} />
    <Person p={[x - 1.5, 0, 1.4]} h={H} look={CHAR.pengelola2} f={f} yaw={PI / 2} pose={{ mood: "deadpan", walk: (x + 4.4) * WALK + 0.8, speed: 0.9 }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "worry", arms: "down", sweat: 0.6 }} /></>);
};

/* 12. 38.30-42.20 — plunge: pengelola menemukan pengaturan timbangan yang tidak sesuai */
const S12 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(38.3, 42.2, { x: 2.0, y: 2.05, z: -1.2, h0: 7.4, h1: 4.1 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} withScale={false} />
    <TimbanganTerbuka p={[2.0, 2.05, -1.2]} s={1.2} rot={[0.75, 0, 0]} flash={1} />
    <Person p={[0.7, 0, -0.8]} h={H} look={CHAR.pengelola} f={f} yaw={PI * 0.35} pose={{ mood: "angry", arms: "point" }} /></>);
};

/* 13. 42.20-44.80 — ots: rekaman CCTV di ponsel diperlihatkan */
const S13 = ({ t, f }: Ctx) => {
  const keys = shot.ots(42.2, 44.8, { fx: 1.4, fz: 0.4, tx: 3.4, tz: -0.8, back: 5.0, y: 2.8, ly: 2.1, side: 1.2 });
  const Hp: V3 = [1.4, 0, 0.4];
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.90" />
    <Person p={Hp} h={H} look={CHAR.pengelola} f={f} yaw={facing(2.0, -1.2)} pose={{ mood: "angry", armR: [0.35, 0.56], armRK: 1 }} />
    <PonselDeni p={hw(Hp, H, [0.35, 0.56], -0.1)} s={0.5} rot={[0, -0.4, 0]} t={t} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "shock", arms: "down", sweat: 0.9 }} /></>);
};

/* 14. 44.80-48.20 — close: Pak Rahmat terdiam membeku */
const S14 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(44.8, 48.2, { x: R0[0], ly: 2.45, z0: 5.8, z1: 4.7 }), -0.9);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.90" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "shock", arms: "down", sweat: 1, nerv: 0.5, hunch: 0.15 }} /></>);
};

/* 15. 48.20-50.40 — high: Pak Rahmat terpojok di depan pengelola & warga */
const S15 = ({ t, f }: Ctx) => {
  const keys = at(shot.high(48.2, 50.4, { x: 3.2, ly: 1.5, z: 7.4 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.90" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.35, sweat: 1 }} />
    <Person p={[1.4, 0, 0.4]} h={H} look={CHAR.pengelola} f={f} yaw={PI * 0.85} pose={{ mood: "angry", arms: "point" }} />
    <Person p={[0.0, 0, 0.8]} h={H} look={CHAR.husein} f={f} yaw={PI * 0.88} pose={{ mood: "deadpan", arms: "chest" }} />
    <HudTag t={t} keys={keys} at={T(113)} text="TERBONGKAR!" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

/* 16. 50.40-53.20 — drone: toko & kios dari atas, BERSAMBUNG */
const S16 = ({ t, f }: Ctx) => {
  const keys = shot.drone(50.4, 53.2, { x: 5.0, ly: 2.2, z0: 9.0, z1: 24.0, y0: 3.0, y1: 11.5 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.90" /><KiosHusein kg="1.00" /><Lorong />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", hunch: 0.3 }} />
    <Person p={[1.4, 0, 0.4]} h={H} look={CHAR.pengelola} f={f} pose={{ mood: "deadpan", arms: "chest" }} />
    <HudTag t={t} keys={keys} at={T(116)} text="BERSAMBUNG" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

const SC: [number, number, string, React.FC<Ctx>, ("ghost" | "zoom" | "flash")?][] = [
  [0, 2.6, "#e3ead6", S1], [2.6, 5.5, "#e3ead6", S2], [5.5, 9.2, "#e3ead6", S3, "zoom"], [9.2, 13.5, "#e3ead6", S4],
  [13.5, 16.3, "#e3ead6", S5], [16.3, 20.4, "#e3ead6", S6], [20.4, 23.8, "#e3ead6", S7], [23.8, 27.0, "#e3ead6", S8, "flash"],
  [27.0, 30.2, "#e3ead6", S9], [30.2, 34.1, "#e3ead6", S10], [34.1, 38.3, "#8ed0ff", S11], [38.3, 42.2, "#e8dcc0", S12, "zoom"],
  [42.2, 44.8, "#e8dcc0", S13], [44.8, 48.2, "#e8dcc0", S14, "flash"], [48.2, 50.4, "#e8dcc0", S15], [50.4, 53.2, "#8ed0ff", S16],
];

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SC.map(([a, b, bg, C, tr], i) => <Scene key={i} first={i === 0} start={a} end={b} bg={bg} trans={tr}>{(c) => <C {...c} />}</Scene>)}
    <Captions />
  </AbsoluteFill>
);
