// Character library — 6 karakter dari character sheet (gaya chibi toon) + hijab MODERN (pashmina berlapis + ciput + bros).
// Pakai: import { CHAR } from "../style/characters"; <Person look={CHAR.nadia} ... />
// Karakter baru = salin salah satu, ganti warna. Jangan menimpa ID lama (buat varian dengan ID baru).
import type { Look, Pose } from "./puppet";

export const CHAR = {
  // Nadia — remaja berhijab pashmina dusty-rose, ciput krem, tunik lavender, kulot jeans, sneakers pink
  nadia: { skin: "#c99568", body: "#a994e6", sleeve: "#b5a3ee", trim: "#8566d8", outfit: "tunic", bottom: "kulot", pants: "#34508f", shoe: "#f08aa6", hijab: "#d9a3b8", hijabInner: "#f3dde6", pin: "#f6c945" },
  // Ibu — hijab navy (pashmina), gamis hijau A-line berayun, sepatu coklat
  ibu: { skin: "#c99568", body: "#3f8a58", trim: "#2c6a42", outfit: "gamis", bottom: "skirt", pants: "#2c6a42", shoe: "#6b4a35", hijab: "#2b3d78", hijabInner: "#54659b", pin: "#f6c945" },
  // Remaja putri — hijab biru kobalt, atasan hijau, celana cargo olive, sepatu kuning
  remajaPutri: { skin: "#d6a070", body: "#2f9c6b", sleeve: "#2f9c6b", trim: "#237a52", outfit: "tunic", bottom: "cargo", pants: "#62704c", shoe: "#f2d33a", hijab: "#31509a", hijabInner: "#5a7ccb", pin: "#f6c945" },
  // Bapak — peci hitam, kemeja safari kuning mustard, celana coklat, sepatu coklat
  bapak: { skin: "#b98055", body: "#d9a52b", sleeve: "#e0ad33", trim: "#b88418", outfit: "safari", bottom: "slacks", pants: "#6e5a44", shoe: "#6b4a35", headwear: "peci", hat: "#1a1a24" },
  // Remaja hoodie — beanie hitam, hoodie abu, jeans, sneakers putih
  remajaHoodie: { skin: "#c78a5a", body: "#7d8190", trim: "#5f6372", outfit: "hoodie", bottom: "jeans", pants: "#3d62a8", shoe: "#f1f1f4", hat: "#1b1b26" },
  // Jaket — rambut coklat pendek, jaket navy + kaos putih, celana hitam, sepatu merah
  jaket: { skin: "#e8b88f", body: "#243256", trim: "#18223f", outfit: "jacket", shirt: "#f6f6fa", bottom: "jeans", pants: "#26262e", shoe: "#e64a3c", hair: "short", hairColor: "#4a2a14" },
  // ---- varian v8 (ID baru, tidak menimpa yang lama) ----
  // Kakek — rambut uban, peci putih, baju koko krem, sarung kotak, tongkat, bungkuk ringan
  kakek: { skin: "#b98055", body: "#e6dcc0", sleeve: "#eee5cc", trim: "#c9bb94", outfit: "shirt", shirt: "#e6dcc0", bottom: "sarung", pants: "#2f6f78", shoe: "#4a3a2e", headwear: "peci", hat: "#f1efe6", hair: "grey", hairColor: "#d9d9de", age: "elder", cane: true },
  // Nenek — hijab bergo abu-ungu, gamis ungu tua, kerut halus, tongkat
  nenek: { skin: "#c99568", body: "#7b5aa6", trim: "#5d4287", outfit: "gamis", bottom: "skirt", pants: "#5d4287", shoe: "#4a3a2e", hijab: "#b9a6c9", hijabInner: "#e6dcef", hijabStyle: "bergo", age: "elder", cane: true },
  // v11 — aksesori wajah (kumis / jenggot / kacamata orang tua). Salin & ganti warna untuk varian.
  kakekKumis: { skin: "#b98055", body: "#e6dcc0", sleeve: "#eee5cc", trim: "#c9bb94", outfit: "shirt", shirt: "#e6dcc0", bottom: "sarung", pants: "#2f6f78", shoe: "#4a3a2e", headwear: "peci", hat: "#f1efe6", hair: "grey", hairColor: "#d9d9de", age: "elder", cane: true, glasses: "old", mustache: "thick" },
  nenekKacamata: { skin: "#c99568", body: "#7b5aa6", trim: "#5d4287", outfit: "gamis", bottom: "skirt", pants: "#5d4287", shoe: "#4a3a2e", hijab: "#b9a6c9", hijabInner: "#e6dcef", hijabStyle: "bergo", age: "elder", glasses: "half", glassesColor: "#8a6a3a" },
  bapakKumis: { skin: "#b98055", body: "#4a6f8f", sleeve: "#557ca0", trim: "#365570", outfit: "shirt", bottom: "slacks", pants: "#2b2b36", shoe: "#2a1a12", hair: "short", hairColor: "#1e1410", mustache: "thick" },
  ustadz: { skin: "#c99568", body: "#f1efe6", sleeve: "#f6f4ec", trim: "#d6d0bb", outfit: "shirt", shirt: "#f1efe6", bottom: "slacks", pants: "#3a3a46", shoe: "#2a1a12", headwear: "peci", hat: "#f1efe6", beard: "full", beardColor: "#2a1a12", glasses: "round" },
  // Anak laki-laki — kaos oranye, celana pendek jeans, tas selempang hijau
  anakLaki: { skin: "#c78a5a", body: "#f08a3c", trim: "#c96a22", outfit: "shirt", shirt: "#f08a3c", bottom: "jeans", pants: "#3d62a8", shoe: "#f1f1f4", hair: "short", hairColor: "#1e1410", age: "kid", bag: "#3d9a62" },
  // Pelajar putri — hijab segi empat putih, seragam putih, rok abu, tas
  pelajarPutri: { skin: "#d6a070", body: "#f4f4f8", sleeve: "#f4f4f8", trim: "#c9ccd8", outfit: "tunic", bottom: "skirt", pants: "#6b7080", shoe: "#2a2a34", hijab: "#f1f1f6", hijabInner: "#d9dcea", hijabStyle: "segi", pin: "#c9ccd8", bag: "#c0463a" },
  // Pegawai — hijab sport krem, blazer navy, slacks, headset
  pegawai: { skin: "#d6a070", body: "#2c3d6b", trim: "#1d2a4f", outfit: "blazer", shirt: "#f6f6fa", bottom: "slacks", pants: "#3a3f52", shoe: "#2a2a34", hijab: "#e4d3b8", hijabInner: "#f3eadb", hijabStyle: "sport", headset: "#e64a3c" },
  // Andri — pemuda gaya: kaos oranye cerah, jeans, sneakers putih, rambut tersisir (si peminjam)
  andri: { skin: "#e0aa80", body: "#ff8a3d", sleeve: "#ff9a55", trim: "#d96a1f", outfit: "shirt", bottom: "jeans", pants: "#2e6fd1", shoe: "#f1f1f4", hair: "swept", hairColor: "#2a1a10" },
  // Rian — bapak muda pekerja: kemeja hijau sage, slacks abu, sepatu coklat (si pemberi pinjaman)
  rian: { skin: "#c78a5a", body: "#5f8f6b", sleeve: "#6c9e78", trim: "#467051", outfit: "shirt", bottom: "slacks", pants: "#4a4a58", shoe: "#6b4a35", hair: "short", hairColor: "#1b1b26" },
  // ---- v16 makar (ID baru; seragam & wajah GENERIK, tanpa lambang/lencana/rupa tokoh nyata) ----
  // Perwira — seragam khaki-cokelat generik (safari), celana gelap, sepatu hitam; varian rambut/kacamata
  sigit: { skin: "#d6a070", body: "#8c6a3a", sleeve: "#9a7845", trim: "#6e5128", outfit: "safari", bottom: "slacks", pants: "#4a3a2a", shoe: "#1b1b22", hair: "short", hairColor: "#5a5a64", badge: "#d9a521" },
  perwiraA: { skin: "#c78a5a", body: "#8c6a3a", sleeve: "#9a7845", trim: "#6e5128", outfit: "safari", bottom: "slacks", pants: "#4a3a2a", shoe: "#1b1b22", hair: "grey", hairColor: "#c9c9d2", glasses: "round" },
  perwiraB: { skin: "#e0aa80", body: "#8c6a3a", sleeve: "#9a7845", trim: "#6e5128", outfit: "safari", bottom: "slacks", pants: "#4a3a2a", shoe: "#1b1b22", hair: "swept", hairColor: "#2a1a10", mustache: "thin" },
  // Pria berjas / kemeja — tersangka & figuran generik
  jasNavy: { skin: "#c99568", body: "#22305a", outfit: "suit", shirt: "#f4f4f4", tie: "#c0392b", bottom: "slacks", pants: "#1d2440", shoe: "#15151c", hair: "swept", hairColor: "#1b1b26" },
  jasAbu: { skin: "#e0aa80", body: "#6a6f80", outfit: "suit", shirt: "#f4f4f4", tie: "#2b5bb0", bottom: "slacks", pants: "#43475a", shoe: "#1b1b22", hair: "short", hairColor: "#3a3a44", glasses: "round" },
  kemejaPutih: { skin: "#b98055", body: "#f2f2f6", sleeve: "#f2f2f6", trim: "#cfd2dc", outfit: "shirt", shirt: "#f2f2f6", bottom: "slacks", pants: "#3a3f52", shoe: "#2a1a12", hair: "short", hairColor: "#1e1410" },
  // ---- Suami Penjudi (ID baru, tidak menimpa yang lama) ----
  // Pak Deni — 35 th, kumis tipis, kemeja abu-abu lengan pendek, celana panjang hitam
  deni: { skin: "#b98055", body: "#8a8f96", sleeve: "#9aa0a8", trim: "#6b7076", outfit: "shirt", bottom: "slacks", pants: "#26262e", shoe: "#2a1a12", hair: "short", hairColor: "#1e1410", mustache: "thin" },
  // Bu Rina — 32 th, hijab cokelat muda, gamis hijau tua
  rina: { skin: "#c99568", body: "#2f5d3a", trim: "#22452b", outfit: "gamis", bottom: "skirt", pants: "#22452b", shoe: "#6b4a35", hijab: "#c9a876", hijabInner: "#e8dcc8", pin: "#f6c945" },
  // Dimas — 8 th, kaos kuning, celana pendek biru (engine belum ada "shorts" -> jeans biru dulu)
  dimas: { skin: "#c78a5a", body: "#f2d33a", trim: "#c9a92a", outfit: "shirt", shirt: "#f2d33a", bottom: "jeans", pants: "#3d62a8", shoe: "#f1f1f4", hair: "short", hairColor: "#1e1410", age: "kid" },
  // v18 — Suami Penjudi part 4: penagih (generik, pakaian gelap, tanpa ciri pengenal) + bayangan Pak Deni (siluet gelap, hanya untuk metafora "tidak dikenal")
  penagih1: { skin: "#b98055", body: "#1f2433", sleeve: "#1f2433", trim: "#12151f", outfit: "jacket", shirt: "#d9d9de", bottom: "jeans", pants: "#26262e", shoe: "#121216", hair: "short", hairColor: "#16110f", mustache: "thick" },
  penagih2: { skin: "#c99568", body: "#3a3d46", sleeve: "#3a3d46", trim: "#2a2c33", outfit: "hoodie", bottom: "jeans", pants: "#1d1d24", shoe: "#1b1b22", hat: "#15151b" },
  deniBayang: { skin: "#222230", body: "#1b1b26", sleeve: "#1b1b26", trim: "#12121a", outfit: "shirt", shirt: "#1b1b26", bottom: "slacks", pants: "#14141c", shoe: "#0e0e14", hair: "short", hairColor: "#0e0e14" },
  // ---- Menipu Timbangan (ID baru, tidak menimpa yang lama) ----
// Pak Rahmat — 52 th, pemilik toko. Rambut pendek beruban (tertutup peci), kumis tipis, kemeja koko cokelat, celana kain hitam, peci hitam.
  rahmat: { skin: "#c78a5a", body: "#7b4a2b", sleeve: "#8a5733", trim: "#5c3519", outfit: "shirt", shirt: "#7b4a2b", bottom: "slacks", pants: "#17171e", shoe: "#2a1a12", headwear: "peci", hat: "#14141a", hair: "grey", hairColor: "#c9c9d2", mustache: "thin", mustacheColor: "#9a9aa4" },
  // Deni — 25 th, pegawai. Rambut hitam pendek, TUBUH KURUS (build slim), kemeja biru tua, celana panjang hitam.
  // Deni pegawai toko beras (25 th) — ID BARU deniPegawai, karena CHAR.deni sudah dipakai Pak Deni Suami Penjudi (35 th, kemeja abu-abu). Jangan pakai CHAR.deni buat pegawai ini.
  deniPegawai: { skin: "#d6a070", body: "#1f3a78", sleeve: "#27478c", trim: "#162a58", outfit: "shirt", shirt: "#1f3a78", bottom: "slacks", pants: "#1a1a22", shoe: "#2a2a34", hair: "short", hairColor: "#16110f", build: "slim" },
  // Bu Siti — 55 th, pelanggan tetap. Hijab hijau tua, gamis motif bunga, wajah sederhana sedikit keriput (tanpa bungkuk).
  siti: { skin: "#c99568", body: "#8a4a6e", trim: "#6b3453", outfit: "gamis", bottom: "skirt", pants: "#6b3453", shoe: "#5a4030", hijab: "#1f5a3a", hijabInner: "#cfe3d6", pin: "#e0b84a", pattern: "flower", patternColor: "#f6d98a", wrinkles: true },
  // Pak Husein — 60 th, pedagang beras sebelah. Rambut putih, janggut pendek putih, kemeja putih lengan panjang, sarung, peci hitam.
  husein: { skin: "#b98055", body: "#f2f2f6", sleeve: "#f2f2f6", trim: "#cfd2dc", outfit: "shirt", shirt: "#f2f2f6", bottom: "sarung", pants: "#2f5f86", shoe: "#4a3a2e", headwear: "peci", hat: "#14141a", hair: "grey", hairColor: "#e8e8ee", beard: "full", beardColor: "#e4e4ea", wrinkles: true },
  // Bu Aminah — 48 th, istri Pak Rahmat. Wajah oval, hijab abu-abu, gamis cokelat muda.
  aminah: { skin: "#d6a070", body: "#c9a57a", trim: "#a98458", outfit: "gamis", bottom: "skirt", pants: "#a98458", shoe: "#5a4030", hijab: "#8c909c", hijabInner: "#e3e5ea", pin: "#d9b64a" },
  // --- figuran Part 1 "Timbangan Curang" (bukan tokoh utama; pelanggan yang menimbang ulang beras = CHAR.pembeli) ---
  // Pembeli — ±38 th, pelanggan toko yang curiga setelah menimbang ulang beras di rumah. Kemeja teal, jeans, rambut hitam pendek.
  pembeli: { skin: "#d9a878", body: "#3b7f8f", sleeve: "#4a90a0", trim: "#2c6270", outfit: "shirt", shirt: "#3b7f8f", bottom: "jeans", pants: "#2d3d66", shoe: "#3a2a22", hair: "short", hairColor: "#1f1511" },
  // Warga pasar (latar): ibu berbaju bata, bapak bertopi merah, ibu berhijab oranye, pemuda hoodie hijau.
  ibuPasar: { skin: "#e0b088", body: "#c25a42", sleeve: "#d06a50", trim: "#8f3b29", outfit: "shirt", shirt: "#c25a42", bottom: "slacks", pants: "#35405e", shoe: "#5a4030", hair: "bob", hairColor: "#2a1c18" },
  bapakTopi: { skin: "#c58f60", body: "#d3a93f", sleeve: "#dcb552", trim: "#a07f22", outfit: "shirt", shirt: "#d3a93f", bottom: "jeans", pants: "#3b4a5e", shoe: "#3a2a22", hair: "short", hairColor: "#222222", hat: "#8a2f2f" },
  ibuHijab: { skin: "#d6a070", body: "#5a76b0", trim: "#44609a", outfit: "gamis", bottom: "skirt", pants: "#44609a", shoe: "#5a4030", hijab: "#d9733a", hijabInner: "#f6e3cf", pin: "#e0b84a" },
  pemuda: { skin: "#d0986a", body: "#2f9e6a", sleeve: "#3bb27a", trim: "#1f7a4f", outfit: "hoodie", bottom: "jeans", pants: "#2b3350", shoe: "#e8e8ee", hair: "swept", hairColor: "#16110f" },
  // Pengelola pasar (Part 6 & 7): seragam dinas abu-krem rapi, celana hitam, kacamata kotak/half.
  pengelola: { skin: "#c99568", body: "#5d6d7e", sleeve: "#6c7d8f", trim: "#3e4b59", outfit: "shirt", shirt: "#5d6d7e", bottom: "slacks", pants: "#1c222e", shoe: "#1b1b22", hair: "short", hairColor: "#22242c", glasses: "half" },
  pengelola2: { skin: "#d6a070", body: "#4f6272", sleeve: "#5d7182", trim: "#374652", outfit: "shirt", shirt: "#4f6272", bottom: "slacks", pants: "#1c222e", shoe: "#1b1b22", hair: "short", hairColor: "#2a201b" },
} satisfies Record<string, Look>;

