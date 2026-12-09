// MENUDUH JANDA MENCURI — PART 1 "Janda miskin dituduh mencuri". VO 50,16 dtk (115 kata, words.json dari pengguna, dipakai apa adanya).
// 14 shot, tiap setup kamera 3-4 detik (arahan pengguna). Subtitle VO = <Captions /> (WAJIB). Tokoh: CHAR_JANDA (bukan CHAR.rina).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Lights, Person, V3, lerp, seg, clamp, facing } from "../style/kit";
import { Cam } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { Bubble, Txt, popK } from "../style/minimarket";
import { Box, Cyl } from "../style/toon";
import { Dust } from "../style/props";
import { CHAR_JANDA as C } from "../style/characters";
import { talking } from "../style/puppet";
import { LJ, RumahMarni, RumahRina, FasadRina, HalamanMarni, Warung, Gang, TasKain, Sapu } from "../style/janda";
import words from "../../public/words.json";

export const meta = { id: "MenuduhJanda1", durationInFrames: 1505 }; // ceil(50,16 dtk * 30)
const T = (i: number): number => (words as { start: number }[])[i]?.start ?? 0;
const tk = (t: number, ...w: [number, number][]) => talking(t, w);
const H = 3.4; // tinggi tokoh dewasa

// ---- batas shot (detik global) ----
const B = [0, 3.4, 6.78, 10.4, 14.0, 17.6, 21.0, 24.6, 28.2, 31.18, 35.0, 38.4, 41.9, 46.0, 50.16];
const K = [
  shot.push(B[0], B[1], { x: 0.1, ly: 2.4, z0: 12.4, z1: 9.4, y: 2.7 }),
  shot.track(B[1], B[2], { x0: -2.5, x1: 3.0, z: 7.8 }),
  shot.rack(B[2], B[3], { x0: -2.0, x1: -4.4, z: 8.2 }),
  shot.push(B[3], B[4], { x: -4.5, ly: 2.35, y: 2.6, z0: 7.6, z1: 5.2, drift: 0.2 }),
  shot.orbit(B[4], B[5], { cx: 0, cz: -1.8, r: 8, y: 2.4, ly: 2.0, a0: -0.4, a1: 0.4 }),
  shot.dutch(B[5], B[6], { x: 0, dir: 1, z0: 12.0, z1: 10.0 }),
  shot.ots(B[6], B[7], { fx: -2.4, fz: -0.6, tx: 1.6, tz: -1.4, back: 11.5, side: 3.6, y: 3.5, ly: 2.1 }),
  shot.plunge(B[7], B[8], { x: 2.2, y: 1.15, z: -3.0, h0: 11.0, h1: 8.0 }),
  shot.low(B[8], B[9], { x: 0.3, ly: 2.7, z: 10.4 }),
  shot.pan(B[9], B[10], { x0: -1.6, x1: 1.4, z: 10.4 }),
  shot.pull(B[10], B[11], { x: 0, z0: 5.2, z1: 8.6, y: 1.7, ly: 2.2 }),
  shot.close(B[11], B[12], { x: -2.4, ly: 2.55, z0: 6.0, z1: 4.8 }),
  shot.crane(B[12], B[13], { x: 4.8, z: 9.6, dir: 1, ly: 2.2 }),
  shot.pull(B[13], B[14], { x: 1.3, z0: 7.0, z1: 10.4, ly: 2.2 }),
];

// 1 — HOOK. Halaman rumah Bu Marni: Bu Marni menuding, Bu Rina terpojok.
const S1: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[0]} /><Lights /><HalamanMarni t={t} />
  <Person p={[-1.5, 0, -2.4]} h={H} look={C.marni} f={f} pose={{ mood: "angry", armR: [0.62, 0.62], talk: tk(t, [0.2, 3.3]) }} />
  <Person p={[1.5, 0, -0.9]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "sad", hunch: 0.28, arms: "chest", lookX: -0.4 }} /></>);

