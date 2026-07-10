# SGHDZKRSTORE - Modern Fashion E-Commerce

**SGHDZKRSTORE** adalah platform e-commerce fesyen kontemporer yang mengusung filosofi *"Wear Simple, Live Bold"*. Proyek ini dibangun untuk memenuhi kriteria pengembangan antarmuka web modern yang mengutamakan responsivitas, performa, dan pengalaman pengguna (UX) yang mulus, sekaligus memenuhi semua standar bisnis dan dokumentasi yang disyaratkan.

---

## 1. Business Overview

### Nama Bisnis & Value Proposition
- **Nama Bisnis**: SGHDZKRSTORE
- **Deskripsi Singkat**: Toko pakaian dan aksesoris daring yang berfokus pada gaya busana minimalis, esensial, namun *bold* dan berkarakter.
- **Value Proposition**: Menyediakan pakaian berkualitas premium dengan desain yang *timeless* (tidak lekang oleh waktu). Memudahkan konsumen berbelanja secara cepat, aman, dan tanpa hambatan melalui platform berkinerja tinggi.

### Target Market & Segmentasi Pelanggan
- **Demografi**: Pria dan wanita berusia 18 - 35 tahun, mahasiswa, hingga pekerja profesional muda.
- **Geografi**: Berfokus di kota-kota besar di seluruh Indonesia.
- **Psikografi**: Individu yang menyukai gaya busana kasual, minimalis, peduli dengan kualitas bahan, dan *tech-savvy* (terbiasa berbelanja secara daring).

### Analisis Pasar & Kompetitor
- **Market Size**: Industri fashion e-commerce terus berkembang pesat pasca-pandemi, terutama untuk lini pakaian esensial harian.
- **Kompetitor Utama**: Brand lokal seperti Erigo, Roughneck, dan brand internasional *fast-fashion* (H&M, Uniqlo).
- **Keunggulan Kompetitif Kita (Unique Selling Point)**: Kurasi produk yang ketat (tidak *overwhelming*), navigasi website yang super mulus tanpa *loading* perpindahan halaman yang berat, dan fitur *Dark Mode* untuk kenyamanan berbelanja di malam hari.

### Strategi Manajemen Produk & Katalog
Katalog produk dibagi menjadi tiga pilar kategori utama yang mudah diakses:
1. **KAOS**: Pakaian atas harian.
2. **KAOS KAKI**: Pakaian pelengkap/aksesoris sekunder.
3. **SEPATU**: Alas kaki untuk gaya kasual.
Setiap produk disajikan dengan visual berkualitas tinggi dan deskripsi singkat padat, meminimalisir kebingungan pembeli.

### Model Bisnis & Revenue Stream
- **Model Bisnis**: B2C (Business to Consumer) - Penjualan langsung produk retail ke pengguna akhir.
- **Revenue Stream**: 
  1. Penjualan pakaian dan aksesoris.
  2. Rencana mendatang: *Bundling package* dan edisi terbatas (Capsule Collection).

### Strategi Harga, Promosi, dan Diskon
- **Pricing Strategy**: *Value-based pricing*, harga kelas menengah (Rp 120.000 - Rp 450.000) yang mencerminkan kualitas premium.
- **Promosi**: Gratis ongkos kirim (Estimasi Pengiriman: Gratis) yang secara psikologis terbukti meningkatkan *conversion rate*.

