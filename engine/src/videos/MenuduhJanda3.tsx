// MENUDUH JANDA MENCURI — PART 3 "Fitnah menyebar ke tetangga". VO 55,30 dtk (116 kata, words.json dari pengguna, dipakai apa adanya).
// 16 shot, ~3-4 detik per setup kamera (arahan pengguna). Subtitle VO = <Captions /> (WAJIB). Tokoh: CHAR_JANDA (Nisa muncul pertama kali di sini).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Lights, Person, V3, lerp, seg, clamp, facing } from "../style/kit";
import { Cam, FaceGroup } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { Bubble, Txt, popK } from "../style/minimarket";
import { Box, Ball } from "../style/toon";
import { CHAR_JANDA as C } from "../style/characters";
import { talking } from "../style/puppet";
import { LJ, RumahMarni, RumahRina, FasadRina, HalamanMarni, Warung, Gang, TasKain, PonselWA, LapakGorengan, LightsMalam, AmplopUang } from "../style/janda";
import words from "../../public/words.json";

export const meta = { id: "MenuduhJanda3", durationInFrames: 1659 }; // ceil(55,296 dtk * 30)
const T = (i: number): number => (words as { start: number }[])[i]?.start ?? 0;
const tk = (t: number, ...w: [number, number][]) => talking(t, w);
const H = 3.4, HK = 3.2; // tinggi dewasa / Nisa (anak, digambar 0.8x di engine)

const B = [0, 3.9, 7.4, 10.9, 14.8, 17.9, 20.9, 24.6, 28.4, 32.4, 36.0, 39.9, 44.0, 47.4, 50.4, 53.0, 55.4];
const K = [
  shot.push(B[0], B[1], { x: -0.8, ly: 2.4, z0: 12.4, z1: 9.4, y: 2.7 }),
  shot.track(B[1], B[2], { x0: -1.4, x1: 1.4, z: 9.5, y: 2.6, ly: 2.2 }),
  shot.close(B[2], B[3], { x: 0, ly: 2.0, z0: 5.6, z1: 4.4 }),
  shot.pan(B[3], B[4], { x0: -1.8, x1: 1.8, z: 10.4 }),
  shot.dutch(B[4], B[5], { x: -1.4, dir: 1, z0: 11.0, z1: 9.2 }),
  shot.pull(B[5], B[6], { x: -0.5, z0: 10.5, z1: 13.5, ly: 2.2 }),
  shot.low(B[6], B[7], { x: 0.1, ly: 2.2, z: 9.6 }),
  shot.rack(B[7], B[8], { x0: -3.0, x1: 2.2, z: 11.0 }),
  shot.close(B[8], B[9], { x: 0.5, ly: 2.55, z0: 6.2, z1: 4.9 }),
  shot.crane(B[9], B[10], { x: 0.4, z: 8.4, dir: -1, ly: 2.2 }),
  shot.push(B[10], B[11], { x: -2.4, ly: 2.4, z0: 10.0, z1: 7.4, y: 2.8 }),
  shot.ots(B[11], B[12], { fx: -2.4, fz: -0.6, tx: 1.6, tz: -1.4, back: 11.5, side: 3.6, y: 3.5, ly: 2.1 }),
  shot.pull(B[12], B[13], { x: 0.8, z0: 7.5, z1: 11.5, ly: 2.2 }),
  shot.dutch(B[13], B[14], { x: 0.3, dir: -1, z0: 12.0, z1: 10.0 }),
  shot.close(B[14], B[15], { x: 0.5, ly: 2.55, z0: 6.0, z1: 4.8 }),
  shot.pull(B[15], B[16], { x: -0.1, z0: 6.6, z1: 10.0, ly: 2.2 }),
];