// 2 — Bu Rina membersihkan ruang tengah (menyapu sambil berjalan, fase langkah = jarak).
const S2: React.FC<Ctx> = ({ t, f }) => {
  const k = clamp((t - B[1]) / (B[2] - B[1])), x = lerp(-2.5, 3.0, k), dist = (x + 2.5), dir = [1, 0] as const;
  return (<><Cam t={t} keys={K[1]} /><Lights /><RumahMarni t={t} />
    <Person p={[x, 0, -1.2]} h={H} look={C.rinaJanda} f={f} yaw={Math.PI / 2} pose={{ mood: "deadpan", arms: "hold", walk: dist * WALK, speed: 0.45, hunch: 0.12 }} />
    <Sapu p={[x + dir[0] * 1.5, 0, -1.2]} rotY={Math.PI / 2 + Math.sin(t * 6) * 0.2} lean={0.6} /><Dust t={t} area={[6, 4, 2]} /></>);
};

// 3 — Bu Marni membuka lemari: kosong. Kaget (flash).
const S3: React.FC<Ctx> = ({ t, f }) => {
  const open = seg(t, 6.9, 7.7) * 0.85, shock = t > 7.45;
  return (<><Cam t={t} keys={K[2]} /><Lights /><RumahMarni t={t} lemariOpen={open} amplop={false} />
    <Person p={[-2.0, 0, -2.0]} h={H} look={C.marni} f={f} pose={{ mood: shock ? "shock" : "worry", arms: shock ? "head" : "point", armK: shock ? 1 : 0.6, squash: shock ? -0.04 * Math.exp(-(t - 7.45) * 4) : 0 }} /></>);
};

// 4 — Amplop uang di rak tengah lemari (tempat ia biasa disimpan).
const S4: React.FC<Ctx> = ({ t }) => (<><Cam t={t} keys={K[3]} /><Lights /><RumahMarni t={t} lemariOpen={0.85} amplop glow={0.6 + Math.sin(t * 3) * 0.2} /><Dust t={t} area={[3, 4, 1.5]} /></>);

// 5 — Orang terakhir yang membersihkan ruangan: Bu Rina menyapu, tampak dari belakang.
const S5: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[4]} /><Lights /><RumahMarni t={t} lemariOpen={0.85} amplop={false} />
  <Person p={[0, 0, -1.6]} h={H} look={C.rinaJanda} f={f} yaw={Math.PI} pose={{ mood: "deadpan", arms: "hold", hunch: 0.12, squash: Math.sin(t * 6) * 0.01 }} />
  <Sapu p={[0, 0, -3.0]} rotY={Math.PI + Math.sin(t * 6) * 0.25} lean={0.6} /><Dust t={t} area={[6, 4, 2]} /></>);

// 6 — Bu Marni langsung menuduh; Bu Rina membantah. Halaman, kamera miring (dutch).
const S6: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[5]} /><Lights /><HalamanMarni t={t} />
  <Person p={[-1.5, 0, -1.4]} h={H} look={C.marni} f={f} pose={{ mood: "angry", armR: [0.64, 0.64], talk: tk(t, [17.6, 19.5]) }} />
  <Person p={[1.6, 0, -1.4]} h={H} look={C.rinaJanda} f={f} pose={{ mood: t > 19.6 ? "worry" : "shock", arms: t > 19.6 ? "shrug" : "chest", talk: tk(t, [19.64, 21.0]), hunch: 0.1 }} /></>);

// 7 — Ia bersedia tasnya diperiksa: tas kain berpindah dari tangan Bu Rina ke tangan Bu Marni (over-the-shoulder).
const S7: React.FC<Ctx> = ({ t, f }) => {
  const fx = -2.4, fz = -0.6, tx = 1.6, tz = -1.4, k = seg(t, 22.3, 22.9), arc = Math.sin(k * Math.PI) * 0.35;
  const a: V3 = [tx + 1.7, 0.55, tz + 0.2], b: V3 = [fx + 1.1, 0.75, fz - 0.5];
  return (<><Cam t={t} keys={K[6]} /><Lights /><HalamanMarni t={t} />
    <Person p={[fx, 0, fz]} h={H} look={C.marni} f={f} yaw={facing(tx - fx, tz - fz)} pose={{ mood: "suspicious", arms: "down" }} />
    <Person p={[tx, 0, tz]} h={H} look={C.rinaJanda} f={f} pose={{ mood: k > 0.5 ? "sad" : "worry", armR: k < 0.5 ? [0.5, 0.52] : undefined, arms: k < 0.5 ? undefined : "down", talk: tk(t, [21.0, 22.0]) }} />
    <TasKain p={[lerp(a[0], b[0], k), lerp(a[1], b[1], k) + arc, lerp(a[2], b[2], k)]} s={0.75} open={k > 0.9 ? 1 : 0} /></>);
};

