# Product Requirements Document (PRD): Wisnu WS — Computer Vision & Photography Portfolio

---
## ZONA ATAS: SPESIFIKASI KEBUTUHAN PRODUK (BLUEPRINT AWAL)

### 1. Nama Projek & Problem Statement
- **Nama Projek:** Wisnu WS — Computer Vision & Photography Portfolio (`wisnu-ws-portfolio`)
- **Problem Statement:** Wisnu WS membutuhkan sebuah landing page pribadi yang modern, dinamis, dan responsif di perangkat seluler maupun desktop untuk memperkenalkan profil profesionalnya sekaligus memamerkan dua keahlian utama yang saling melengkapi: **Computer Vision (AI/Visual Intelligence)** dan **Photography (Visual Storytelling)**. Halaman web ini juga harus mudah dikelola dan diperbarui kontennya dari satu berkas data terpusat tanpa perlu mengacak-acak struktur HTML/CSS, serta siap di-deploy ke layanan hosting statis gratis (GitHub Pages / Vercel / Netlify).

### 2. Peran Pengguna
1. **Pengunjung / Calon Klien / Rekruter (Viewer):**
   - Melihat profil singkat, keahlian teknis Computer Vision, serta perlengkapan & gaya fotografi Wisnu WS.
   - Menjelajahi dan menyaring portofolio berdasarkan kategori (**All**, **Computer Vision**, **Photography**).
   - Membuka detail projek Computer Vision (tech stack, metrik performa, tautan repo/demo) serta melihat foto fotografi dalam mode layar penuh (**Lightbox**) lengkap dengan info EXIF/kamera.
   - Menghubungi Wisnu WS melalui formulir kontak atau tautan langsung (Email / WhatsApp / Media Sosial).
2. **Pemilik Portofolio (Wisnu WS / Admin Konten):**
   - Mengubah teks bio, statistik, daftar keahlian, projek Computer Vision, maupun item galeri fotografi dengan mudah hanya melalui satu berkas data terpusat (`assets/js/portfolio-data.js`).

### 3. Arsitektur & Lingkungan Kerja
- **Arsitektur Sistem:** Static Web Application (Modular Clean Architecture — HTML5, CSS3, Vanilla JavaScript ES6+) tanpa ketergantungan build tool berat agar ringan, cepat dimuat di jaringan seluler, dan 100% kompatibel untuk hosting gratis di **GitHub Pages**, **Vercel**, maupun **Netlify** (atau dibuka langsung secara lokal).
- **Struktur Berkas Rencana:**
  - `index.html` — Struktur semantik landing page & titik mount komponen dinamis.
  - `assets/css/styles.css` — Sistem desain Dark-Orange Modern (terinspirasi referensi visual), layout responsif mobile-first, dan definisi animasi.
  - `assets/js/portfolio-data.js` — Sumber data terpusat (single source of truth) untuk profil, layanan, tech stack & gear, statistik, projek Computer Vision, dan galeri fotografi.
  - `assets/js/app.js` — Mesin render dinamis dari `portfolio-data.js`, filter kategori portofolio, animasi scroll/counter/typing, Lightbox viewer, menu mobile drawer, dan validasi formulir kontak.
  - `assets/img/wisnu-profile.jpg` — Foto profil resmi Wisnu WS (dari foto yang telah diunggah pengguna).
- **Bahasa Antarmuka:** Bahasa Inggris profesional (sesuai preferensi pengguna agar siap menjangkau klien dan rekruter global).

### 4. Alur Kerja Aplikasi (User Flow)
1. **Landing & Hero Impression:**
   - Pengunjung membuka web -> animasi pembuka halus muncul -> Hero menampilkan sapaan, nama besar **WISNU WS** (putih & aksen oranye), efek ketik otomatis (*typing effect*) untuk peran (`Computer Vision Engineer`, `AI Researcher`, `Visual Photographer`), bio singkat, dua tombol aksi (`VIEW MY WORK` & `CONTACT ME`), ikon media sosial, serta foto profil Wisnu WS dengan aksen geometris oranye menyala dan badge pengalaman/fokus.
   - Di latar belakang sisi kiri hero terdapat dekorasi kode Python/OpenCV halus bernuansa gelap yang tidak mengganggu keterbacaan.
2. **Navigasi Pintar (Desktop & Mobile):**
   - Di Desktop: Navbar atas lengket (*sticky*) dengan logo inisial SVG modern **W**, tautan menu (`Home`, `About`, `Services`, `Skills & Gear`, `Portfolio`, `Contact`), dan tombol CTA `LET'S TALK`.
   - Di HP (Mobile): Navbar ringkas dengan logo + tombol menu hamburger di kanan. Saat diklik, membuka *mobile drawer* yang nyaman disentuh jari.
