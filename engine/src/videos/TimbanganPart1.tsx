// MENIPU TIMBANGAN — Part 1 "Timbangan Curang" (52.9 dtk). Naskah: 02-videos/menipu-timbangan-part-1/naskah.md
// 22 adegan, tiap adegan 1 gerak kamera shot.* (variasi dicek tools/ci/check_camera.py). Tokoh: Rahmat, Deni (utama) + pembeli/warga (figuran).
// Kontinuitas SERI.md: toko/kios/kasir/timbangan/CCTV di LAYOUT (tidak dipindah); hanya timbangan toko Rahmat yang curang (lampu merah).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Person, Lights, V3, facing, seg, lerp } from "../style/kit";
import { Cam, camAt, Key } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { talking, talkWin } from "../style/puppet";
import { CHAR } from "../style/characters";
import { LAYOUT, TokoRahmat, KiosHusein, MasjidPasar, MasjidDalam, Lorong, Timbangan, BerasKemasan, KarungBeras, Uang, DapurPelanggan } from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "TimbanganPart1", durationInFrames: Math.ceil(52.872 * 30) };
const T = (i: number) => words[i]?.start ?? 0; // detik mulai kata ke-i (words.json)
const PI = Math.PI;
const H = 3.4;
/** geser seluruh rig kamera (pos + look) sepanjang z/x: preset shot.* dirancang untuk subjek di z=0, jadi subjek di z lain cukup digeser. */
const at = (keys: Key[], dz = 0, dx = 0): Key[] => keys.map((k) => ({ ...k, pos: [k.pos[0] + dx, k.pos[1], k.pos[2] + dz] as V3, look: [k.look[0] + dx, k.look[1], k.look[2] + dz] as V3 }));

/** posisi dunia (perkiraan) target tangan IK `tgt` milik tokoh di p setinggi h; kamera ≈ sepanjang +z. */
const hw = (p: V3, h: number, tgt: [number, number], dz = 0.12): V3 => [p[0] + tgt[0] * h, p[1] + tgt[1] * h, p[2] + dz];
const mid = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/** beras kemasan yang dipegang: pusatnya di tangan */
const Pack: React.FC<{ p: V3; s?: number; kg?: string; rot?: V3 }> = ({ p, s = 0.9, kg = "1 KG", rot }) => <BerasKemasan p={[p[0], p[1] - 0.5 * s, p[2]]} s={s} kg={kg} rot={rot} />;
/** warga latar yang berjalan menyamping (yaw = ±π/2): x = xm + v·(t − tm); fase langkah = jarak tempuh (kaki tidak meluncur) */
const Walker: React.FC<{ look: any; xm: number; v: number; tm: number; z: number; t: number; f: number; h?: number }> = ({ look, xm, v, tm, z, t, f, h = 3.3 }) => (
  <Person p={[xm + v * (t - tm), 0, z]} h={h} look={look} f={f} yaw={v > 0 ? PI / 2 : -PI / 2} pose={{ mood: "smile", walk: Math.abs(v) * t * WALK, speed: 0.8 }} />
);

const R0: V3 = [4.8, 0, -0.9]; // Pak Rahmat berdiri di ujung kanan meja kasir (seluruh badan terlihat; tidak pernah berpindah)
const D0: V3 = [-2.4, 0, -2.2]; // Deni di dekat tumpukan karung

/* ============ 1. 0.00–2.10 — HOOK: Rahmat tersenyum menerima uang pembeli (sudut rendah) ============ */
const S1 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(0, 2.1, { x: 3.6, z: 7.0, ly: 2.3, dir: 1 }), -0.4);
  const C: V3 = [2.2, 0, 0.3], give = seg(t, 0.55, 1.05), away = seg(t, 1.2, 1.7);
  const cH = hw(C, H - 0.1, [0.3, 0.6]), rH = hw(R0, H, [-0.42, 0.58]), rEnd = hw(R0, H, [-0.15, 0.42]);
  const note = mid(mid(cH, rH, give), rEnd, away); note[1] += Math.sin(give * PI) * 0.12;
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: give > 0.8 ? "smirk" : "smile", armL: [-0.42, 0.58], armLK: seg(t, 0.4, 0.8) * (1 - away) }} />
    <Person p={C} h={H - 0.1} look={CHAR.pembeli} f={f} yaw={PI * 0.93} pose={{ mood: "smile", armR: [0.3, 0.6], armRK: 1 - seg(t, 1.05, 1.4) }} />
    <Uang p={note} s={1.3} /></>);
};