### Rencana SEO, Keamanan, & Pemeliharaan
- **SEO**: Penggunaan tag semantik HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`), meta tags yang deskriptif, dan hierarki *heading* yang benar untuk mempermudah indeksasi Google.
- **Keamanan**: Implementasi di sisi *frontend* (GitHub Pages) dan memastikan tidak ada kerentanan *Cross-Site Scripting* (XSS) pada form pencarian.

### Rencana Penggunaan Data Analytics
Untuk pengambilan keputusan berbasis data, platform ini ditanami simulasi **Google Analytics (gtag.js)**. Metrik utama yang akan dipantau meliputi:
1. **Bounce Rate**: Mengetahui apakah desain hero section menarik audiens.
2. **Conversion Rate**: Persentase pengunjung yang berhasil mencapai halaman *Checkout* dan sukses bertransaksi.
3. **User Flow**: Menelusuri alur navigasi dari Katalog -> Keranjang -> Pembayaran.

---

## 2. Technical Documentation & Deployment

Aplikasi ini dibangun murni di sisi **Frontend** (Static Site) agar dapat dengan mudah di-*deploy* ke **GitHub Pages** dengan keandalan tinggi dan tanpa biaya operasional *server*.

### Teknologi yang Digunakan
1. **HTML5 & Vanilla JavaScript**: Digunakan untuk logika bisnis seperti simulasi *add-to-cart*, kalkulasi harga, filter produk, dan *search engine* sederhana.
2. **Bootstrap 5 (CSS Framework)**: 
   - *Alasan penggunaan*: Bootstrap mempercepat proses pengembangan (*prototyping*) untuk mencapai **Responsive Design** secara instan. Penggunaan sistem *Grid* dan komponen siap pakai seperti *Offcanvas* (untuk keranjang) dan *Modal* memberikan pondasi UX yang solid sehingga kami dapat berfokus memoles estetika antarmuka.
3. **Custom CSS (style.css)**: Untuk memastikan *brand identity*, kami memodifikasi variabel dasar untuk warna (menggunakan skema *monochrome* & aksen *gold*), menambahkan tipografi khusus (*Playfair Display* & *Inter*), serta menanamkan fitur **Dark Mode**.
4. **localStorage API**: Berfungsi layaknya *database* sisi *client*, menyimpan status keranjang belanja, tema (Dark/Light), sehingga data tidak hilang saat halaman di-*refresh*.

### Alur Checkout & Simulasi Payment Gateway
Karena proyek ini mengutamakan kompatibilitas **GitHub Pages** (yang hanya mendukung file statis), sistem pembayaran dirancang murni menggunakan simulasi UI JavaScript (*Dummy Midtrans/Payment Gateway*).
- Ketika menekan tombol *checkout*, sistem memvalidasi keranjang belanja.
- Pengguna diberikan pilihan metode pembayaran interaktif: Kartu Kredit, Virtual Account, atau QRIS.
- Sistem akan merender form atau QR Code tiruan.
- Saat pesanan diselesaikan, keranjang belanja (localStorage) dikosongkan dan menampilkan pesan sukses.

### Struktur Direktori
```text
/
├── index.html       # Halaman utama (Katalog, Hero, Filter)
├── checkout.html    # Halaman proses pembayaran
├── README.md        # Dokumentasi Proyek
├── css/
│   └── style.css    # Gaya khusus dan implementasi Dark Theme
├── js/
│   ├── data.js      # Database produk simulasi (JSON-like Array)
│   └── main.js      # Logika interaktivitas DOM, Keranjang, dan Checkout
└── img/             # Aset visual produk dan logo
```

### Tautan Penting (Deliverables)
- **Repository GitHub**: [https://github.com/sugihdzikri18/SGHDZKRSTORE](https://github.com/sugihdzikri18/SGHDZKRSTORE)
- **Live Website (GitHub Pages)**: [https://sugihdzikri18.github.io/SGHDZKRSTORE/](https://sugihdzikri18.github.io/SGHDZKRSTORE/)

### Panduan Deployment (GitHub Pages)
1. Buat repository baru di GitHub.
2. Lakukan *push* seluruh isi *folder* ini ke dalam *branch* `main`.
3. Buka pengaturan repositori (Settings) -> Pages.
4. Pilih *branch* `main` sebagai sumber (source).
5. GitHub akan menghasilkan tautan (Live URL) otomatis untuk diakses publik.

---
*Dokumen ini dibuat untuk memenuhi kriteria penilaian final pengembangan antarmuka web, merepresentasikan sinergi antara perencanaan bisnis yang matang dan eksekusi teknis yang presisi.*
