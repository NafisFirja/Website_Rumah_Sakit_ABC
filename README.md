# Website Rumah Sakit ABC

Website statis untuk Rumah Sakit ABC: profil rumah sakit, daftar dokter beserta jadwal praktik, dan formulir janji temu.

## Fitur

- **Beranda** (`index.html`): profil, layanan, daftar dokter, dan kontak dengan peta lokasi (Leaflet).
- **Profil Dokter** (`detail-dokter.html?id=<id>`): spesialisasi, deskripsi, dan jadwal praktik tiap dokter.
- **Janji Temu** (`janji-temu.html?id=<id>`): halaman pemilihan dokter dan jadwal.

## Teknologi

HTML, CSS, dan JavaScript murni (tanpa build step). Pustaka eksternal dimuat lewat CDN:

- [Leaflet](https://leafletjs.com/) untuk peta
- [ScrollReveal](https://scrollrevealjs.org/) untuk animasi scroll

## Struktur Proyek

```
.
├── index.html          # Halaman utama
├── detail-dokter.html  # Halaman profil dokter
├── janji-temu.html     # Halaman janji temu
├── css/style.css       # Styling
├── js/
│   ├── script.js           # Script halaman utama
│   ├── doctors.js          # Data dokter (satu-satunya sumber data)
│   ├── doctor-detail.js    # Menampilkan detail dokter
│   └── appointment.js      # Logika halaman janji temu
└── img/                # Gambar dan ikon
```

## Cara Menjalankan

### Prasyarat

- Browser modern (Chrome, Edge, Firefox, Safari versi terbaru).
- Koneksi internet, karena Leaflet, ScrollReveal, dan tile peta dimuat dari CDN. Tanpa internet, halaman tetap terbuka tetapi peta dan animasi scroll tidak muncul.
- Opsional: Git (untuk clone), VS Code, Python 3, atau Node.js, tergantung opsi yang dipilih.

### Langkah 1: Dapatkan proyek

Pilih salah satu:

- **Clone dengan Git**
  ```bash
  git clone https://github.com/NafisFirja/Website_Rumah_Sakit_ABC.git
  cd Website_Rumah_Sakit_ABC
  ```
- **Unduh ZIP**: di halaman repositori klik *Code* > *Download ZIP*, lalu ekstrak. Pastikan folder `css`, `js`, dan `img` berada sejajar dengan file `.html` setelah diekstrak.

### Langkah 2: Jalankan website

#### Opsi A: Buka langsung (paling cepat)

1. Buka folder proyek di File Explorer.
2. Klik dua kali `index.html`, atau klik kanan > *Open with* > pilih browser.

Cara ini cukup untuk melihat tampilan. Namun karena halaman dibuka lewat `file://`, sebagian browser dapat membatasi fitur tertentu. Bila ada yang tidak berfungsi, gunakan Opsi B.

#### Opsi B: Lewat local server (disarankan)

**B1. VS Code + Live Server**

1. Buka folder proyek di VS Code (*File* > *Open Folder*).
2. Buka tab *Extensions* (`Ctrl+Shift+X`), cari **Live Server** (Ritwick Dey), lalu klik *Install*.
3. Buka `index.html`, klik kanan di editor, pilih *Open with Live Server* (atau klik *Go Live* di pojok kanan bawah).
4. Browser terbuka otomatis di `http://127.0.0.1:5500`. Halaman akan reload sendiri setiap file disimpan.
5. Untuk berhenti, klik *Port: 5500* di pojok kanan bawah.

**B2. Python**

1. Buka terminal di folder proyek (di VS Code: *Terminal* > *New Terminal*).
2. Jalankan:
   ```bash
   python -m http.server 8000
   ```
   Jika perintah tidak dikenali, coba `py -m http.server 8000` (Windows) atau `python3 -m http.server 8000` (macOS/Linux).
3. Buka http://localhost:8000 di browser.
4. Tekan `Ctrl+C` di terminal untuk berhenti.

**B3. Node.js**

1. Pastikan Node.js terpasang: `node -v`.
2. Di folder proyek, jalankan:
   ```bash
   npx serve
   ```
3. Buka alamat yang tertera di terminal (biasanya http://localhost:3000).
4. Tekan `Ctrl+C` untuk berhenti.

> Jika port sudah dipakai, ganti angkanya (misalnya `8001`).