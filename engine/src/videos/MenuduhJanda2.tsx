// MENUDUH JANDA MENCURI — PART 2 "Tasnya dijelejah, uangnya tidak ada". VO 55,37 dtk (123 kata, words.json dari pengguna, dipakai apa adanya).
// 16 shot, tiap setup kamera ~3-4 detik (arahan pengguna). Subtitle VO = <Captions /> (WAJIB). Tokoh: CHAR_JANDA.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Lights, Person, V3, lerp, seg, clamp, facing } from "../style/kit";
import { Cam, FaceGroup } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { Txt } from "../style/minimarket";
import { Box, Ball } from "../style/toon";
import { Glow } from "../style/props";
import { CHAR_JANDA as C } from "../style/characters";
import { talking } from "../style/puppet";
import { LJ, RumahMarni, RumahRina, FasadRina, HalamanMarni, Gang, TasKain, MejaTeras, PonselArdi } from "../style/janda";

export const meta = { id: "MenuduhJanda2", durationInFrames: 1662 }; // ceil(55,368 dtk * 30)
const tk = (t: number, ...w: [number, number][]) => talking(t, w);
const H = 3.4;

const B = [0, 3.5, 6.92, 10.5, 14.0, 17.5, 21.0, 24.5, 28.0, 31.5, 35.5, 38.6, 42.2, 46.0, 49.6, 52.4, 55.4];
const K = [
  shot.push(B[0], B[1], { x: 0.6, ly: 2.4, z0: 12.4, z1: 9.4, y: 2.7 }),
  shot.close(B[1], B[2], { x: -0.8, ly: 2.55, z0: 6.2, z1: 4.9 }),
  shot.follow(B[2], B[3], { x: 0, z0: -1, z1: -7, gap: 9.0, y: 2.9, ly: 2.2 }),
  shot.track(B[3], B[4], { x0: 0.4, x1: 2.6, z: 10.5, y: 2.9, ly: 2.6 }),
  shot.rack(B[4], B[5], { x0: -0.7, x1: 0.6, z: 12.0 }),
  shot.pan(B[5], B[6], { x0: -0.8, x1: 3.0, z: 10.0 }),
  shot.plunge(B[6], B[7], { x: 3.4, y: 1.15, z: -3.2, h0: 11.0, h1: 8.0 }),
  shot.low(B[7], B[8], { x: 0.6, ly: 2.7, z: 10.4 }),
  shot.close(B[8], B[9], { x: 1.6, ly: 2.55, z0: 6.2, z1: 4.9 }),
  shot.ots(B[9], B[10], { fx: -2.4, fz: -0.6, tx: 1.6, tz: -1.4, back: 11.5, side: 3.6, y: 3.5, ly: 2.1 }),
  shot.dutch(B[10], B[11], { x: 0, dir: -1, z0: 12.0, z1: 10.0 }),
  shot.orbit(B[11], B[12], { cx: 1.3, cz: -3.5, r: 9, y: 3.0, ly: 2.2, a0: -0.35, a1: 0.35 }),
  shot.pull(B[12], B[13], { x: 3.2, z0: 8.5, z1: 12.5, ly: 2.2 }),
  shot.crane(B[13], B[14], { x: 1.5, z: 10.5, dir: -1, ly: 2.0 }),
  shot.close(B[14], B[15], { x: 1.3, ly: 1.9, z0: 5.6, z1: 4.6 }),
  shot.pull(B[15], B[16], { x: 1.4, z0: 6.5, z1: 10.5, ly: 2.2 }),
];

