// MENIPU TIMBANGAN — Part 7 "Akibat Kecurangan" (PENUTUP SERI). 14 shot, tiap shot 3,7-4,5 detik.
// Subtitle VO <Captions /> wajib. Tanpa teks pembuka. Tidak ada dialog antar tokoh di naskah -> mulut tidak digerakkan.
// ATURAN AL-QUR'AN (RULES no. 16): shot 12 menampilkan mushaf (OpenBook + Rehal) TANPA karakter sama sekali; teks Arab tidak dibuat; hanya rujukan dari naskah "QS. AL-MUTAFFIFIN: 1–3" (HudTag major).
//   Shot lain TIDAK menampilkan mushaf. Shot 13 (timbangan) juga tanpa karakter.
// ATURAN TABRAKAN: tokoh tidak menembus tembok/objek (meja kasir toko x 0.9..4.3, meja kios x 9.7..13.1, z -1.9..-0.5; dinding sekat x=7; meja makan rumah; karung).
// Prop lokal: Amplop (uang pengembalian). Tampilan figuran dari FIGURAN.md; pengelola pasar = OFF (sama seperti part 6).
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Scene, WALK, Captions } from "../Main";
import { Person, V3, facing, seg, lerp, clamp, Lights } from "../style/kit";
import { Cam } from "../style/extra";
import { shot, HudTag } from "../style/shots";
import { CHAR } from "../style/characters";
import { Look } from "../style/puppet";
import { Box } from "../style/toon";
import { Bill, OpenBook, Rehal } from "../style/minimarket";
import { Lorong, TokoRahmat, KiosHusein, RumahRahmat, MasjidDalam, AnakTimbangan, BerasKemasan } from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "MenipuTimbangan7", durationInFrames: 1805 };
void words;
const H = 3.4;
const yawTo = (a: V3, b: V3) => facing(b[0] - a[0], b[2] - a[2]);

// ---------- figuran (bukan tokoh utama) ----------
const EX: Record<string, Look> = {
  ibu: { skin: "#d6a070", body: "#d8a23a", trim: "#b0801f", outfit: "gamis", bottom: "skirt", pants: "#b0801f", shoe: "#5a4030", hijab: "#2b3f6e", hijabInner: "#d9def0", pin: "#e8e8f0" },
  bpk: { skin: "#b98055", body: "#c0483a", sleeve: "#cf5a4b", trim: "#8f3026", outfit: "shirt", shirt: "#c0483a", bottom: "jeans", pants: "#2d4a7a", shoe: "#2a2a34", hair: "short", hairColor: "#17120f" },
  pmd: { skin: "#d6a070", body: "#7a9a3a", sleeve: "#8aab46", trim: "#587021", outfit: "shirt", shirt: "#7a9a3a", bottom: "jeans", pants: "#3a3550", shoe: "#2a2a34", hair: "swept", hairColor: "#1b1410" },
  ibu2: { skin: "#c99568", body: "#8a3f4a", trim: "#6c2f38", outfit: "gamis", bottom: "skirt", pants: "#6c2f38", shoe: "#5a4030", hijab: "#e8cfa0", hijabInner: "#fff3dc", pin: "#c04a4a" },
};
const OFF: Record<string, Look> = {
  a: { skin: "#c99568", body: "#f1f3f6", sleeve: "#ffffff", trim: "#cfd5de", outfit: "shirt", shirt: "#f1f3f6", bottom: "slacks", pants: "#2b3350", shoe: "#2a2a34", hair: "short", hairColor: "#1b1410" },
  b: { skin: "#d6a070", body: "#e6eef6", sleeve: "#f5f9fd", trim: "#bcc9d8", outfit: "shirt", shirt: "#e6eef6", bottom: "slacks", pants: "#3a3550", shoe: "#2a2a34", hair: "grey", hairColor: "#9a9aa2" },
};

const route = (t: number, t0: number, t1: number, pts: V3[], y0?: number, y1?: number) => {
  const k = clamp((t - t0) / (t1 - t0)), lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[2] - pts[i][2])), tot = lens.reduce((a, b) => a + b, 0);
  let d = k * tot, i = 0; while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
  const a = pts[i], b = pts[i + 1], u = lens[i] ? d / lens[i] : 0, mv = k > 0 && k < 1;
  return { p: [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)] as V3, walk: k * tot * WALK, speed: mv ? 0.85 * Math.min(1, k / 0.06, (1 - k) / 0.06) : 0, yaw: mv ? facing(b[0] - a[0], b[2] - a[2]) : k >= 1 ? y1 : y0 };
};