// 8 — Isi tas dikeluarkan di meja teras: tidak ada amplop. Kamera terjun dari atas (plunge).
const Item: React.FC<{ at: number; t: number; from: V3; to: V3; children: React.ReactNode }> = ({ at, t, from, to, children }) => {
  const k = seg(t, at, at + 0.4); if (t < at) return null;
  return <group position={[lerp(from[0], to[0], k), lerp(from[1], to[1], k) + Math.sin(k * Math.PI) * 0.7, lerp(from[2], to[2], k)]}>{children}</group>;
};
const S8: React.FC<Ctx> = ({ t }) => {
  const tas: V3 = [1.3, 1.45, -3.0];
  return (<><Cam t={t} keys={K[7]} /><Lights /><HalamanMarni t={t} />
    <Box p={[2.0, 1.0, -3.0]} s={[3.6, 0.14, 2.0]} color="#9a7442" line={4} />{[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[2.0 + a * 1.6, 0.5, -3.0 + b * 0.8]} s={[0.16, 1.0, 0.16]} color="#7a5a32" line={3} />))}
    <TasKain p={tas} s={0.8} rot={[-1.45, 0, 0]} open={1} />
    <Item at={24.7} t={t} from={tas} to={[2.6, 1.16, -2.6]}><Box p={[0, 0.07, 0]} s={[0.9, 0.16, 0.6]} color="#f4f1ee" line={3} /></Item>
    <Item at={25.0} t={t} from={tas} to={[3.2, 1.3, -3.3]}><Cyl p={[0, 0.2, 0]} rt={0.16} h={0.5} color="#7ec8ff" line={3} /></Item>
    <Item at={25.3} t={t} from={tas} to={[2.2, 1.14, -3.5]}><Box p={[0, 0.05, 0]} s={[0.5, 0.1, 0.34]} color="#8a6a42" line={3} /></Item>
    <Item at={25.6} t={t} from={tas} to={[3.0, 1.13, -2.5]}><Box p={[0, 0.04, 0]} s={[0.6, 0.08, 0.5]} color="#c9a24a" line={3} /></Item></>);
};

// 9 — Bu Marni meminta Bu Rina tidak datang bekerja lagi (sudut rendah, ia berkuasa).
const S9: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[8]} /><Lights /><RumahMarni t={t} lemariOpen={0.85} amplop={false} />
  <Person p={[-1.4, 0, -1.4]} h={H} look={C.marni} f={f} pose={{ mood: "angry", armR: [0.66, 0.6], talk: tk(t, [28.5, 30.6]) }} />
  <Person p={[1.7, 0, -1.4]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "sad", hunch: 0.32, arms: "down", lookX: -0.3 }} /></>);

// 10 — Kabar menyebar di warung: dua ibu berbisik, gelembung gosip bermunculan. Pan melintasi warung.
const S10: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[9]} /><Lights /><Warung t={t} />
  <Person p={[-1.4, 0, 0.8]} h={3.3} look={C.wargaA} f={f} pose={{ mood: "suspicious", armR: [0.35, 0.62], tilt: 0.06, talk: tk(t, [31.4, 33.4]) }} />
  <Person p={[1.0, 0, 0.8]} h={3.3} look={C.wargaB} f={f} pose={{ mood: "smirk", arms: "chest", tilt: -0.05, talk: tk(t, [33.4, 35.0]) }} />
  <Bubble p={[-1.8, 5.2, 0.8]} r={0.6} k={popK(t, T(78), 0.3)}><Txt p={[0, 0, 0]} s={[1.0, 0.4]} text="..." fg="#2a2a34" fs={0.9} /></Bubble>
  <Bubble p={[0.6, 5.5, 0.8]} r={0.6} k={popK(t, T(81), 0.3)}><Txt p={[0, 0, 0]} s={[1.0, 0.4]} text="..." fg="#2a2a34" fs={0.9} /></Bubble>
  <Bubble p={[2.6, 5.0, 0.8]} r={0.6} k={popK(t, T(84), 0.3)}><Txt p={[0, 0, 0]} s={[1.0, 0.4]} text="..." fg="#2a2a34" fs={0.9} /></Bubble></>);