/* ============ 2. 2.10–4.76 — plunge ke timbangan: angka 1.00 kg, lampu merah berkedip saat "dimanipulasi" (3.18) ============ */
const S2 = ({ t, f }: Ctx) => {
  const keys = shot.plunge(2.1, 4.76, { x: 2.0, y: 1.8, z: -1.2, h0: 9.2, h1: 6.6 });
  const fl = t > T(9) ? 0.5 + 0.5 * Math.sin((t - T(9)) * 14) : 0;
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" flash={fl} withScale />
    <BerasKemasan p={[LAYOUT.timbangan[0] + 0.05, 1.95, LAYOUT.timbangan[2]]} s={0.9} kg="1 KG" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smirk", arms: "down" }} /></>);
};

/* ============ 3. 4.76–6.70 — crane naik: pasar ramai, puluhan orang lewat depan toko ============ */
const S3 = ({ t, f }: Ctx) => {
  const keys = shot.crane(4.76, 6.7, { x: 2.0, z: 9.4, ly: 1.9, dir: 1 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" /><KiosHusein /><Lorong />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "grin", arms: "chest" }} />
    <Walker look={CHAR.ibuPasar} xm={0.6} v={1.7} tm={5.7} z={2.0} t={t} f={f} />
    <Walker look={CHAR.bapakTopi} xm={4.0} v={-1.5} tm={5.7} z={3.0} t={t} f={f} h={3.4} />
    <Walker look={CHAR.ibuHijab} xm={1.8} v={1.2} tm={5.7} z={4.2} t={t} f={f} h={3.2} />
    <Walker look={CHAR.pemuda} xm={3.0} v={-1.9} tm={5.7} z={1.2} t={t} f={f} h={3.4} />
    <Walker look={CHAR.pembeli} xm={-0.8} v={1.4} tm={5.7} z={3.6} t={t} f={f} /></>);
};

/* ============ 4. 6.70–8.65 — pan: pembeli antre beras, Rahmat melayani (membeli beras di tokonya) ============ */
const S4 = ({ t, f }: Ctx) => {
  const keys = at(shot.pan(6.7, 8.65, { x0: 1.0, x1: 4.6, z: 8.0, ly: 1.9 }), -0.4);
  const hand = seg(t, 7.2, 7.9);
  const rHand = hw(R0, H, [-0.42, 0.55]), cHand = hw([2.6, 0, 0.6], H - 0.1, [0.3, 0.55]);
  const pk = mid([2.0, 1.95, -1.2], mid(rHand, cHand, hand), seg(t, 7.0, 7.3));
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" withScale />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "grin", armL: [-0.42, 0.55], armLK: seg(t, 7.0, 7.4) }} />
    <Person p={[2.6, 0, 0.6]} h={H - 0.1} look={CHAR.ibuPasar} f={f} yaw={PI * 0.9} pose={{ mood: "smile", armR: [0.3, 0.55], armRK: seg(t, 7.3, 7.7) }} />
    <Person p={[0.8, 0, 1.2]} h={H} look={CHAR.bapakTopi} f={f} yaw={PI * 0.95} pose={{ mood: "smile", arms: "down" }} />
    <Person p={[-0.8, 0, 1.1]} h={H - 0.2} look={CHAR.ibuHijab} f={f} yaw={PI * 0.9} pose={{ mood: "smile", arms: "down" }} />
    {t < 7.0 ? <BerasKemasan p={[2.0, 1.95, -1.2]} s={0.9} kg="1 KG" /> : <Pack p={pk} kg="1 KG" />}</>);
};

/* ============ 5. 8.65–11.30 — close wajah Rahmat: ramah, tertawa menyapa ("dikenal ramah") ============ */
const S5 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(8.65, 11.3, { x: R0[0], ly: 2.15, z0: 6.0, z1: 5.0 }), -0.9);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: t < 10.0 ? "smile" : "grin", arms: "up", armK: 0.7 * Math.abs(Math.sin(t * 2.2)) }} />
    <Person p={[3.3, 0, 0.5]} h={H - 0.1} look={CHAR.ibuHijab} f={f} yaw={PI * 0.85} pose={{ mood: "smile", arms: "up", armK: 0.5 }} /></>);
};

