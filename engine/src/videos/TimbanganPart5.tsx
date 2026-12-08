// MENIPU TIMBANGAN — Part 5 "Kumpul Bukti" (51.528 dtk). Naskah: 02-videos/menipu-timbangan-part-5/naskah.md
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Person, Lights, V3, facing, seg, lerp } from "../style/kit";
import { Cam, Key } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { talking, talkWin } from "../style/puppet";
import { CHAR } from "../style/characters";
import {
  TokoRahmat, KiosHusein, Lorong, Timbangan, AnakTimbangan,
  BerasKemasan, PonselDeni, BukuTransaksi, AmplopUang,
} from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "TimbanganPart5", durationInFrames: Math.ceil(51.528 * 30) };
const T = (i: number) => words[i]?.start ?? 0;
const PI = Math.PI;
const H = 3.4;
const at = (keys: Key[], dz = 0, dx = 0): Key[] =>
  keys.map((k) => ({ ...k, pos: [k.pos[0] + dx, k.pos[1], k.pos[2] + dz] as V3, look: [k.look[0] + dx, k.look[1], k.look[2] + dz] as V3 }));
const hw = (p: V3, h: number, tgt: [number, number], dz = 0.16): V3 => [p[0] + tgt[0] * h, p[1] + tgt[1] * h, p[2] + dz];
const mid = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

const H0: V3 = [13.2, 0, -0.8];
const D_K: V3 = [11.2, 0, 0.2];

/* 1. 0.00-2.60 — low: Pak Husein menatap serius menemukan bukti */
const S1 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(0, 2.6, { x: 13.2, z: 7.0, ly: 2.3, dir: 1 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={H0} h={H} look={CHAR.husein} f={f} pose={{ mood: "angry", arms: "chest" }} /></>);
};

/* 2. 2.60-5.50 — plunge: timbangan Rahmat curang */
const S2 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(2.6, 5.5, { x: 2.0, y: 1.85, z: -1.2, h0: 8.0, h1: 4.4 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="0.90" flash={0.5 + 0.5 * Math.sin(t * 12)} />
    <BerasKemasan p={[2.0, 1.95, -1.2]} s={0.9} kg="1 KG" /></>);
};

/* 3. 5.50-8.20 — ots: Husein melihat rekaman dari ponsel Deni */
const S3 = ({ t, f }: Ctx) => {
  const keys = shot.ots(5.5, 8.2, { fx: D_K[0], fz: D_K[2], tx: H0[0], tz: H0[2], back: 4.8, y: 2.8, ly: 2.2, side: 1.2 });
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={D_K} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(H0[0] - D_K[0], H0[2] - D_K[2])} pose={{ mood: "worry", armR: [0.35, 0.55], armRK: 1 }} />
    <PonselDeni p={hw(D_K, H, [0.35, 0.55], -0.1)} s={0.48} rot={[0, -0.45, 0]} t={t} />
    <Person p={H0} h={H} look={CHAR.husein} f={f} yaw={-PI * 0.2} pose={{ mood: "suspicious", arms: "chest" }} /></>);
};

/* 4. 8.20-12.40 — track: Husein dan Deni menguji timbangan pakai anak timbangan */
const S4 = ({ t, f }: Ctx) => {
  const keys = at(shot.track(8.2, 12.4, { x0: 12.6, x1: 10.6, z: 7.4, ly: 2.0 }), -1.0);
  const k = seg(t, 8.4, 11.4), x = lerp(12.6, 10.8, k);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[x, 0, -0.6]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI / 2} pose={{ mood: "suspicious", walk: (12.6 - x) * WALK, speed: 0.85, armR: [0.3, 0.5], armRK: 1 }} />
    <AnakTimbangan p={hw([x, 0, -0.6], H, [0.3, 0.5], 0.2)} s={0.9} />
    <Person p={H0} h={H} look={CHAR.husein} f={f} yaw={-PI * 0.35} pose={{ mood: "deadpan", arms: "point", talk: talking(t, [talkWin(words, 19, 25)]) }} /></>);
};