// Warna dunia: material dunia tidak terpengaruh lampu -> lapisan multiply (di atas adegan, di bawah subtitle).
// hangat (jingga): sore; dingin (biru tua): ruang mushaf. Kunci waktu (dtk, opasitas).
const interp = (t: number, k: [number, number][]) => { let o = k[0][1]; for (let i = 0; i < k.length - 1; i++) { const [a, x] = k[i], [b, y] = k[i + 1]; if (t >= a && t <= b) o = lerp(x, y, (t - a) / (b - a)); } if (t > k[k.length - 1][0]) o = k[k.length - 1][1]; return o; };
const WARM: [number, number][] = [[0, 0], [26.5, 0], [27.0, 0.42], [31.2, 0.42], [31.6, 0.3], [39.0, 0.3], [39.4, 0], [43.0, 0], [43.4, 0.42], [46.6, 0.42], [46.9, 0], [55.4, 0], [55.8, 0.42], [61, 0.42]];
const COOL: [number, number][] = [[0, 0], [46.7, 0], [47.0, 0.45], [51.0, 0.45], [51.4, 0], [61, 0]];
const Tint: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (<>
    <AbsoluteFill style={{ background: "#ff9a5a", opacity: interp(t, WARM), mixBlendMode: "multiply", pointerEvents: "none" }} />
    <AbsoluteFill style={{ background: "#3d4f9a", opacity: interp(t, COOL), mixBlendMode: "multiply", pointerEvents: "none" }} />
  </>);
};

const Amplop: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot = [0, 0, 0] }) => (
  <group position={p} scale={s} rotation={rot}>
    <Box p={[0, 0, 0]} s={[0.9, 0.08, 0.6]} color="#f1e2c0" line={3} />
    <Box p={[0, 0.045, -0.12]} s={[0.9, 0.02, 0.3]} color="#d9c392" line={2} />
    <Box p={[0, 0.05, 0.2]} s={[0.25, 0.02, 0.1]} color="#c0483a" line={1} />
  </group>
);