/* ============ 6. 11.30–13.40 — follow dari belakang: Rahmat & Pak Husein berjalan ke Masjid Pasar (rajin salat berjamaah) ============ */
const S6 = ({ t, f }: Ctx) => {
  const keys = shot.follow(11.3, 13.4, { x: 0.2, z0: 5.0, z1: 0.6, gap: 7.6, ly: 2.0 });
  const L = camAt(t, keys).look, z = L[2] + 3, dist = 5.0 - z;
  return (<><Cam t={t} keys={keys} /><Lights /><MasjidPasar />
    <Person p={[L[0] + 0.3, 0, z]} h={H} look={CHAR.rahmat} f={f} yaw={PI} pose={{ mood: "smile", walk: dist * WALK, speed: 0.85 }} />
    <Person p={[L[0] - 1.3, 0, z + 0.6]} h={H} look={CHAR.husein} f={f} yaw={PI} pose={{ mood: "smile", walk: dist * WALK + 1.2, speed: 0.8 }} />
    <Person p={[L[0] + 1.5, 0, z + 1.0]} h={H - 0.1} look={CHAR.bapakTopi} f={f} yaw={PI} pose={{ mood: "smile", walk: dist * WALK + 2.4, speed: 0.8 }} /></>);
};

/* ============ 7. 13.40–14.95 — orbit di dalam masjid: jamaah berdiri khusyuk, Rahmat di saf depan (hening sebelum "Tapi") ============ */
const S7 = ({ t, f }: Ctx) => {
  const keys = shot.orbit(13.4, 14.95, { cx: 0, cz: -1.7, r: 12.5, y: 3.6, ly: 2.0, a0: -0.38, a1: 0.38 });
  const row = (x: number, z: number, look: any, k: number) => <Person key={`${x}${z}`} p={[x, 0, z]} h={H - k * 0.05} look={look} f={f} yaw={PI} pose={{ mood: "deadpan", arms: "chest", hunch: 0.05 }} />;
  return (<><Cam t={t} keys={keys} /><Lights warm="#fff6e0" /><MasjidDalam />
    {row(0, -1.7, CHAR.rahmat, 0)}{row(-2, -1.7, CHAR.husein, 1)}{row(2, -1.7, CHAR.bapakTopi, 2)}{row(4, -1.7, CHAR.pemuda, 3)}
    {row(-4, -1.7, CHAR.pembeli, 1)}{row(-1, 0, CHAR.ibuPasar, 2)}{row(1.5, 0, CHAR.pemuda, 1)}</>);
};

/* ============ 8. 14.95–17.15 — push: pembeli di dapur rumahnya menatap kemasan beras 1 KG dengan curiga ============ */
const S8 = ({ t, f }: Ctx) => {
  const keys = at(shot.push(14.95, 17.15, { x: 0.4, z0: 10.2, z1: 7.6, ly: 1.9, y: 2.5, drift: 0.4 }), -0.4);
  const C: V3 = [0.6, 0, -0.2], tgt: [number, number] = [0.32, 0.5];
  return (<><Cam t={t} keys={keys} /><Lights warm="#f4fbff" /><DapurPelanggan />
    <Timbangan p={[-0.2, 1.65, -2.4]} s={1.5} kg="0.00" />
    <Person p={C} h={H} look={CHAR.pembeli} f={f} pose={{ mood: "suspicious", armR: tgt, armRK: 1, lookY: 0.2 }} />
    <Pack p={hw(C, H, tgt)} s={0.95} kg="1 KG" rot={[0, -0.25, 0]} /></>);
};

