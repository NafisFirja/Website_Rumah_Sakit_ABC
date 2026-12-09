# Website Rumah Sakit ABC

Website statis (landing page satu halaman) untuk **Rumah Sakit ABC**, penyedia layanan kesehatan dan homecare medis 24 jam. Pengunjung dapat melihat layanan yang tersedia, menghitung risiko jantung, lalu memesan layanan, baik datang langsung ke rumah sakit maupun kunjungan tim medis ke rumah. Pesanan dikirim lewat WhatsApp admin.

Proyek ini dibuat sebagai tugas UAS (PTIK).

## Fitur

| Fitur | Keterangan |
|-------|------------|
| **Beranda** | Ringkasan layanan 24 jam, tombol pesan cepat, dan konsultasi gratis via WhatsApp. |
| **Tentang & Keunggulan** | Alasan memilih Rumah Sakit ABC: tenaga bersertifikat, fasilitas lengkap, layanan di RS maupun ke rumah. |
| **Layanan Kami** | 8 layanan: dokter ke rumah, perawat ke rumah, infus & injeksi vitamin, infus 24 jam, fisioterapi & akupuntur, perawatan lansia, kateter & NGT, cek lab & medical check up. Dilengkapi filter kategori. |
| **Hitung Risiko Jantung** | Kalkulator skor sederhana dari jenis kelamin, kebiasaan merokok, BMI, umur, dan tekanan darah. Hasilnya berupa risiko rendah, sedang, atau tinggi. Ini hanya perkiraan awal, **bukan diagnosis medis**. |
| **Pemesanan Layanan** | Formulir modal (layanan, nama, no. WhatsApp, jenis pelayanan, tanggal, alamat/keluhan). Setelah dikirim, pesan otomatis dibuka di WhatsApp admin. |
| **Cara Pemesanan** | Alur 3 langkah mendapatkan layanan. |
| **Testimoni & Statistik** | Ulasan pasien dan angka ringkas layanan. |
| **FAQ** | Tanya jawab dengan accordion interaktif. |
| **Responsif** | Menu mobile, tombol WhatsApp mengambang, dan info kontak (call center, IGD) di bagian atas. |

## Struktur Proyek

```
.
├── index.html              # Halaman utama (seluruh section + modal pemesanan)
├── css/
│   └── style.css           # Style kustom: pola hero, animasi tombol WA, kalkulator risiko
└── js/
    ├── tailwind-config.js  # Konfigurasi Tailwind: font dan palet warna (brand, skybrand)
    └── script.js           # Seluruh interaksi halaman
```

Isi `js/script.js`:

1. Toggle menu mobile
2. Filter kategori layanan
3. Accordion FAQ
4. Modal pemesanan dan pengiriman ke WhatsApp
5. Kalkulator risiko jantung
6. Tombol "Lihat Paket Medical Check Up" (scroll ke kartu MCU)

## Teknologi & Arsitektur Sistem

Website ini sepenuhnya **client-side**: tidak ada backend, database, maupun build step. Semua dijalankan di browser pengunjung.

```
┌────────────────────────── Browser ──────────────────────────┐
│  index.html ── memuat ──► css/style.css                     │
│       │                   js/tailwind-config.js             │
│       │                   js/script.js (logika UI)          │
│       │                                                     │
│       └── CDN: Tailwind CSS · Boxicons · Google Fonts       │
└───────────────────────────────┬─────────────────────────────┘
                                │ form pemesanan
                                ▼
                  wa.me/6285129640490?text=...
                    (WhatsApp admin RS ABC)
```

| Lapisan | Teknologi |
|---------|-----------|
| Struktur | HTML5 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) (CDN) + CSS kustom |
| Ikon | [Boxicons](https://boxicons.com/) (CDN) |
| Font | [Google Fonts](https://fonts.google.com/): Inter dan Plus Jakarta Sans |
| Logika | JavaScript murni (vanilla JS) |
| Integrasi pesanan | Tautan WhatsApp (`wa.me`) yang pesannya diisi otomatis dari formulir |

Alur pemesanan: pengguna mengisi formulir di modal, lalu `script.js` menyusun pesan teks, meng-encode-nya dengan `encodeURIComponent`, dan membuka tautan `wa.me` di tab baru. Data tidak disimpan di server mana pun.

## Cara Menjalankan

### Prasyarat

- Browser modern (Chrome, Edge, Firefox, Safari versi terbaru).
- **Koneksi internet**, karena Tailwind CSS, Boxicons, dan Google Fonts dimuat dari CDN. Tanpa internet, tampilan akan berantakan.
- Opsional: Git (untuk clone), VS Code, Python 3, atau Node.js, tergantung opsi yang dipilih.

### Langkah 1: Dapatkan proyek

Pilih salah satu:

- **Clone dengan Git**
  ```bash
  git clone https://github.com/NafisFirja/Website_Rumah_Sakit_ABC.git
  cd Website_Rumah_Sakit_ABC
  ```
- **Unduh ZIP**: di halaman repositori klik *Code* > *Download ZIP*, lalu ekstrak. Pastikan folder `css` dan `js` berada sejajar dengan `index.html`.

### Langkah 2: Jalankan website

#### Opsi A: Buka langsung (paling cepat)

1. Buka folder proyek di File Explorer.
2. Klik dua kali `index.html`, atau klik kanan > *Open with* > pilih browser.

#### Opsi B: Lewat local server (disarankan)

**B1. VS Code + Live Server**

1. Buka folder proyek di VS Code (*File* > *Open Folder*).
2. Pasang ekstensi **Live Server** (Ritwick Dey) dari tab *Extensions* (`Ctrl+Shift+X`).
3. Buka `index.html`, klik kanan di editor, pilih *Open with Live Server* (atau klik *Go Live* di pojok kanan bawah).
4. Browser terbuka otomatis di `http://127.0.0.1:5500` dan reload sendiri setiap file disimpan.

**B2. Python**

```bash
python -m http.server 8000
```

Jika perintah tidak dikenali, coba `py -m http.server 8000` (Windows) atau `python3 -m http.server 8000` (macOS/Linux). Lalu buka http://localhost:8000. Tekan `Ctrl+C` untuk berhenti.

**B3. Node.js**

```bash
npx serve
```

Buka alamat yang tertera di terminal (biasanya http://localhost:3000). Tekan `Ctrl+C` untuk berhenti.

> Jika port sudah dipakai, ganti angkanya (misalnya `8001`).

## Catatan

- Nomor telepon, WhatsApp, alamat, testimoni, dan statistik di website ini adalah data contoh untuk keperluan tugas.
- Hasil kalkulator risiko jantung tidak menggantikan pemeriksaan dokter.