// isi tas Bu Rina di meja (sama dengan Part 1: tidak ada amplop)
const IsiTas: React.FC<{ base: V3 }> = ({ base: b }) => (<>
  <TasKain p={[b[0] - 0.9, b[1] + 0.25, b[2]]} s={0.8} rot={[-1.45, 0, 0]} open={1} />
  <Box p={[b[0] - 0.1, b[1] + 0.07, b[2] + 0.4]} s={[0.9, 0.16, 0.6]} color="#f4f1ee" line={3} /><Box p={[b[0] + 0.6, b[1] + 0.05, b[2] - 0.3]} s={[0.5, 0.1, 0.34]} color="#8a6a42" line={3} />
  <Box p={[b[0] + 0.4, b[1] + 0.04, b[2] + 0.5]} s={[0.6, 0.08, 0.5]} color="#c9a24a" line={3} />
</>);
const MEJA_TOP: V3 = [LJ.mejaRina[0], 1.0, LJ.mejaRina[2]];

// 1 — Recap: tas Bu Rina sudah digeledah (tergeletak di meja teras), Bu Marni tetap curiga.
const S1: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[0]} /><Lights /><HalamanMarni t={t} /><MejaTeras />
  <TasKain p={[1.2, 1.25, -3.0]} s={0.8} rot={[-1.45, 0, 0]} open={1} />
  <Box p={[2.3, 1.14, -2.7]} s={[0.9, 0.16, 0.6]} color="#f4f1ee" line={3} /><Box p={[3.0, 1.13, -3.3]} s={[0.5, 0.1, 0.34]} color="#8a6a42" line={3} />
  <Person p={[-0.8, 0, -1.6]} h={H} look={C.marni} f={f} pose={{ mood: "suspicious", arms: "chest" }} /></>);
// 2 — Close-up Bu Marni: tetap yakin perempuan itu pelakunya.
const S2: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[1]} /><Lights /><HalamanMarni t={t} /><MejaTeras />
  <Person p={[-0.8, 0, -1.6]} h={H} look={C.marni} f={f} pose={{ mood: "suspicious", arms: "chest", lookX: 0.4 }} /></>);
// 3 — Keesokan harinya: Bu Marni berjalan di gang menuju kontrakan Bu Rina (diikuti dari belakang).
const S3: React.FC<Ctx> = ({ t, f }) => {
  const k = clamp((t - B[2]) / (B[3] - B[2])), z = lerp(-1, -7, k);
  return (<><Cam t={t} keys={K[2]} /><Lights warm="#ffe2b0" /><Gang morning />
    <Person p={[0, 0, z]} h={H} look={C.marni} f={f} yaw={Math.PI} pose={{ mood: "angry", arms: "down", walk: (-1 - z) * WALK, speed: 0.7 }} /></>);
};
// 4 — Di depan kontrakan: Bu Marni meminta uang dikembalikan.
const S4: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[3]} /><Lights warm="#ffe2b0" /><FasadRina open={0.7} />
  <Person p={[2.4, 0, -2.6]} h={H} look={C.marni} f={f} yaw={facing(0.6 - 2.4, -5.1 + 2.6)} pose={{ mood: "angry", armR: [0.62, 0.5], talk: tk(t, [11.0, 14.2]) }} />
  <Person p={[0.6, 0, -5.1]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.1 }} /></>);
// 5 — Di dalam kontrakan: Bu Rina kembali membantah.
const S5: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[4]} /><Lights warm="#ffe0b0" /><RumahRina t={t} />
  <Person p={[-1.7, 0, -1.6]} h={H} look={C.marni} f={f} pose={{ mood: "angry", armR: [0.62, 0.62], talk: tk(t, [14.0, 15.0]) }} />
  <Person p={[1.3, 0, -1.8]} h={H} look={C.rinaJanda} f={f} pose={{ mood: t > 15.2 ? "angry" : "worry", arms: t > 15.2 ? "shrug" : "chest", talk: tk(t, [15.2, 17.4]) }} /></>);
// 6 — Bu Rina menunjukkan isi lemari dan tasnya (pan dari lemari ke meja).
const S6: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[5]} /><Lights warm="#ffe0b0" /><RumahRina t={t} lemariOpen={seg(t, 17.7, 18.6) * 0.9} /><IsiTas base={MEJA_TOP} />
  <Person p={[-2.6, 0, -1.8]} h={H} look={C.marni} f={f} pose={{ mood: "suspicious", arms: "chest" }} />
  <Person p={[1.2, 0, -2.2]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "worry", arms: "shrug", talk: tk(t, [17.5, 19.8]) }} /></>);
