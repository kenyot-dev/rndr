// janda.tsx — lokasi & benda TETAP seri "MENUDUH JANDA MENCURI" (lihat 02-videos/menuduh-janda-mencuri/SERI.md).
// Lokasi: RumahMarni (ruang tengah), RumahRina (kontrakan, dalam), FasadRina (kontrakan, luar), HalamanMarni (teras + halaman + sisi rumah Pak Joko), Warung, Gang.
// Benda: AmplopUang, TasKain, PonselArdi, LayarCCTV, CatatanUtang, Motor, LemariMarni.
// Posisi tetap ada di LJ — jangan menaruh ulang di tiap adegan (kontinuitas SERI.md bagian 5).
import React from "react";
import { Box, Cyl, Ball, CanvasPlane, Surface, INK } from "./toon";
import { V3, lerp } from "./kit";
import { Door } from "./kit";
import { Txt, POP, Fridge } from "./minimarket";
import { Plant, Rug, Frame, Lamp, Glow, Shaft, WallDoor } from "./props";
import { Sofa, MejaMakan, Piring, Konter } from "./toko";

/** Tata letak TETAP. Semua set menghadap +z (kamera). */
export const LJ = {
  lemari: [-4.6, 0, -5.0] as V3,        // lemari ruang tengah (amplop disimpan di rak tengah) — Bu Marni
  rakAmplop: [-4.6, 2.05, -4.75] as V3, // posisi amplop di rak tengah lemari
  sofa: [2.6, 0, -4.9] as V3,
  mejaTamu: [2.2, 0, -2.4] as V3,
  pintuKamar: [7.2, 0, -5.9] as V3,     // kamar Bu Marni dekat ruang tengah (kanan)
  tikarRina: [0, 0, -1] as V3,
  kasurAnak: [-4.8, 0, -4.6] as V3,     // tempat tidur anak di rumah Bu Rina
  mejaRina: [3.4, 0, -3.2] as V3,
  lemariRina: [-0.4, 0, -5.3] as V3,   // lemari kayu kecil di kontrakan Bu Rina (isi: pakaian)
  pintuMarni: [-1.2, 0, -5.9] as V3,    // pintu depan rumah Bu Marni (halaman)
  pintuRina: [0.6, 0, -5.9] as V3,      // pintu kontrakan Bu Rina (luar)
  cctvJoko: [8.6, 5.3, -3.2] as V3,     // CCTV Pak Joko, menghadap halaman Bu Marni
};

const Dinding: React.FC<{ p: V3; s: [number, number]; rot?: V3; a: string }> = ({ p, s, rot, a }) => (<Surface p={p} s={s} rot={rot} kind="plain" a={a} b={a} unit={Math.max(s[0], s[1])} />);

/** Amplop uang Bu Marni: amplop krem + lembar uang biru menyembul. tebal 0..1. */
export const AmplopUang: React.FC<{ p: V3; s?: number; rot?: V3; tebal?: number; glow?: number }> = ({ p, s = 1, rot, tebal = 1, glow = 0 }) => (
  <group position={p} rotation={rot} scale={s}>
    {glow > 0 ? <Glow p={[0, 0, 0.2]} r={0.9} color="#ffe28a" o={0.55 * glow} /> : null}
    {tebal > 0 ? <Box p={[0, 0.12 + 0.06 * tebal, -0.03]} s={[0.74, 0.1 + 0.08 * tebal, 0.06]} color="#3b82c4" line={2} /> : null}
    <Box p={[0, 0, 0]} s={[0.9, 0.55, 0.08]} color="#f1e2c0" line={3} />
    <CanvasPlane p={[0, 0, 0.05]} s={[0.84, 0.5]} px={[210, 124]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "rgba(0,0,0,.4)"; c.lineWidth = 4; c.beginPath(); c.moveTo(2, 2); c.lineTo(W / 2, H * 0.55); c.lineTo(W - 2, 2); c.stroke(); c.fillStyle = "#c0392b"; c.beginPath(); c.arc(W / 2, H * 0.58, 11, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); }} />
  </group>
);

/** Tas kain Bu Rina: tote kain krem kusam bergaris cokelat, kantong depan, dua tali melengkung (bentuk tas jinjing, bukan kotak). open 0..1 mulut tas terbuka (isi gelap tampak). Tinggi badan 1.0, tali sampai ~1.55. */
export const TasKain: React.FC<{ p: V3; s?: number; rot?: V3; open?: number }> = ({ p, s = 1, rot, open = 0 }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0.5, 0]} s={[1.1, 1.0, 0.45]} color="#cbb58a" line={4} />
    <CanvasPlane p={[0, 0.5, 0.235]} s={[1.06, 0.96]} px={[212, 192]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#8a6a42"; c.fillRect(0, H * 0.18, W, 14); c.fillRect(0, H * 0.3, W, 8);
      c.fillStyle = "#b99f72"; c.fillRect(W * 0.22, H * 0.52, W * 0.56, H * 0.4); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(W * 0.22, H * 0.52, W * 0.56, H * 0.4);
      c.strokeStyle = "#8a6a42"; c.lineWidth = 3; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(W * 0.26, H * 0.58); c.lineTo(W * 0.74, H * 0.58); c.stroke(); c.setLineDash([]);
    }} />
    <CanvasPlane p={[0, 1.28, 0.1]} s={[0.9, 0.6]} px={[180, 120]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.lineCap = "round";
      for (const [col, wd] of [[INK, 20], ["#8a6a42", 11]] as [string, number][]) { c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); c.moveTo(W * 0.24, H); c.bezierCurveTo(W * 0.24, H * 0.05, W * 0.76, H * 0.05, W * 0.76, H); c.stroke(); }
    }} />
    {open > 0 ? <Box p={[0, 1.02, 0]} s={[1.0, 0.1, 0.36]} color="#3a2a20" line={2} /> : null}
  </group>
);

/** Ponsel Ardi: ponsel hitam, layar menyala menampilkan pesan (teks pendek). on 0..1. */
export const PonselArdi: React.FC<{ p: V3; s?: number; rot?: V3; on?: number; msg?: string }> = ({ p, s = 1, rot, on = 1, msg = "Pesan baru" }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, 0]} s={[0.55, 1.1, 0.07]} color="#1b1b24" line={3} />
    <Box p={[0, 0.02, 0.045]} s={[0.47, 0.96, 0.02]} color={on > 0.5 ? "#1d2f66" : "#05060d"} line={1} />
    {on > 0.5 ? <Txt p={[0, 0.1, 0.06]} s={[0.42, 0.5]} text={msg} fg="#fff" fs={0.2} /> : null}
  </group>
);

