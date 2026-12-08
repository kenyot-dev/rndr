// MENIPU TIMBANGAN — Part 3 "Mulai Curiga" (59.352 dtk). Naskah: 02-videos/menipu-timbangan-part-3/naskah.md
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Person, Lights, V3, facing, seg, lerp } from "../style/kit";
import { Cam, Key } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { talking, talkWin } from "../style/puppet";
import { CHAR } from "../style/characters";
import {
  LAYOUT, TokoRahmat, RumahRahmat, Lorong, KomputerCCTV, PonselDeni, KarungBeras,
} from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "TimbanganPart3", durationInFrames: Math.ceil(59.352 * 30) };
const T = (i: number) => words[i]?.start ?? 0;
const PI = Math.PI;
const H = 3.4;
const at = (keys: Key[], dz = 0, dx = 0): Key[] =>
  keys.map((k) => ({ ...k, pos: [k.pos[0] + dx, k.pos[1], k.pos[2] + dz] as V3, look: [k.look[0] + dx, k.look[1], k.look[2] + dz] as V3 }));
const hw = (p: V3, h: number, tgt: [number, number], dz = 0.14): V3 => [p[0] + tgt[0] * h, p[1] + tgt[1] * h, p[2] + dz];

const R0: V3 = [4.8, 0, -0.9];
const D0: V3 = [-2.4, 0, -2.2];
const DVR: V3 = [-5.0, 0, -3.6];

/* 1. 0.00-2.60 — low: Pak Rahmat menatap curiga ke arah Deni */
const S1 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(0, 2.6, { x: 4.2, z: 7.4, ly: 2.3, dir: -1 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.18} pose={{ mood: "suspicious", arms: "chest", lookX: -0.7 }} /></>);
};

/* 2. 2.60-5.20 — plunge: layar komputer CCTV pernah dibuka */
const S2 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(2.6, 5.2, { x: DVR[0], y: 2.1, z: DVR[2], h0: 5.8, h1: 3.3 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.15} tamper={1} /></>);
};

/* 3. 5.20-7.20 — close: wajah Rahmat mengernyit marah/curiga */
const S3 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(5.2, 7.2, { x: R0[0], ly: 2.45, z0: 6.0, z1: 4.8 }), -0.9);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "down", lookX: -0.5, sweat: 0.3 }} /></>);
};

/* 4. 7.20-10.40 — orbit: Deni sering memeriksa timbangan */
const S4 = ({ t, f }: Ctx) => {
  const keys = shot.orbit(7.2, 10.4, { cx: 1.6, cz: -1.1, r: 6.6, y: 2.4, ly: 1.9, a0: -0.35, a1: 0.35 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={[0.7, 0, -0.9]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.35} pose={{ mood: "suspicious", hunch: 0.2, armR: [0.35, 0.5], armRK: 1 }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.25} pose={{ mood: "suspicious", arms: "chest", lookX: -0.8 }} /></>);
};

/* 5. 10.40-13.30 — crane: sore/malam, Deni masih bekerja merapikan karung lebih lama */
const S5 = ({ t, f }: Ctx) => {
  const keys = shot.crane(10.4, 13.3, { x: -1.8, z: 8.6, ly: 1.9, dir: 1 });
  const bob = Math.sin(t * 3.5) * 0.05;
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffdba8" /><TokoRahmat t={t} kg="0.00" /><Lorong />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", hunch: 0.25, armR: [0.22, 0.45 + bob], armL: [-0.22, 0.45 + bob], armRK: 1, armLK: 1 }} />
    <KarungBeras p={[D0[0], 0.4 + bob * 2, D0[2] + 0.38]} s={0.8} /></>);
};

/* 6. 13.30-16.00 — track: Pak Rahmat berjalan ke komputer CCTV */
const S6 = ({ t, f }: Ctx) => {
  const keys = at(shot.track(13.3, 16.0, { x0: 2.0, x1: DVR[0] + 1.5, z: 7.4, ly: 2.0 }), -2.6);
  const k = seg(t, 13.4, 15.6), x = lerp(2.0, DVR[0] + 1.5, k);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.2} />
    <Person p={[x, 0, DVR[2] + 0.8]} h={H} look={CHAR.rahmat} f={f} yaw={-PI / 2} pose={{ mood: "suspicious", walk: (2.0 - x) * WALK, speed: 0.9 }} /></>);
};

/* 7. 16.00-19.00 — ots: Rahmat melihat rekaman sudah diputar */
const S7 = ({ t, f }: Ctx) => {
  const keys = shot.ots(16.0, 19.0, { fx: DVR[0] + 1.4, fz: DVR[2] + 0.9, tx: DVR[0], tz: DVR[2], back: 4.8, y: 2.8, ly: 2.0, side: 1.2 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.18} tamper={1} />
    <Person p={[DVR[0] + 1.4, 0, DVR[2] + 0.9]} h={H} look={CHAR.rahmat} f={f} yaw={facing(-1.4, -0.9)} pose={{ mood: "shock", armL: [-0.35, 0.52], armLK: 1, sweat: 0.6 }} /></>);
};