// 7 — Tidak ada uang yang dimaksud: tas dan isinya dari atas (plunge).
const S7: React.FC<Ctx> = ({ t }) => (<><Cam t={t} keys={K[6]} /><Lights warm="#ffe0b0" /><RumahRina t={t} lemariOpen={0.9} /><IsiTas base={MEJA_TOP} /></>);
// 8 — Bu Marni: pencuri biasanya pandai menyembunyikan barang bukti (sudut rendah).
const S8: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[7]} /><Lights warm="#ffe0b0" /><RumahRina t={t} lemariOpen={0.9} />
  <Person p={[-0.6, 0, -1.4]} h={H} look={C.marni} f={f} pose={{ mood: "angry", armR: [0.66, 0.6], talk: tk(t, [24.4, 27.8]) }} />
  <Person p={[2.2, 0, -1.8]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "sad", hunch: 0.3, arms: "down", lookX: -0.3 }} /></>);
// 9 — Close-up Bu Rina: mulai kehilangan kesabaran.
const S9: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[8]} /><Lights warm="#ffe0b0" /><RumahRina t={t} lemariOpen={0.9} />
  <Person p={[1.6, 0, -1.6]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "angry", arms: "chest", lookX: -0.4 }} /></>);
// 10 — Bu Rina mengingatkan: selama bekerja tidak pernah ada barang hilang (over-the-shoulder).
const S10: React.FC<Ctx> = ({ t, f }) => {
  const fx = -2.4, fz = -0.6, tx = 1.6, tz = -1.4;
  return (<><Cam t={t} keys={K[9]} /><Lights warm="#ffe0b0" /><RumahRina t={t} lemariOpen={0.9} />
    <Person p={[fx, 0, fz]} h={H} look={C.marni} f={f} yaw={facing(tx - fx, tz - fz)} pose={{ mood: "suspicious", arms: "chest" }} />
    <Person p={[tx, 0, tz]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "angry", arms: "shrug", talk: tk(t, [31.0, 35.3]) }} /></>);
};
// 11 — Bu Marni tidak mau mendengarkan (telapak tangan ditolakkan, wajah berpaling; kamera miring).
const S11: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[10]} /><Lights warm="#ffe0b0" /><RumahRina t={t} lemariOpen={0.9} />
  <Person p={[-1.6, 0, -1.4]} h={H} look={C.marni} f={f} pose={{ mood: "angry", armR: [0.55, 0.78], lookX: -0.7 }} />
  <Person p={[1.7, 0, -1.4]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "sad", hunch: 0.25, arms: "down" }} /></>);
// 12 — Sebelum pulang: ancaman melaporkan (kamera mengorbit).
const S12: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[11]} /><Lights warm="#ffe2b0" /><FasadRina open={0.7} />
  <Person p={[2.0, 0, -2.6]} h={H} look={C.marni} f={f} yaw={facing(0.6 - 2.0, -5.1 + 2.6)} pose={{ mood: "angry", armR: [0.62, 0.6], talk: tk(t, [39.6, 43.3]) }} />
  <Person p={[0.6, 0, -5.1]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "shock", arms: "chest" }} /></>);