3. **Eksplorasi Profil & Keahlian:**
   - Pengunjung menggulir ke **About Me** (narasi personal + tanda tangan bergaya kaligrafi + grid kartu biodata 2–3 kolom dengan ikon SVG oranye: Name, Focus, Email, Location, Availability, Photography).
   - Lanjut ke **Services I Offer** (4 kartu layanan: *Computer Vision Systems*, *Object Detection & Tracking*, *Commercial & Street Photography*, *Visual Post-Processing & AI*).
   - Lanjut ke **Tech Stack & Camera Gear** (tab atau sub-baris ikon SVG/badge rapi untuk tools Computer Vision seperti Python, PyTorch, OpenCV, YOLO, ONNX, TensorFlow, Docker + Gear Fotografi seperti Mirrorless Body, Prime Lens, Lightroom).
4. **Filter & Pratinjau Portofolio (Computer Vision + Fotografi):**
   - Pengunjung masuk ke bagian **Selected Work & Gallery**.
   - Tersedia tombol filter interaktif: **All**, **Computer Vision**, dan **Photography**.
   - **Klik kartu Computer Vision:** Membuka modal detail projek (deskripsi masalah, arsitektur/algoritma, metrik akurasi/FPS, gambar pratinjau, dan tombol tautan GitHub/Demo).
   - **Klik kartu Fotografi:** Membuka **Lightbox** layar penuh dengan tombol navigasi Next/Prev, judul foto, lokasi, serta metadata kamera/lensa/EXIF (misal: `50mm f/1.8 • ISO 400 • 1/125s`).
5. **Statistik & Kontak:**
   - **Stats Strip:** 4 kartu metrik dalam grid responsif (2 kolom di HP, 4 kolom di desktop) dengan animasi angka naik otomatis (*count-up animation*) saat masuk layar.
   - **Get In Touch:** Informasi kontak langsung (Email, WhatsApp, Lokasi) dan formulir pesan dengan validasi real-time, notifikasi toast kustom (tanpa `alert()` bawaan browser), serta tombol kirim ke WhatsApp / Email (`mailto:` fallback aman).

### 5. Desain Basis Data / Struktur Data Terpusat (`portfolio-data.js`)
Karena arsitektur web bersifat statis modern tanpa backend server, seluruh konten dikelola secara terpusat dan terstruktur di dalam objek konfigurasi `PORTFOLIO_DATA` pada `assets/js/portfolio-data.js` agar tidak tersebar di HTML:

| Entitas Data | Nama Properti | Kolom / Atribut Baku | Contoh Isi |
| :--- | :--- | :--- | :--- |
| **Profile** | `profile` | `name`, `highlightName`, `roles[]`, `bio`, `photoPath`, `experienceBadge`, `location`, `email`, `whatsapp`, `availability` | `"WISNU"`, `"WS"`, `["Computer Vision Engineer", "Photographer"]`, `"assets/img/wisnu-profile.jpg"` |
| **Services** | `services[]` | `id`, `iconKey`, `title`, `description` | `"CV-01"`, `"vision"`, `"Computer Vision & Object Detection"`, `"..."` |
| **Tech & Gear** | `skills[]` | `id`, `category` (`cv` \| `photo`), `name`, `level`, `iconKey` | `"Python"`, `"PyTorch"`, `"OpenCV"`, `"YOLOv8"`, `"50mm f/1.8 Prime"` |
| **Projects CV** | `cvProjects[]` | `id`, `category`, `title`, `summary`, `problem`, `solution`, `metrics`, `tags[]`, `thumbnailUrl`, `repoUrl`, `demoUrl` | `"PRJ-01"`, `"Computer Vision"`, `"Real-Time Traffic & Vehicle Analytics"`, `"96.4% mAP @ 45 FPS"` |
| **Photo Gallery** | `photoGallery[]` | `id`, `category`, `title`, `location`, `camera`, `lens`, `exif`, `imageUrl`, `aspectRatio` | `"PHO-01"`, `"Photography"`, `"Midnight Bokeh Portraits"`, `"50mm f/1.8 • ISO 800"` |
| **Stats** | `stats[]` | `id`, `iconKey`, `targetNumber`, `suffix`, `label` | `"15"`, `"+"`, `"CV Models Deployed"` |

*Catatan: Semua aset visual projek & fotografi awal akan menggunakan ilustrasi/grafik SVG tematik tajam atau visual responsif bebas placeholder broken-link, dan foto profil asli Wisnu WS disalin lokal ke `assets/img/wisnu-profile.jpg` agar dijamin tampil offline maupun online.*

