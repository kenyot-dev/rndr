// MENUDUH JANDA MENCURI — PART 4 "Ada yang disembunyikan anaknya sendiri". VO 57,02 dtk (133 kata, words.json dari pengguna, dipakai apa adanya).
// 16 shot, ~3-4 detik per setup kamera (arahan pengguna). Subtitle VO = <Captions /> (WAJIB). Pak Joko muncul pertama kali.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Lights, Person, V3, lerp, seg, clamp, facing } from "../style/kit";
import { Cam, FaceGroup } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { Bubble, Txt, popK } from "../style/minimarket";
import { Box, Ball } from "../style/toon";
import { CHAR_JANDA as C } from "../style/characters";
import { talking } from "../style/puppet";
import { LJ, RumahMarni, HalamanMarni, Warung, Gang, CatatanUtang, PonselArdi, RuangJoko } from "../style/janda";
import words from "../../public/words.json";

export const meta = { id: "MenuduhJanda4", durationInFrames: 1711 }; // ceil(57,024 dtk * 30)
const T = (i: number): number => (words as { start: number }[])[i]?.start ?? 0;
const tk = (t: number, ...w: [number, number][]) => talking(t, w);
const H = 3.4;

const B = [0, 3.8, 7.9, 11.6, 14.6, 17.6, 21.3, 25.3, 29.0, 33.0, 36.3, 39.4, 43.0, 46.6, 50.5, 53.9, 57.2];
const K = [
  shot.close(B[0], B[1], { x: 0.1, ly: 1.9, z0: 5.8, z1: 4.6 }),
  shot.track(B[1], B[2], { x0: -0.6, x1: 0.6, z: 9.6, y: 2.7, ly: 2.2 }),
  shot.ots(B[2], B[3], { fx: -2.2, fz: -0.4, tx: 1.8, tz: -2.4, back: 11.5, side: 3.6, y: 3.5, ly: 2.1 }),
  shot.push(B[3], B[4], { x: -4.3, ly: 2.5, z0: 9.6, z1: 7.2, y: 2.7 }),
  shot.pan(B[4], B[5], { x0: -0.6, x1: 5.6, z: 11.0 }),
  shot.crane(B[5], B[6], { x: 0.6, z: 10.6, dir: -1, ly: 2.0 }),
  shot.low(B[6], B[7], { x: 0.1, ly: 2.7, z: 10.4 }),
  shot.orbit(B[7], B[8], { cx: 0.1, cz: 0.8, r: 11.0, y: 2.8, ly: 2.3, a0: -0.3, a1: 0.3 }),
  shot.dutch(B[8], B[9], { x: -0.4, dir: -1, z0: 8.4, z1: 6.6 }),
  shot.close(B[9], B[10], { x: 0.6, ly: 2.55, z0: 6.2, z1: 4.9 }),
  shot.follow(B[10], B[11], { x: 0, z0: -1, z1: -7, gap: 9.0, y: 2.9, ly: 2.2 }),
  shot.rack(B[11], B[12], { x0: 3.4, x1: 5.6, z: 10.6, ly: 2.4 }),
  shot.pull(B[12], B[13], { x: 5.3, z0: 9.5, z1: 12.8, ly: 3.2 }),
  shot.ots(B[13], B[14], { fx: -1.8, fz: -0.8, tx: 1.4, tz: -2.6, back: 11.0, side: 3.4, y: 3.4, ly: 2.2 }),
  shot.close(B[14], B[15], { x: -0.6, ly: 2.55, z0: 6.0, z1: 4.8 }),
  shot.pull(B[15], B[16], { x: 0.2, z0: 6.8, z1: 10.6, ly: 2.2 }),
];

// 1 — Ardi punya utang besar: tangan Ardi memegang buku catatan utang (close-up).
const S1: React.FC<Ctx> = ({ t }) => (<><Cam t={t} keys={K[0]} /><Lights /><RumahMarni t={t} />
  <FaceGroup p={[0.1 + Math.sin(t * 9) * 0.01, 1.7, -0.6]}>
    <Box p={[0.6, -0.55, -0.1]} s={[0.55, 1.2, 0.45]} color="#8a8f9a" line={4} rot={[0, 0, 0.8]} />
    <Ball p={[0.12, -0.05, 0]} r={0.28} color="#d6a070" ink={0.05} s={[1, 0.9, 0.8]} />
    <CatatanUtang p={[0, 0.95, 0.2]} s={0.95} />
  </FaceGroup></>);