// 13 — Bu Marni pergi; Bu Rina hanya bisa terdiam di ambang pintu (kamera mundur).
const S13: React.FC<Ctx> = ({ t, f }) => {
  const k = seg(t, 43.4, B[13]), x = lerp(2.0, 6.5, k), yaw = lerp(facing(0.6 - 2.0, -5.1 + 2.6), Math.PI / 2, seg(t, 43.2, 43.9));
  return (<><Cam t={t} keys={K[12]} /><Lights warm="#ffe2b0" /><FasadRina open={0.7} />
    <Person p={[x, 0, -2.6]} h={H} look={C.marni} f={f} yaw={yaw} pose={{ mood: "angry", arms: "down", walk: (x - 2.0) * WALK, speed: k > 0 && k < 1 ? 0.7 : 0 }} />
    <Person p={[0.6, 0, -5.1]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.25 }} /></>);
};
// 14 — Sementara itu di rumah Bu Marni, seseorang gelisah (tampak dari belakang; identitas belum diungkap).
const S14: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[13]} /><Lights /><RumahMarni t={t} />
  <Person p={[1.8 + Math.sin(t * 1.4) * 0.35, 0, -0.4]} h={H} look={C.ardi} f={f} yaw={Math.PI} pose={{ mood: "worry", arms: "chest", nerv: 1, hunch: 0.18, tilt: Math.sin(t * 2.2) * 0.04 }} /></>);
// 15 — Close-up: ponsel di tangan yang gemetar (hanya tangan + lengan kaus abu-abu).
const S15: React.FC<Ctx> = ({ t }) => {
  const sh = Math.sin(t * 38) * 0.025;
  return (<><Cam t={t} keys={K[14]} /><Lights /><RumahMarni t={t} />
    <FaceGroup p={[1.3 + sh, 1.8, -1.6]}>
      <Box p={[0.5, -0.35, -0.1]} s={[0.5, 1.1, 0.45]} color="#8a8f9a" line={4} rot={[0, 0, 0.95]} />
      <Ball p={[0, 0, 0]} r={0.26} color="#d6a070" ink={0.05} s={[1, 0.9, 0.8]} />
      <PonselArdi p={[-0.05, 0.38, 0.2]} s={0.85} msg="Tagihan" rot={[0, 0, 0.1]} />
      <Glow p={[-0.05, 0.38, 0.4]} r={0.8} color="#8ab4ff" o={0.35} />
    </FaceGroup>
    <Txt p={[0, 0, 0]} s={[0.01, 0.01]} text="" /></>);
};
// 16 — Penutup: Ardi sendirian (dari belakang) di ruang tengah. Kartu BERSAMBUNG (major).
const S16: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[15]} /><Lights /><RumahMarni t={t} />
  <Person p={[1.8, 0, -0.4]} h={H} look={C.ardi} f={f} yaw={Math.PI} pose={{ mood: "worry", arms: "chest", nerv: 1, hunch: 0.2 }} />
  <HudTag t={t} keys={K[15]} at={52.9} text="BERSAMBUNG" slot="C" bg="#e5233a" major /></>);

const SC: { c: React.FC<Ctx>; bg: string; trans?: "ghost" | "zoom" | "flash" }[] = [
  { c: S1, bg: "#8ed0ff" }, { c: S2, bg: "#8ed0ff" }, { c: S3, bg: "#ffe2b0", trans: "zoom" }, { c: S4, bg: "#ffd9a0" }, { c: S5, bg: "#c8bc9e", trans: "zoom" },
  { c: S6, bg: "#c8bc9e" }, { c: S7, bg: "#d2c7ac", trans: "flash" }, { c: S8, bg: "#c8bc9e" }, { c: S9, bg: "#c8bc9e", trans: "zoom" }, { c: S10, bg: "#c8bc9e" },
  { c: S11, bg: "#c8bc9e", trans: "zoom" }, { c: S12, bg: "#ffd9a0" }, { c: S13, bg: "#ffd9a0", trans: "zoom" }, { c: S14, bg: "#efe3c8", trans: "flash" },
  { c: S15, bg: "#e6d3a8", trans: "zoom" }, { c: S16, bg: "#efe3c8" },
];
export default () => (<AbsoluteFill style={{ background: "#000" }}>
  {SC.map((s, i) => <Scene key={i} first={i === 0} start={B[i]} end={B[i + 1]} trans={s.trans} bg={s.bg}>{(c) => <s.c {...c} />}</Scene>)}
  <Captions />
</AbsoluteFill>);