/* ============ 9. 17.15–19.95 — ots dari belakang pembeli: beras ditaruh di timbangan dapur, angka bergerak ============ */
const S9 = ({ t, f }: Ctx) => {
  const keys = shot.ots(17.15, 19.95, { fx: -1.4, fz: 0.2, tx: -0.2, tz: -2.4, back: 6.0, y: 3.3, ly: 1.9, side: 1.6 });
  const C: V3 = [-1.4, 0, 0.2], tgt: [number, number] = [0.45, 0.55], put = seg(t, 17.5, 18.3), top: V3 = [-0.2, 2.3, -1.85];
  const hb = hw(C, H, tgt); hb[1] -= 0.45; // kemasan dipegang -> direbahkan di piringan timbangan dapur
  const pk = mid(hb, top, put);
  return (<><Cam t={t} keys={keys} /><Lights warm="#f4fbff" /><DapurPelanggan />
    <Timbangan p={[-0.2, 1.65, -2.4]} s={1.5} kg={t < 18.5 ? "0.00" : "0.90"} />
    <Person p={C} h={H} look={CHAR.pembeli} f={f} yaw={facing(1.2, -2.6)} pose={{ mood: "suspicious", armR: tgt, armRK: 1 - seg(t, 18.2, 18.7) }} />
    <BerasKemasan p={pk} s={0.9} kg="1 KG" rot={[-PI / 2 * put, 0, 0]} /></>);
};

/* ============ 10. 19.95–22.65 — dutch: "satu kilogram ternyata hanya 900 gram" — layar 0.90, pembeli terkejut ============ */
const S10 = ({ t, f }: Ctx) => {
  const keys = at(shot.dutch(19.95, 22.65, { x: 0.6, y: 3.6, ly: 2.1, z0: 8.8, z1: 7.0, dir: 1 }), -2.4);
  const shock = seg(t, T(45) - 0.2, T(45) + 0.25);
  return (<><Cam t={t} keys={keys} /><Lights warm="#f4fbff" /><DapurPelanggan />
    <Timbangan p={[-0.2, 1.65, -2.4]} s={1.5} kg="0.90" />
    <BerasKemasan p={[-0.2, 2.3, -1.85]} s={0.9} kg="1 KG" rot={[-PI / 2, 0, 0]} />
    <Person p={[1.5, 0, -3.5]} h={H} look={CHAR.pembeli} f={f} pose={{ mood: shock > 0.5 ? "shock" : "suspicious", arms: shock > 0.5 ? "head" : "down", armK: shock, squash: Math.sin(shock * PI) * 0.06, sweat: shock > 0.8 ? 1 : 0 }} /></>);
};

/* ============ 11. 22.65–25.00 — track: "besoknya" pembeli berjalan cepat ke toko membawa beras (pagi, langit cerah) ============ */
const S11 = ({ t, f }: Ctx) => {
  const keys = shot.track(22.65, 25.0, { x0: -4.5, x1: 2.0, z: 9.4, ly: 1.9 });
  const L = camAt(t, keys).look, x = L[0], dist = x + 4.5;
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" /><KiosHusein />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} />
    <Person p={[x, 0, 1.4]} h={H} look={CHAR.pembeli} f={f} yaw={PI / 2} pose={{ mood: "angry", walk: dist * WALK, speed: 1.0, armR: [0.28, 0.45], armRK: 1 }} />
    <Pack p={hw([x, 0, 1.4], H, [0.28, 0.45], 0.25)} s={0.9} kg="1 KG" />
    <Lorong /></>);
};

/* ============ 12. 25.00–27.65 — whip: dari Rahmat yang tenang ke pembeli yang menuntut penjelasan ============ */
const S12 = ({ t, f }: Ctx) => {
  const keys = at(shot.whip(25.0, 27.65, { x0: 4.8, x1: 2.2, z: 8.0, ly: 1.9 }), -0.5);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} />
    <Person p={[2.2, 0, 0.4]} h={H} look={CHAR.pembeli} f={f} yaw={PI * 0.88} pose={{ mood: "angry", armR: [0.45, 0.62], armRK: 1, talk: talking(t, [talkWin(words, 55, 57)]), sweat: 0 }} />
    <Pack p={hw([2.2, 0, 0.4], H, [0.45, 0.62], 0.25)} s={0.9} kg="1 KG" rot={[0, 0.3, 0.12]} /></>);
};

/* ============ 13. 27.65–30.00 — low: Rahmat langsung membantah (menunjuk, menggeleng) ============ */
const S13 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(27.65, 30.0, { x: 4.0, z: 8.0, ly: 2.3, dir: -1 }), -0.6);
  const wob = Math.sin(t * 7) * 0.05;
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "shrug", armK: 0.9, tilt: wob, talk: talking(t, [talkWin(words, 58, 61)]) }} />
    <Person p={[2.9, 0, 0.6]} h={H} look={CHAR.pembeli} f={f} yaw={PI * 0.86} pose={{ mood: "angry", arms: "down" }} />
    <Pack p={[3.1, 2.1, -0.9]} s={0.9} kg="1 KG" rot={[0, 0.3, 0]} /></>);
};

