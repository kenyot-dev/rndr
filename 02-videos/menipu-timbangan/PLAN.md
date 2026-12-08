# PLAN — Menipu Timbangan (seri 7 part)
Bible: SERI.md (tokoh, lokasi, benda, alur 7 part, aturan kontinuitas). Aturan kamera/kartu: ../../rules/CAMERA.md
Status: part 1 (MenipuTimbangan1, 24 adegan, 52,9 dtk) selesai; tanpa caption & tanpa teks pembuka. Part 2-7 belum dibuat.

## Aset siap pakai
- Tokoh (style/characters.ts, TERKUNCI): CHAR.rahmat, CHAR.deni, CHAR.siti, CHAR.husein, CHAR.aminah.
- Lokasi (style/toko.tsx): TokoRahmat, KiosHusein (LAYOUT.kios, tepat di sebelah kanan), RumahRahmat, MasjidPasar, MasjidDalam, Lorong (latar depan pasar).
- Benda: Timbangan (curang=true hanya di toko Rahmat), AnakTimbangan, KarungBeras/TumpukKarung, BerasKemasan, CCTV, BukuTransaksi, MejaKasir, PonselDeni.
- Rekaman: LayarRekaman asli=true (bingkai BIRU "ASLI · DVR TOKO") vs asli=false (bingkai HIJAU "SALINAN · PONSEL DENI") → kontinuitas #10.
- QC: engine/src/videos/SeriSheet.tsx (komposisi "SeriSheet"; bukan video produksi).

## Catatan keputusan
- Warna dasar gamis Bu Siti tidak disebut di SERI.md → dipilih plum (#8a4a6e) dengan motif bunga kuning. Ubah di CHAR.siti bila perlu sebelum part 1 (setelah part 1 terkunci).
- Rambut beruban Pak Rahmat tertutup peci (selalu dipakai di pasar); uban terlihat di kumis tipis & dari belakang. Di rumah boleh buat varian ID baru (rahmatRumah) tanpa peci.
- Deni bertubuh kurus lewat Look.build="slim".

## Part 1 — Kecurangan Terungkap (komposisi MenipuTimbangan1)
- Input: voice.mp3 + words.json (106 kata) dari pengguna; script.json = token naskah ElevenLabs.
- Pelanggan yang curiga = figuran (kemeja teal), BUKAN Bu Siti. Warga lain = figuran (EX di MenipuTimbangan1.tsx).
- Posisi tetap: Pak Rahmat berdiri di ujung kiri meja kasir (x=0.1, z=-1.3) agar wajah tidak tertutup buku/timbangan; pelanggan di depan kasir (x=2.3, z=0.8); Deni di dekat karung (kiri).
- Timbangan toko: lampu merah menyala; angka layar 5.00 padahal beras ringan (adegan 20 menunjukkan 4.52).
- Akhir part 1: Deni diam karena takut kehilangan pekerjaan; Pak Rahmat masih tampak ramah. Lanjutan di part 2.