// ---------- posisi (tanpa tembus objek) ----------
const RAH_T: V3 = [0.0, 0, -0.6]; // Pak Rahmat di sisi kiri meja kasir toko (meja x 0.9..; jarak 0.9)
const RAH_X: V3 = [0.0, 0, 0.3]; // posisi saat bertukar uang dengan pelanggan
const OFF_A: V3 = [3.4, 0, 0.9]; // pengelola pasar, sisi pelanggan (di kanan agar uang di meja kasir terlihat)
const OFF_B: V3 = [5.0, 0, 0.9];
const SITI: V3 = [1.5, 0, 0.3]; // sejajar dengan Pak Rahmat (z sama) agar pertukaran uang terlihat dari samping
const SC_TOKO: V3 = [2.0, 1.65, -1.2];
const RAH_OUT: V3 = [1.3, 0, 5.8]; // Pak Rahmat di lorong depan toko

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {/* 1 | 0.00-4.40 | pull: Pak Rahmat berdiri sendirian di depan tokonya, dikelilingi pedagang pasar yang menatapnya */}
    <Scene first start={0} end={4.4} bg="#8ed0ff">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pull(0, 4.4, { x: 1.4, ly: 2.0, z0: 11.6, z1: 15.4, drift: 0.3, y: 2.5 })} />
      <Lights warm="#fff7e0" /><Lorong /><TokoRahmat t={t} />
      <Person p={RAH_OUT} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.25 }} />
      <Person p={[-0.1, 0, 7.4]} h={H} look={EX.bpk} f={f + 3} yaw={Math.PI / 2 - 0.2} pose={{ mood: "suspicious", arms: "chest" }} />
      <Person p={[2.9, 0, 7.4]} h={H} look={EX.ibu2} f={f + 6} yaw={-Math.PI / 2 + 0.2} pose={{ mood: "angry", arms: "chest" }} />
      <Person p={[4.5, 0, 8.4]} h={H} look={CHAR.husein} f={f + 9} yaw={-Math.PI / 2 + 0.5} pose={{ mood: "deadpan", arms: "chest" }} />
    </>)}</Scene>

    {/* 2 | 4.40-8.90 | plunge: pemeriksaan membuktikan timbangan toko dimanipulasi (angka 1.11 untuk anak timbangan 1 kg, lampu merah) */}
    <Scene start={4.4} end={8.9} bg="#d9cfae" trans="flash">{({ t }) => (<>
      <Cam t={t} keys={shot.plunge(4.4, 8.9, { x: 2.0, y: 2.1, z: -1.2, h0: 7.8, h1: 4.0 })} />
      <Lights /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} kg="1.11" flash={0.5 + 0.5 * Math.sin(t * 10)} />
      <AnakTimbangan p={[SC_TOKO[0], 1.99, SC_TOKO[2] + 0.02]} s={0.9} />
    </>)}</Scene>

    {/* 3 | 8.90-13.40 | ots: Pak Rahmat diminta mempertanggungjawabkan perbuatannya di hadapan pengelola pasar */}
    <Scene start={8.9} end={13.4} bg="#d9cfae" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.ots(8.9, 13.4, { fx: OFF_A[0], fz: OFF_A[2], tx: RAH_T[0], tz: RAH_T[2], back: 5.4, side: -2.6, y: 2.8, ly: 2.4 })} />
      <Lights /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={OFF_A} h={H} look={OFF.a} f={f} yaw={yawTo(OFF_A, RAH_T)} pose={{ mood: "deadpan", arms: "chest" }} />
      <Person p={OFF_B} h={H} look={OFF.b} f={f + 4} yaw={yawTo(OFF_B, RAH_T)} pose={{ mood: "deadpan", arms: "chest" }} />
      <Person p={RAH_T} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(RAH_T, OFF_A)} pose={{ mood: "sad", arms: "down", hunch: 0.2 }} />
    </>)}</Scene>

    {/* 4 | 13.40-17.90 | track: Pak Rahmat menyiapkan uang untuk mengembalikan kerugian pelanggan (uang di meja kasir) */}
    <Scene start={13.4} end={17.9} bg="#e1c9a0" trans="flash">{({ t, f }) => {
      const m = seg(t, 14.0, 15.4, Easing.inOut(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.track(13.4, 17.9, { x0: 0.0, x1: 2.8, z: 8.4, y: 2.2, ly: 1.9 })} />
        <Lights warm="#ffe9c4" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
        <Amplop p={[1.7, 1.76, -0.7]} s={0.9} rot={[0, 0.2, 0]} />
        <Person p={RAH_T} h={H} look={CHAR.rahmat} f={f} yaw={0.5} pose={{ mood: "sad", arms: "chest", armR: [0.34, lerp(0.5, 0.42, m)], armRK: 1 }} />
        <Person p={OFF_A} h={H} look={OFF.a} f={f} yaw={yawTo(OFF_A, RAH_T)} pose={{ mood: "deadpan", arms: "chest" }} />
        <Person p={OFF_B} h={H} look={OFF.b} f={f + 4} yaw={yawTo(OFF_B, RAH_T) + 0.6} pose={{ mood: "deadpan", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 5 | 17.90-22.40 | orbit: Bu Siti datang meminta haknya; Pak Rahmat menyerahkan uang pengembalian */}
    <Scene start={17.9} end={22.4} bg="#e9c690" trans="zoom">{({ t, f }) => {
      const m = seg(t, 18.9, 20.2, Easing.inOut(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.orbit(17.9, 22.4, { cx: 0.75, cz: 0.3, r: 7.2, y: 2.4, ly: 1.9, a0: -0.4, a1: 0.4 })} />
        <Lights warm="#ffb878" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
        <Person p={RAH_X} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(RAH_X, SITI)} pose={{ mood: "sad", arms: "chest", armR: [0.3, 0.34], armRK: 1 }} />
        <Person p={SITI} h={H} look={CHAR.siti} f={f} yaw={yawTo(SITI, RAH_T)} pose={{ mood: t > 20.2 ? "relief" : "angry", arms: "chest", armL: [-0.26, 0.34], armLK: m }} />
        <Amplop p={[lerp(0.55, 0.85, m), 1.15, 0.3]} s={0.7} rot={[0, 0.3, 0]} />
      </>);
    }}</Scene>

    {/* 6 | 22.40-26.90 | push: di kios, Pak Husein menawarkan Deni bekerja di kiosnya; keduanya berjabat tangan, pelanggan antre di belakang */}
    <Scene start={22.4} end={26.9} bg="#f2b27a" trans="flash">{({ t, f }) => {
      const sh = seg(t, 23.4, 24.6, Easing.inOut(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.push(22.4, 26.9, { x: 11.1, y: 2.4, ly: 2.1, z0: 9.0, z1: 6.2, drift: 0.2 })} />
        <Lights warm="#ffd4a0" /><Lorong p={[0, -0.02, 0]} /><KiosHusein />
        <Person p={[10.2, 0, 0.3]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.5} pose={{ mood: sh > 0.8 ? "relief" : "worry", arms: "chest", armR: [0.26, 0.45], armRK: sh }} />
        <Person p={[12.0, 0, 0.3]} h={H} look={CHAR.husein} f={f} yaw={-0.5} pose={{ mood: "smile", arms: "chest", armL: [-0.26, 0.45], armLK: sh }} />
        <Person p={[15.6, 0, 1.4]} h={H} look={EX.ibu} f={f + 5} yaw={-0.5} pose={{ mood: "smile", arms: "chest" }} />
        <Person p={[17.4, 0, 0.8]} h={H} look={EX.bpk} f={f + 9} yaw={-0.5} pose={{ mood: "smile", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 7 | 26.90-31.40 | track: pelanggan yang dulu percaya kini berjalan melewati toko Pak Rahmat menuju kios Pak Husein; Rahmat menatap dari depan tokonya */}
    <Scene start={26.9} end={31.4} bg="#f2b27a" trans="zoom">{({ t, f }) => {
      const a = route(t, 27.0, 30.6, [[3.4, 0, 6.8], [10.4, 0, 6.8]], 0.4, 0.4), b = route(t, 27.8, 31.2, [[3.6, 0, 7.8], [11.0, 0, 7.8]], 0.4, 0.4), c = route(t, 28.4, 31.4, [[2.6, 0, 8.8], [10.6, 0, 8.8]], 0.4, 0.4);
      return (<>
        <Cam t={t} keys={shot.track(26.9, 31.4, { x0: 2.0, x1: 6.2, z: 15.0, y: 2.4, ly: 1.7 })} />
        <Lights warm="#ff9a50" /><Lorong /><TokoRahmat t={t} /><KiosHusein />
        <Person p={RAH_OUT} h={H} look={CHAR.rahmat} f={f} yaw={Math.PI / 2 - 0.3} pose={{ mood: "sad", arms: "down", hunch: 0.2 }} />
        <Person p={a.p} h={H} look={EX.ibu} f={f} yaw={a.yaw} pose={{ mood: "deadpan", walk: a.walk, speed: a.speed, arms: "down" }} />
        <Person p={b.p} h={H} look={EX.bpk} f={f + 5} yaw={b.yaw} pose={{ mood: "deadpan", walk: b.walk + 1.0, speed: b.speed, arms: "down" }} />
        <Person p={c.p} h={H} look={EX.pmd} f={f + 9} yaw={c.yaw} pose={{ mood: "deadpan", walk: c.walk + 2.0, speed: c.speed, arms: "down" }} />
        <Person p={[11.8, 0, -2.6]} h={H} look={CHAR.husein} f={f} pose={{ mood: "smile", arms: "chest" }} />
        <Person p={[14.0, 0, -2.6]} h={H} look={CHAR.deniPegawai} f={f + 4} pose={{ mood: "smile", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 8 | 31.40-35.60 | close: di rumah, Bu Aminah akhirnya mengetahui kebenaran; wajahnya terpukul */}
    <Scene start={31.4} end={35.6} bg="#e6d9b8" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(31.4, 35.6, { x: 0, ly: 2.7, z0: 6.0, z1: 4.5 })} />
      <Lights warm="#ffe9c4" /><RumahRahmat />
      <Person p={[0, 0, 0]} h={H} look={CHAR.aminah} f={f} pose={{ mood: t > 33.4 ? "sad" : "shock", arms: "chest", lookX: -0.3 }} />
      <Person p={[2.6, 0, 0.6]} h={H} look={CHAR.rahmat} f={f} yaw={-0.6} pose={{ mood: "sad", arms: "down", hunch: 0.25 }} />
    </>)}</Scene>

    {/* 9 | 35.60-39.30 | rack: dari Bu Aminah yang berpaling ke Pak Rahmat yang tertunduk; usaha yang dibanggakan dibangun dari hak orang lain */}
    <Scene start={35.6} end={39.3} bg="#e6d9b8" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.rack(35.6, 39.3, { x0: -0.8, x1: 2.4, z: 8.6, y: 2.3, ly: 2.0 })} />
      <Lights warm="#ffe9c4" /><RumahRahmat />
      <Person p={[-0.8, 0, 0.5]} h={H} look={CHAR.aminah} f={f} yaw={-0.5} pose={{ mood: "sad", arms: "chest", hunch: 0.15, lookX: -0.6 }} />
      <Person p={[2.4, 0, 0.6]} h={H} look={CHAR.rahmat} f={f} yaw={-0.6} pose={{ mood: "sad", arms: "down", hunch: 0.3 }} />
    </>)}</Scene>

    {/* 10 | 39.30-43.20 | crane turun: di masjid, Pak Rahmat berdiri sendirian pada saf, menyadari ibadahnya tidak diiringi kejujuran (tanpa mushaf) */}
    <Scene start={39.3} end={43.2} bg="#e8e0c4" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.crane(39.3, 43.2, { x: 0.0, ly: 2.0, z: 6.0, dir: -1 })} />
      <Lights warm="#fff2d8" /><MasjidDalam />
      <Person p={[0, 0, -1.7]} h={H} look={CHAR.rahmat} f={f} yaw={Math.PI} pose={{ mood: "sad", arms: "chest", hunch: 0.2 }} />
    </>)}</Scene>

    {/* 11 | 43.20-46.90 | low: kembali di tokonya, Pak Rahmat menatap timbangannya sendiri (jujur dalam mencari nafkah) */}
    <Scene start={43.2} end={46.9} bg="#e1c9a0" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.low(43.2, 46.9, { x: 0.8, ly: 2.7, z: 6.2, dir: 1 })} />
      <Lights warm="#ffb878" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={RAH_T} h={H} look={CHAR.rahmat} f={f} yaw={0.6} pose={{ mood: "sad", arms: "down", hunch: 0.25, lookX: 0.5 }} />
    </>)}</Scene>

    {/* 12 | 46.90-51.30 | hold: ADEGAN AL-QUR'AN — hanya mushaf (OpenBook + Rehal), ruangan dan cahaya; TANPA karakter; kartu rujukan major */}
    <Scene start={46.9} end={51.3} bg="#0b1428" trans="zoom">{({ t }) => {
      const keys = shot.hold(46.9, 51.3, { x: 0.0, ly: 1.9, z: 6.4, y: 2.3 });
      return (<>
        <Cam t={t} keys={keys} />
        <Lights warm="#ffe9c4" /><MasjidDalam />
        <Rehal p={[0, 0, -1.6]} />
        <OpenBook p={[0, 1.78, -1.62]} rot={[0.35, 0, 0]} glow={1} />
        <HudTag t={t} keys={keys} at={47.6} text="QS. AL-MUTAFFIFIN: 1–3" slot="A" bg="#1d5a3a" fg="#ffffff" major />
      </>);
    }}</Scene>

    {/* 13 | 51.30-55.70 | plunge: (tanpa karakter, tanpa mushaf) timbangan curang dengan lampu merah dan beras 5 KG terbaca 4.52 */}
    <Scene start={51.3} end={55.7} bg="#d9cfae" trans="flash">{({ t }) => (<>
      <Cam t={t} keys={shot.plunge(51.3, 55.7, { x: 2.0, y: 2.1, z: -1.2, h0: 7.8, h1: 4.0 })} />
      <Lights /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} kg="4.52" flash={0.5 + 0.5 * Math.sin(t * 10)} />
      <BerasKemasan p={[SC_TOKO[0], 1.99 + 0.11, SC_TOKO[2] + 0.12 + 0.5 * 0.65 - 0.02]} s={0.65} kg="5 KG" rot={[-Math.PI / 2, 0, 0]} />
    </>)}</Scene>

    {/* 14 | 55.70-akhir | pull: Pak Rahmat mengembalikan uang kepada pelanggan (ibadah tidak menghapus kewajiban mengembalikan hak orang lain) */}
    <Scene start={55.7} end={60.2} bg="#f2b27a" trans="zoom">{({ t, f }) => {
      const m = seg(t, 56.6, 58.0, Easing.inOut(Easing.quad));
      return (<>
        <Cam t={t} keys={shot.pull(55.7, 60.2, { x: 1.4, ly: 2.2, z0: 11.0, z1: 13.4, drift: 0.2, y: 2.5 })} />
        <Lights warm="#ff9a50" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
        <Person p={RAH_X} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(RAH_X, [1.5, 0, 0.3])} pose={{ mood: "sad", arms: "chest", armR: [0.3, 0.34], armRK: 1 }} />
        <Person p={[1.5, 0, 0.3]} h={H} look={EX.ibu} f={f + 3} yaw={yawTo([1.5, 0, 0.3], RAH_X)} pose={{ mood: m > 0.8 ? "relief" : "worry", arms: "chest", armL: [-0.26, 0.34], armLK: m }} />
        <Person p={[3.2, 0, 0.9]} h={H} look={EX.bpk} f={f + 7} yaw={-0.6} pose={{ mood: "deadpan", arms: "chest" }} />
        <Amplop p={[lerp(0.55, 0.85, m), 1.15, 0.3]} s={0.7} rot={[0, 0.3, 0]} />
      </>);
    }}</Scene>

    <Tint />
    <Captions />
  </AbsoluteFill>
);
void yawTo;
