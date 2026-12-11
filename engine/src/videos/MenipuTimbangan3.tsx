// MENIPU TIMBANGAN — Part 3 "Pemilik Toko Mulai Curiga". 14 shot, tiap shot 3,5-4,7 detik (kepadatan baru: 3,5-4,5 dtk).
// Subtitle VO <Captions /> wajib. Tanpa teks pembuka. Mulut bicara HANYA di shot dialog (Rahmat menanyakan, Deni menjawab, Rahmat meminta Bu Aminah). Tanpa mushaf.
// Tokoh/lokasi/props terkunci (SERI.md). Prop lokal baru di file ini: PintuGudang (ruang penyimpanan) dan Gembok (akses komputer CCTV dibatasi).
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { Scene, Captions } from "../Main";
import { Person, V3, facing, seg, lerp, clamp, Lights } from "../style/kit";
import { Cam } from "../style/extra";
import { shot } from "../style/shots";
import { CHAR } from "../style/characters";
import { talking, talkWin } from "../style/puppet";
import { Box, Ball, Cyl } from "../style/toon";
import { Txt } from "../style/minimarket";
import { Lorong, TokoRahmat, LayarRekaman, PonselDeni } from "../style/toko";
import words from "../../public/words.json";

export const meta = { id: "MenipuTimbangan3", durationInFrames: 1781 };
const WD = words as { start: number; end: number }[];
const H = 3.4;
const mix = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();

// Suasana: k=0 siang, k=1 malam (cahaya + biru)
const Atm: React.FC<{ k: number; glow?: string }> = ({ k, glow = "#7da4ff" }) => (<>
  <ambientLight intensity={lerp(0.62, 0.46, k)} color={mix("#ffffff", "#6f84c8", k)} />
  <directionalLight position={[4, 8, 5]} intensity={lerp(0.95, 0.55, k)} color={mix("#fff3d8", "#8aa8f0", k)} />
  <pointLight position={[2, 4, 4]} intensity={0.55 * k} color={glow} distance={14} />
</>);

// PintuGudang (ruang penyimpanan) di dinding belakang toko, kanan tumpukan karung. open 0..1.
const PintuGudang: React.FC<{ p?: V3; open?: number }> = ({ p = [5.2, 0, -5.9], open = 0 }) => (
  <group position={p}>
    <Box p={[0, 2.15, -0.02]} s={[2.6, 4.3, 0.1]} color="#4a2c18" line={4} />
    <Box p={[0, 2.1, 0.0]} s={[2.0, 4.0, 0.05]} color="#06080f" line={2} />
    <group position={[-1.0, 0, 0.05]} rotation={[0, -open * 1.25, 0]}>
      <Box p={[1.0, 2.0, 0.04]} s={[2.0, 4.0, 0.12]} color="#8a5630" line={4} />
      <Box p={[1.0, 2.0, 0.11]} s={[1.6, 3.5, 0.03]} color="#9a6238" line={2} />
      <Ball p={[1.75, 1.9, 0.18]} r={0.1} color="#e6c36a" ink={0.02} />
    </group>
    <Txt p={[0, 4.7, 0.05]} s={[2.0, 0.5]} text="GUDANG" bg="#2f8a54" fg="#fff" fs={0.62} />
  </group>
);

// Gembok pada layar komputer CCTV (akses Deni dibatasi)
const Gembok: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.42, 0]} rt={0.2} h={0.12} color="#bfc4cf" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 0, 0]} s={[0.62, 0.5, 0.2]} color="#e6b53a" line={3} />
    <Ball p={[0, 0, 0.12]} r={0.07} color="#3a2a10" ink={0.02} />
  </group>
);

// Malam: material dunia tidak terpengaruh lampu, jadi malam = lapisan multiply biru (di atas adegan, di bawah subtitle).
const NIGHT_KEYS: [number, number][] = [[8.6, 0], [12.4, 0.62], [29.0, 0.62], [29.6, 0], [45.8, 0], [46.4, 0.66], [60, 0.66]];
const Tint: React.FC = () => {
  const t = useCurrentFrame() / 30; let o = 0;
  for (let i = 0; i < NIGHT_KEYS.length - 1; i++) { const [a, x] = NIGHT_KEYS[i], [b, y] = NIGHT_KEYS[i + 1]; if (t >= a && t <= b) o = lerp(x, y, (t - a) / (b - a)); }
  return <AbsoluteFill style={{ background: "#3d4f9a", opacity: o, mixBlendMode: "multiply", pointerEvents: "none" }} />;
};

