// SHOTS (v20 — Muse 7 Des 2026: +ots/plunge/drone/follow dari pack Menipu Timbangan Part 1; implementasi mengikuti konvensi file ini) — kosakata gerak kamera + plat teks yang menempel ke LAYAR (HudTag).
// Kenapa ada: kamera lama "frontal setinggi mata, x=0, dorong 10%" terasa diam. Tiap adegan WAJIB memakai salah satu gerak di bawah
// (dicek oleh tools/ci/check_camera.py). Pakai: <Cam t={t} keys={shot.push(a, b, { x: 0.4 })} />
// Semua helper memakai detik GLOBAL (a = awal adegan, b = akhir adegan) dan mengembalikan Key[] (Catmull-Rom, tanpa stop-go).
// Dunia potret: tokoh h≈3.3, wajah y≈2.8, badan tengah y≈1.7. Sumbu: +x kanan layar, +z ke arah kamera.
import React from "react";
import * as THREE from "three";
import { Key, camAt } from "./extra";
import { Txt, popK } from "./minimarket";
import type { V3 } from "./kit";

type O = { x?: number; y?: number; z?: number; ly?: number };
const v = (x: number, y: number, z: number): V3 => [x, y, z];
const K = (t: number, pos: V3, look: V3, fov = 54, roll = 0): Key => ({ t, pos, look, fov, roll });