// 1 — Bu Rina kehilangan pekerjaan: keluar dari rumah Bu Marni membawa tas kainnya, Bu Marni mengawasi dari pintu.
const S1: React.FC<Ctx> = ({ t, f }) => {
  const k = clamp((t - B[0]) / (B[1] - B[0])), z = lerp(-3.8, -0.8, k), x = -0.4;
  return (<><Cam t={t} keys={K[0]} /><Lights /><HalamanMarni t={t} pintuOpen={0.9} />
    <Person p={[-1.2, 0, -5.1]} h={H} look={C.marni} f={f} pose={{ mood: "suspicious", arms: "chest" }} />
    <Person p={[x, 0, z]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "sad", hunch: 0.3, arms: "down", walk: (z + 3.8) * WALK, speed: 0.5 }} />
    <TasKain p={[x + 1.0, 0.1 + Math.abs(Math.sin((z + 3.8) * WALK)) * 0.04, z + 0.2]} s={0.85} /></>);
};
// 2 — Dijauhi tetangga: Bu Rina lewat di gang, dua ibu membelakanginya.
const S2: React.FC<Ctx> = ({ t, f }) => {
  const k = clamp((t - B[1]) / (B[2] - B[1])), x = lerp(-2.2, 2.2, k);
  return (<><Cam t={t} keys={K[1]} /><Lights /><Gang />
    <Person p={[-1.3, 0, -6.2]} h={3.3} look={C.wargaA} f={f} yaw={Math.PI} pose={{ mood: "suspicious", arms: "chest" }} />
    <Person p={[1.3, 0, -7.0]} h={3.3} look={C.wargaB} f={f} yaw={Math.PI} pose={{ mood: "smirk", arms: "chest" }} />
    <Person p={[x, 0, -3.0]} h={H} look={C.rinaJanda} f={f} yaw={Math.PI / 2} pose={{ mood: "sad", hunch: 0.3, arms: "down", walk: (x + 2.2) * WALK, speed: 0.5 }} /></>);
};
// 3 — Grup WhatsApp warga: layar ponsel di tangan seorang ibu, pesan gosip muncul satu per satu (close-up).
const S3: React.FC<Ctx> = ({ t }) => (<><Cam t={t} keys={K[2]} /><Lights /><Warung t={t} />
  <FaceGroup p={[0.1, 1.7, -0.6]}>
    <Box p={[0.55, -0.55, -0.1]} s={[0.55, 1.2, 0.45]} color="#2f6f55" line={4} rot={[0, 0, 0.8]} />
    <Ball p={[0.1, -0.05, 0]} r={0.28} color="#d6a070" ink={0.05} s={[1, 0.9, 0.8]} />
    <PonselWA p={[0, 0.85, 0.22]} s={1.1} t={t} t0={7.7} />
  </FaceGroup></>);
// 4 — Orang membicarakannya tanpa tahu kejadian sebenarnya: dua ibu di warung memegang ponsel (pan).
const S4: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[3]} /><Lights /><Warung t={t} />
  <Person p={[-1.7, 0, 0.8]} h={3.3} look={C.wargaA} f={f} pose={{ mood: "suspicious", armR: [0.35, 0.5], tilt: 0.06, talk: tk(t, [11.2, 13.2]) }} />
  <Person p={[1.0, 0, 0.8]} h={3.3} look={C.wargaB} f={f} pose={{ mood: "smirk", armL: [-0.3, 0.5], tilt: -0.05, talk: tk(t, [13.0, 14.7]) }} />
  <PonselWA p={[-0.7, 2.15, 1.5]} s={0.5} rot={[0, 0.3, 0.2]} t={t} t0={11.0} /><PonselWA p={[0.2, 2.1, 1.5]} s={0.5} rot={[0, -0.3, -0.2]} t={t} t0={11.6} /></>);
// 5 — Dulu tetangga langganan: Bu Rina berjualan gorengan di depan kontrakan, seorang ibu biasa membeli (kamera miring).
const S5: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[4]} /><Lights warm="#ffe2b0" /><FasadRina /><LapakGorengan p={[-2.6, 0, -3.0]} />
  <Person p={[-2.6, 0, -4.4]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "smile", arms: "hold", hunch: 0.1 }} />
  <Person p={[-0.4, 0, -2.4]} h={3.3} look={C.wargaA} f={f} pose={{ mood: "smile", armR: [0.35, 0.45], talk: tk(t, [15.6, 17.4]) }} /></>);