// Pose siap pakai untuk sheet (nama = label di character sheet)
export const SHEET: { label: string; look: keyof typeof CHAR; pose: Omit<Pose, "t"> }[] = [
  { label: "Nadia jalan (kulot ikut ayun)", look: "nadia", pose: { mood: "smile", walk: 0.9, speed: 0.55 } },
  { label: "Nadia takut (tangan ke kepala)", look: "nadia", pose: { mood: "shock", arms: "head", nerv: 0.6, sweat: 0.6 } },
  { label: "Ibu jalan (gamis berayun)", look: "ibu", pose: { mood: "smile", walk: 1.6, speed: 0.55 } },
  { label: "Remaja hoodie angkat tangan", look: "remajaHoodie", pose: { mood: "grin", arms: "up" } },
  { label: "Bapak jalan", look: "bapak", pose: { mood: "smile", walk: 0.9, speed: 0.5 } },
  { label: "Remaja putri menunjuk", look: "remajaPutri", pose: { mood: "angry", arms: "point" } },
  { label: "Jaket: shock", look: "jaket", pose: { mood: "shock", arms: "head" } },
  { label: "Nadia sedih (tunduk)", look: "nadia", pose: { mood: "sad", hunch: 0.5 } },
  { label: "Pak Rahmat (ramah)", look: "rahmat", pose: { mood: "smile", arms: "chest" } },
  { label: "Deni (cemas)", look: "deniPegawai", pose: { mood: "worry", nerv: 0.4 } },
  { label: "Bu Siti (tegas)", look: "siti", pose: { mood: "angry", arms: "point" } },
  { label: "Pak Husein (tegas)", look: "husein", pose: { mood: "deadpan", arms: "chest" } },
  { label: "Bu Aminah (pendiam)", look: "aminah", pose: { mood: "sad", hunch: 0.2 } },
];