// 2 — Ibunya sama sekali tidak tahu: Ardi menyembunyikan buku di belakang punggung, Bu Marni lewat tanpa curiga (track).
const S2: React.FC<Ctx> = ({ t, f }) => {
  const k = clamp((t - B[1]) / (B[2] - B[1])), mx = lerp(-4.5, 4.5, k);
  return (<><Cam t={t} keys={K[1]} /><Lights /><RumahMarni t={t} />
    <Person p={[mx, 0, -3.4]} h={H} look={C.marni} f={f} yaw={Math.PI / 2} pose={{ mood: "smile", arms: "down", walk: (mx + 4.5) * WALK, speed: 0.5 }} />
    <CatatanUtang p={[-0.55, 1.5, -1.9]} s={0.5} rot={[0, 0.6, 0.15]} />
    <Person p={[0.0, 0, -1.4]} h={H} look={C.ardi} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.8, lookX: 0.5 }} /></>);
};
// 3 — Siska curiga memperhatikan kakaknya yang sibuk menelepon (over-the-shoulder).
const S3: React.FC<Ctx> = ({ t, f }) => {
  const fx = -2.2, fz = -0.4, tx = 1.8, tz = -2.4;
  return (<><Cam t={t} keys={K[2]} /><Lights /><RumahMarni t={t} />
    <Person p={[fx, 0, fz]} h={H} look={C.siska} f={f} yaw={facing(tx - fx, tz - fz)} pose={{ mood: "suspicious", arms: "chest" }} />
    <Person p={[tx, 0, tz]} h={H} look={C.ardi} f={f} pose={{ mood: "worry", armR: [0.18, 0.86], nerv: 0.9, hunch: 0.15, talk: tk(t, [9.2, 11.4]) }} />
    <PonselArdi p={[tx + 0.68, 2.25, tz + 0.2]} s={0.55} rot={[0, 0, -0.2]} on={1} msg="..." /></>);
};
// 4 — Telepon dari penagih utang: Ardi di halaman menerima telepon, gelembung "BAYAR!" muncul.
const S4: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[3]} /><Lights /><HalamanMarni t={t} />
  <Person p={[-4.3, 0, -1.2]} h={H} look={C.ardi} f={f} pose={{ mood: "worry", armR: [0.18, 0.86], nerv: 1.2, hunch: 0.2, lookX: -0.3 }} />
  <Bubble p={[-3.5, 5.3, -1.2]} r={0.95} k={popK(t, 12.3, 0.3)}><Txt p={[0, 0, 0.1]} s={[1.5, 0.55]} text="BAYAR!" fg="#c0392b" fs={0.55} /></Bubble>
  <PonselArdi p={[-4.3 + 0.68, 2.25, -1.0]} s={0.55} rot={[0, 0, -0.2]} on={1} msg="..." /></>);
