# BYUR! V26 — laporan perubahan

## Diperbaiki
- Pesta Kolam: geyser tidak adil. Uji 30 pertandingan bot: 79 dari 93 pemain basah karena geyser, ronde rata-rata 17 dtk. Sekarang petak semburan ditandai, peringatan 1,6 dtk, bot menghindar; rata-rata 94 dtk.
- Arena kolam terlalu terang; cahaya semua arena diseimbangkan.
- Rumput/bunga/kerikil tidak lagi muncul di kolam, dermaga, rooftop, pasar malam.
- Bot: tahu lebar Kantong Jumbo, menghitung terpeleset, tidak menendang kantong tanpa sengaja.
- Penyebab basah di layar hasil sekarang benar (geyser / balon dari langit / sprinkler).

## Baru
- Acara pesta: Hujan Hadiah, Tukar Tempat, Ngacir, Sprinkler Gila, Ronde Licin.
  Peringatan 3 dtk + hitung mundur + petak bertanda + suara; jeda 18 dtk; berhenti saat hujan/ronde selesai.
- Statistik di podium: Raja Byur, Perusak Kardus, Paling Apes, Lolos Tertipis.

## Sudah ada sejak V25 (tidak diubah)
Kantong Es, Sabun, Jumbo; power-up keran/karet/sandal/jas/panci; tendang kantong; ledakan berantai.

## Pengujian
- `node tes/tes.js` — acara, reset, ledakan berantai, perisai, penglihatan bot.
- `node tes/soak.js` — pertandingan bot di 10 arena versus: tanpa crash, tanpa pemain menembus tembok.
- Di browser (Chromium, render software): 3 ronde sampai podium, tanpa error.

## Masih tersisa
- Bot Jago masih sering kena kantong sendiri dan belum jelas lebih kuat daripada bot Seru.
- Belum diuji: FPS di HP/laptop asli, kontroler HP online, mode co-op di browser, audio (belum didengar).
- Belum dikerjakan: poles model karakter & animasi, desain ulang UI, plastik memantul/ganda/dorong,
  dinding & pintu bergerak, sakelar, tong terguling, objek 3D sprinkler.
