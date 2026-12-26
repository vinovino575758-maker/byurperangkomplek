# BYUR! V27 — Laporan Peningkatan & QA

## Yang Sudah Dikerjakan & Diperbaiki
1. **Perbaikan Bot Jago (Hard) vs Seru vs Santai (`sumber/sim.js`)**
   - Memperbaiki akar masalah bot sering kena kantong sendiri:
     - Jalur kabur kini dikunci (`keepEscape`) dan otomatis dihitung ulang jika `stepBad` (langkah terblokir, meluncur diagonal di genangan, atau terkena cipratan).
     - Memprediksi arah & waktu gerak kantong yang ditendang/memantul (`pantul`) di `dangerMap`, termasuk gelombang susulan `Kantong Ganda`, `Gerobak Tukang Sayur`, dan `Tong Air Terguling`.
     - Bot Jago memakai waktu ledakan berantai nyata (`realFuse`), memastikan minimal 2 petak kabur aman sebelum melempar kantong, auto-dash saat waktu kabur `< 1,15 dtk`, dan berhenti bila langkah berikutnya akan meledak dalam `< 0,95 dtk`.
   - **Hasil benchmark 40 pertandingan bot (1×L1, 2×L2, 1×L3 dirotasi):**
     - Level 1 (Santai): 11/40 menang (**27,5%**), 9 basah sendiri (**22,5%/match**)
     - Level 2 (Seru): 12/80 menang (**15,0%**), 48 basah sendiri (**60,0%/match**)
     - Level 3 (Jago): 17/40 menang (**42,5%**), 13 basah sendiri (**32,5%/match**) — unggul jelas atas Seru dan Santai.

2. **Variasi Kantong Air Baru (`sumber/sim.js`, `sumber/world.js`, `sumber/app.js`)**
   - **Kantong Pantul (`pantul`)**: memantul hingga 3x dari dinding/kardus/pintu sebelum pecah, dengan cincin hijau limau transparan.
   - **Kantong Ganda (`ganda`)**: meledak 2 gelombang (gelombang kedua setelah peringatan `0,78 dtk` dengan ring magenta, bebas infinite loop).
   - **Kantong Dorong (`dorong`)**: semburan dorong yang menggeser lawan & tong menjauh.

3. **Objek Arena Interaktif Baru (`sumber/sim.js`, `sumber/world.js`, `sumber/app.js`)**
   - **Tong Air Terguling (`barrel`)**: dapat ditendang atau dipicu cipratan air, menggelinding meninggalkan busa licin, lalu meledak cipratan saat menghantam dinding/kardus.
   - **Pintu Otomatis (`gate`) & Sakelar Komplek (`switch`)**: pintu bergeser otomatis dengan lampu peringatan dan perlindungan anti-terjepit (mendorong pemain keluar bila pintu menutup); menginjak sakelar langsung membuka/menutup pintu terkait.
   - **Sprinkler 3D**: model kepala sprinkler berputar saat acara `Sprinkler Gila` aktif.

4. **Acara Chaos Budaya Indonesia Baru (`sumber/sim.js`, `sumber/world.js`, `sumber/app.js`)**
   - **Tarkam Chaos (`tarkam`)**: 2 bola tarkam muncul sementara untuk ditendang memecah kardus.
   - **Pengumuman Pak RT (`pakrt`)**: pengumuman pengeras suara kocak (*"Warga harap tenang... PRIKITIW!"*, dll.), speed boost, dan bonus item.
   - **Tukang Sayur Lewat (`sayur`)**: gerobak 3D bergerak di lajur bertanda peringatan sambil menjatuhkan bonus item dan mendorong minggir pemain yang menghalangi.

5. **Poles Animasi Karakter & UI (`sumber/world.js`, `sumber/app.js`)**
   - Squash-and-stretch saat memasang kantong, lean ke depan saat berlari, goyangan pusing saat basah, dan lompatan gembira saat menang.
   - Ikon SVG dan keterangan penyebab basah baru (`barrel`, `sayur`).

## Pengujian yang Sudah Dijalankan
- `node tes/tes.js`: **SEMUA LULUS** (termasuk 3 acara baru: `tarkam`, `pakrt`, `sayur`).
- Suite uji V27 (6 uji): **6/6 LULUS** (spawn barrels/gate/switches, `ganda` tepat 2 gelombang tanpa infinite loop, `pantul` bergerak & pecah, `switch` buka/tutup pintu + dorong keluar pemain, `barrel` menggelinding & meledak, serta 7 level Co-op Angkut/Jaga/Pilah tanpa crash).
- `python3 build.py`: berhasil membangun `index.html` (2239 KB).
- Headless Chromium (`file://`, SwiftShader WebGL): boot & mulai pertandingan Gang Melati dengan `barrels: 2, gates: 1, switches: 2` dan **0 JS errors**.

## Belum Diuji di Perangkat Asli
- FPS nyata di HP Android/iOS & laptop non-headless.
- Kontroler HP online (PeerJS/QR) antar perangkat fisik.
- Pengalaman audio langsung (terdengar di speaker/headset).
- Sesi main manual co-op multi-pemain di browser nyata.