const SCREEN: V3 = [2.8, 2.95, -0.8]; // layar komputer CCTV (DVR) di meja kasir
const S3: V3 = [2.8, 0, -1.0];
const RAH_C: V3 = [0.1, 0, -1.3]; // Pak Rahmat di ujung kiri kasir (posisi tetap seri)
const DENI_SC: V3 = [0.1, 0, 0.4]; // Deni di sisi pelanggan, kiri kasir (tidak menembus meja kasir x 0.9..4.3, z -1.9..-0.5)
const yawTo = (a: V3, b: V3) => facing(b[0] - a[0], b[2] - a[2]);
const DOOR: V3 = [5.2, 0, -5.9];

export default () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {/* A | 0.00-4.40 | close: Pak Rahmat mencurigai pegawainya; matanya melirik ke Deni yang bekerja di belakang */}
    <Scene first start={0} end={4.4} bg="#d9cfae">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(0, 4.4, { x: 0, ly: 2.7, z0: 6.2, z1: 4.6 })} />
      <Atm k={0} /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={[0, 0, 0]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: "suspicious", arms: "chest", lookX: 0.7 }} />
      <Person p={[-2.8, 0, -3.2]} h={H} look={CHAR.deniPegawai} f={f} yaw={0.2} pose={{ mood: "deadpan", arms: "down" }} />
    </>)}</Scene>

    {/* B | 4.40-8.50 | rack: dari kamera CCTV di sudut ke Pak Rahmat yang menyadari rekaman pernah dibuka */}
    <Scene start={4.4} end={8.5} bg="#e0d4b4" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pan(4.4, 8.5, { x0: -2.2, x1: 1.8, z: 10.0, y: 2.6, ly: 3.2 })} />
      <Atm k={0} /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} withScale />
      <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={t * 3} />
      <Person p={[1.2, 0, 1.0]} h={H} look={CHAR.rahmat} f={f} yaw={yawTo([1.2, 0, 1.0], S3) + 0.5} pose={{ mood: "worry", arms: "chest", lookX: -0.3 }} />
    </>)}</Scene>

    {/* C | 8.50-12.70 | orbit: Deni sering memeriksa timbangan dan bekerja lebih lama; cahaya bergeser siang -> malam */}
    <Scene start={8.5} end={12.7} bg="#e9c690" trans="zoom">{({ t, f }) => {
      const k = seg(t, 8.8, 12.4);
      return (<>
        <Cam t={t} keys={shot.orbit(8.5, 12.7, { cx: 1.3, cz: -0.6, r: 7.6, y: 2.4, ly: 1.9, a0: -0.45, a1: 0.45 })} />
        <Atm k={k} /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
        <Person p={DENI_SC} h={H} look={CHAR.deniPegawai} f={f} yaw={0.5} pose={{ mood: "deadpan", armR: [0.4, 0.58 + 0.03 * Math.sin(t * 5)], armRK: 1, arms: "chest", hunch: 0.1 + 0.2 * k }} />
      </>);
    }}</Scene>

    {/* D | 12.70-16.90 | over-the-shoulder: Pak Rahmat memeriksa komputer CCTV di meja kasir */}
    <Scene start={12.7} end={16.9} bg="#d9cfae" trans="flash">{({ t, f }) => {
      const R: V3 = [1.0, 0, 1.0];
      return (<>
        <Cam t={t} keys={shot.ots(12.7, 16.9, { fx: R[0], fz: R[2], tx: S3[0], tz: S3[2], back: 5.4, side: -1.8, y: 2.9, ly: 2.5 })} />
        <Atm k={0.1} /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} withScale={false} />
        <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={t * 4} />
        <Person p={R} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(R, S3)} pose={{ mood: "deadpan", arms: "chest" }} />
      </>);
    }}</Scene>

    {/* E | 16.90-21.10 | dutch: Pak Rahmat melihat banyak rekaman sudah diputar, terhenyak, lalu mulai menghapus */}
    <Scene start={16.9} end={21.1} bg="#d9cfae" trans="zoom">{({ t, f }) => {
      const j = t > 18.0 ? Math.exp(-(t - 18.0) * 3) : 0;
      return (<>
        <Cam t={t} keys={shot.dutch(16.9, 21.1, { x: 1.6, ly: 2.5, z0: 9.4, z1: 7.0, dir: -1 })} impacts={[[18.05, 0.01]]} />
        <Atm k={0.1} /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} withScale={false} />
        <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={t * 4} tamper={t > 18 ? 1 : 0} hapus={seg(t, 19.8, 21.1) * 0.5} />
        <Person p={[1.0 - 0.2 * j, 0, 1.0]} h={H} look={CHAR.rahmat} f={f} yaw={0.6} pose={{ mood: t > 18 ? "angry" : "worry", arms: t > 19.2 ? "chest" : "head", squash: 0.1 * j }} />
      </>);
    }}</Scene>

    {/* F | 21.10-25.30 | push: layar menampilkan MENGHAPUS... lalu DIHAPUS (rekaman Pak Rahmat mengubah timbangan lenyap) */}
    <Scene start={21.1} end={25.3} bg="#141a33" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.push(21.1, 25.3, { x: 2.8, y: 2.9, ly: 2.9, z0: 7.4, z1: 4.0, drift: 0.2 })} />
      <Atm k={0.3} glow="#6ea2ff" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} withScale={false} />
      <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={t * 4} tamper={1} hapus={0.5 + 0.5 * seg(t, 21.1, 23.2, Easing.inOut(Easing.quad))} />
      <Person p={[1.0, 0, 1.0]} h={H} look={CHAR.rahmat} f={f} yaw={0.7} pose={{ mood: "smirk", arms: "chest" }} />
    </>)}</Scene>

    {/* G | 25.30-29.40 | pull: ironi — Deni memegang ponsel berisi SALINAN (hijau) di latar depan, Pak Rahmat tidak tahu di belakangnya */}
    <Scene start={25.3} end={29.4} bg="#2a3050" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.pull(25.3, 29.4, { x: -0.2, ly: 2.5, z0: 5.0, z1: 9.4, drift: 0.3, y: 2.5 })} />
      <Atm k={0.7} glow="#5cf08e" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} withScale={false} />
      <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={t * 4} tamper={1} hapus={1} />
      <Person p={[-1.4, 0, 0.4]} h={H} look={CHAR.deniPegawai} f={f} yaw={-0.35} pose={{ mood: "relief", arms: "chest", armR: [0.38, 0.62], armRK: 1, nerv: 0.15 }} />
      <PonselDeni p={[-0.5, 2.2, 0.9]} s={0.8} t={t * 3} rot={[0, -0.4, 0.05]} />
      <Person p={[1.8, 0, 0.5]} h={H} look={CHAR.rahmat} f={f} yaw={yawTo([1.8, 0, 0.5], S3)} pose={{ mood: "smirk", arms: "chest" }} />
    </>)}</Scene>

    {/* H | 29.40-33.60 | over-the-shoulder: keesokan harinya Pak Rahmat memanggil Deni dan menanyakan alasan (Rahmat bicara) */}
    <Scene start={29.4} end={33.6} bg="#d9cfae" trans="flash">{({ t, f }) => {
      const D: V3 = [1.6, 0, 1.0], R: V3 = [-0.3, 0, -1.4];
      return (<>
        <Cam t={t} keys={shot.ots(29.4, 33.6, { fx: D[0], fz: D[2], tx: R[0], tz: R[2], back: 5.2, side: -3.2, y: 2.7, ly: 2.4 })} />
        <Atm k={0} /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
        <Person p={D} h={H} look={CHAR.deniPegawai} f={f} yaw={yawTo(D, R)} pose={{ mood: "worry", arms: "chest", nerv: 0.3 }} />
        <Person p={R} h={H} look={CHAR.rahmat} f={f} yaw={yawTo(R, D)} pose={{ mood: "suspicious", arms: "chest", talk: talking(t, [talkWin(WD, 61, 69)]) }} />
      </>);
    }}</Scene>

    {/* I | 33.60-37.60 | close: Deni menjawab ingin memastikan berat beras sesuai pesanan (Deni bicara) */}
    <Scene start={33.6} end={37.6} bg="#cfc7a8" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(33.6, 37.6, { x: -0.6, ly: 2.7, z0: 6.0, z1: 4.6 })} />
      <Atm k={0} /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={[-0.6, 0, 0]} h={H} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry", arms: "chest", nerv: 0.25, talk: talking(t, [talkWin(WD, 70, 80)]) }} />
    </>)}</Scene>

    {/* J | 37.60-41.60 | low: Pak Rahmat semakin gelisah, berkeringat, sudut rendah yang menekan */}
    <Scene start={37.6} end={41.6} bg="#e1c9a0" trans="flash">{({ t, f }) => (<>
      <Cam t={t} keys={shot.low(37.6, 41.6, { x: 0.4, ly: 2.7, z: 5.2, dir: 1 })} />
      <Atm k={0.05} /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={[0.0, 0, 0.0]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: t > 39.2 ? "gulp" : "worry", arms: "chest", sweat: seg(t, 38.6, 40.2), nerv: 0.35 }} />
    </>)}</Scene>

    {/* K | 41.60-46.00 | track: akses komputer dibatasi (gembok), Pak Rahmat meminta Bu Aminah mengawasi Deni (Rahmat bicara) */}
    <Scene start={41.6} end={46.0} bg="#d9cfae" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.track(41.6, 46.0, { x0: 0.4, x1: 5.2, z: 9.4, y: 2.3, ly: 2.0 })} />
      <Atm k={0} /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={t * 4} />
      <Gembok p={[2.8, 1.95, -0.25]} s={0.9} />
      <Person p={DENI_SC} h={H} look={CHAR.deniPegawai} f={f} yaw={0.5} pose={{ mood: "deadpan", armR: [0.4, 0.58], armRK: 1, arms: "chest", hunch: 0.1 }} />
      <Person p={[4.5, 0, 0.2]} h={H} look={CHAR.rahmat} f={f} yaw={Math.PI / 2 + 0.3} pose={{ mood: "suspicious", arms: "chest", talk: talking(t, [talkWin(WD, 96, 100)]) }} />
      <Person p={[6.0, 0, 0.3]} h={H} look={CHAR.aminah} f={f} yaw={-Math.PI / 2 + 0.3} pose={{ mood: "sad", arms: "chest", hunch: 0.15 }} />
    </>)}</Scene>

    {/* L | 46.00-50.20 | pan: malam; Pak Rahmat mengintip dari dekat kasir, Deni keluar dari ruang penyimpanan memasukkan ponsel ke saku */}
    <Scene start={46.0} end={50.2} bg="#0f1530" trans="flash">{({ t, f }) => {
      const k = seg(t, 48.3, 48.9), mv = seg(t, 48.5, 50.0), dx = lerp(5.0, 4.3, mv), dz = lerp(-5.4, -2.8, mv), pocket = seg(t, 49.2, 50.0);
      return (<>
        <Cam t={t} keys={shot.pan(46.0, 50.2, { x0: -0.6, x1: 4.6, z: 8.4, y: 2.3, ly: 2.0 })} />
        <Atm k={1} glow="#6ea2ff" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
        <PintuGudang p={DOOR} open={k} />
        <Person p={[-0.8, 0, -1.0]} h={H} look={CHAR.rahmat} f={f} yaw={yawTo([-0.8, 0, -1.0], [4.8, 0, -4.0])} pose={{ mood: "suspicious", arms: "chest" }} />
        {t > 48.4 ? <Person p={[dx, 0, dz]} h={H} look={CHAR.deniPegawai} f={f} yaw={Math.PI * 0 + 0.1} pose={{ mood: "relief", walk: mv * 8, speed: mv > 0 && mv < 1 ? 0.7 : 0, armR: [0.3, 0.5 + 0.1 * (1 - pocket)], armRK: 1, arms: "chest" }} /> : null}
        {t > 48.4 && t < 50.0 ? <PonselDeni p={[dx + 0.5, 1.8, dz + 0.3]} s={0.45} t={t * 3} /> : null}
      </>);
    }}</Scene>

    {/* M | 50.20-54.70 | close: wajah Pak Rahmat di kegelapan, mulai yakin ada bukti yang disembunyikan */}
    <Scene start={50.2} end={54.7} bg="#0f1530" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.close(50.2, 54.7, { x: 0, ly: 2.7, z0: 6.0, z1: 4.4 })} />
      <Atm k={1} glow="#6ea2ff" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <Person p={[0, 0, 0]} h={H} look={CHAR.rahmat} f={f} pose={{ mood: t > 53.6 ? "angry" : "suspicious", arms: "chest", lookX: 0.8 }} />
    </>)}</Scene>

    {/* N | 54.70-akhir | crane naik: Rahmat sendirian di toko gelap menatap pintu gudang, LED CCTV berkedip (penutup, ajakan part empat) */}
    <Scene start={54.7} end={59.4} bg="#0b1028" trans="zoom">{({ t, f }) => (<>
      <Cam t={t} keys={shot.crane(54.7, 59.4, { x: 1.2, ly: 2.6, z: 9.4, dir: 1 })} />
      <Atm k={1} glow="#6ea2ff" /><Lorong p={[0, -0.02, 0]} /><TokoRahmat t={t} />
      <PintuGudang p={DOOR} open={0} />
      <LayarRekaman p={SCREEN} s={[3.4, 2.1]} asli t={t * 4} />
      <Person p={[0.0, 0, 0.2]} h={H} look={CHAR.rahmat} f={f} yaw={yawTo([0.0, 0, 0.2], [5.0, 0, -5.0])} pose={{ mood: "suspicious", arms: "chest" }} />
    </>)}</Scene>

    <Tint />
    <Captions />
  </AbsoluteFill>
);
void Lights;