export const shot = {
  /** DORONG MASUK: dolly z 9.4 -> 6.4 (±32%), kamera turun sedikit, melayang ke arah subjek. Default untuk build-up. */
  push(a: number, b: number, o: O & { z0?: number; z1?: number; drift?: number; fov0?: number; fov1?: number } = {}): Key[] {
    const { x = 0, ly = 1.7, z0 = 9.4, z1 = 6.4, drift = 0.5, fov0 = 55, fov1 = 49 } = o, y = o.y ?? 2.3;
    return [K(a, v(x - drift, y, z0), v(x - drift * 0.3, ly - 0.1, 0), fov0), K((a + b) / 2, v(x - drift * 0.4, y - 0.15, (z0 + z1) / 2), v(x, ly, 0), (fov0 + fov1) / 2), K(b, v(x + drift * 0.3, y - 0.45, z1), v(x, ly + 0.2, 0), fov1)];
  },
  /** TARIK MUNDUR / REVEAL: mulai dekat, mundur memperlihatkan seluruh adegan (cocok untuk ironi dan penutup). */
  pull(a: number, b: number, o: O & { z0?: number; z1?: number; drift?: number } = {}): Key[] {
    const { x = 0, ly = 1.7, z0 = 6.0, z1 = 9.8, drift = 0.5 } = o, y = o.y ?? 1.9;
    return [K(a, v(x + drift, y, z0), v(x, ly + 0.3, 0), 48), K((a + b) / 2, v(x + drift * 0.3, y + 0.2, (z0 + z1) / 2), v(x, ly, 0), 51), K(b, v(x - drift * 0.4, y + 0.55, z1), v(x, ly - 0.1, 0), 55)];
  },
  /** PAN GESER: kamera bergeser sebagian + menoleh dari x0 ke x1 (paralaks halus). Untuk menghubungkan dua tokoh/benda. */
  pan(a: number, b: number, o: { x0: number; x1: number; z?: number; y?: number; ly?: number }): Key[] {
    const { x0, x1, z = 8.4, y = 2.1, ly = 1.6 } = o, m = (x0 + x1) / 2;
    return [K(a, v(x0 * 0.55, y, z + 0.5), v(x0, ly, 0), 54), K((a + b) / 2, v(m * 0.55, y - 0.1, z), v(m, ly, 0), 53), K(b, v(x1 * 0.55, y - 0.2, z - 0.7), v(x1, ly, 0), 51)];
  },
  /** TRACKING: kamera ikut subjek yang berjalan (x0 -> x1); latar bergeser = terasa bergerak. */
  track(a: number, b: number, o: { x0: number; x1: number; z?: number; y?: number; ly?: number; lag?: number }): Key[] {
    const { x0, x1, z = 7.8, y = 2.0, ly = 1.6, lag = 0.35 } = o, d = x1 - x0;
    return [K(a, v(x0 - d * 0.1, y, z + 0.6), v(x0 + d * 0.05, ly, 0), 54), K((a + b) / 2, v(x0 + d * (0.5 - lag * 0.3), y, z), v(x0 + d * 0.55, ly, 0), 53), K(b, v(x1 - d * 0.1 * (1 - lag), y - 0.1, z - 0.5), v(x1 + d * 0.05, ly, 0), 51)];
  },
  /** SUDUT RENDAH: kamera hampir di lantai menengadah (dominasi/ancaman). Sedikit miring. */
  low(a: number, b: number, o: O & { dir?: 1 | -1 } = {}): Key[] {
    const { x = 0, ly = 2.5, dir = 1 } = o, z = o.z ?? 8.4;
    return [K(a, v(x - 0.6 * dir, 0.45, z), v(x, ly, 0), 56, 0.04 * dir), K((a + b) / 2, v(x - 0.2 * dir, 0.6, z - 0.9), v(x, ly + 0.1, 0), 54, 0.03 * dir), K(b, v(x + 0.4 * dir, 0.8, z - 1.9), v(x, ly + 0.3, 0), 52, 0.015 * dir)];
  },
  /** SUDUT TINGGI: kamera di atas menunduk (kecil/terpojok/tak berdaya). */
  high(a: number, b: number, o: O = {}): Key[] {
    const { x = 0, ly = 1.0 } = o, z = o.z ?? 8.8;
    return [K(a, v(x + 0.7, 5.8, z), v(x, ly, 0), 55, -0.03), K((a + b) / 2, v(x + 0.2, 5.4, z - 0.9), v(x, ly, 0), 53, -0.02), K(b, v(x - 0.4, 4.9, z - 1.9), v(x, ly - 0.1, 0), 51, 0)];
  },
  /** ORBIT: kamera mengitari subjek ±26° (kedalaman 3D terbaca; hindari sudut > 0.5 rad karena tokoh = billboard). */
  orbit(a: number, b: number, o: { cx?: number; cz?: number; r?: number; y?: number; ly?: number; a0?: number; a1?: number } = {}): Key[] {
    const { cx = 0, cz = 0, r = 8.6, y = 2.1, ly = 1.6, a0 = -0.45, a1 = 0.45 } = o, p = (g: number, rr = r, yy = y): V3 => v(cx + rr * Math.sin(g), yy, cz + rr * Math.cos(g));
    const am = (a0 + a1) / 2;
    return [K(a, p(a0, r + 0.6), v(cx, ly, cz), 54), K((a + b) / 2, p(am, r, y - 0.1), v(cx, ly, cz), 52), K(b, p(a1, r - 1.0, y - 0.2), v(cx, ly, cz), 50)];
  },
  /** CLOSE-UP WAJAH: dekat, dorong pelan ke wajah (reaksi emosi). x = posisi wajah. Plat memakai HudTag agar tidak terpotong. */
  close(a: number, b: number, o: { x?: number; ly?: number; z0?: number; z1?: number } = {}): Key[] {
    const { x = 0, ly = 2.55, z0 = 6.2, z1 = 4.9 } = o;
    return [K(a, v(x + 0.3, ly + 0.2, z0), v(x, ly, 0), 50, 0.012), K((a + b) / 2, v(x + 0.1, ly + 0.1, (z0 + z1) / 2), v(x, ly - 0.05, 0), 48), K(b, v(x - 0.15, ly, z1), v(x, ly - 0.1, 0), 46, -0.008)];
  },
  /** WHIP PAN: tahan di x0, sapuan cepat ke x1 di tengah adegan, tahan lagi (potongan antar dua subjek tanpa cut). roll puncak saat menyapu. */
  whip(a: number, b: number, o: { x0: number; x1: number; z?: number; y?: number; ly?: number }): Key[] {
    const { x0, x1, z = 9.2, y = 2.1, ly = 1.6 } = o, d = b - a;
    return [K(a, v(x0 * 0.5, y, z), v(x0, ly, 0), 54), K(a + d * 0.38, v(x0 * 0.5 + 0.1, y, z - 0.2), v(x0, ly, 0), 54), K(a + d * 0.5, v((x0 + x1) / 2 * 0.5, y, z - 0.3), v((x0 + x1) / 2, ly, 0), 57, 0.06 * Math.sign(x1 - x0)), K(a + d * 0.62, v(x1 * 0.5 - 0.1, y, z - 0.2), v(x1, ly, 0), 54), K(b, v(x1 * 0.5, y, z - 0.6), v(x1, ly, 0), 52)];
  },
  /** RACK / PINDAH FOKUS: dorong ke subjek A, lalu geser pandang ke B di sepertiga akhir (A bereaksi -> B terungkap). */
  rack(a: number, b: number, o: { x0: number; x1: number; z?: number; y?: number; ly?: number }): Key[] {
    const { x0, x1, z = 8.2, y = 2.1, ly = 1.7 } = o, d = b - a;
    return [K(a, v(x0 * 0.4, y, z + 0.7), v(x0, ly, 0), 55), K(a + d * 0.5, v(x0 * 0.5, y - 0.1, z - 0.6), v(x0, ly, 0), 51), K(a + d * 0.78, v((x0 + x1) * 0.3, y - 0.15, z - 0.8), v((x0 + x1) / 2, ly, 0), 51), K(b, v(x1 * 0.5, y - 0.2, z - 1.0), v(x1, ly, 0), 50)];
  },
  /** DUTCH (miring) + dorong: ketegangan, pertengkaran, kekacauan. roll 0.07 rad. */
  dutch(a: number, b: number, o: O & { dir?: 1 | -1; z0?: number; z1?: number } = {}): Key[] {
    const { x = 0, ly = 1.7, dir = 1, z0 = 9.6, z1 = 7.2 } = o, y = o.y ?? 1.9;
    return [K(a, v(x - 0.5 * dir, y, z0), v(x, ly, 0), 56, 0.02 * dir), K((a + b) / 2, v(x, y, (z0 + z1) / 2), v(x, ly, 0), 54, 0.07 * dir), K(b, v(x + 0.4 * dir, y + 0.1, z1), v(x, ly + 0.1, 0), 51, 0.085 * dir)];
  },
  /** CRANE: kamera naik/turun sambil mundur (pembukaan lokasi, penutup, "waktu berlalu"). dir 1 = naik, -1 = turun. */
  crane(a: number, b: number, o: O & { dir?: 1 | -1 } = {}): Key[] {
    const { x = 0, ly = 1.7, dir = 1 } = o, z = o.z ?? 8.8, y0 = dir > 0 ? 0.9 : 5.0, y1 = dir > 0 ? 4.6 : 1.5;
    return [K(a, v(x - 0.4, y0, z - 0.8), v(x, ly + (dir > 0 ? 0.6 : -0.2), 0), 52), K((a + b) / 2, v(x, (y0 + y1) / 2, z), v(x, ly + 0.2, 0), 54), K(b, v(x + 0.4, y1, z + 1.0), v(x, ly - (dir > 0 ? 0.3 : 0), 0), 57)];
  },
  /** TAHAN (beat tenang): hampir diam, hanya napas 4%. Maksimal 1x per video, hanya untuk jeda emosional. */
  hold(a: number, b: number, o: O = {}): Key[] {
    const { x = 0, ly = 1.8 } = o, z = o.z ?? 7.6, y = o.y ?? 2.1;
    return [K(a, v(x, y, z + 0.15), v(x, ly, 0), 53), K(b, v(x, y - 0.05, z - 0.15), v(x, ly, 0), 52)];
  },
  /** PLUNGE: kamera menukik dari atas ke target (mengungkap benda kecil, mis. angka timbangan). x/y/z = titik yang dituju; h0 -> h1 = tinggi kamera. */
  plunge(a: number, b: number, o: { x?: number; y?: number; z?: number; h0?: number; h1?: number }): Key[] {
    const { x = 0, y = 1.8, z = 0, h0 = 9.2, h1 = 6.6 } = o;
    return [K(a, v(x, h0, z + 7.2), v(x, y, z), 54), K((a + b) / 2, v(x, (h0 + h1) / 2, z + 6.8), v(x, y, z), 52), K(b, v(x, h1, z + 6.4), v(x, y, z), 50)];
  },
  /** FOLLOW: kamera mengikuti dari belakang subjek yang berjalan ke arah -z. look bergerak z0 -> z1; kamera mengikut di belakang sejauh gap. x = posisi lateral, ly = tinggi pandang. */
  follow(a: number, b: number, o: { x?: number; z0?: number; z1?: number; gap?: number; ly?: number; y?: number }): Key[] {
    const { x = 0, z0 = 5.0, z1 = 0.6, gap = 7.6, ly = 2.0 } = o, y = o.y ?? 2.1;
    return [K(a, v(x, y, z0 + gap), v(x, ly, z0), 54), K((a + b) / 2, v(x, y, (z0 + z1) / 2 + gap), v(x, ly, (z0 + z1) / 2), 53), K(b, v(x, y - 0.1, z1 + gap), v(x, ly, z1), 52)];
  },
  /** OTS (over-the-shoulder): kamera di belakang figuran (fx, fz) memandang target (tx, tz). back = jarak di belakang figuran; side = geser lateral (positif = ke kanan arah pandang). */
  ots(a: number, b: number, o: { fx: number; fz: number; tx: number; tz: number; back?: number; y?: number; ly?: number; side?: number }): Key[] {
    const { fx, fz, tx, tz, back = 6.0, y = 3.3, ly = 1.9, side = 0 } = o;
    const dx = fx - tx, dz = fz - tz, len = Math.hypot(dx, dz) || 1, ux = dx / len, uz = dz / len;
    const cx = fx + ux * back + uz * side, cz = fz + uz * back - ux * side;
    return [K(a, v(cx, y, cz), v(tx, ly, tz), 54), K((a + b) / 2, v(cx, y, cz), v(tx, ly, tz), 53), K(b, v(cx, y - 0.05, cz), v(tx, ly, tz), 52)];
  },
  /** DRONE: kamera naik (y0 -> y1) sambil mundur (z0 -> z1), memandang titik (x, ly, 0). Untuk penutup / reveal lokasi dari atas. */
  drone(a: number, b: number, o: { x?: number; ly?: number; z0?: number; z1?: number; y0?: number; y1?: number }): Key[] {
    const { x = 0, ly = 2.4, z0 = 9.0, z1 = 25.0, y0 = 3.0, y1 = 12.0 } = o;
    return [K(a, v(x, y0, z0), v(x, ly, 0), 54), K((a + b) / 2, v(x, (y0 + y1) / 2, (z0 + z1) / 2), v(x, ly, 0), 52), K(b, v(x, y1, z1), v(x, ly, 0), 50)];
  },
};