/* 5. 12.40-16.40 — orbit: membandingkan beberapa sampel beras di meja kios */
const S5 = ({ t, f }: Ctx) => {
  const keys = shot.orbit(12.4, 16.4, { cx: 11.2, cz: -1.1, r: 6.8, y: 2.5, ly: 1.9, a0: -0.35, a1: 0.35 });
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="0.90" />
    <BerasKemasan p={[10.8, 1.95, -1.2]} s={0.85} kg="1 KG" />
    <BerasKemasan p={[12.0, 1.65, -1.2]} s={0.85} kg="1 KG" />
    <AnakTimbangan p={[9.8, 1.65, -1.0]} s={0.9} />
    <Person p={[10.2, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.25} pose={{ mood: "worry", arms: "down" }} />
    <Person p={H0} h={H} look={CHAR.husein} f={f} yaw={-PI * 0.25} pose={{ mood: "suspicious", arms: "chest" }} /></>);
};

/* 6. 16.40-19.10 — plunge: selisih konsisten 0.90 kg */
const S6 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(16.4, 19.1, { x: 10.8, y: 1.95, z: -1.2, h0: 7.2, h1: 4.1 });
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="0.90" />
    <BerasKemasan p={[10.8, 1.95, -1.2]} s={0.9} kg="1 KG" /></>);
};

/* 7. 19.10-23.00 — pan: Husein teringat pelanggan yang mengeluh (Bu Siti, Ibu Pasar) */
const S7 = ({ t, f }: Ctx) => {
  const keys = at(shot.pan(19.1, 23.0, { x0: 13.0, x1: 10.5, z: 8.4, ly: 2.0 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="0.90" />
    <Person p={H0} h={H} look={CHAR.husein} f={f} pose={{ mood: "worry", arms: "chest" }} />
    <Person p={[11.2, 0, 0.8]} h={H - 0.1} look={CHAR.siti} f={f} yaw={PI * 0.85} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 48, 54)]) }} />
    <Person p={[9.6, 0, 0.9]} h={H - 0.1} look={CHAR.ibuPasar} f={f} yaw={PI * 0.88} pose={{ mood: "sad", arms: "shrug", armK: 0.7 }} /></>);
};

/* 8. 23.00-27.50 — crane: mengumpulkan buku transaksi dan keterangan pelanggan */
const S8 = ({ t, f }: Ctx) => {
  const keys = shot.crane(23.0, 27.5, { x: 11.4, z: 8.6, ly: 1.9, dir: 1 });
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" /><Lorong />
    <BukuTransaksi p={[11.6, 1.85, -1.0]} s={0.28} rot={[-0.7, 0, 0]} />
    <Person p={H0} h={H} look={CHAR.husein} f={f} pose={{ mood: "deadpan", arms: "chest" }} />
    <Person p={[10.2, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "down" }} />
    <Person p={[11.8, 0, 1.1]} h={H - 0.1} look={CHAR.siti} f={f} yaw={PI * 0.9} pose={{ mood: "angry", arms: "chest" }} /></>);
};

/* 9. 27.50-32.00 — push: Husein menyarankan lapor ke pengelola pasar */
const S9 = ({ t, f }: Ctx) => {
  const keys = at(shot.push(27.5, 32.0, { x: 12.2, z0: 8.4, z1: 5.8, ly: 2.1 }), -0.8);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={H0} h={H} look={CHAR.husein} f={f} yaw={-PI * 0.2} pose={{ mood: "deadpan", arms: "point", talk: talking(t, [talkWin(words, 66, 75)]) }} />
    <Person p={[10.8, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={PI * 0.25} pose={{ mood: "worry", arms: "chest" }} /></>);
};

/* 10. 32.00-36.20 — whip: Pak Rahmat tiba-tiba datang ke kios sebelah */
const S10 = ({ t, f }: Ctx) => {
  const keys = at(shot.whip(32.0, 36.2, { x0: 12.6, x1: 9.2, z: 9.0, ly: 2.0 }), 0.2);
  const k = seg(t, 33.4, 35.8), rx = lerp(7.4, 9.6, k);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" /><Lorong />
    <Person p={[rx, 0, 1.0]} h={H} look={CHAR.rahmat} f={f} yaw={PI / 2} pose={{ mood: "angry", walk: (rx - 7.4) * WALK, speed: 1.0 }} />
    <Person p={[11.4, 0, 0.2]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.3} pose={{ mood: "shock", armR: [0.3, 0.55], armRK: 1 }} />
    <PonselDeni p={hw([11.4, 0, 0.2], H, [0.3, 0.55], 0.22)} s={0.45} t={t} />
    <Person p={H0} h={H} look={CHAR.husein} f={f} pose={{ mood: "deadpan", arms: "chest" }} /></>);
};