// Sheet 2 — varian & ekspresi baru (untuk verifikasi visual)
export const SHEET2: { label: string; look: keyof typeof CHAR; pose: Omit<Pose, "t"> }[] = [
  { label: "Kakek + tongkat", look: "kakek", pose: { mood: "smile" } },
  { label: "Nenek bergo", look: "nenek", pose: { mood: "worry", nerv: 0.4 } },
  { label: "Anak laki (tas)", look: "anakLaki", pose: { mood: "grin", arms: "up" } },
  { label: "Pelajar hijab segi", look: "pelajarPutri", pose: { mood: "shy" } },
  { label: "Pegawai sport+headset", look: "pegawai", pose: { mood: "smirk" } },
  { label: "Nadia nangis", look: "nadia", pose: { mood: "cry", hunch: 0.3 } },
  { label: "Remaja curiga", look: "remajaHoodie", pose: { mood: "suspicious" } },
  { label: "Jaket lega", look: "jaket", pose: { mood: "relief" } },
  { label: "Bapak menyesal", look: "bapak", pose: { mood: "regret", hunch: 0.4 } },
  { label: "Nadia bicara (talk=1)", look: "nadia", pose: { mood: "smile", talk: 1, arms: "point" } },
  { label: "Ibu jalan (hijab sway)", look: "ibu", pose: { mood: "smile", walk: 1.6, speed: 0.55 } },
  { label: "Nadia rim glow", look: "nadia", pose: { mood: "worry", rim: "#9ec5ff" } },
];