### 6. Aturan Validasi & Logika Khusus
1. **Validasi Formulir Kontak & Anti-Freeze UI:**
   - Wajib menggunakan `event.preventDefault()` pada submit form.
   - Cek nama tidak kosong, format email valid (regex), dan pesan minimal 10 karakter sebelum diproses.
   - Tombol kirim menampilkan status loading singkat saat validasi, lalu selalu mengembalikan status aktif tombol melalui blok `try/finally` agar tidak pernah macet.
   - Umpan balik sukses/error ditampilkan memakai **Toast Notification kustom** (bukan `alert()`).
2. **Keamanan Render Dinamis (Anti-SyntaxError & Anti-XSS):**
   - Seluruh render kartu dinamis dari `portfolio-data.js` menggunakan `document.createElement` / DOM API atau sanitasi teks (`textContent`) serta *event delegation* berbasis `data-id` (dilarang keras melempar string mentah ke inline `onclick="..."`).
3. **Logika Animasi & Performa Mobile:**
   - Animasi *scroll reveal* dan *count-up stats* menggunakan `IntersectionObserver` ringan agar hemat baterai dan mulus 60fps di HP.
   - Menghormati preferensi aksesibilitas `prefers-reduced-motion: reduce`.
   - Tidak ada teks penting yang terpotong paksa (`ellipsis`) di tampilan mobile; layout grid kartu otomatis menyesuaikan (2 kolom untuk info ringkas/stats, 1 kolom untuk kartu proyek di layar sempit).

### 7. Rencana Antarmuka & Estetika Visual (Dark-Orange Modern)
- **Palet Warna (Mengikuti Referensi Visual):**
  - Background Utama: `#0A0A0A` (Deep Obsidian Black)
  - Background Sekunder / Kartu: `#141414` & `#1A1A1A` dengan border halus `#262626`
  - Aksen Utama: `#FF5E14` / `#F97316` (Vibrant Orange) dengan glow halus `rgba(255, 94, 20, 0.25)`
  - Teks Utama: `#FFFFFF` & `#F5F5F5`, Teks Sekunder: `#A3A3A3`
- **Tipografi:** Google Fonts `Space Grotesk` / `Outfit` (untuk heading tegas modern) + `Plus Jakarta Sans` / `Inter` (untuk isi teks terbaca jelas) + `JetBrains Mono` (untuk label teknis & snippet kode CV).
- **Ikonografi:** 100% ikon **SVG vektor inline** yang tajam dan seragam (tanpa emoji berlebihan pada tombol & judul).
- **Animasi Web Modern:**
  1. *Typing Role Animation* pada sub-judul Hero (`Computer Vision Engineer` ↔ `Visual Photographer`).
  2. *Subtle Floating & Glow Pulse* pada aksen geometris oranye di belakang foto profil Wisnu WS.
  3. *Scroll Reveal Stagger* untuk setiap bagian dan kartu saat layar digulir.
  4. *Animated Number Counter* pada bagian statistik.
  5. *Filter Transition* halus saat berpindah kategori `All`, `Computer Vision`, dan `Photography`.
  6. *Hover Micro-Interactions* (elevasi kartu, border glow oranye, zoom gambar halus di kartu portofolio).

### 8. Kriteria Pengujian (User Acceptance Checklist)
- [ ] Foto profil asli **Wisnu WS** tampil proporsional di Hero dengan aksen oranye modern seperti referensi.
- [ ] Animasi ketik, scroll reveal, hover kartu, dan counter angka berjalan mulus tanpa patah-patah.
- [ ] Tab filter (`All`, `Computer Vision`, `Photography`) menyaring kartu portofolio dengan tepat.
- [ ] Klik proyek Computer Vision membuka modal detail teknis; klik foto membuka Lightbox layar penuh dengan info EXIF.
- [ ] Tampilan responsif penuh saat dibuka di ukuran layar HP (360px–430px): menu hamburger berfungsi, tidak ada horizontal scroll bocor, dan teks tidak terpotong.
- [ ] Form kontak memvalidasi input dan menampilkan toast notifikasi kustom dengan opsi kirim via Email / WhatsApp.

---
## ZONA BAWAH: MASTER CONTEXT & LOGIKA SISTEM TERKINI (LIVING CONTEXT)