// 5 — Siska pernah melihat Ardi keluar dari kamar ibunya (pan ke pintu kamar).
const S5: React.FC<Ctx> = ({ t, f }) => {
  const k = seg(t, 15.4, 17.0), z = lerp(-5.2, -3.4, k);
  return (<><Cam t={t} keys={K[4]} /><Lights /><RumahMarni t={t} kamarOpen={seg(t, 15.0, 15.6) * 0.8} />
    <Person p={[-1.0, 0, -1.0]} h={H} look={C.siska} f={f} pose={{ mood: "suspicious", arms: "chest" }} />
    {t > 15.4 ? <Person p={[LJ.pintuKamar[0] - 0.4, 0, z]} h={H} look={C.ardi} f={f} pose={{ mood: "worry", arms: "chest", nerv: 1, lookX: -0.7 }} /> : null}</>);
};
// 6 — Rumah sedang sepi; Siska menghampiri Ardi untuk bertanya (kamera turun).
const S6: React.FC<Ctx> = ({ t, f }) => {
  const k = seg(t, B[5] + 0.3, 20.6), x = lerp(-4.2, -0.2, k);
  return (<><Cam t={t} keys={K[5]} /><Lights /><RumahMarni t={t} />
    <Person p={[3.0, 0, -2.8]} h={H} look={C.ardi} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.6 }} />
    <Person p={[x, 0, -2.8]} h={H} look={C.siska} f={f} yaw={Math.PI / 2} pose={{ mood: "suspicious", arms: "down", walk: (x + 4.2) * WALK, speed: k > 0 && k < 1 ? 0.55 : 0 }} /></>);
};
// 7 — Ardi marah dan melarang adiknya ikut campur (halaman, sudut rendah).
const S7: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[6]} /><Lights /><HalamanMarni t={t} pagar={false} />
  <Person p={[-1.2, 0, -1.4]} h={H} look={C.siska} f={f} pose={{ mood: "worry", arms: "chest", hunch: 0.1 }} />
  <Person p={[1.3, 0, -1.4]} h={H} look={C.ardi} f={f} pose={{ mood: "angry", armL: [-0.6, 0.55], talk: tk(t, [22.0, 25.2]) }} /></>);
// 8 — Bu Marni masih yakin pelakunya Bu Rina: bercerita pada tetangga di warung (kamera mengorbit).
const S8: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[7]} /><Lights /><Warung t={t} />
  <Person p={[-1.2, 0, 0.8]} h={H} look={C.marni} f={f} pose={{ mood: "angry", armR: [0.45, 0.5], talk: tk(t, [26.9, 29.0]) }} />
  <Person p={[1.4, 0, 0.8]} h={3.3} look={C.wargaA} f={f} pose={{ mood: "suspicious", arms: "chest", tilt: -0.05 }} /></>);
// 9 — Ia berencana membawa masalah ke ketua RT (gelembung "RT").
const S9: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[8]} /><Lights /><HalamanMarni t={t} />
  <Person p={[-0.6, 0, -1.4]} h={H} look={C.marni} f={f} pose={{ mood: "angry", arms: "chest", talk: tk(t, [30.2, 33.0]) }} />
  <Bubble p={[0.8, 4.3, -1.4]} r={0.75} k={popK(t, T(74), 0.3)}><Txt p={[0, 0, 0.1]} s={[1.4, 0.7]} text="RT" fg="#2a2a34" fs={0.9} /></Bubble></>);
// 10 — Siska tidak tega melihat Bu Rina terus dituduh tanpa bukti (close-up).
const S10: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[9]} /><Lights /><RumahMarni t={t} />
  <Person p={[0.6, 0, -1.6]} h={H} look={C.siska} f={f} pose={{ mood: "sad", arms: "chest", hunch: 0.1, lookX: -0.3 }} /></>);
// 11 — Siska berjalan menuju rumah Pak Joko (gang, diikuti dari belakang).
const S11: React.FC<Ctx> = ({ t, f }) => {
  const k = clamp((t - B[10]) / (B[11] - B[10])), z = lerp(-1, -7, k);
  return (<><Cam t={t} keys={K[10]} /><Lights /><Gang />
    <Person p={[0, 0, z]} h={H} look={C.siska} f={f} yaw={Math.PI} pose={{ mood: "worry", arms: "down", walk: (-1 - z) * WALK, speed: 0.7 }} /></>);
};
// 12 — Pak Joko (pertama kali): tetangga dengan kamera CCTV mengarah ke halaman rumah Bu Marni (rack dari Siska ke Pak Joko).
const S12: React.FC<Ctx> = ({ t, f }) => {
  const k = clamp((t - B[11]) / (B[12] - B[11])), x = lerp(2.6, 4.2, k);
  return (<><Cam t={t} keys={K[11]} /><Lights /><HalamanMarni t={t} />
    <Person p={[x, 0, -1.4]} h={H} look={C.siska} f={f} yaw={Math.PI / 2} pose={{ mood: "worry", arms: "down", walk: (x - 2.6) * WALK, speed: 0.5 }} />
    <Person p={[6.0, 0, -1.6]} h={H} look={C.joko} f={f} pose={{ mood: "deadpan", arms: "chest" }} /></>);
};
// 13 — Siska meminta izin melihat rekaman; kamera mundur menampakkan CCTV di dinding.
const S13: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[12]} /><Lights /><HalamanMarni t={t} />
  <Person p={[4.6, 0, -1.4]} h={H} look={C.siska} f={f} pose={{ mood: "worry", armR: [0.12, 0.45], armL: [-0.12, 0.45], talk: tk(t, [44.4, 46.5]) }} />
  <Person p={[6.2, 0, -1.6]} h={H} look={C.joko} f={f} pose={{ mood: "deadpan", arms: "chest" }} /></>);
