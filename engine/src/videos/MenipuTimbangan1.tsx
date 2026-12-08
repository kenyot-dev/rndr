// MENIPU TIMBANGAN — Part 1 "Kecurangan Terungkap". 24 adegan, dengan subtitle VO (<Captions />).
// Tokoh utama terkunci (CHAR). Pelanggan & warga = figuran (EX), BUKAN Bu Siti (Bu Siti baru muncul di part berikutnya).
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { Scene, Captions, Ctx, WALK } from "../Main";
import { Person, Lights, Room, V3, facing, seg, lerp, clamp } from "../style/kit";
import { Cam } from "../style/extra";
import { shot } from "../style/shots";
import { CHAR } from "../style/characters";
import { talking, talkWin, Look } from "../style/puppet";
import { Floor } from "../style/props";
import { Bill } from "../style/minimarket";
import { TokoRahmat, KiosHusein, MasjidDalam, Lorong, Timbangan, BerasKemasan, MejaMakan, Piring, CCTV } from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "MenipuTimbangan1", durationInFrames: 1587 };
const WD = words as { start: number; end: number }[];

// ---------- figuran (bukan tokoh utama) ----------
const EX: Record<string, Look> = {
  pel: { skin: "#c99568", body: "#2f7f86", sleeve: "#38909a", trim: "#216068", outfit: "shirt", shirt: "#2f7f86", bottom: "slacks", pants: "#2a2f45", shoe: "#3a2e24", hair: "short", hairColor: "#2a1e18" }, // pelanggan yang curiga
  ibu: { skin: "#d6a070", body: "#d8a23a", trim: "#b0801f", outfit: "gamis", bottom: "skirt", pants: "#b0801f", shoe: "#5a4030", hijab: "#2b3f6e", hijabInner: "#d9def0", pin: "#e8e8f0" },
  bpk: { skin: "#b98055", body: "#c0483a", sleeve: "#cf5a4b", trim: "#8f3026", outfit: "shirt", shirt: "#c0483a", bottom: "jeans", pants: "#2d4a7a", shoe: "#2a2a34", hair: "short", hairColor: "#17120f" },
  pmd: { skin: "#d6a070", body: "#7a9a3a", sleeve: "#8aab46", trim: "#587021", outfit: "shirt", shirt: "#7a9a3a", bottom: "jeans", pants: "#3a3550", shoe: "#2a2a34", hair: "swept", hairColor: "#1b1410" },
  ibu2: { skin: "#c99568", body: "#8a3f4a", trim: "#6c2f38", outfit: "gamis", bottom: "skirt", pants: "#6c2f38", shoe: "#5a4030", hijab: "#e8cfa0", hijabInner: "#fff3dc", pin: "#c04a4a" },
};

const yawTo = (a: V3, b: V3) => facing(b[0] - a[0], b[2] - a[2]);
// Jalan dari a ke b (t0..t1). Fase langkah = jarak * WALK (kaki tidak meluncur). yaw mengikuti arah jalan, lalu y1 saat tiba.
const wk = (t: number, t0: number, t1: number, a: V3, b: V3, y0?: number, y1?: number) => {
  const k = clamp((t - t0) / (t1 - t0)), mv = k > 0 && k < 1, d = Math.hypot(b[0] - a[0], b[2] - a[2]);
  return { p: [lerp(a[0], b[0], k), 0, lerp(a[2], b[2], k)] as V3, walk: d * k * WALK, speed: mv ? 0.85 * Math.min(1, k / 0.07, (1 - k) / 0.07) : 0, yaw: mv ? facing(b[0] - a[0], b[2] - a[2]) : k >= 1 ? y1 : y0 };
};
const H = 3.4;
const R_BEHIND: V3 = [0.1, 0, -1.3]; // Pak Rahmat berdiri di ujung kiri meja kasir (wajah tidak tertutup buku/timbangan)
const CUS: V3 = [2.3, 0, 0.8];       // posisi pelanggan di depan kasir
const Flat: React.FC<{ p: V3; s?: number; kg: string }> = ({ p, s = 0.65, kg }) => <BerasKemasan p={[p[0], p[1] + 0.11, p[2] + 0.12 + 0.5 * s]} s={s} kg={kg} rot={[-Math.PI / 2, 0, 0]} />; // beras terbaring di piringan timbangan: layar tetap terlihat
const talkR = (t: number) => talking(t, [talkWin(WD, 58, 67)]);