### Status Arsitektur & Lingkungan Aktif Saat Ini
- **Status:** Terimplementasi (Static Modular Web App siap pakai & siap deploy ke GitHub Pages / Vercel / Netlify).
- **Stack Aktif:** HTML5 (`index.html`), CSS3 (`assets/css/styles.css`), Vanilla JS ES6+ (`assets/js/portfolio-data.js`, `assets/js/app.js`), SVG Inline, Google Fonts (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`, `Caveat`).
- **Aset Visual Aktif (`assets/img/`):**
  - `wisnu-profile.jpg` (Foto profil asli Wisnu WS)
  - `cv-traffic.jpg`, `cv-defect.jpg`, `cv-pose.jpg` (Thumbnail projek Computer Vision)
  - `photo-wayang-dalang.jpg`, `photo-karnaval-imogiri.jpg`, `photo-wayang-stage.jpg`, `photo-concert-stage.jpg` (4 karya fotografi asli dari Instagram Wisnu WS)

### Skema Struktur Data Terkini yang Sedang Berjalan
- Single source of truth aktif di `assets/js/portfolio-data.js` (`window.PORTFOLIO_DATA`) dengan entitas: `profile`, `services`, `skills`, `portfolio` (`type: 'cv' | 'photo'`), `stats`, dan `gearHighlight`.

### Logika Bisnis & Aturan Aktif
- Bahasa UI: Bahasa Inggris profesional.
- Filter Portofolio: `All`, `Computer Vision`, dan `Photography` dengan event delegation (`data-id`).
- Interaksi Detail: Klik projek CV membuka `#cv-modal`; klik foto membuka `#photo-lightbox` layar penuh beserta info EXIF dan navigasi Prev/Next/Keyboard.
- Proteksi UI: Validasi form kontak (`event.preventDefault()`, regex email, `try/finally` anti-freeze button) + Toast Notification kustom + WhatsApp quick launch.

### Log Pembaruan Resmi
- `2026-12-17`: Inisialisasi `ZettBOT.md` dan penyusunan blueprint awal `prd.md`.
- `2026-12-17`: Eksekusi penuh landing page Wisnu WS (`index.html`, `styles.css`, `portfolio-data.js`, `app.js`, dan seluruh aset gambar di `assets/img/`).
- `2026-12-17`: Revisi UI bagian **Tools & Camera Gear (`#skills-row`)** menggunakan SVG logo brand original multi-warna (`BRAND_ICONS` di `app.js`) dan tata letak bersih responsif tanpa bingkai tebal di `styles.css`.
- `2026-12-17`: Pemisahan tampilan **Tools & Camera Gear (`#skills-row`)** menjadi dua blok grup terpisah: `COMPUTER VISION & AI STACK` (`group: 'cv'`) dan `PHOTOGRAPHY GEAR & EDITING` (`group: 'photo'`).
- `2026-12-18`: Upgrade 4 animasi modern: typing subtitle ritme cepat 1 baris di HP, YOLOv8 object detection bounding box (`person 98%` & `camera 95%`) saat hover/tap di foto profil, fade-up scroll `IntersectionObserver` menyeluruh di setiap section (termasuk skills group, kartu portofolio, & footer), serta camera viewfinder hover overlay pada kartu portofolio.
- `2026-12-18`: Penambahan efek ambient light oranye hangat (`#FF7A00`): bokeh/spotlight pulse CSS murni (`pointer-events: none`) di latar belakang Hero, serta border glow oranye halus pada frame foto profil (`wisnu-profile.jpg`) dan kartu portofolio saat hover/tap.
- `2026-12-18`: Penguatan intensitas cahaya `#FF7A00` pada spotlight/bokeh Hero dan border glow hover pada `.portrait-frame` serta `.portfolio-card`.
- `2026-12-18`: Pemisahan bagian portofolio menjadi dua grup terpisah (`Computer Vision Projects` 3 proyek & `Photography Portfolio` 4 karya asli dari Instagram) beserta tautan langsung ke masing-masing postingan Instagram pada kartu & `#photo-lightbox`.
- `2026-12-18`: Penambahan efek kursor mouse interaktif bertema Optics & Computer Vision (`#custom-cursor` + `#cursor-spotlight`) khusus perangkat mouse desktop dengan state `is-interactive`, `is-focus-target` (autofocus bracket), `is-clicking` (shutter pulse), dan zero-idle-CPU loop.
- `2026-12-18`: Pembaruan alamat email ke `wijayanto.wsn@gmail.com` di seluruh modul, perluasan grup `skills` menjadi 5 bahasa pemrograman (`Python`, `C++`, `JavaScript`, `TypeScript`, `SQL`) + 5 tools CV (`PyTorch`, `OpenCV`, `YOLOv8`, `TensorRT`, `ONNX`), serta kamera `Sony Alpha` & `Canon EOS` beserta tools editing (`Lightroom`, `Premiere Pro`, `CapCut`, `Canva`) berlogo original berwarna.
- `2026-12-18`: Integrasi pengiriman formulir `#contact-form` ke `wijayanto.wsn@gmail.com` via Web3Forms API (`https://api.web3forms.com/submit` dengan Access Key aktif, indikator loading `MENGIRIM...`, & toast status), serta pembaruan tombol `CHAT VIA WHATSAPP` (`https://wa.me/6289674120606`) dengan pesan pembuka otomatis berisi data form yang terisi.