// 6 — Kini memilih menghindar: ibu itu berbalik pergi, Bu Rina tertinggal di lapaknya (kamera mundur).
const S6: React.FC<Ctx> = ({ t, f }) => {
  const k = seg(t, 18.3, B[6]), x = lerp(-0.4, 3.4, k), yaw = lerp(0, Math.PI / 2, seg(t, B[5], 18.4));
  return (<><Cam t={t} keys={K[5]} /><Lights warm="#ffe2b0" /><FasadRina /><LapakGorengan p={[-2.6, 0, -3.0]} />
    <Person p={[-2.6, 0, -4.4]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "sad", arms: "hold", hunch: 0.25 }} />
    <Person p={[x, 0, -2.4]} h={3.3} look={C.wargaA} f={f} yaw={yaw} pose={{ mood: "suspicious", arms: "chest", walk: (x + 0.4) * WALK, speed: k > 0 && k < 1 ? 0.7 : 0 }} /></>);
};
// 7 — Di rumah: Nisa (anak Bu Rina) mulai bertanya; sudut rendah dari tinggi anak.
const S7: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[6]} /><Lights warm="#ffe0b0" /><RumahRina t={t} />
  <Person p={[-1.5, 0, -1.4]} h={HK} look={C.nisa} f={f} pose={{ mood: "worry", arms: "down", talk: tk(t, [23.4, 24.6]) }} />
  <Person p={[1.8, 0, -1.8]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "sad", hunch: 0.2, arms: "hold" }} /></>);
// 8 — Malam: Nisa bertanya mengapa ibunya menangis; Bu Rina menangis di dekat meja (rack dari Nisa ke Bu Rina).
const S8: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[7]} /><LightsMalam /><RumahRina t={t} malam />
  <Person p={[-3.0, 0, -2.4]} h={HK} look={C.nisa} f={f} pose={{ mood: "worry", arms: "down", talk: tk(t, [24.7, 26.4]) }} />
  <Person p={[2.4, 0, -2.4]} h={H} look={C.rinaJanda} f={f} pose={{ mood: "cry", hunch: 0.25, arms: "chest" }} /></>);
// 9 — Bu Rina berusaha terlihat kuat: menghapus air mata, memaksakan senyum (close-up).
const S9: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[8]} /><LightsMalam /><RumahRina t={t} malam />
  <Person p={[0.5, 0, -1.6]} h={H} look={C.rinaJanda} f={f} pose={{ mood: t < 29.6 ? "cry" : "smile", arms: "chest", hunch: 0.1, lookX: -0.3 }} /></>);
// 10 — Sementara itu: Siska di ruang tengah rumah Bu Marni, mulai merasa ada yang tidak beres (kamera turun).
const S10: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[9]} /><Lights /><RumahMarni t={t} />
  <Person p={[0.4, 0, -1.6]} h={H} look={C.siska} f={f} pose={{ mood: "worry", arms: "chest" }} /></>);
// 11 — Siska di depan lemari, berpikir: tanda tanya di atas kepalanya.
const S11: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[10]} /><Lights /><RumahMarni t={t} />
  <Person p={[-2.4, 0, -2.6]} h={H} look={C.siska} f={f} pose={{ mood: "suspicious", arms: "chest", lookX: -0.4 }} />
  <Bubble p={[-1.5, 5.6, -2.6]} r={0.7} k={popK(t, 37.0, 0.3)}><Txt p={[0, 0, 0.1]} s={[0.9, 0.7]} text="?" fg="#2a2a34" fs={1.2} /></Bubble></>);