const Counter: React.FC<{ t: number; kg?: string; flash?: number }> = ({ t, kg = "5.00", flash = 0 }) => <TokoRahmat t={t} kg={kg} flash={flash} />;

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {/* 1 | 0.00-2.14 | HOOK: terjun ke timbangan berlampu merah, beras 5 KG + uang */}
    <Scene first start={0} end={2.14} bg="#d9cfae">{({ t, f }) => (<>
      <Cam t={t} keys={shot.plunge(0, 2.3, { x: 2.0, y: 2.0, z: -1.2, h0: 9, h1: 4.6 })} />
      <Lights /><Counter t={t} flash={0.5 + 0.5 * Math.sin(t * 9)} />
      <Flat p={[2.0, 1.99, -1.18]} kg="5 KG" />
      <Bill p={[3.5, 1.7, -0.9]} s={0.55} rot={[-Math.PI / 2, 0, 0.25]} /><Bill p={[3.9, 1.71, -1.0]} s={0.55} rot={[-Math.PI / 2, 0, -0.3]} color="#d84a4a" text="100.000" />
      <Person p={[1.0, 0, -1.8]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "grin", arms: "chest" }} />
    </>)}</Scene>

    {/* 2 | 2.14-4.76 | "timbangan yang sudah dimanipulasi": Pak Rahmat tersenyum licik, tangan ke bawah timbangan (sudut rendah) */}
    <Scene start={2.14} end={4.76} bg="#c9b98e" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.low(2.14, 4.76, { x: 1.0, ly: 2.7, z: 6.8 })} />
      <Lights warm="#ffe3b0" /><Counter t={t} flash={0.5 + 0.5 * Math.sin(t * 9)} />
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "suspicious", armR: [0.5, 0.5 + 0.03 * Math.sin(t * 12)], armRK: 1, arms: "chest" }} />
    </>)}</Scene>

    {/* 3 | 4.76-7.12 | "Setiap hari, puluhan orang membeli beras": antrean panjang, kamera menyusuri antrean */}
    <Scene start={4.76} end={7.12} bg="#d9cfae">{({ t, f }) => (<>
      <Cam t={t} keys={shot.track(4.76, 7.12, { x0: -5.6, x1: 0.0, z: 8.4, y: 2.0, ly: 1.7 })} />
      <Lights /><Counter t={t} />
      {[[-6.4, "ibu"], [-4.9, "bpk"], [-3.4, "pmd"], [-1.9, "ibu2"], [-0.4, "pel"]].map(([x, k], i) => <Person key={i} p={[x as number, 0, 0.9]} h={H - 0.1 * (i % 2)} look={EX[k as string]} f={f + i * 7} yaw={0.55} pose={{ mood: "smile", arms: i % 2 ? "chest" : "down" }} />)}
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} />
    </>)}</Scene>

    {/* 4 | 7.12-8.70 | "di tokonya": crane naik memperlihatkan papan TOKO BERAS RAHMAT */}
    <Scene start={7.12} end={8.70} bg="#8ed0ff" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.crane(7.12, 8.70, { x: 0.8, ly: 4.6, z: 15.5, dir: 1 })} />
      <Lights /><Lorong /><Counter t={t} />
      {[[-1.2, "ibu"], [0.4, "bpk"]].map(([x, k], i) => <Person key={i} p={[x as number, 0, 2.2]} h={H} look={EX[k as string]} f={f + i * 5} yaw={0.4} pose={{ mood: "smile" }} />)}
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} />
    </>)}</Scene>

    {/* 5 | 8.70-10.16 | "Mereka percaya karena": close-up pembeli yang tulus */}
    <Scene start={8.70} end={10.16} bg="#cfe0cf">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(8.70, 10.16, { x: 0, ly: 2.7 })} />
      <Lights warm="#fff7e6" /><Floor kind="tile" a="#d9d2c0" b="#cbc3ad" unit={2} />
      <Person p={[0, 0, 0]} h={H} look={EX.ibu} f={f} pose={{ mood: "smile", arms: "chest" }} />
      <Person p={[-2.4, 0, -2.2]} h={H} look={EX.bpk} f={f + 4} pose={{ mood: "smile" }} /><Person p={[2.6, 0, -2.8]} h={H} look={EX.pmd} f={f + 9} pose={{ mood: "grin" }} />
    </>)}</Scene>

    {/* 6 | 10.16-12.32 | "Pak Rahmat dikenal ramah": melambai ramah, kamera pan dari pembeli ke Pak Rahmat */}
    <Scene start={10.16} end={12.32} bg="#d9cfae" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pan(10.16, 12.32, { x0: 2.2, x1: 0.1, z: 8.0, y: 2.1, ly: 1.7 })} />
      <Lights /><Counter t={t} />
      <Person p={[2.0, 0, 0.5]} h={H} look={EX.bpk} f={f} yaw={-0.5} pose={{ mood: "smile", arms: "chest" }} />
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", armR: [0.42, 0.8 + 0.07 * Math.sin(t * 9)], armRK: 1, arms: "chest" }} />
    </>)}</Scene>

    {/* 7 | 12.32-13.88 | "rajin salat berjamaah": masjid dari atas, saf rapi (tanpa mushaf) */}
    <Scene start={12.32} end={13.88} bg="#e8e0c4">{({ t, f }) => (<>
      <Cam t={t} keys={shot.high(12.32, 13.88, { x: 0, ly: 1.2, z: 9.2 })} />
      <Lights warm="#fff2d8" /><MasjidDalam />
      {[-4, -2, 0, 2, 4].map((x, i) => <Person key={`a${i}`} p={[x, 0, -3.2]} h={H} look={x === 0 ? CHAR.rahmat : [EX.bpk, EX.pmd, EX.pel, CHAR.husein][i % 4]} f={f + i} yaw={Math.PI} pose={{ mood: "deadpan", arms: "chest" }} />)}
      {[-3, -1, 1, 3].map((x, i) => <Person key={`b${i}`} p={[x, 0, -1.5]} h={H} look={[EX.pel, EX.bpk, EX.pmd, EX.bpk][i]} f={f + i * 3} yaw={Math.PI} pose={{ mood: "deadpan", arms: "chest" }} />)}
    </>)}</Scene>

    {/* 8 | 13.88-15.90 | "Tapi seorang pelanggan": pelanggan pergi membawa beras, menoleh ragu (tracking di lorong) */}
    <Scene start={13.88} end={15.90} bg="#8ed0ff" trans="flash">{({ t, f }) => {
      const w = wk(t, 13.9, 15.7, [1.6, 0, 7.0], [-3.4, 0, 7.0], 0.6, -0.5);
      return (<>
        <Cam t={t} keys={shot.track(13.88, 15.90, { x0: 1.6, x1: -3.4, z: 13.6, y: 2.2, ly: 1.7 })} />
        <Lights /><Lorong /><Counter t={t} />
        <Person p={w.p} h={H} look={EX.pel} f={f} yaw={w.yaw} pose={{ mood: t > 15.2 ? "suspicious" : "smile", walk: w.walk, speed: w.speed, arms: "down" }} />
        <BerasKemasan p={[w.p[0] + 0.4, 1.0, w.p[2] + 0.2]} s={0.7} kg="1 KG" />
      </>);
    }}</Scene>

    {/* 9 | 15.90-17.90 | "mulai curiga setelah beras yang": close-up wajah curiga */}
    <Scene start={15.90} end={17.90} bg="#bcd2bc">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(15.90, 17.90, { x: 0, ly: 2.7, z0: 6.0, z1: 4.8 })} />
      <Lights warm="#ffe9c4" /><Floor kind="plank" a="#a8774a" b="#98683d" unit={2} />
      <Person p={[0, 0, 0]} h={H} look={EX.pel} f={f} pose={{ mood: "suspicious", arms: "chest", lookX: -0.5 }} />
    </>)}</Scene>

    {/* 10 | 17.90-19.94 | "dibelinya ditimbang ulang di rumah": di rumah pelanggan, pan dari wajah ke timbangan */}
    <Scene start={17.90} end={19.94} bg="#f0e2c0" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pan(17.90, 19.94, { x0: -2.3, x1: 0.4, z: 7.8, y: 2.0, ly: 1.7 })} />
      <Lights warm="#fff4d2" /><Room wall={["#e6d9b8", "#d8c9a2"]} floor="#a8774a" plain />
      <MejaMakan p={[0.6, 0, -0.6]} w={3.0} />
      <Timbangan p={[0.6, 1.07, -0.6]} s={1.0} kg="0.00" />
      <Flat p={[0.6, 1.41, -0.58]} kg="1 KG" />
      <Person p={[-2.3, 0, 0.2]} h={H} look={EX.pel} f={f} yaw={0.5} pose={{ mood: "suspicious", arms: "chest" }} />
    </>)}</Scene>

    {/* 11 | 19.94-22.32 | "Satu kilogram ternyata hanya sembilan ratus gram": dorong ke layar timbangan, 1.00 -> 0.90 */}
    <Scene start={19.94} end={22.32} bg="#f0e2c0">{({ t, f }) => {
      const k = seg(t, 20.4, 21.6, Easing.inOut(Easing.quad)), kg = (1.0 - 0.1 * k).toFixed(2);
      return (<>
        <Cam t={t} keys={shot.push(19.94, 22.32, { x: 0.6, y: 3.6, ly: 1.5, z0: 6.0, z1: 4.0, drift: 0.2 })} />
        <Lights warm="#fff4d2" /><Room wall={["#e6d9b8", "#d8c9a2"]} floor="#a8774a" plain />
        <MejaMakan p={[0.6, 0, -0.6]} w={3.0} />
        <Timbangan p={[0.6, 1.07, -0.6]} s={1.0} kg={kg} flash={k > 0.99 ? 1 : 0} />
        <Flat p={[0.6, 1.41, -0.58]} kg="1 KG" />
        <Person p={[-2.4, 0, -0.4]} h={H} look={EX.pel} f={f} yaw={0.4} pose={{ mood: k > 0.95 ? "shock" : "suspicious", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 12 | 22.32-24.00 | reaksi kaget (dutch) */}
    <Scene start={22.32} end={24.0} bg="#ead6b0" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.dutch(22.32, 24.0, { x: 0, ly: 2.3, z0: 8.0, z1: 6.2, dir: -1 })} />
      <Lights warm="#fff0c8" /><Room wall={["#e6d9b8", "#d8c9a2"]} floor="#a8774a" plain />
      <Person p={[0, 0, 0]} h={H} look={EX.pel} f={f} pose={{ mood: "shock", arms: "head", squash: 0.1 * Math.exp(-(t - 22.4) * 4) }} />
      <Timbangan p={[2.6, 1.07, -1.4]} s={0.8} kg="0.90" /><MejaMakan p={[2.6, 0, -1.4]} w={2.2} />
    </>)}</Scene>

    {/* 13 | 24.00-26.00 | "Besoknya, pelanggan itu kembali ke pasar": ikuti dari belakang menuju toko */}
    <Scene start={24.0} end={26.0} bg="#8ed0ff" trans="zoom">{({ t, f }) => {
      const w = wk(t, 24.0, 25.9, [CUS[0], 0, 9.2], [CUS[0], 0, 5.2], Math.PI, Math.PI);
      return (<>
        <Cam t={t} keys={shot.follow(24.0, 26.0, { x: CUS[0] + 0.1, z0: 9.2, z1: 5.2, gap: 5.6, y: 2.4, ly: 2.0 })} />
        <Lights warm="#fff7e0" /><Lorong /><Counter t={t} />
        <Person p={w.p} h={H} look={EX.pel} f={f} yaw={Math.PI} pose={{ mood: "angry", walk: w.walk, speed: w.speed, arms: "down" }} />
        <BerasKemasan p={[w.p[0] + 0.45, 1.0, w.p[2] - 0.1]} s={0.7} kg="1 KG" rot={[0, Math.PI, 0]} />
      </>);
    }}</Scene>

    {/* 14 | 26.00-27.68 | "dan meminta penjelasan": over-the-shoulder, pelanggan menuntut */}
    <Scene start={26.0} end={27.68} bg="#d9cfae">{({ t, f }) => {
      const C: V3 = CUS;
      return (<>
        <Cam t={t} keys={shot.ots(26.0, 27.68, { fx: C[0], fz: C[2], tx: R_BEHIND[0], tz: R_BEHIND[2], back: 4.6, side: -2.4, y: 2.7, ly: 2.2 })} />
        <Lights /><Counter t={t} />
        <Person p={C} h={H} look={EX.pel} f={f} yaw={yawTo(C, R_BEHIND)} pose={{ mood: "angry", arms: "point", talk: talking(t, [talkWin(WD, 56, 57)]) }} />
        <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(R_BEHIND, C)} pose={{ mood: "worry", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* 15 | 27.68-30.02 | "Pak Rahmat langsung membantah": sudut rendah, membantah keras */}
    <Scene start={27.68} end={30.02} bg="#e1c9a0" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.low(27.68, 30.02, { x: 0.4, ly: 2.7, z: 7.2, dir: -1 })} impacts={[[28.0, 0.012]]} />
      <Lights warm="#ffdba8" /><Counter t={t} />
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "shrug", talk: talkR(t), squash: 0.06 * Math.sin(t * 8) }} />
    </>)}</Scene>

    {/* 16 | 30.02-32.04 | "Ia malah menuduh timbangan pembelinya rusak": rack dari Pak Rahmat menunjuk ke pelanggan */}
    <Scene start={30.02} end={32.04} bg="#d9cfae" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.rack(30.02, 32.04, { x0: 0.2, x1: 2.3, z: 8.4, y: 2.1, ly: 1.7 })} />
      <Lights /><Counter t={t} />
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "point", talk: talkR(t) }} />
      <Person p={CUS} h={H} look={EX.pel} f={f} yaw={-0.7} pose={{ mood: "shock", arms: "chest" }} />
    </>)}</Scene>

    {/* 17 | 32.04-34.86 | "Dari kejauhan, pegawainya": drone memperlihatkan toko, perdebatan kecil, Deni di belakang */}
    <Scene start={32.04} end={34.86} bg="#8ed0ff">{({ t, f }) => (<>
      <Cam t={t} keys={shot.drone(32.04, 34.86, { x: 2.0, ly: 2.2, z0: 10, z1: 24, y0: 2.6, y1: 9.5 })} />
      <Lights /><Lorong /><Counter t={t} /><KiosHusein />
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "angry", arms: "shrug", talk: talkR(t) }} />
      <Person p={CUS} h={H} look={EX.pel} f={f} yaw={-0.7} pose={{ mood: "angry", arms: "point" }} />
      <Person p={[-2.6, 0, -3.6]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.3 }} />
    </>)}</Scene>

    {/* 18 | 34.86-36.82 | "Deni mendengar perdebatan itu": close-up Deni, mata menoleh ke arah suara */}
    <Scene start={34.86} end={36.82} bg="#cfc7a8" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(34.86, 36.82, { x: -2.6, ly: 2.7, z0: 6.0, z1: 4.6 })} />
      <Lights warm="#f4e6c8" /><TokoRahmat t={t} />
      <Person p={[-2.6, 0, 0]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.35, lookX: 0.6 }} />
    </>)}</Scene>

    {/* 19 | 36.82-39.78 | "Deni sebenarnya sudah mengetahui bahwa": orbit pelan mengitari Deni yang menunduk */}
    <Scene start={36.82} end={39.78} bg="#bcc4b0" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.orbit(36.82, 39.78, { cx: -1.6, cz: -1.0, r: 8.4, y: 2.0, ly: 1.7, a0: -0.4, a1: 0.45 })} />
      <Lights warm="#e9ecd8" /><Counter t={t} />
      <Person p={[-1.6, 0, -1.0]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "gulp", arms: "chest", nerv: 0.5, hunch: 0.25 }} />
    </>)}</Scene>

    {/* 20 | 39.78-42.06 | "timbangan toko tersebut bermasalah": plunge ke timbangan, lampu merah berkedip, angka tak wajar */}
    <Scene start={39.78} end={42.06} bg="#d9cfae" trans="zoom">{({ t }) => (<>
      <Cam t={t} keys={shot.plunge(39.78, 42.06, { x: 2.0, y: 2.0, z: -1.2, h0: 8, h1: 4.4 })} />
      <Lights warm="#ffeacc" /><Counter t={t} kg={t > 40.9 ? "4.52" : "5.00"} flash={0.5 + 0.5 * Math.sin(t * 12)} />
      <Flat p={[2.0, 1.99, -1.18]} kg="5 KG" />
    </>)}</Scene>

    {/* 21 | 42.06-45.34 | "Bahkan, ia tahu siapa yang mengubahnya": whip pan dari Deni ke Pak Rahmat */}
    <Scene start={42.06} end={45.34} bg="#cfc7a8" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.whip(42.06, 45.34, { x0: -3.4, x1: 0.2, z: 9.4, y: 2.1, ly: 1.7 })} />
      <Lights /><Counter t={t} />
      <Person p={[-3.4, 0, -1.0]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.45} pose={{ mood: "worry", arms: "chest", nerv: 0.3 }} />
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "grin", arms: "chest" }} />
      <CCTV p={[-5.4, 6.3, -4.6]} t={t} />
    </>)}</Scene>

    {/* 22 | 45.34-47.58 | "Tapi selama ini, ia memilih diam": jeda emosional, Deni murung (satu-satunya shot.hold) */}
    <Scene start={45.34} end={47.58} bg="#b9bfae">{({ t, f }) => (<>
      <Cam t={t} keys={shot.hold(45.34, 47.58, { x: -1.2, ly: 2.1, z: 6.6, y: 2.2 })} />
      <Lights warm="#dfe4d0" /><TokoRahmat t={t} />
      <Person p={[-1.2, 0, 0]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.3, lookX: -0.3 }} />
    </>)}</Scene>

    {/* 23 | 47.58-50.38 | "karena takut kehilangan pekerjaan": sudut tinggi, Deni kecil & berkeringat, Pak Rahmat di kejauhan */}
    <Scene start={47.58} end={50.38} bg="#aeb6a6" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.high(47.58, 50.38, { x: -1.0, ly: 1.0, z: 8.4 })} />
      <Lights warm="#d6dcc6" /><Counter t={t} />
      <Person p={[-1.0, 0, 0]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "head", nerv: 0.8, sweat: 1, hunch: 0.2 }} />
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} />
    </>)}</Scene>

    {/* 24 | 50.38-akhir | "Saksikan kelanjutan kisahnya di part dua": tarik mundur, toko tampak biasa & tenang */}
    <Scene start={50.38} end={52.9} bg="#8ed0ff" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pull(50.38, 52.9, { x: 1.0, ly: 2.0, z0: 8.0, z1: 17.0 })} />
      <Lights warm="#ffe6bf" /><Lorong /><Counter t={t} /><KiosHusein />
      <Person p={R_BEHIND} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} />
      <Person p={[-2.6, 0, -3.6]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "sad", arms: "down", hunch: 0.2 }} />
      <Person p={[0.3, 0, 1.2]} h={H} look={EX.ibu2} f={f + 5} yaw={0.4} pose={{ mood: "smile" }} />
    </>)}</Scene>
    <Captions />
  </AbsoluteFill>
);
void Piring;