/** Rumus yang sama dengan <Cam>, tanpa guncangan: dipakai Hud untuk menempelkan plat ke layar. */
const frame = (t: number, keys: Key[]) => {
  const c = camAt(t, keys), pos = new THREE.Vector3(...c.pos), look = new THREE.Vector3(...c.look);
  const f = look.clone().sub(pos).normalize(), up0 = new THREE.Vector3(Math.sin(c.roll ?? 0), Math.cos(c.roll ?? 0), 0);
  const right = new THREE.Vector3().crossVectors(f, up0).normalize(), up = new THREE.Vector3().crossVectors(right, f).normalize();
  return { c, pos, f, right, up };
};

/** Grup yang menempel ke layar: (nx, ny) = koordinat layar -1..1 (kanan, atas), mengikuti kamera + roll + fov. Anak digambar dalam satuan di mana LEBAR LAYAR = 6 (tinggi layar ≈ 10.7). */
export const Hud: React.FC<{ t: number; keys: Key[]; nx?: number; ny?: number; children: React.ReactNode }> = ({ t, keys, nx = 0, ny = 0.78, children }) => {
  const { c, pos, f, right, up } = frame(t, keys);
  const d = 6, hh = d * Math.tan(THREE.MathUtils.degToRad((c.fov ?? 54) / 2)), hw = hh * (720 / 1280);
  const p = pos.clone().addScaledVector(f, d).addScaledVector(right, nx * hw).addScaledVector(up, ny * hh);
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, f.clone().negate()));
  return <group position={p.toArray()} quaternion={q.toArray() as [number, number, number, number]} scale={hw / 3}>{children}</group>;
};