// 14 — Pak Joko membuka rekaman: monitor di ruang tamunya (layar masih sepi, belum menampakkan apa-apa).
const S14: React.FC<Ctx> = ({ t, f }) => {
  const fx = -1.8, fz = -0.8, tx = 1.4, tz = -2.6;
  return (<><Cam t={t} keys={K[13]} /><Lights /><RuangJoko t={t} />
    <Person p={[fx, 0, fz]} h={H} look={C.siska} f={f} yaw={facing(tx - fx, tz - fz)} pose={{ mood: "worry", arms: "chest" }} />
    <Person p={[tx, 0, tz]} h={H} look={C.joko} f={f} pose={{ mood: "deadpan", armR: [0.3, 0.55], talk: tk(t, [48.6, 50.2]) }} /></>);
};
// 15 — Beberapa menit kemudian: wajah Siska berubah (close-up).
const S15: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[14]} /><Lights /><RuangJoko t={t} />
  <Person p={[-0.6, 0, -1.4]} h={H} look={C.siska} f={f} pose={{ mood: t < 52.3 ? "worry" : "shock", arms: t < 52.3 ? "chest" : "head", lookX: 0.5 }} /></>);
// 16 — Penutup: Siska & Pak Joko menatap layar; kartu BERSAMBUNG (major).
const S16: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[15]} /><Lights /><RuangJoko t={t} />
  <Person p={[-1.2, 0, -1.4]} h={H} look={C.siska} f={f} pose={{ mood: "shock", arms: "head" }} />
  <Person p={[1.4, 0, -1.6]} h={H} look={C.joko} f={f} pose={{ mood: "deadpan", arms: "chest" }} />
  <HudTag t={t} keys={K[15]} at={54.4} text="BERSAMBUNG" slot="C" bg="#e5233a" major /></>);

const SC: { c: React.FC<Ctx>; bg: string; trans?: "ghost" | "zoom" | "flash" }[] = [
  { c: S1, bg: "#efe3c8" }, { c: S2, bg: "#efe3c8", trans: "zoom" }, { c: S3, bg: "#efe3c8" }, { c: S4, bg: "#8ed0ff", trans: "zoom" },
  { c: S5, bg: "#efe3c8", trans: "flash" }, { c: S6, bg: "#efe3c8" }, { c: S7, bg: "#8ed0ff", trans: "zoom" }, { c: S8, bg: "#e4d6a6" },
  { c: S9, bg: "#8ed0ff", trans: "zoom" }, { c: S10, bg: "#efe3c8" }, { c: S11, bg: "#9ec5e8", trans: "zoom" }, { c: S12, bg: "#8ed0ff" },
  { c: S13, bg: "#8ed0ff", trans: "zoom" }, { c: S14, bg: "#d4dcc8", trans: "flash" }, { c: S15, bg: "#d4dcc8", trans: "zoom" }, { c: S16, bg: "#d4dcc8" },
];
export default () => (<AbsoluteFill style={{ background: "#000" }}>
  {SC.map((s, i) => <Scene key={i} first={i === 0} start={B[i]} end={B[i + 1]} trans={s.trans} bg={s.bg}>{(c) => <s.c {...c} />}</Scene>)}
  <Captions />
</AbsoluteFill>);