/* 8. 19.00-21.50 — dutch: Rahmat panik menghapus rekaman CCTV */
const S8 = ({ t, f }: Ctx) => {
  const keys = at(shot.dutch(19.0, 21.5, { x: DVR[0] + 0.6, y: 2.3, ly: 2.0, z0: 6.8, z1: 5.0, dir: 1 }), DVR[2]);
  const del = seg(t, T(42), T(46));
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.2} tamper={1} hapus={del * 0.55} />
    <Person p={[DVR[0] + 1.4, 0, DVR[2] + 0.7]} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.45} pose={{ mood: "angry", armL: [-0.38, 0.52], armLK: 1, nerv: 0.4, sweat: 0.8 }} /></>);
};

/* 9. 21.50-23.60 — plunge: layar menampilkan DIHAPUS */
const S9 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(21.5, 23.6, { x: DVR[0], y: 2.15, z: DVR[2], h0: 5.4, h1: 3.1 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.1} tamper={1} hapus={1} /></>);
};

/* 10. 23.60-26.80 — rack: dari DVR terhapus ke Deni memegang ponsel salinan */
const S10 = ({ t, f }: Ctx) => {
  const keys = at(shot.rack(23.6, 26.8, { x0: DVR[0], x1: 2.5, z: 8.4, ly: 2.0 }), -2.0);
  const Dp: V3 = [2.5, 0, -2.0];
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.15} hapus={1} />
    <Person p={Dp} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "smirk", armR: [0.3, 0.55], armRK: 1 }} />
    <PonselDeni p={hw(Dp, H, [0.3, 0.55], 0.25)} s={0.5} t={t} /></>);
};

/* 11. 26.80-29.40 — push: keesokan harinya, Rahmat memanggil Deni */
const S11 = ({ t, f }: Ctx) => {
  const keys = at(shot.push(26.8, 29.4, { x: 2.6, z0: 9.2, z1: 6.4, ly: 2.0 }), -1.0);
  const k = seg(t, 27.6, 29.3), dx = lerp(-2.4, 1.4, k);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.25} pose={{ mood: "deadpan", arms: "point", armK: 0.7 }} />
    <Person p={[dx, 0, -1.0]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI / 2} pose={{ mood: "worry", walk: (dx + 2.4) * WALK, speed: 0.9 }} /></>);
};

/* 12. 29.40-33.20 — ots: dari belakang Deni, Rahmat menanyakan alasan */
const S12 = ({ t, f }: Ctx) => {
  const keys = shot.ots(29.4, 33.2, { fx: 1.5, fz: -0.6, tx: R0[0], tz: R0[2], back: 4.8, y: 2.8, ly: 2.2, side: 1.2 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={[1.5, 0, -0.6]} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(R0[0] - 1.5, R0[2] + 0.6)} pose={{ mood: "worry", arms: "down", hunch: 0.1 }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.2} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 60, 69)]) }} /></>);
};

/* 13. 33.20-37.60 — pan: Deni menjawab tenang */
const S13 = ({ t, f }: Ctx) => {
  const keys = at(shot.pan(33.2, 37.6, { x0: 3.8, x1: 1.4, z: 7.2, ly: 2.1 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.2} pose={{ mood: "suspicious", arms: "chest" }} />
    <Person p={[1.5, 0, -0.6]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.25} pose={{ mood: "deadpan", arms: "shrug", armK: 0.7, talk: talking(t, [talkWin(words, 70, 80)]) }} /></>);
};

/* 14. 37.60-41.00 — close: wajah Pak Rahmat semakin gelisah */
const S14 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(37.6, 41.0, { x: R0[0], ly: 2.45, z0: 5.8, z1: 4.7 }), -0.9);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.55, sweat: 0.9, lookX: Math.sin(t * 4) * 0.6 }} /></>);
};

/* 15. 41.00-43.90 — whip: Rahmat membatasi akses komputer */
const S15 = ({ t, f }: Ctx) => {
  const keys = at(shot.whip(41.0, 43.9, { x0: R0[0], x1: DVR[0] + 0.6, z: 7.4, ly: 2.0 }), -2.6);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <KomputerCCTV p={DVR} t={t} rotY={0.2} hapus={1} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "point" }} />
    <Person p={[DVR[0] + 1.5, 0, DVR[2] + 0.9]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.2} pose={{ mood: "worry", arms: "down", hunch: 0.2 }} /></>);
};