// 11 — Bu Rina pulang menyusuri gang, mata berkaca-kaca (berjalan ke arah kamera, kamera mundur).
const S11: React.FC<Ctx> = ({ t, f }) => {
  const k = clamp((t - B[10]) / (B[11] - B[10])), z = lerp(-7, -2, k);
  return (<><Cam t={t} keys={K[10]} /><Lights /><Gang />
    <Person p={[0, 0, z]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "cry", hunch: 0.2, arms: "down", walk: (z + 7) * WALK, speed: 0.5 }} /></>);
};

// 12 — Close-up: Bu Rina di rumah kontrakan, takut anaknya ikut menanggung malu (tempat tidur anak di belakangnya).
const S12: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[11]} /><Lights warm="#ffe0b0" /><RumahRina t={t} />
  <Person p={[-2.4, 0, -1.6]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "cry", hunch: 0.18, arms: "chest", lookX: -0.5 }} /></>);

// 13 — Keesokan harinya (pagi): Bu Marni berjalan menuju kontrakan Bu Rina. Kamera naik (crane).
const S13: React.FC<Ctx> = ({ t, f }) => {
  const k = clamp((t - B[12]) / (B[13] - B[12])), x = lerp(8.4, 2.4, Math.min(1, k * 1.0)), dist = 8.4 - x;
  return (<><Cam t={t} keys={K[12]} /><Lights warm="#ffe2b0" /><FasadRina />
    <Person p={[x, 0, -1.4]} h={H} look={C.marni} f={f} yaw={-Math.PI / 2} pose={{ mood: "angry", arms: "down", walk: dist * WALK, speed: 0.75 }} /></>);
};

// 14 — Penutup: Bu Marni mengetuk pintu Bu Rina; pintu terbuka, kamera mundur. Kartu BERSAMBUNG (major).
const S14: React.FC<Ctx> = ({ t, f }) => {
  const k = seg(t, B[13], 46.7, (x) => x), x = lerp(2.4, 2.0, k), yaw = lerp(-Math.PI / 2, -Math.PI * 0.82, seg(t, 46.4, 46.9)), walking = t < 46.75;
  const open = seg(t, 47.6, 48.3) * 0.7, rz = lerp(-6.6, -5.1, seg(t, 47.8, 48.5));
  return (<><Cam t={t} keys={K[13]} /><Lights warm="#ffe2b0" /><FasadRina open={open} />
    <Person p={[x, 0, -2.4]} h={H} look={C.marni} f={f} yaw={yaw} pose={{ mood: "angry", arms: t > 46.9 ? "point" : "down", armK: t > 46.9 ? 0.5 : 1, walk: walking ? (2.4 - x) * WALK + 0 : undefined, speed: walking ? 0.5 : 0 }} />
    {t > 47.8 ? <Person p={[LJ.pintuRina[0] + 0.3, 0, rz]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "shock", arms: "chest" }} /> : null}
    <HudTag t={t} keys={K[13]} at={48.4} text="BERSAMBUNG" slot="C" bg="#e5233a" major /></>);
};

const SC: { i: number; trans?: "ghost" | "zoom" | "flash"; bg: string; c: React.FC<Ctx> }[] = [
  { i: 0, bg: "#8ed0ff", c: S1 }, { i: 1, bg: "#efe3c8", c: S2 }, { i: 2, trans: "flash", bg: "#efe3c8", c: S3 }, { i: 3, trans: "zoom", bg: "#e6d3a8", c: S4 },
  { i: 4, bg: "#efe3c8", c: S5 }, { i: 5, trans: "zoom", bg: "#8ed0ff", c: S6 }, { i: 6, bg: "#8ed0ff", c: S7 }, { i: 7, bg: "#9fd4ff", c: S8 },
  { i: 8, trans: "zoom", bg: "#efe3c8", c: S9 }, { i: 9, bg: "#e4d6a6", c: S10 }, { i: 10, bg: "#9ec5e8", c: S11 }, { i: 11, bg: "#c8bc9e", c: S12 },
  { i: 12, trans: "zoom", bg: "#ffd9a0", c: S13 }, { i: 13, bg: "#ffd9a0", c: S14 },
];
export default () => (<AbsoluteFill style={{ background: "#000" }}>
  {SC.map((s) => <Scene key={s.i} first={s.i === 0} start={B[s.i]} end={B[s.i + 1]} trans={s.trans} bg={s.bg}>{(c) => <s.c {...c} />}</Scene>)}
  <Captions />
</AbsoluteFill>);