// ===== SERI "MENUDUH JANDA MENCURI" (SERI.md di 02-videos/menuduh-janda-mencuri/) — tokoh TERKUNCI sejak Part 1 =====
// JANGAN pakai CHAR.rina (itu Bu Rina lain dari serial Suami Penjudi). Bu Rina serial ini = CHAR.rinaJanda.
// Warna tidak disebut SERI.md (dipilih Claude, kini terkunci): gamis Bu Rina taupe polos, celana/rok & sepatu tiap tokoh, warna kulit & rambut.
export const CHAR_JANDA = {
  // Bu Rina — 43 th, janda, pembantu harian. Wajah lelah (keriput halus), hijab cokelat tua, gamis sederhana (taupe polos).
  rinaJanda: { skin: "#c99568", body: "#8c7b6b", trim: "#6e5f51", outfit: "gamis", bottom: "skirt", pants: "#6e5f51", shoe: "#3a2a20", hijab: "#4a2e1e", hijabInner: "#7a5a44", pin: "#c9a24a", wrinkles: true },
  // Bu Marni — 52 th, pemilik rumah. Hijab krem, gamis marun, berkacamata.
  marni: { skin: "#d6a070", body: "#7a1f33", trim: "#5a1424", outfit: "gamis", bottom: "skirt", pants: "#5a1424", shoe: "#3a2a20", hijab: "#e8d3a8", hijabInner: "#f6ead0", pin: "#d9b64a", glasses: "round", glassesColor: "#3a2a24" },
  // Ardi — 27 th, anak Bu Marni. Rambut hitam pendek, janggut tipis, kaos abu-abu, celana panjang hitam.
  ardi: { skin: "#d6a070", body: "#8a8f9a", sleeve: "#7d828e", trim: "#6c717d", outfit: "shirt", shirt: "#8a8f9a", bottom: "slacks", pants: "#14141a", shoe: "#2a2a34", hair: "short", hairColor: "#16110f", beard: "goatee", beardColor: "#2a2420" },
  // Siska — 22 th, anak perempuan Bu Marni. Hijab dusty pink, tunik putih.
  siska: { skin: "#d6a070", body: "#f4f1ee", trim: "#d9d4cf", outfit: "tunic", bottom: "kulot", pants: "#3a3f55", shoe: "#5a4030", hijab: "#d99aa8", hijabInner: "#f2d3da", pin: "#e0b84a" },
  // Pak Joko — 48 th, tetangga. Rambut pendek, berkumis, kemeja kotak-kotak, celana kain.
  joko: { skin: "#b98055", body: "#4f6fa8", sleeve: "#4a6aa0", trim: "#37507e", outfit: "shirt", shirt: "#4f6fa8", pattern: "plaid", patternColor: "#1f2f55", bottom: "slacks", pants: "#3a3a44", shoe: "#2a1a12", hair: "short", hairColor: "#1b1512", mustache: "thick", mustacheColor: "#1b1512" },
  // Nisa — anak Bu Rina (anak perempuan kecil, muncul Part 3). Hijab hijau sage, baju sederhana mustard.
  nisa: { skin: "#c99568", body: "#e3b94f", trim: "#c49a30", outfit: "tunic", bottom: "kulot", pants: "#5a6a8a", shoe: "#4a3a2e", hijab: "#7fae9a", hijabInner: "#d4e8dd", age: "kid" },
  // Warga (figuran, bukan tokoh SERI): dua ibu tetangga di warung.
  wargaA: { skin: "#d6a070", body: "#2f6f55", trim: "#1f5240", outfit: "gamis", bottom: "skirt", pants: "#1f5240", shoe: "#3a2a20", hijab: "#e7a24a", hijabInner: "#f6dfb0", pin: "#d9b64a" },
  wargaB: { skin: "#c99568", body: "#6b4a8a", trim: "#4f3568", outfit: "gamis", bottom: "skirt", pants: "#4f3568", shoe: "#3a2a20", hijab: "#3a6fa8", hijabInner: "#cfe0f2", pin: "#e0b84a" },
} satisfies Record<string, Look>;