/* ============ 14. 30.00–32.50 — rack: Rahmat menuduh timbangan pembeli (di meja) rusak ============ */
const S14 = ({ t, f }: Ctx) => {
  const keys = at(shot.rack(30.0, 32.5, { x0: 4.8, x1: 2.6, z: 8.0, ly: 2.0 }), -0.6);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Timbangan p={[2.6, 1.65, -0.8]} s={0.75} kg="0.90" />
    <Pack p={[1.85, 1.65 + 0.5 * 0.7, -0.8]} s={0.7} kg="1 KG" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(words, 62, 67)]) }} />
    <Person p={[1.4, 0, 0.8]} h={H} look={CHAR.pembeli} f={f} yaw={PI * 0.9} pose={{ mood: "shock", arms: "shrug", armK: 0.7 }} /></>);
};

/* ============ 15. 32.50–35.00 — pull: kamera mundur memperlihatkan Deni jauh di belakang, mendengar ============ */
const S15 = ({ t, f }: Ctx) => {
  const keys = shot.pull(32.5, 35.0, { x: 1.2, z0: 9.5, z1: 14.5, ly: 1.9, y: 2.6 });
  const turn = seg(t, T(70), T(71));
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" /><Lorong />
    <Timbangan p={[2.6, 1.65, -0.8]} s={0.75} kg="0.90" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "point", talk: 0.0 }} />
    <Person p={[1.4, 0, 0.8]} h={H} look={CHAR.pembeli} f={f} yaw={PI * 0.9} pose={{ mood: "angry", arms: "down" }} />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", lookX: 0.8 * turn, arms: "down", hunch: 0.15 }} />
    <KarungBeras p={[D0[0] - 1.2, 0, D0[2] - 0.6]} s={0.9} /></>);
};

/* ============ 16. 35.00–37.40 — ots dari belakang Deni: ia memandang perdebatan di meja kasir ============ */
const S16 = ({ t, f }: Ctx) => {
  const keys = shot.ots(35.0, 37.4, { fx: D0[0], fz: D0[2], tx: 3.2, tz: -0.8, back: 7.4, y: 3.2, ly: 2.2, side: 1.3 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Timbangan p={[2.6, 1.65, -0.8]} s={0.75} kg="0.90" />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} yaw={facing(3.2 - D0[0], -0.8 - D0[2])} pose={{ mood: "worry", arms: "down", hunch: 0.1 }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "point", talk: 0 }} />
    <Person p={[1.4, 0, 0.8]} h={H} look={CHAR.pembeli} f={f} yaw={PI * 0.9} pose={{ mood: "angry", arms: "shrug", armK: 0.6 }} /></>);
};

/* ============ 17. 37.40–39.80 — pan: wajah cemas Deni → timbangan toko ============ */
const S17 = ({ t, f }: Ctx) => {
  const keys = at(shot.pan(37.4, 39.8, { x0: D0[0], x1: 2.0, z: 8.4, ly: 1.9 }), -1.5);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" curang />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", lookX: 0.6 * seg(t, 38.2, 38.9), arms: "down", nerv: 0.3 }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} /></>);
};

/* ============ 18. 39.80–42.00 — low: timbangan Rahmat, lampu merah kecil berkedip (bermasalah) ============ */
const S18 = ({ t, f }: Ctx) => {
  const keys = at(shot.low(39.8, 42.0, { x: 2.0, z: 7.4, ly: 2.2, dir: 1 }), -1.2);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg={Math.sin(t * 6) > 0 ? "1.00" : "0.90"} flash={0.5 + 0.5 * Math.sin(t * 9)} />
    <BerasKemasan p={[LAYOUT.timbangan[0] + 0.05, 1.95, LAYOUT.timbangan[2]]} s={0.9} kg="1 KG" />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smirk", arms: "chest" }} /></>);
};