// 12 — Ia tidak pernah melihat bukti: Siska menatap ibunya (Bu Marni) yang masih menuduh (over-the-shoulder).
const S12: React.FC<Ctx> = ({ t, f }) => {
  const fx = -2.4, fz = -0.6, tx = 1.6, tz = -1.4;
  return (<><Cam t={t} keys={K[11]} /><Lights /><RumahMarni t={t} />
    <Person p={[fx, 0, fz]} h={H} look={C.siska} f={f} yaw={facing(tx - fx, tz - fz)} pose={{ mood: "worry", arms: "chest" }} />
    <Person p={[tx, 0, tz]} h={H} look={C.marni} f={f} pose={{ mood: "angry", armR: [0.5, 0.5], talk: tk(t, [40.0, 44.0]) }} /></>);
};
// 13 — Siska menghampiri kakaknya, Ardi (kamera mundur).
const S13: React.FC<Ctx> = ({ t, f }) => {
  const k = seg(t, B[12], 47.0), x = lerp(-3.0, 0.2, k);
  return (<><Cam t={t} keys={K[12]} /><Lights /><RumahMarni t={t} />
    <Person p={[2.4, 0, -2.4]} h={H} look={C.ardi} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.5 }} />
    <Person p={[x, 0, -2.4]} h={H} look={C.siska} f={f} yaw={Math.PI / 2} pose={{ mood: "suspicious", arms: "down", walk: (x + 3.0) * WALK, speed: k > 0 && k < 1 ? 0.6 : 0 }} /></>);
};
// 14 — Siska bertanya apakah ia melihat amplop uang (gelembung amplop); Ardi mulai gelisah (kamera miring).
const S14: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[13]} /><Lights /><RumahMarni t={t} />
  <Person p={[-0.9, 0, -1.4]} h={H} look={C.siska} f={f} pose={{ mood: "suspicious", armR: [0.4, 0.45], talk: tk(t, [47.4, 50.3]) }} />
  <Person p={[1.5, 0, -1.4]} h={H} look={C.ardi} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.8, hunch: 0.15 }} />
  <Bubble p={[-0.9, 5.6, -1.4]} r={0.8} k={popK(t, T(103), 0.3)}><AmplopUang p={[0, 0, 0.2]} s={0.9} tebal={1} /></Bubble></>);
// 15 — Ardi langsung terlihat gugup (close-up).
const S15: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[14]} /><Lights /><RumahMarni t={t} />
  <Person p={[0.5, 0, -1.4]} h={H} look={C.ardi} f={f} pose={{ mood: "worry", arms: "chest", nerv: 1.6, hunch: 0.2, lookX: 0.5 }} /></>);
// 16 — Penutup: Ardi gugup di tengah, Siska menatapnya. Kartu BERSAMBUNG (major).
const S16: React.FC<Ctx> = ({ t, f }) => (<><Cam t={t} keys={K[15]} /><Lights /><RumahMarni t={t} />
  <Person p={[-1.4, 0, -1.8]} h={H} look={C.siska} f={f} pose={{ mood: "suspicious", arms: "chest" }} />
  <Person p={[0.9, 0, -1.4]} h={H} look={C.ardi} f={f} pose={{ mood: "worry", arms: "chest", nerv: 1.4, hunch: 0.2 }} />
  <HudTag t={t} keys={K[15]} at={53.4} text="BERSAMBUNG" slot="C" bg="#e5233a" major /></>);

const SC: { c: React.FC<Ctx>; bg: string; trans?: "ghost" | "zoom" | "flash" }[] = [
  { c: S1, bg: "#8ed0ff" }, { c: S2, bg: "#9ec5e8" }, { c: S3, bg: "#e4d6a6", trans: "zoom" }, { c: S4, bg: "#e4d6a6" },
  { c: S5, bg: "#ffd9a0", trans: "zoom" }, { c: S6, bg: "#ffd9a0" }, { c: S7, bg: "#c8bc9e", trans: "zoom" }, { c: S8, bg: "#202640", trans: "flash" },
  { c: S9, bg: "#202640", trans: "zoom" }, { c: S10, bg: "#efe3c8" }, { c: S11, bg: "#efe3c8", trans: "zoom" }, { c: S12, bg: "#efe3c8" },
  { c: S13, bg: "#efe3c8", trans: "zoom" }, { c: S14, bg: "#efe3c8" }, { c: S15, bg: "#efe3c8", trans: "flash" }, { c: S16, bg: "#efe3c8", trans: "zoom" },
];
// Suasana malam (shot 8-9): tint biru gelap multiply di atas adegan (material engine tidak peduli cahaya), naik/turun halus.
const NightTint: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const t = useCurrentFrame() / 30, o = Math.min(seg(t, a, a + 0.25), 1 - seg(t, b - 0.25, b));
  return o <= 0 ? null : <AbsoluteFill style={{ background: "#7c88c4", mixBlendMode: "multiply", opacity: o, pointerEvents: "none" }} />;
};
export default () => (<AbsoluteFill style={{ background: "#000" }}>
  {SC.map((s, i) => <Scene key={i} first={i === 0} start={B[i]} end={B[i + 1]} trans={s.trans} bg={s.bg}>{(c) => <s.c {...c} />}</Scene>)}
  <NightTint a={B[7]} b={B[9]} />
  <Captions />
</AbsoluteFill>);