/** Layar rekaman CCTV halaman rumah Bu Marni (label jelas: CCTV · HALAMAN). Hanya halaman + akses pintu rumah (SERI.md kontinuitas). */
export const LayarCCTV: React.FC<{ p: V3; s?: [number, number]; t?: number; rot?: V3; ardi?: number }> = ({ p, s = [2.4, 1.5], t = 0, rot, ardi = -1 }) => (
  <CanvasPlane p={p} s={s} rot={rot} px={[Math.round(s[0] * 200), Math.round(s[1] * 200)]} frame="#2a63d9" draw={(c, W, H) => {
    c.fillStyle = "#0c1018"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#26304a"; c.fillRect(0, H * 0.55, W, H * 0.45); c.fillStyle = "#3a4668"; c.fillRect(W * 0.1, H * 0.12, W * 0.28, H * 0.5); c.fillStyle = "#8a6a4a"; c.fillRect(W * 0.2, H * 0.28, W * 0.09, H * 0.34);
    if (ardi >= 0) { c.fillStyle = "#8a8f9a"; const x = W * (0.25 + ardi * 0.45); c.fillRect(x, H * 0.42, W * 0.07, H * 0.2); c.fillStyle = "#d6a070"; c.beginPath(); c.arc(x + W * 0.035, H * 0.38, H * 0.05, 0, 7); c.fill(); }
    c.font = `800 ${H * 0.075}px ${POP}`; c.textBaseline = "top"; c.textAlign = "left";
    if (Math.sin(t * 5) > -0.2) { c.fillStyle = "#ff3b3b"; c.beginPath(); c.arc(W * 0.07, H * 0.1, H * 0.035, 0, 7); c.fill(); }
    c.fillStyle = "#fff"; c.fillText("REC", W * 0.12, H * 0.055); c.textAlign = "center"; c.fillStyle = "#6ea2ff"; c.fillText("CCTV · HALAMAN", W / 2, H * 0.88);
  }} />
);

