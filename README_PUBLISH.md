# BYUR! Perang Komplek — Panduan Main & Publish (v12 Party Edition)

## Pembaruan Utama v12
- **10 Arena Perang (3 Arena Baru + Rintangan Unik tiap Level)**:
  - `Stadion Mini` (**Trampolin Ban** yang memantulkan pemain & kantong air!)
  - `Teras Rooftop` (**Sabuk Arus** yang mendorong pemain & kantong air searah panah!)
  - `Pesta Kolam` (**Geyser Air** yang meletus berkala dengan peringatan cincin bercahaya!)
- **Kontroler HP ONLINE (1–4 Pemain) via QR Code Asli & PeerJS**:
  - Bekerja **langsung di Vercel & itch.io** tanpa server tambahan!
  - Pindai **QR Code asli** di layar **HP / QR** (atau masukkan **Kode Ruang 4 digit** di `pad.html`) dari HP mana saja (4G/5G/Wi-Fi).
  - Tetap mendukung fallback Wi-Fi lokal (`node server.js`) untuk bermain offline.
- **Audio Asli 3-2-1-BYUR!**:
  - Rekaman suara announcer Bahasa Indonesia asli ("Tiga!", "Dua!", "Satu!", "BYUUR!") tertanam 100% offline.
- **Perbaikan & Upgrade Mode Co-op (1P–4P)**:
  - Bug **Jaga Pos Ronda** diperbaiki (sekarang bisa taruh kantong air & dash!), ditambah **Bos Tengil** & drop power-up tiap gelombang.
  - AI rekan di **Angkut Sebelum Hujan** & **Pilah Sampah Kilat** tidak lagi tersangkut tembok.
  - Dukungan **1P+Bot, 2P (KB/HP), 3P (HP), & 4P (HP)** langsung di menu Co-op Hub.
- **Visual 3D Lebih Realistis & HUD Rapi**:
  - Material PBR dengan `envMap` & roughness dinamis (keramik kolam glossy, beton rooftop, rumput stadion bergaris).
  - Tata letak HUD atas dirombak (`#hud-top`) agar **tidak ada lagi teks bertumpuk atau turun tidak segaris**.

## 1. Main Offline di Laptop
Klik dua kali `index.html` di Chrome / Edge.

## 2. Publish ke Vercel (Direkomendasikan — Gratis & Online!)
1. Upload folder `BYUR` (berisi `index.html`, `pad.html`, `vercel.json`) ke GitHub atau jalankan `npx vercel` di dalam folder `BYUR`.
2. `vercel.json` otomatis mengarahkan `/` → `index.html` dan `/pad` → `pad.html`.
3. Bagikan link Vercel ke teman — scan QR dari layar host untuk main ber-4 pakai HP!

## 3. Publish ke itch.io (HTML5 Web Game)
1. Upload zip yang berisi `index.html` dan `pad.html` di root zip.
2. Pilih **Kind of project: HTML**, centang **This file will be played in the browser**.
3. Viewport disarankan: `1280 × 720` + aktifkan **Fullscreen button**.

## 4. Main Lokal Offline via Wi-Fi / Hotspot
Jalankan `node server.js` di folder `BYUR`, lalu buka `http://localhost:3000`.


## Pembaruan v13
- **Fisika & Tabrakan**: Perbaikan bug cooldown ganda di *Pilah Sampah*, pantulan & transfer momentum kargo saat dilempar, batas dinding untuk pembawa barang, pemisahan halus antar pemain, dan knockback dash ke musuh di *Jaga Pos Ronda*.
- **Nuansa Indonesia**: Penambahan properti Bendera Merah Putih di arena komplek & kampung, dialog & teriakan (*shoutout*) khas Indonesia (*GOTONG ROYONG!*, *MANTAP! KOMBO!*), serta indikator HP *Pos Ronda* dinamis.
- **Kontroler HP (`pad.html`) & UI Mobile**: Auto-connect PeerJS saat URL memiliki `?room=XXXX`, tombol **Sambung Ulang** 1-tap, Screen Wake Lock, lampu arah joystick, tombol dual-label besar berkontras tinggi (`BYUR!/Angkut`, `DASH/Lempar`, `SORAK`), petunjuk putar HP miring di mode potret, dan lencana jumlah HP aktif (`#hp-badge`) di layar host.


## Pembaruan v14
- **Rintangan Acak Tiap Ronde / Naik Level**: Toggle **Rintangan Acak: ON / Pola Tetap** di menu Setup (aktif secara bawaan). Setiap ronde & kenaikan level mengacak ulang posisi kardus dan genangan air licin (dengan kepadatan meningkat seiring ronde) tanpa memblokir area *spawn*.
- **Babak Genting (Sudden Death <= 40 detik)**: Di 40 detik terakhir mode Versus, balon air acak dan bonus *power-up* jatuh dari langit dengan tempo makin cepat agar pertandingan selalu tegang dan tidak membosankan.
- **Perbaikan Bug Co-op**: Memperbaiki `isCoop` di `app.js` agar misi Co-op (level 7, 8, 9, 10, 13, 14) tidak lagi kebagian kartu/bonus Versus secara tidak sengaja.
- **Ending & Podium Juara**: Tampilan **Podium 🥇/🥈/🥉** lengkap dengan potret karakter, jumlah kemenangan, gelar (*Tukang Jebak*, *Paling Licin*, *Kena Sendiri*), tombol **Arena Berikutnya** untuk pindah arena dengan rintangan baru, serta *ending* **TAMAT! Pahlawan Komplek Sejati!** di akhir rangkaian misi Co-op.


## Pembaruan v15
- **Loading Screen Animasi**: Layar loading balon air memantul dengan *progress bar* dan tips bermain bahasa Indonesia acak saat masuk game maupun berpindah arena/bintang.
- **Alur 5 Langkah Lengkap**: **Jumlah Player → Kesulitan → Karakter → Map → Level (Bintang 1–5)**.
- **Sistem Bintang ★1–★5 di Setiap Map**: Tiap bintang meningkatkan kepadatan kardus acak (`28 → 60` di Lapangan RT), menambah genangan air licin (`0 → 4`), dan mempercepat **Babak Genting** (`30 → 75 detik`) dengan hujan balon air makin deras.
- **Naik Bintang Langsung dari Podium**: Setelah menang, tombol **Naik ke ★(N+1)!** langsung membuka bintang berikutnya hingga penutup **TAMAT ★5!**.


## Pembaruan v16
- **Arena & Level Terkunci Otomatis**: Arena berikutnya terbuka setelah menyelesaikan **★1** arena sebelumnya, dan bintang **★2–★6** terbuka berurutan saat bintang sebelumnya ditaklukkan (tersimpan di `localStorage`).
- **Maksimal 6 Level (★1–★6) per Map**: Kepadatan kardus acak (`26 → 62`), genangan licin (`0 → 5`), tempo **Babak Genting** (`30 → 92 detik`), serta kecerdasan AI bot ikut meningkat hingga **★6 Legenda BYUR!**.
- **Tombol Mode Pesta**: Tersedia tombol **Mode Pesta: Buka Semua** di layar pilih map kalau ingin langsung membuka semua arena & bintang saat mabar ramai-ramai.
