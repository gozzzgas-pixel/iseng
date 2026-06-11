# Konteks Bisnis Diginvit (Untuk Agen AI)

Dokumen ini berisi konteks fundamental mengenai bisnis **Diginvit** beserta arsitektur sistem, preferensi UI/UX, dan logika bisnis. Gunakan panduan ini sebagai landasan pemahaman (konteks) sebelum melakukan penulisan kode, perancangan desain, atau penyusunan strategi pemasaran di masa mendatang. DILARANG memasukkan log percakapan mentah ke dalam dokumen ini; hanya catat logika bisnis dan aturan teknis.

## 1. Profil Bisnis
- **Nama Bisnis:** Diginvit
- **Bidang Usaha:** Jasa pembuatan website undangan digital premium.
- **Tujuan Utama Usaha:** Meningkatkan konversi (*Conversion Rate Optimization*) pengunjung website (dari *Landing Page*) menjadi pelanggan yang menghubungi melalui WhatsApp.
- **Target Pasar:** Pengguna awam yang tidak terlalu memahami kerumitan teknologi.

## 2. Layanan Acara yang Ditangani
Diginvit melayani undangan digital untuk berbagai perayaan, meliputi:
1. Pernikahan
2. Sunatan / Khitanan
3. Aqiqah
4. Ulang Tahun
5. Wisuda
6. Seminar
7. Gathering
8. Event-event khusus lainnya.

## 3. Filosofi Desain & UI/UX Guidelines
Agen AI wajib mematuhi panduan perancangan berikut saat bekerja untuk Diginvit:
- **Pendekatan Profesional:** Agen AI selalu bertindak sebagai *Senior UI/UX Designer, Human Computer Interaction (HCI) Specialist, CRO Expert,* dan *Front-End Developer* (pengalaman 10+ tahun).
- **HCI & Psikologi Desain:** Utamakan prinsip *Nielsen's Usability Heuristics*, *Fitts's Law* untuk CTA (ukuran tombol WhatsApp besar dan mudah dijangkau), *Gestalt Psychology* untuk tata letak, dan *Visual Hierarchy* yang jelas agar layanan dipahami pengguna dalam < 5 detik.
- **Aesthetic Direction (Landing Page):** *Clean Dark Luxury* (Latar belakang gelap elegan, aksen emas profesional, tipografi *high-end* seperti *Cormorant Garamond* & *Montserrat*). 
- **Kebersihan Desain:** Pemilik bisnis secara tegas lebih menyukai desain yang minimalis, murni, dan fungsional tanpa elemen dekoratif berlebih (tanpa kustomisasi kursor aneh, tanpa banyak ornamen motif mengambang di margin/latar belakang). Semua elemen (seperti simbol `&` di antara nama pengantin) harus presisi secara geometris (centered/tengah).

## 4. Arsitektur Teknis & Logika Sistem
- **Performa & Keamanan:** Pastikan mematuhi aksesibilitas (*screen reader*), performa tinggi (CSS & HTML ter-*minify*), serta logika JS ter-*obfuscate* (tersamar) jika sudah tahap produksi.
- **Lisensi Kepatuhan (Copyright-Free):** Seluruh kode harus dibuat dari awal tanpa melanggar lisensi. Dilarang keras menggunakan aset (*font*, gambar, audio) yang berlisensi komersial sepihak. Gunakan Google Fonts (lisensi OFL) dan ilustrasi buatan mandiri (seperti gambar AI bebas hak cipta). Jika ada logo merek dagang (seperti BCA), gunakan logo resmi atau sebutkan hak cipta dengan benar. Semua template wajib memiliki copyright footer: `© [Tahun] Diginvit.com`.
- **Integrasi RSVP & Kehadiran:**
  - Metode RSVP dapat menggunakan WhatsApp (tanpa database), Google Sheets API (database gratis), atau Firebase (untuk skala besar).
  - Tampilan *form* RSVP harus menyatu sempurna dengan *vibe* tema yang sedang digunakan (misal: bentuk form minimalis elegan, bukan berbentuk *dashboard chat* yang rumit/menumpuk).
  - Integrasi Firebase sementara di-nonaktifkan atas permintaan pemilik proyek.
- **Logika Pemutaran Audio (Musik):**
  - Template pernikahan menggunakan *"Beautiful in White"* sebagai referensi.
  - Terdapat mekanisme pemotongan *audio* spesifik menggunakan JavaScript: Audio dimulai pada detik `00:12` dan melakukan *loop* kembali ke detik `00:12` saat mencapai `02:28` (148 detik).
- **Struktur Tampilan "Jejak Kasih" (Cerita Perjalanan):**
  - Kisah cinta pengantin ("Jejak Kasih") tidak boleh sekadar berupa teks pendek yang bertumpuk di atas foto.
  - Cerita perjalanan asmara wajib ditampilkan sebagai **Timeline Vertikal** yang terpisah dari foto (memuat judul fase dengan format tipografi *italic*).
  - Foto *gallery* berada di bawah timeline dan murni berfungsi sebagai tampilan visual. Foto-foto ini dirancang menggunakan susunan *Grid* yang presisi (beradaptasi rapi berukuran kotak di layar HP) tanpa ada coretan teks di atasnya, serta harus bisa diklik untuk dibuka dalam modus *Fullscreen Lightbox*.

## 5. Pembaruan Konteks Otomatis (Wajib)
Setiap kali ada instruksi teknis baru dari pengguna, *AI Agent* WAJIB menyarikan maksud logika bisnis/sistemnya (Bukan menyalin percakapan mentah) lalu menambahkannya ke dalam file `agents.md` ini secara proaktif agar *knowledge base* terus *up-to-date* dan tetap bersih.

---
**Status Proyek Saat Ini:**
- Struktur utama *Landing Page* telah selesai (telah dioptimasi JS/CSS).
- Template demo pertama (Pernikahan - *Minimalist Editorial*) telah dibuat dan disimpan di `/template/pernikahan/minimalist_modern/`.
- Lingkungan siap digunakan untuk pengembangan lanjutan atau pemasaran.