/* 11. 36.20-39.80 — rack: Rahmat melihat ponsel Deni masih menampilkan CCTV */
const S11 = ({ t, f }: Ctx) => {
  const keys = at(shot.rack(36.2, 39.8, { x0: 9.6, x1: 11.4, z: 7.4, ly: 2.1 }), 0.0);
  const Dp: V3 = [11.4, 0, 0.2];
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[9.6, 0, 0.8]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.35} pose={{ mood: "shock", lookX: 0.6, arms: "down", sweat: 0.5 }} />
    <Person p={Dp} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.25} pose={{ mood: "worry", armR: [0.32, 0.55], armRK: 1 }} />
    <PonselDeni p={hw(Dp, H, [0.32, 0.55], 0.22)} s={0.48} t={t} /></>);
};

/* 12. 39.80-42.80 — dutch: Rahmat marah meminta Deni menghapus video */
const S12 = ({ t, f }: Ctx) => {
  const keys = at(shot.dutch(39.8, 42.8, { x: 10.6, y: 2.2, ly: 2.1, z0: 7.8, z1: 5.8, dir: 1 }), 0.2);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[9.6, 0, 0.8]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.35} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 95, 102)]) }} />
    <Person p={[11.6, 0, 0.2]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.3} pose={{ mood: "angry", arms: "chest" }} /></>);
};

/* 13. 42.80-44.20 — close: Deni tegas menolak */
const S13 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(42.8, 44.2, { x: 11.6, ly: 2.45, z0: 5.6, z1: 4.7 }), 0.2);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <Person p={[11.6, 0, 0.2]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "angry", arms: "chest", talk: talking(t, [talkWin(words, 103, 104)]) }} /></>);
};

/* 14. 44.20-48.60 — plunge: Rahmat mengeluarkan amplop uang dan meletakkannya di meja */
const S14 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(44.2, 48.6, { x: 11.4, y: 1.7, z: -1.2, h0: 7.4, h1: 4.1 });
  const put = seg(t, T(110), T(116));
  const handP: V3 = [10.3, 2.2, -0.3], deskP: V3 = [11.4, 1.66, -1.1];
  const envP = mid(handP, deskP, put);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" />
    <AmplopUang p={envP} s={1.1} rot={[0, 0.25, 0]} />
    <Person p={[9.8, 0, -0.4]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.3} pose={{ mood: "smirk", armR: [0.35, 0.5], armRK: 1 - seg(t, 47.5, 48.2) }} /></>);
};

/* 15. 48.60-51.60 — pull: kamera mundur, amplop di meja, BERSAMBUNG */
const S15 = ({ t, f }: Ctx) => {
  const keys = at(shot.pull(48.6, 51.6, { x: 11.4, z0: 6.2, z1: 11.2, ly: 2.0, y: 2.4 }), -0.4);
  return (<><Cam t={t} keys={keys} /><Lights /><KiosHusein kg="1.00" /><Lorong />
    <AmplopUang p={[11.4, 1.66, -1.1]} s={1.1} rot={[0, 0.25, 0]} />
    <Person p={[9.8, 0, -0.4]} h={H} look={CHAR.rahmat} f={f} yaw={PI * 0.3} pose={{ mood: "smirk", arms: "chest" }} />
    <Person p={[12.8, 0, -0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={-PI * 0.3} pose={{ mood: "angry", arms: "down" }} />
    <HudTag t={t} keys={keys} at={T(117)} text="BERSAMBUNG" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

const SC: [number, number, string, React.FC<Ctx>, ("ghost" | "zoom" | "flash")?][] = [
  [0, 2.6, "#e3ead6", S1], [2.6, 5.5, "#e8dcc0", S2, "zoom"], [5.5, 8.2, "#e3ead6", S3], [8.2, 12.4, "#e3ead6", S4],
  [12.4, 16.4, "#e3ead6", S5], [16.4, 19.1, "#e3ead6", S6, "zoom"], [19.1, 23.0, "#e3ead6", S7], [23.0, 27.5, "#e3ead6", S8],
  [27.5, 32.0, "#e3ead6", S9], [32.0, 36.2, "#8ed0ff", S10, "flash"], [36.2, 39.8, "#e3ead6", S11], [39.8, 42.8, "#e3ead6", S12],
  [42.8, 44.2, "#e3ead6", S13], [44.2, 48.6, "#e3ead6", S14, "zoom"], [48.6, 51.6, "#8ed0ff", S15],
];

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SC.map(([a, b, bg, C, tr], i) => <Scene key={i} first={i === 0} start={a} end={b} bg={bg} trans={tr}>{(c) => <C {...c} />}</Scene>)}
    <Captions />
  </AbsoluteFill>
);