/** Catatan utang Ardi: buku lusuh, kolom nama / jumlah dicoret. */
export const CatatanUtang: React.FC<{ p: V3; s?: number; rot?: V3 }> = ({ p, s = 1, rot }) => (
  <group position={p} rotation={rot} scale={s}>
    <Box p={[0, 0, -0.05]} s={[1.5, 2.0, 0.1]} color="#3a3f55" line={4} />
    <CanvasPlane p={[0, 0, 0.01]} s={[1.4, 1.9]} px={[280, 380]} draw={(c, W, H) => {
      c.fillStyle = "#f6efd8"; c.fillRect(0, 0, W, H); c.fillStyle = "#c0463a"; c.fillRect(0, 0, W, 44); c.fillStyle = "#fff"; c.font = `800 28px ${POP}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("UTANG", W / 2, 24);
      c.strokeStyle = "#b9c6e6"; c.lineWidth = 2; for (let y = 70; y < H - 8; y += 34) { c.beginPath(); c.moveTo(12, y); c.lineTo(W - 12, y); c.stroke(); }
      c.fillStyle = "#2a2a34"; c.font = `800 20px ${POP}`; c.textAlign = "left"; ["Bang D", "Koh A", "Pinjol", "Teman", "Bang D", "Pinjol"].forEach((n, i) => { c.fillText(n, 18, 94 + i * 34); c.fillText("Rp •••", 150, 94 + i * 34); });
    }} />
  </group>
);

/** Motor matic parkir (warna merah tua). Menghadap +x. */
export const Motor: React.FC<{ p: V3; rotY?: number; color?: string; s?: number }> = ({ p, rotY = 0, color = "#b3222e", s = 1 }) => (
  <group position={p} rotation={[0, rotY, 0]} scale={s}>
    <Cyl p={[-0.9, 0.42, 0]} rt={0.42} h={0.22} color="#1b1b24" line={3} rot={[Math.PI / 2, 0, 0]} /><Cyl p={[0.95, 0.42, 0]} rt={0.42} h={0.22} color="#1b1b24" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 0.85, 0]} s={[2.0, 0.5, 0.55]} color={color} line={4} /><Box p={[-0.35, 1.2, 0]} s={[1.0, 0.18, 0.5]} color="#2b2b36" line={3} />
    <Box p={[0.95, 1.1, 0]} s={[0.35, 0.9, 0.12]} color={color} line={3} rot={[0, 0, -0.25]} /><Box p={[1.05, 1.62, 0]} s={[0.14, 0.12, 0.9]} color="#2b2b36" line={2} />
    <Ball p={[1.2, 1.35, 0]} r={0.16} color="#ffe9a8" ink={0.03} />
  </group>
);

/** Lemari ruang tengah Bu Marni (rak berongga): pintu kiri/kanan membuka ke luar (+z). open 0..1. amplop=true -> amplop ada di rak tengah. Tinggi 4.2, lebar 3.0. */
export const LemariMarni: React.FC<{ p?: V3; open?: number; amplop?: boolean; glow?: number }> = ({ p = LJ.lemari, open = 0, amplop = true, glow = 0 }) => {
  const W = 3.0, H = 4.2, D = 1.1;
  return (
    <group position={p}>
      <Box p={[0, H / 2, -D / 2 + 0.05]} s={[W, H, 0.1]} color="#5e3a1e" line={3} />
      <Box p={[-W / 2 + 0.05, H / 2, 0]} s={[0.1, H, D]} color="#7a4a26" line={3} /><Box p={[W / 2 - 0.05, H / 2, 0]} s={[0.1, H, D]} color="#7a4a26" line={3} />
      <Box p={[0, H - 0.05, 0]} s={[W, 0.1, D]} color="#7a4a26" line={3} /><Box p={[0, 0.2, 0]} s={[W, 0.4, D]} color="#6a4020" line={3} />
      {[1.1, 2.0, 3.0].map((y) => <Box key={y} p={[0, y, 0]} s={[W - 0.1, 0.08, D - 0.1]} color="#8a5630" line={2} />)}
      {/* isi rak: kain terlipat, kotak, dokumen — rak tengah (y=2.0) kosong kecuali amplop */}
      <Box p={[-0.7, 1.35, 0]} s={[1.0, 0.45, 0.7]} color="#d9c7a0" line={2} /><Box p={[0.6, 1.3, 0]} s={[0.9, 0.35, 0.7]} color="#8aa6c9" line={2} />
      <Box p={[0.7, 2.28, 0]} s={[0.8, 0.4, 0.6]} color="#b9503f" line={2} />
      <Box p={[-0.6, 3.3, 0]} s={[1.1, 0.5, 0.7]} color="#e6d3a8" line={2} /><Box p={[0.5, 3.28, 0]} s={[0.6, 0.45, 0.6]} color="#5a7a9a" line={2} />
      {amplop ? <AmplopUang p={[-0.3, 2.3, 0.08]} s={0.9} glow={glow} /> : null}
      <group position={[-W / 2, 0, D / 2]} rotation={[0, -open * 1.9, 0]}><Box p={[W / 4, H / 2, 0]} s={[W / 2 - 0.04, H - 0.1, 0.08]} color="#8a5630" line={3} /><Box p={[W / 2 - 0.2, H / 2, 0.07]} s={[0.07, 0.4, 0.05]} color="#e6c36a" line={2} /></group>
      <group position={[W / 2, 0, D / 2]} rotation={[0, open * 1.9, 0]}><Box p={[-W / 4, H / 2, 0]} s={[W / 2 - 0.04, H - 0.1, 0.08]} color="#8a5630" line={3} /><Box p={[-W / 2 + 0.2, H / 2, 0.07]} s={[0.07, 0.4, 0.05]} color="#e6c36a" line={2} /></group>
    </group>
  );
};

const Jendela: React.FC<{ p: V3; s?: [number, number]; tirai?: string; malam?: boolean }> = ({ p, s = [2.6, 2.6], tirai = "#c9a96a", malam }) => (
  <group position={p}>
    <CanvasPlane p={[0, 0, 0]} s={s} px={[Math.round(s[0] * 120), Math.round(s[1] * 120)]} frame="#f3efe6" draw={(c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, malam ? "#0e1330" : "#8fd0ff"); g.addColorStop(1, malam ? "#25305a" : "#dff2ff"); c.fillStyle = g; c.fillRect(0, 0, W, H); if (malam) { c.fillStyle = "#fff"; for (const [sx, sy] of [[0.2, 0.2], [0.7, 0.3], [0.5, 0.15], [0.85, 0.6]]) c.fillRect(W * sx, H * sy, 4, 4); } c.fillStyle = malam ? "#1a3a30" : "#4a9a5a"; c.beginPath(); c.arc(W * 0.3, H, H * 0.3, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke(); }} />
    <Box p={[-s[0] / 2 - 0.1, 0, 0.1]} s={[0.55, s[1] + 0.3, 0.12]} color={tirai} line={3} /><Box p={[s[0] / 2 + 0.1, 0, 0.1]} s={[0.55, s[1] + 0.3, 0.12]} color={tirai} line={3} />
  </group>
);

/** RUMAH BU MARNI — ruang tengah. Rumah permanen sederhana: lantai keramik krem, dinding krem, lemari, sofa, meja tamu, pintu kamar Bu Marni (kanan), jendela, jam, foto keluarga. */
export const RumahMarni: React.FC<{ lemariOpen?: number; amplop?: boolean; glow?: number; t?: number; kamarOpen?: number }> = ({ lemariOpen = 0, amplop = true, glow = 0, t = 0, kamarOpen = 0 }) => (
  <group>
    <Surface p={[0, 0, -1]} s={[22, 12]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#e7dcc4" b="#d8cbae" unit={2} />
    <WallDoor z={-6} W={22} kind="plain" a="#efe3c8" b="#efe3c8" unit={22} door={{ x: LJ.pintuKamar[0], w: 2.2, h: 4.0 }} />
    <Box p={[LJ.pintuKamar[0], 2.2, -7.2]} s={[3.2, 4.4, 0.2]} color="#3a2f26" line={0} /><Box p={[LJ.pintuKamar[0], 0.05, -6.6]} s={[3.2, 0.1, 1.4]} color="#c9b88e" line={0} />
    <Box p={[0, 0.22, -5.9]} s={[22, 0.44, 0.12]} color="#8a6a44" line={3} />
    <Dinding p={[-11, 4.5, -1]} s={[10, 9]} rot={[0, Math.PI / 2, 0]} a="#e8dabc" /><Dinding p={[11, 4.5, -1]} s={[10, 9]} rot={[0, -Math.PI / 2, 0]} a="#e8dabc" />
    <LemariMarni open={lemariOpen} amplop={amplop} glow={glow} />
    <Sofa p={LJ.sofa} /><Rug p={[2.2, 0, -2.4]} s={[6.2, 3.8]} a="#a8483f" b="#f0d9a8" />
    <Box p={[LJ.mejaTamu[0], 0.7, LJ.mejaTamu[2]]} s={[2.2, 0.14, 1.2]} color="#9a7442" line={3} />{[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[LJ.mejaTamu[0] + a * 0.95, 0.33, LJ.mejaTamu[2] + b * 0.45]} s={[0.12, 0.66, 0.12]} color="#7a5a32" line={2} />))}
    <Piring p={[LJ.mejaTamu[0] - 0.4, 0.8, LJ.mejaTamu[2]]} s={0.5} /><Box p={[LJ.mejaTamu[0] + 0.5, 0.95, LJ.mejaTamu[2]]} s={[0.4, 0.4, 0.4]} color="#e8eef8" line={2} />
    {/* pintu kamar Bu Marni (kanan) */}
    <Door p={LJ.pintuKamar} color="#a8774a" w={2.2} h={4.0} open={kamarOpen} />
    <Jendela p={[-0.2, 4.6, -5.85]} /><Jendela p={[10.2, 4.4, -5.85]} s={[1.8, 2.2]} />
    <Frame p={[3.2, 5.4, -5.85]} s={[1.6, 1.1]} art={1} /><Frame p={[5.0, 5.4, -5.85]} s={[1.0, 1.3]} art={2} /><Frame p={[2.0, 5.4, -5.85]} s={[0.9, 1.1]} art={0} />
    <CanvasPlane p={[-9.2, 5.6, -5.85]} s={[1.3, 1.3]} px={[200, 200]} frame="#6a4020" draw={(c, W, H) => { c.fillStyle = "#fff8e6"; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 4, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.lineCap = "round"; c.lineWidth = 8; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2 + Math.sin(t * 0.05 + 1) * 40, H / 2 - Math.cos(t * 0.05 + 1) * 40); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2 + Math.sin(t * 0.6) * 66, H / 2 - Math.cos(t * 0.6) * 66); c.stroke(); }} />
    <Plant p={[-1.6, 0, -5.2]} /><Plant p={[9.4, 0, -4.6]} s={0.9} pot="#8a6a44" /><Lamp p={[5.2, 0, -5.0]} h={2.8} />
    <Box p={[-8.6, 0.55, -4.9]} s={[1.6, 1.1, 0.9]} color="#6a4a2a" line={3} /><Box p={[-8.6, 1.3, -4.9]} s={[0.9, 0.5, 0.5]} color="#2b3350" line={2} />
    <Shaft p={[-1.4, 4.2, -2.5]} s={[3.6, 6.4]} rot={[0, 0, 0.45]} o={0.2} />
  </group>
);

/** RUMAH BU RINA — kontrakan kecil (dalam): lantai tegel pudar, dinding kusam bernoda, tempat tidur anak, meja makan kecil, rak piring, tikar, jemuran. Sederhana & terbatas. */
export const RumahRina: React.FC<{ t?: number; lampu?: number; lemariOpen?: number; malam?: boolean }> = ({ t = 0, lampu = 1, lemariOpen = 0, malam }) => (
  <group>
    <Surface p={[0, 0, -1]} s={[16, 12]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#bdb5a3" b="#aca490" unit={2} />
    <Dinding p={[0, 4.5, -6]} s={[16, 9]} a="#d2c7ac" /><Box p={[0, 0.22, -5.9]} s={[16, 0.44, 0.12]} color="#8a7a5a" line={3} />
    <Dinding p={[-8, 4.5, -1]} s={[10, 9]} rot={[0, Math.PI / 2, 0]} a="#c8bc9e" /><Dinding p={[8, 4.5, -1]} s={[10, 9]} rot={[0, -Math.PI / 2, 0]} a="#c8bc9e" />
    <CanvasPlane p={[-2.4, 6.6, -5.88]} s={[3.4, 2.0]} px={[200, 120]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "rgba(120,100,70,.28)"; c.beginPath(); c.ellipse(W * 0.4, H * 0.45, W * 0.34, H * 0.34, 0.3, 0, 7); c.fill(); c.beginPath(); c.ellipse(W * 0.7, H * 0.7, W * 0.2, H * 0.2, 0, 0, 7); c.fill(); }} />
    {/* tempat tidur anak: dipan kecil + kasur + selimut + bantal + boneka */}
    <group position={LJ.kasurAnak}><Box p={[0, 0.3, 0]} s={[3.0, 0.5, 1.7]} color="#8a6a44" line={4} /><Box p={[0, 0.66, 0]} s={[2.8, 0.26, 1.5]} color="#9ec5e8" line={3} /><Box p={[0.5, 0.84, 0.05]} s={[1.7, 0.12, 1.4]} color="#e8a06a" line={2} /><Box p={[-1.0, 0.86, 0]} s={[0.7, 0.18, 0.9]} color="#f4f1ee" line={2} /><Ball p={[-0.2, 0.95, 0.5]} r={0.26} color="#c98f6a" ink={0.04} /><Box p={[0, 1.3, -0.9]} s={[3.0, 1.2, 0.1]} color="#7a5a34" line={3} /></group>
    <Rug p={[0, 0, -1.2]} s={[4.6, 3.0]} a="#8a9a7a" b="#e8dcb8" />
    <MejaMakan p={LJ.mejaRina} w={2.6} /><Piring p={[LJ.mejaRina[0] - 0.6, 1.07, LJ.mejaRina[2]]} nasi={0.5} s={0.7} /><Box p={[LJ.mejaRina[0] + 0.5, 1.2, LJ.mejaRina[2]]} s={[0.4, 0.36, 0.4]} color="#e8eef8" line={2} />
    <Box p={[LJ.mejaRina[0] - 1.9, 0.5, LJ.mejaRina[2] + 0.6]} s={[0.7, 0.14, 0.7]} color="#b98055" line={2} /><Box p={[LJ.mejaRina[0] + 1.9, 0.5, LJ.mejaRina[2] + 0.6]} s={[0.7, 0.14, 0.7]} color="#b98055" line={2} />
    <Konter p={[6.0, 0, -5.2]} w={3.0} /><Cyl p={[6.8, 2.3, -5.2]} rt={0.4} h={1.0} color="#cfd8e6" line={3} /><Cyl p={[5.0, 1.9, -5.2]} rt={0.35} h={0.5} color="#6a7285" line={3} />
    <Box p={[-1.0, 3.3, -5.7]} s={[2.4, 0.1, 0.5]} color="#8a6a44" line={3} /><Piring p={[-1.6, 3.4, -5.7]} s={0.5} /><Piring p={[-1.0, 3.4, -5.7]} s={0.5} /><Piring p={[-0.4, 3.4, -5.7]} s={0.5} />
    <Jendela p={[1.6, 4.6, -5.85]} s={[1.9, 1.9]} tirai="#9a8a6a" malam={malam} />
    <TasKain p={[-6.6, 2.2, -5.7]} s={0.9} rot={[0, 0, 0]} /><Box p={[-6.6, 3.2, -5.76]} s={[0.12, 0.34, 0.1]} color="#6a7285" line={2} />
    <CanvasPlane p={[0, 5.6, -2.0]} s={[14, 1.6]} px={[560, 64]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "#6a5a3a"; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 6); c.quadraticCurveTo(W / 2, 22, W, 6); c.stroke(); [["#9ec5e8", 90], ["#e8a06a", 170], ["#f4f1ee", 250], ["#8a7a68", 330]].forEach(([col, x]) => { c.fillStyle = col as string; c.fillRect(x as number, 12, 46, 44); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x as number, 12, 46, 44); }); }} />
    <Lamp p={[7.0, 0, -3.0]} h={2.4} color="#fff2c8" />{lampu > 0 ? <Glow p={[7.0, 3.4, -3.0]} r={1.6} color="#ffe9a8" o={0.35 * lampu} /> : null}
    <Plant p={[-7.0, 0, -1.2]} s={0.7} pot="#a8663a" />
    <LemariRina open={lemariOpen} />
  </group>
);

/** KONTRAKAN BU RINA — tampak luar: rumah kecil pintu hijau pudar, jendela berteralis, jemuran, ember, pot. Pintu di LJ.pintuRina; open 0..1. */
export const FasadRina: React.FC<{ open?: number; t?: number }> = ({ open = 0 }) => (
  <group>
    <Surface p={[0, 0, 4]} s={[26, 20]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#a9a493" b="#9b9684" unit={2.4} />
    <WallDoor z={-6} W={14} kind="plain" a="#d8cdb0" b="#d8cdb0" unit={14} door={{ x: LJ.pintuRina[0], w: 2.2, h: 4.0 }} />
    <Box p={[LJ.pintuRina[0], 2.2, -7.2]} s={[3.2, 4.4, 0.2]} color="#3a2f26" line={0} /><Box p={[LJ.pintuRina[0], 0.05, -6.6]} s={[3.2, 0.1, 1.4]} color="#8a7a5a" line={0} />
    <Box p={[0, 0.25, -5.9]} s={[14, 0.5, 0.12]} color="#7a6a4a" line={3} />
    <Box p={[0, 9.0, -5.4]} s={[15, 0.5, 1.8]} color="#8a4a30" line={4} /><Box p={[0, 9.5, -5.2]} s={[15.4, 0.5, 1.4]} color="#a05a38" line={4} />
    <Box p={[-9.5, 4.4, -6]} s={[5, 8.8, 0.4]} color="#c9bfa4" line={3} /><Box p={[9.5, 4.4, -6]} s={[5, 8.8, 0.4]} color="#cbbf9e" line={3} />
    <Door p={LJ.pintuRina} color="#6a9a7a" w={2.2} h={4.0} open={open} />
    <Txt p={[0.6, 5.0, -5.8]} s={[0.9, 0.5]} text="12" bg="#fff" fg="#2a2a34" fs={0.7} frame={INK} />
    <group position={[-3.8, 3.8, -5.8]}><Box p={[0, 0, 0]} s={[2.0, 1.8, 0.12]} color="#9fc2de" line={3} />{[-0.5, 0, 0.5].map((x) => <Box key={x} p={[x, 0, 0.08]} s={[0.05, 1.8, 0.05]} color="#3a3f55" line={1} />)}</group>
    <Cyl p={[-2.4, 0.4, -5.2]} rt={0.4} rb={0.32} h={0.8} color="#3a6fd8" line={3} /><Plant p={[3.4, 0, -5.0]} s={0.7} pot="#a8663a" /><Box p={[-6.6, 0.5, -5.2]} s={[1.2, 1.0, 0.8]} color="#8a7a58" line={3} />
    <CanvasPlane p={[-3.5, 6.2, -5.0]} s={[7, 1.5]} px={[420, 90]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "#6a5a3a"; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 8); c.lineTo(W, 8); c.stroke(); [["#e8a06a", 40], ["#f4f1ee", 130], ["#8a7a68", 220], ["#9ec5e8", 310]].forEach(([col, x]) => { c.fillStyle = col as string; c.fillRect(x as number, 10, 54, 62); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x as number, 10, 54, 62); }); }} />
  </group>
);

/** HALAMAN BU MARNI: teras kecil (pintu depan di LJ.pintuMarni), tempat parkir motor, pot, pagar rendah; di kanan tampak sisi rumah Pak Joko dengan CCTV (LJ.cctvJoko) menghadap halaman. */
export const HalamanMarni: React.FC<{ t?: number; pintuOpen?: number; motor?: boolean; pagar?: boolean }> = ({ t = 0, pintuOpen = 0, motor = true, pagar = true }) => (
  <group>
    <Surface p={[0, 0, 4]} s={[30, 22]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#b7b4a8" b="#a7a498" unit={2.4} />
    <Surface p={[0, 0.01, -4.2]} s={[12, 3.4]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#e6d9b8" b="#d9c9a2" unit={1.6} />
    <group position={[-1.2, 0, 0]}><WallDoor z={-6} W={13} kind="plain" a="#efe3c8" b="#efe3c8" unit={13} door={{ x: 0, w: 2.4, h: 4.2 }} /></group>
    <Box p={[-1.2, 2.2, -7.2]} s={[3.4, 4.4, 0.2]} color="#4a3a2a" line={0} /><Box p={[-1.2, 0.05, -6.6]} s={[3.4, 0.1, 1.4]} color="#e6d9b8" line={0} />
    <Box p={[-1.2, 0.25, -5.9]} s={[13, 0.5, 0.12]} color="#8a6a44" line={3} />
    <Box p={[-1.2, 9.2, -5.5]} s={[13.6, 0.5, 1.8]} color="#a8483f" line={4} /><Box p={[-1.2, 9.7, -5.3]} s={[14, 0.5, 1.4]} color="#b9503f" line={4} />
    <Door p={LJ.pintuMarni} color="#a8774a" w={2.4} h={4.2} open={pintuOpen} />
    <group position={[-5.0, 4.2, -5.85]}><Box p={[0, 0, 0]} s={[2.2, 2.0, 0.12]} color="#9fc2de" line={3} /><Box p={[0, 0, 0.08]} s={[0.06, 2.0, 0.05]} color="#fafafa" line={1} /></group>
    <group position={[3.4, 4.2, -5.85]}><Box p={[0, 0, 0]} s={[2.2, 2.0, 0.12]} color="#9fc2de" line={3} /><Box p={[0, 0, 0.08]} s={[0.06, 2.0, 0.05]} color="#fafafa" line={1} /></group>
    {motor ? <Motor p={[-6.8, 0, -1.6]} rotY={0} /> : null}
    <Plant p={[-3.2, 0, -4.9]} s={0.9} /><Plant p={[1.2, 0, -4.9]} s={0.8} pot="#8a6a44" />
    {pagar ? <>{[-9, -6, -3, 0, 3, 6].map((x) => <Box key={x} p={[x, 0.55, 5.2]} s={[0.12, 1.1, 0.12]} color="#d9d2c0" line={2} />)}<Box p={[-1.5, 0.95, 5.2]} s={[15.2, 0.1, 0.1]} color="#d9d2c0" line={2} /></> : null}
    {/* sisi rumah Pak Joko (kanan) + CCTV menghadap halaman */}
    <Box p={[12.0, 4.6, -3.4]} s={[7, 9.2, 8]} color="#d6d9c4" line={4} /><Box p={[12.0, 9.5, -3.4]} s={[7.6, 0.6, 8.6]} color="#7a7f8a" line={4} />
    <Box p={[8.46, 3.2, -1.0]} s={[0.1, 1.8, 1.6]} color="#9fc2de" line={3} /><Box p={[8.46, 2.0, -5.4]} s={[0.1, 4.0, 2.0]} color="#6a7a8a" line={3} />
    <CCTVJoko t={t} />
    <Surface p={[0, 12, -12]} s={[60, 20]} kind="plain" a="#cfe9ff" b="#cfe9ff" unit={60} />
  </group>
);
const CCTVJoko: React.FC<{ t: number }> = ({ t }) => (
  <group position={LJ.cctvJoko} rotation={[0, -1.15, 0]}>
    <Box p={[0, 0.3, -0.2]} s={[0.22, 0.5, 0.12]} color="#8c92a8" line={3} /><Box p={[0, 0, 0.05]} s={[0.5, 0.4, 0.8]} color="#f1f3f8" line={4} rot={[0.18, 0, 0]} />
    <Cyl p={[0, -0.04, 0.52]} rt={0.16} h={0.18} color="#1b1f33" line={3} rot={[Math.PI / 2 + 0.18, 0, 0]} /><Ball p={[0.17, 0.14, 0.3]} r={0.05 + (Math.sin(t * 5) > 0 ? 0.02 : 0)} color={Math.sin(t * 5) > 0 ? "#ff3b3b" : "#7a1f1f"} ink={0.015} />
  </group>
);

/** WARUNG DEKAT RUMAH: warung kecil tempat warga berkumpul — etalase gorengan, gantungan sachet, toples kerupuk, galon, bangku panjang, spanduk. */
export const Warung: React.FC<{ t?: number }> = ({ t = 0 }) => (
  <group>
    <Surface p={[0, 0, 2]} s={[22, 16]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#b8b19c" b="#a9a28c" unit={2.2} />
    <Dinding p={[0, 4.4, -6]} s={[18, 8.8]} a="#e4d6a6" /><Box p={[0, 0.25, -5.9]} s={[18, 0.5, 0.12]} color="#8a6a44" line={3} />
    <Dinding p={[-9, 4.4, -1]} s={[10, 8.8]} rot={[0, Math.PI / 2, 0]} a="#d9c996" />
    <Box p={[0, 7.9, -5.2]} s={[10, 1.4, 0.4]} color="#2f8a54" line={4} /><Txt p={[0, 7.9, -4.98]} s={[9.4, 1.1]} text="WARUNG" fg="#fff" fs={0.62} />
    <Box p={[0, 6.9, -3.6]} s={[11, 0.35, 3.4]} color="#e5b43a" line={4} rot={[0.18, 0, 0]} />
    <Box p={[0.4, 0.85, -4.2]} s={[7.0, 1.7, 1.3]} color="#a8774a" line={4} /><Box p={[0.4, 1.75, -4.2]} s={[7.2, 0.12, 1.4]} color="#e6d3a8" line={3} />
    <Box p={[-1.6, 2.4, -4.0]} s={[2.4, 1.2, 0.9]} color="#cfe6f2" line={3} /><Box p={[-1.6, 2.2, -3.95]} s={[2.0, 0.5, 0.5]} color="#e5b43a" line={2} />
    {[2.0, 3.0, 4.0].map((x, i) => <Cyl key={x} p={[x, 2.2, -4.2]} rt={0.36} h={0.8} color={["#e8eef8", "#ffd9a8", "#f2c9c9"][i]} line={3} />)}
    <Cyl p={[5.0, 2.45, -4.2]} rt={0.34} h={1.3} color="#9ed0ff" line={3} />
    {Array.from({ length: 14 }, (_, i) => <Box key={i} p={[-4.2 + i * 0.62, 5.3 - (i % 3) * 0.28, -5.7]} s={[0.4, 0.75, 0.05]} color={["#e5483f", "#3a6fd8", "#e5b43a", "#2f9e6a", "#7a54d6"][i % 5]} line={2} />)}
    <Fridge p={[-6.8, 0, -4.8]} w={2.2} h={4.4} seed={3} />
    <Box p={[-2.6, 0.7, 0.2]} s={[6.4, 0.18, 1.1]} color="#8a5a32" line={3} />{[-5.5, -2.6, 0.2].map((x) => <Box key={x} p={[x, 0.33, 0.2]} s={[0.16, 0.66, 0.9]} color="#6a4020" line={2} />)}
    <Box p={[4.2, 0.7, 0.8]} s={[4.4, 0.18, 1.0]} color="#8a5a32" line={3} />{[2.4, 6.0].map((x) => <Box key={x} p={[x, 0.33, 0.8]} s={[0.16, 0.66, 0.8]} color="#6a4020" line={2} />)}
    <Cyl p={[3.0, 1.0, -3.4]} rt={0.28} h={0.5} color="#fff2c8" line={3} /><Plant p={[8.0, 0, -4.4]} s={0.9} /><Lamp p={[-8.0, 0, -1.0]} h={2.6} />
    <Glow p={[0.4, 5.6, -3.0]} r={1.3} color="#ffe9a8" o={0.28 + Math.sin(t * 2) * 0.03} />
  </group>
);

/** GANG / jalan kampung padat: dinding rumah di kiri-kanan, jemuran, kabel listrik, motor, pintu-pintu kecil; langit di ujung. Arah jalan = -z. */
export const Gang: React.FC<{ morning?: boolean }> = ({ morning }) => (
  <group>
    <Surface p={[0, 0, -8]} s={[7, 44]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#a9a493" b="#9b9684" unit={2.2} />
    <Surface p={[-3.5, 4.6, -8]} s={[44, 9.2]} rot={[0, Math.PI / 2, 0]} kind="brick" a="#d6a58a" b="#c99478" unit={2} />
    <Surface p={[3.5, 4.6, -8]} s={[44, 9.2]} rot={[0, -Math.PI / 2, 0]} kind="brick" a="#d8c9a0" b="#c9b98a" unit={2} />
    {[-12, -4, 4, 12].map((z, i) => <group key={z}><Box p={[-3.38, 2.0, z]} s={[0.12, 4.0, 1.9]} color={["#6a9a7a", "#8a6a44", "#5a7a9a", "#a8774a"][i]} line={3} /><Box p={[3.38, 2.0, z - 3.5]} s={[0.12, 4.0, 1.9]} color={["#8a6a44", "#6a9a7a", "#a8774a", "#5a7a9a"][i]} line={3} /></group>)}
    <CanvasPlane p={[0, 6.0, -8]} s={[6.8, 1.2]} px={[400, 70]} rot={[0, 0, 0]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "#6a5a3a"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 8); c.lineTo(W, 8); c.stroke(); [["#e8a06a", 30], ["#f4f1ee", 120], ["#9ec5e8", 210], ["#8a7a68", 300]].forEach(([col, x]) => { c.fillStyle = col as string; c.fillRect(x as number, 10, 48, 54); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x as number, 10, 48, 54); }); }} />
    <Motor p={[2.4, 0, -14]} rotY={Math.PI / 2} s={0.9} color="#2f6f9a" /><Plant p={[-2.6, 0, -6]} s={0.7} /><Cyl p={[2.6, 0.5, -2]} rt={0.38} rb={0.3} h={1.0} color="#3a6fd8" line={3} />
    <Surface p={[0, 9, -30]} s={[14, 12]} kind="plain" a={morning ? "#ffe2b0" : "#cfe9ff"} b="#ffffff" unit={20} />
    {morning ? <Glow p={[0, 5.5, -29.5]} r={5} color="#ffd98a" o={0.7} /> : null}
  </group>
);
void lerp;

/** Sapu lidi Bu Rina: pangkal sapu (bulu) menyentuh lantai di p, gagang miring ke arah pembersih. rotY = arah hadap pembersih (0 = menghadap +z), lean = kemiringan (rad), sway = ayunan menyapu (rad). */
export const Sapu: React.FC<{ p: V3; rotY?: number; lean?: number; sway?: number; s?: number }> = ({ p, rotY = 0, lean = 0.55, sway = 0, s = 1 }) => (
  <group position={p} rotation={[0, rotY + sway, 0]} scale={s}>
    <group rotation={[-lean, 0, 0]}>
      <Cyl p={[0, 1.3, 0]} rt={0.05} h={2.6} color="#9a7442" line={2} />
      <Box p={[0, 0.2, 0]} s={[0.55, 0.4, 0.14]} color="#c9a24a" line={3} /><Box p={[0, 0.55, 0]} s={[0.2, 0.3, 0.1]} color="#8a6a32" line={2} />
    </group>
  </group>
);

/** Lemari kayu kecil Bu Rina (kontrakan): isi hanya pakaian terlipat — TIDAK ada uang. Lebar 2.4, tinggi 3.0. open 0..1 pintu membuka ke luar (+z). */
export const LemariRina: React.FC<{ p?: V3; open?: number }> = ({ p = LJ.lemariRina, open = 0 }) => {
  const W = 2.4, Ht = 3.0, D = 0.9;
  return (
    <group position={p}>
      <Box p={[0, Ht / 2, -D / 2 + 0.05]} s={[W, Ht, 0.1]} color="#8a5a34" line={3} />
      <Box p={[-W / 2 + 0.05, Ht / 2, 0]} s={[0.1, Ht, D]} color="#a8723f" line={3} /><Box p={[W / 2 - 0.05, Ht / 2, 0]} s={[0.1, Ht, D]} color="#a8723f" line={3} />
      <Box p={[0, Ht - 0.05, 0]} s={[W, 0.1, D]} color="#a8723f" line={3} /><Box p={[0, 0.1, 0]} s={[W, 0.2, D]} color="#8a5a34" line={3} />
      {[1.0, 2.0].map((y) => <Box key={y} p={[0, y, 0]} s={[W - 0.1, 0.08, D - 0.1]} color="#b98250" line={2} />)}
      <Box p={[-0.5, 0.6, 0]} s={[0.9, 0.7, 0.6]} color="#9ec5e8" line={2} /><Box p={[0.5, 0.55, 0]} s={[0.8, 0.6, 0.6]} color="#e8a06a" line={2} />
      <Box p={[-0.5, 1.4, 0]} s={[0.9, 0.7, 0.6]} color="#f4f1ee" line={2} /><Box p={[0.5, 1.45, 0]} s={[0.8, 0.8, 0.6]} color="#8a7a68" line={2} />
      <Box p={[0, 2.45, 0]} s={[1.6, 0.8, 0.6]} color="#7a5a44" line={2} />
      <group position={[-W / 2, 0, D / 2]} rotation={[0, -open * 1.9, 0]}><Box p={[W / 4, Ht / 2, 0]} s={[W / 2 - 0.04, Ht - 0.1, 0.07]} color="#b98250" line={3} /><Box p={[W / 2 - 0.18, Ht / 2, 0.06]} s={[0.06, 0.3, 0.05]} color="#e6c36a" line={2} /></group>
      <group position={[W / 2, 0, D / 2]} rotation={[0, open * 1.9, 0]}><Box p={[-W / 4, Ht / 2, 0]} s={[W / 2 - 0.04, Ht - 0.1, 0.07]} color="#b98250" line={3} /><Box p={[-W / 2 + 0.18, Ht / 2, 0.06]} s={[0.06, 0.3, 0.05]} color="#e6c36a" line={2} /></group>
    </group>
  );
};

/** Meja + dua kursi teras rumah Bu Marni (halaman). Meja di p; atas meja y = 1.07. */
export const MejaTeras: React.FC<{ p?: V3 }> = ({ p = [2.0, 0, -3.0] }) => (
  <group position={p}>
    <Box p={[0, 1.0, 0]} s={[3.6, 0.14, 2.0]} color="#9a7442" line={4} />
    {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[a * 1.6, 0.5, b * 0.8]} s={[0.16, 1.0, 0.16]} color="#7a5a32" line={3} />))}
  </group>
);

/** Isi tas kain Bu Rina yang dikeluarkan di atas meja: tas terbuka + mukena lipat, kerudung lipat, baju lipat, botol minum, dompet kecil. TIDAK ada amplop.
 *  p = titik di permukaan meja (y = tinggi meja). t & t0 diisi -> barang keluar satu per satu dari mulut tas mulai t0 (jeda 0.3 dtk, 0.4 dtk per barang); tanpa t0 -> sudah tertata. */
export const IsiTasMeja: React.FC<{ p: V3; t?: number; t0?: number; s?: number }> = ({ p, t = 0, t0, s = 1 }) => {
  const tas: V3 = [-1.15, 0.5, 0.0];
  const items: { to: V3; n: React.ReactNode }[] = [
    { to: [0.1, 0, 0.55], n: (<><Box p={[0, 0.07, 0]} s={[1.0, 0.14, 0.7]} color="#f4f1ee" line={3} /><Box p={[0, 0.17, 0]} s={[0.96, 0.1, 0.66]} color="#e6dcc6" line={3} /><Box p={[0, 0.23, 0]} s={[0.98, 0.03, 0.12]} color="#9ec5e8" line={0} /></>) },
    { to: [0.95, 0, -0.45], n: (<><Box p={[0, 0.07, 0]} s={[0.9, 0.14, 0.62]} color="#8c7b6b" line={3} /><Box p={[0, 0.2, 0]} s={[0.86, 0.12, 0.58]} color="#4a2e1e" line={3} /><Box p={[0, 0.3, 0]} s={[0.8, 0.08, 0.54]} color="#e8a06a" line={3} /></>) },
    { to: [1.45, 0, 0.5], n: (<><Cyl p={[0, 0.3, 0]} rt={0.17} h={0.6} color="#7ec8ff" line={3} /><Cyl p={[0, 0.64, 0]} rt={0.1} h={0.1} color="#2a63d9" line={2} /></>) },
    { to: [0.0, 0, -0.55], n: (<><Box p={[0, 0.06, 0]} s={[0.62, 0.12, 0.42]} color="#8a6a42" line={3} /><Box p={[0, 0.13, 0.2]} s={[0.1, 0.05, 0.03]} color="#e6c36a" line={1} /></>) },
  ];
  return (
    <group position={p} scale={s}>
      <TasKain p={[tas[0], tas[1] - 0.3, tas[2]]} s={0.85} rot={[-1.4, 0, 0]} open={1} />
      {items.map((it, i) => {
        const k = t0 === undefined ? 1 : Math.max(0, Math.min(1, (t - (t0 + 0.3 * i)) / 0.4));
        if (k <= 0) return null;
        const e = k * k * (3 - 2 * k);
        return <group key={i} position={[lerp(tas[0], it.to[0], e), lerp(0.3, it.to[1], e) + Math.sin(k * Math.PI) * 0.7, lerp(tas[2], it.to[2], e)]}>{it.n}</group>;
      })}
    </group>
  );
};

/** Lampu suasana malam: ambient redup + cahaya hangat dari lampu + sedikit biru bulan. Pasangkan dengan bg gelap (#202640) dan RumahRina malam. */
export const LightsMalam: React.FC = () => (<><ambientLight intensity={0.95} /><directionalLight position={[4, 8, 5]} intensity={0.7} color="#ffd9a0" /><directionalLight position={[-5, 3, 2]} intensity={0.45} color="#7f9cff" /></>);

/** Ponsel dengan layar grup WhatsApp warga ("Grup Warga RT 05"). Pesan muncul satu per satu mulai t0 (0.7 dtk/pesan). Isi pesan = gosip tentang tuduhan (tanpa bukti). */
export const PonselWA: React.FC<{ p: V3; s?: number; rot?: V3; t?: number; t0?: number }> = ({ p, s = 1, rot, t = 0, t0 = 0 }) => {
  const n = Math.max(0, Math.floor((t - t0) / 0.7) + 1);
  return (
    <group position={p} rotation={rot} scale={s}>
      <Box p={[0, 0, 0]} s={[1.0, 1.9, 0.09]} color="#15151d" line={3} />
      <CanvasPlane p={[0, 0, 0.055]} s={[0.9, 1.8]} px={[270, 540]} draw={(c, W, H) => {
        c.fillStyle = "#ece5dd"; c.fillRect(0, 0, W, H); c.fillStyle = "#1f8a70"; c.fillRect(0, 0, W, 64);
        c.fillStyle = "#fff"; c.font = `800 26px ${POP}`; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("Grup Warga RT 05", 14, 32);
        const msgs: [string, boolean][] = [["Bu Marni kehilangan uang", false], ["Katanya Bu Rina yang ambil?", true], ["Masa sih? Hati-hati ya", false], ["Jangan dekat-dekat dulu", true]];
        msgs.slice(0, n).forEach(([m, mine], i) => { const y = 84 + i * 104, bw = W - 70; c.fillStyle = mine ? "#d9fdd3" : "#fff"; c.beginPath(); c.roundRect(mine ? 50 : 14, y, bw, 86, 14); c.fill(); c.fillStyle = "#2a2a34"; c.font = `600 22px ${POP}`; c.textAlign = "left"; c.fillText(m, (mine ? 50 : 14) + 14, y + 43, bw - 28); });
      }} />
    </group>
  );
};

/** Lapak gorengan Bu Rina (meja kecil + nampan gorengan + toples). Depan kontrakan. p = kaki meja tengah. */
export const LapakGorengan: React.FC<{ p?: V3; kosong?: boolean }> = ({ p = [-3.0, 0, -3.0], kosong }) => (
  <group position={p}>
    <Box p={[0, 1.0, 0]} s={[2.2, 0.12, 1.1]} color="#a07a4a" line={4} />
    {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[a * 0.95, 0.5, b * 0.4]} s={[0.12, 1.0, 0.12]} color="#7a5a32" line={2} />))}
    <Box p={[-0.3, 1.1, 0]} s={[1.2, 0.08, 0.8]} color="#cfd8e6" line={3} />
    {kosong ? null : [[-0.7, 0.1], [-0.35, -0.1], [0, 0.12], [0.3, -0.08], [-0.55, -0.15]].map(([x, z], i) => <Ball key={i} p={[x, 1.22, z]} r={0.16} color={i % 2 ? "#d9902e" : "#e8b24a"} ink={0.03} s={[1.3, 0.8, 1]} />)}
    <Cyl p={[0.8, 1.35, 0]} rt={0.24} h={0.5} color="#f2d9a8" line={3} />
    <Box p={[0.8, 1.7, 0]} s={[0.54, 0.08, 0.54]} color="#c0463a" line={2} />
  </group>
);

/** RUANG TAMU PAK JOKO (dalam): lantai tegel, dinding hijau pucat, meja kerja dengan monitor (layar CCTV halaman rumah Bu Marni), kursi, rak, jam dinding. Layar menghadap +z (kamera). */
export const RuangJoko: React.FC<{ t?: number; ardi?: number }> = ({ t = 0, ardi = -1 }) => (
  <group>
    <Surface p={[0, 0, -1]} s={[18, 12]} rot={[-Math.PI / 2, 0, 0]} kind="tile" a="#cfc8b0" b="#c0b89c" unit={2} />
    <Dinding p={[0, 4.5, -6]} s={[18, 9]} a="#d4dcc8" /><Box p={[0, 0.22, -5.9]} s={[18, 0.44, 0.12]} color="#7a8a6a" line={3} />
    <Dinding p={[-9, 4.5, -1]} s={[10, 9]} rot={[0, Math.PI / 2, 0]} a="#c9d3bb" /><Dinding p={[9, 4.5, -1]} s={[10, 9]} rot={[0, -Math.PI / 2, 0]} a="#c9d3bb" />
    <Jendela p={[-5.0, 4.6, -5.85]} s={[2.2, 2.2]} tirai="#8aa07a" />
    <Box p={[1.2, 1.3, -3.4]} s={[4.2, 0.16, 1.7]} color="#8a6a44" line={4} />{[-1, 1].flatMap((a) => [-1, 1].map((b) => <Box key={`${a}${b}`} p={[1.2 + a * 1.9, 0.65, -3.4 + b * 0.7]} s={[0.16, 1.3, 0.16]} color="#6a4a2a" line={2} />))}
    <Box p={[1.0, 1.5, -3.5]} s={[0.5, 0.2, 0.4]} color="#2a2a34" line={3} /><Box p={[1.0, 1.8, -3.5]} s={[0.2, 0.5, 0.15]} color="#2a2a34" line={3} />
    <LayarCCTV p={[1.0, 3.0, -3.45]} s={[2.9, 1.8]} t={t} ardi={ardi} />
    <Cyl p={[2.6, 1.55, -3.2]} rt={0.18} h={0.3} color="#e8eef8" line={3} />
    <Box p={[-1.0, 0.6, -3.0]} s={[1.0, 1.2, 1.0]} color="#4a5a7a" line={3} /><Box p={[-1.0, 1.4, -3.4]} s={[1.0, 1.0, 0.18]} color="#4a5a7a" line={3} />
    <Box p={[6.2, 2.0, -5.3]} s={[2.2, 4.0, 0.8]} color="#6a4a2a" line={3} />{[0.8, 1.9, 3.0].map((y) => <Box key={y} p={[6.2, y, -4.85]} s={[2.0, 0.08, 0.1]} color="#8a6a44" line={1} />)}
    <Box p={[5.7, 1.35, -5.0]} s={[0.5, 0.5, 0.4]} color="#c0463a" line={2} /><Box p={[6.5, 2.45, -5.0]} s={[0.6, 0.6, 0.4]} color="#3a6fd8" line={2} />
    <Plant p={[-7.6, 0, -4.6]} s={0.9} /><Lamp p={[7.6, 0, -2.4]} h={2.6} />
  </group>
);