/** Plat teks menempel layar (tidak pernah terpotong, apa pun gerak kamera). slot: "A" (atas), "B" (di bawah A), "C" (tengah-atas). wf = lebar plat sebagai pecahan lebar layar (maks 0.86). at = detik muncul. Ukuran font otomatis menyesuaikan panjang teks. */
export const HudTag: React.FC<{ t: number; keys: Key[]; at: number; text: string; slot?: "A" | "B" | "C"; nx?: number; ny?: number; wf?: number; bg?: string; fg?: string; fs?: number; rz?: number }> = ({ t, keys, at, text, slot = "A", nx = 0, ny, wf = 0.78, bg = "#e5233a", fg = "#fff", fs = 0.6, rz }) => {
  const Y = ny ?? { A: 0.8, B: 0.58, C: 0.4 }[slot], r = rz ?? (slot === "B" ? -0.035 : 0.035);
  const W = Math.min(wf, 0.86) * 6, H = 0.9, chars = Math.max(...text.split("\n").map((l) => l.length)), fit = Math.min(fs, (0.9 * W) / (0.66 * chars * H));
  const k = popK(t, at, 0.3);
  return <Hud t={t} keys={keys} nx={nx} ny={Y}><group scale={k}><Txt p={[0, 0, 0]} s={[W, H]} text={text} bg={bg} fg={fg} fs={fit} frame="#0b0d1a" rot={[0, 0, r]} /></group></Hud>;
};