/* 16. 43.90-46.90 — orbit: di rumah, Rahmat meminta Bu Aminah mengawasi Deni */
const S16 = ({ t, f }: Ctx) => {
  const keys = shot.orbit(43.9, 46.9, { cx: -2.6, cz: -2.2, r: 7.2, y: 2.5, ly: 1.9, a0: -0.35, a1: 0.35 });
  return (<><Cam t={t} keys={keys} /><Lights warm="#ffe6c0" /><RumahRahmat />
    <Person p={[-3.8, 0, -2.2]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.35} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 96, 100)]) }} />
    <Person p={[-1.4, 0, -2.0]} h={H - 0.1} look={CHAR.aminah} f={f} yaw={-PI * 0.45} pose={{ mood: "worry", arms: "chest", hunch: 0.1 }} /></>);
};

/* 17. 46.90-50.60 — high: malamnya, Deni keluar ruang penyimpanan memasukkan ponsel ke saku */
const S17 = ({ t, f }: Ctx) => {
  const keys = at(shot.high(46.9, 50.6, { x: -1.6, ly: 1.5, z: 7.0 }), -1.8);
  const put = seg(t, T(106), T(109));
  const Dp: V3 = [-1.6, 0, -2.2];
  return (<><Cam t={t} keys={keys} /><Lights warm="#9ab4e8" /><TokoRahmat t={t} kg="0.00" />
    <Person p={Dp} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.25} pose={{ mood: "worry", armR: [lerp(0.28, 0.15, put), lerp(0.54, 0.34, put)], armRK: 1 - put * 0.7 }} />
    {put < 0.85 ? <PonselDeni p={hw(Dp, H, [lerp(0.28, 0.15, put), lerp(0.54, 0.34, put)], 0.2)} s={0.42} t={t} /> : null}
    <Person p={[3.8, 0, -0.6]} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.55} pose={{ mood: "suspicious", arms: "down", lookX: -0.7 }} /></>);
};

/* 18. 50.60-53.40 — low: Rahmat mengintip, yakin ada bukti */
const S18 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(50.6, 53.4, { x: 3.4, z: 6.8, ly: 2.3, dir: 1 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights warm="#9ab4e8" /><TokoRahmat t={t} kg="0.00" />
    <Person p={[3.6, 0, -0.8]} h={H} look={CHAR.rahmat} f={f} yaw={-PI * 0.3} pose={{ mood: "angry", arms: "chest", lookX: -0.6 }} /></>);
};

/* 19. 53.40-56.10 — push: ketegangan memuncak, HudTag CURIGA! */
const S19 = ({ t, f }: Ctx) => {
  const keys = at(shot.push(53.4, 56.1, { x: 3.4, z0: 7.4, z1: 5.0, ly: 2.3 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights warm="#9ab4e8" /><TokoRahmat t={t} kg="0.00" />
    <Person p={[3.6, 0, -0.8]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "down", nerv: 0.4, sweat: 0.5 }} />
    <HudTag t={t} keys={keys} at={T(117)} text="CURIGA!" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

/* 20. 56.10-59.40 — pull: toko malam, Rahmat & Deni berseberangan, BERSAMBUNG */
const S20 = ({ t, f }: Ctx) => {
  const keys = at(shot.pull(56.1, 59.4, { x: 0.8, z0: 6.4, z1: 11.4, ly: 2.0, y: 2.5 }), -1.2);
  return (<><Cam t={t} keys={keys} /><Lights warm="#9ab4e8" /><TokoRahmat t={t} kg="0.00" /><Lorong />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.15 }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "chest" }} />
    <HudTag t={t} keys={keys} at={T(123)} text="BERSAMBUNG" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

const SC: [number, number, string, React.FC<Ctx>, ("ghost" | "zoom" | "flash")?][] = [
  [0, 2.6, "#e8dcc0", S1], [2.6, 5.2, "#e8dcc0", S2, "zoom"], [5.2, 7.2, "#e8dcc0", S3], [7.2, 10.4, "#e8dcc0", S4],
  [10.4, 13.3, "#f0d4b2", S5], [13.3, 16.0, "#e8dcc0", S6], [16.0, 19.0, "#e8dcc0", S7], [19.0, 21.5, "#e8dcc0", S8, "flash"],
  [21.5, 23.6, "#182036", S9], [23.6, 26.8, "#182036", S10], [26.8, 29.4, "#e8dcc0", S11], [29.4, 33.2, "#e8dcc0", S12],
  [33.2, 37.6, "#e8dcc0", S13], [37.6, 41.0, "#e8dcc0", S14], [41.0, 43.9, "#e8dcc0", S15], [43.9, 46.9, "#cfe0cf", S16],
  [46.9, 50.6, "#1d243b", S17], [50.6, 53.4, "#1d243b", S18], [53.4, 56.1, "#1d243b", S19, "zoom"], [56.1, 59.4, "#1d243b", S20],
];

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SC.map(([a, b, bg, C, tr], i) => <Scene key={i} first={i === 0} start={a} end={b} bg={bg} trans={tr}>{(c) => <C {...c} />}</Scene>)}
    <Captions />
  </AbsoluteFill>
);