/* ============ 19. 42.00–44.95 — rack: Deni menoleh, kamera pindah ke Rahmat — ia tahu siapa pelakunya ============ */
const S19 = ({ t, f }: Ctx) => {
  const keys = at(shot.rack(42.0, 44.95, { x0: D0[0], x1: 4.8, z: 9.4, ly: 2.0 }), -1.6);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", lookX: 0.9 * seg(t, 43.0, 43.5), arms: "down", nerv: 0.35, sweat: 0.4 }} />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: t > 44.0 ? "smirk" : "smile", arms: "chest" }} /></>);
};

/* ============ 20. 44.95–47.40 — close Deni: memilih diam, menelan ludah, keringat ============ */
const S20 = ({ t, f }: Ctx) => {
  const keys = at(shot.close(44.95, 47.4, { x: D0[0], ly: 2.2, z0: 7.0, z1: 6.0 }), -2.2);
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: t < 46.6 ? "gulp" : "worry", arms: "down", nerv: 0.7, sweat: 1, hunch: 0.2, lookX: t < 46.2 ? 0.8 : -0.4 }} /></>);
};

/* ============ 21. 47.40–50.20 — high: Deni terjepit, memeluk karung beras, takut kehilangan pekerjaan ============ */
const S21 = ({ t, f }: Ctx) => {
  const keys = shot.high(47.4, 50.2, { x: D0[0], ly: 1.0, z: 6.0 });
  const bob = Math.sin(t * 2.5) * 0.03;
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "sad", armR: [0.12, 0.42 + bob], armL: [-0.12, 0.42 + bob], armRK: 1, armLK: 1, hunch: 0.5, nerv: 0.4, sweat: 0.7 }} />
    <KarungBeras p={[D0[0], 0.52 + bob * 3, D0[2] + 0.34]} s={0.75} /></>);
};

/* ============ 22. 50.20–52.90 — drone: toko dan kios dari atas, BERSAMBUNG ============ */
const S22 = ({ t, f }: Ctx) => {
  const keys = shot.drone(50.2, 52.9, { x: 4.0, ly: 2.4, z0: 9.0, z1: 25.0, y0: 3.0, y1: 12.0 });
  return (<><Cam t={t} keys={keys} /><Lights /><TokoRahmat t={t} kg="1.00" /><KiosHusein /><Lorong />
    <Person p={R0} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} />
    <Person p={D0} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "down", hunch: 0.2 }} />
    <Person p={[11.6, 0, 0.4]} h={H} look={CHAR.husein} f={f} pose={{ mood: "deadpan", arms: "chest" }} />
    <HudTag t={t} keys={keys} at={T(100)} text="BERSAMBUNG" slot="C" major bg="#e5233a" wf={0.7} /></>);
};

// [mulai, selesai, warna langit, adegan, transisi]
const SC: [number, number, string, React.FC<Ctx>, ("ghost" | "zoom" | "flash")?][] = [
  [0, 2.1, "#e8dcc0", S1], [2.1, 4.76, "#e8dcc0", S2, "zoom"], [4.76, 6.7, "#8ed0ff", S3], [6.7, 8.65, "#e8dcc0", S4], [8.65, 11.3, "#e8dcc0", S5],
  [11.3, 13.4, "#8ed0ff", S6], [13.4, 14.95, "#f1ead2", S7], [14.95, 17.15, "#d6ebe2", S8], [17.15, 19.95, "#d6ebe2", S9], [19.95, 22.65, "#d6ebe2", S10, "flash"],
  [22.65, 25.0, "#a9dcff", S11], [25.0, 27.65, "#e8dcc0", S12], [27.65, 30.0, "#e8dcc0", S13], [30.0, 32.5, "#e8dcc0", S14], [32.5, 35.0, "#e8dcc0", S15],
  [35.0, 37.4, "#e8dcc0", S16], [37.4, 39.8, "#e8dcc0", S17], [39.8, 42.0, "#e8dcc0", S18], [42.0, 44.95, "#e8dcc0", S19], [44.95, 47.4, "#e8dcc0", S20],
  [47.4, 50.2, "#e8dcc0", S21], [50.2, 52.9, "#8ed0ff", S22],
];

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SC.map(([a, b, bg, C, tr], i) => <Scene key={i} first={i === 0} start={a} end={b} bg={bg} trans={tr}>{(c) => <C {...c} />}</Scene>)}
    <Captions />
  </AbsoluteFill>
);
