# Prediksi SAS Genap Matematika Tingkat Lanjut Kelas XII SMA/MA

Pendamping Akademik | Paket sumber GitHub Pages dan Blogger | disusun Desember 2026.

## 1. Materi dan komposisi

**Ini adalah Matematika Tingkat Lanjut (jalur pendalaman MIPA), BUKAN Matematika Umum.** Ruang lingkup semester genap: Bab 3 Integral (500 butir) serta Bab 4 Analisis Data dan Peluang (500 butir). Turunan yang diperlukan dipakai sebagai konsep prasyarat, bukan bab ujian tersendiri.

Bank terdiri dari **1.000 soal orisinal**, yaitu **800 pilihan ganda dengan lima opsi** dan **200 isian singkat**. Terdapat **157 soal bergambar** berformat **JPG** (foto kontekstual + data matematika yang harus diperhatikan); tidak ada ilustrasi SVG sebagai gambar soal.

| Level | PG | Isian | Bergambar | Jumlah |
|---|---:|---:|---:|---:|
| C2 Memahami | 120 | 30 | 22 | 150 |
| C3 Mengaplikasi | 200 | 50 | 35 | 250 |
| C4 Menganalisis | 240 | 60 | 50 | 300 |
| C5 Mengevaluasi | 240 | 60 | 50 | 300 |
| TOTAL | 800 | 200 | 157 | 1.000 |

**Catatan pedagogis:** Label Bloom adalah sasaran desain; sebagian butir komputasi membutuhkan telaah ahli agar klasifikasi C2–C5 sungguh valid. Semua soal adalah soal prediksi yang disusun secara parameterik, bukan hasil menyalin naskah ujian sekolah atau soal pemerintah.

## 2. Penggunaan satu halaman Blogger dengan soal yang disimpan di GitHub

1. Buat repositori di GitHub, contoh: `asyiknyabelajar/sas-genap-mat-lanjut-xii`.
2. Ekstrak seluruh ZIP, lalu unggah `index.html`, `bank-soal.json`, folder `assets/`, dan folder `images/` ke **root** repository. Jangan mengunggah ZIP saja.
3. Buka **Settings → Pages → Deploy from a branch → main → /(root)**, lalu simpan.
4. Jika repositori sesuai contoh, alamat yang akan terbentuk adalah `https://asyiknyabelajar.github.io/sas-genap-mat-lanjut-xii/`. Alamat itu **baru bisa diakses sesudah Anda melakukan publikasi**; belum diklaim aktif oleh penyusun.
5. Pada Blogger, buka **Halaman → Halaman Baru → Tampilan HTML**, tempel seluruh isi `BLOGGER-SATU-HALAMAN.html`.
6. **Periksa dan ganti dua URL** `https://asyiknyabelajar.github.io/sas-genap-mat-lanjut-xii/` jika nama repositori Anda berbeda. Terbitkan halaman Blogger.
7. Halaman Blogger sudah mengandung navigasi kembali ke: https://pendampingakademik.blogspot.com/p/kelas-xii-smama_0425439021.html.

## 3. Mekanisme latihan, pengacakan, dan nilai

- Format standar: 35 soal PG + 5 isian, durasi 90 menit, 40 butir × 2,5 poin = maksimum 100.
- Format alternatif: 20 PG + 5 isian/60 menit; 40 PG + 10 isian/120 menit; 50 PG/90 menit.
- Pilihan soal diacak dari 800 PG dan 200 isian pada setiap sesi; distribusi level C2/C3/C4/C5 mengikuti rasio 15/25/30/30 (pembulatan terdekat).
- Dapat difilter berdasarkan Bab 3 atau Bab 4 dan level Bloom tunggal. Pilihan nomor dan jawaban dapat ditinjau ulang sebelum final.
- Jawaban isian numerik menerima: `1/4`, `0,25`, atau `0.25`; perhitungan memakai toleransi presisi untuk nilai probabilitas normal.
- Progres sesi disimpan di **localStorage peramban** selama fitur penyimpanan perangkat diizinkan; tidak memakai server dan tidak meminta identitas pribadi.
- Jawaban benar 1, salah/kosong 0; nilai akhir = benar/total × 100. Kunci dan pembahasan ditampilkan setelah kumpulkan, atau saat waktu berakhir.
- Tombol cetak hasil disediakan. Aplikasi tidak mengirim identitas atau jawaban ke database.

## 4. Bentuk berkas

- `index.html`: aplikasi tryout GitHub Pages.
- `assets/style.css`: desain responsif, hijau-emas Pendamping Akademik.
- `assets/app.js`: timer, acak level, pemilihan soal, penilaian otomatis, dan pembahasan.
- `bank-soal.json`: 1.000 soal lengkap untuk aplikasi.
- `bank-soal.csv`: ekspor untuk audit menggunakan Excel (UTF-8 BOM; pemisah titik koma).
- `statistik.json`: rekap terverifikasi.
- `images/*.jpg`: 157 berkas soal bergambar dengan data kuantitatif. Foto hasil generasi orisinal; grafis matematika berupa raster dalam JPG.
- `BLOGGER-SATU-HALAMAN.html`: kode HTML yang ditempel ke satu halaman Blogger.

## 5. Telaah sumber tiga tahun terakhir dan batas penggunaan

- 2023/2024 — contoh SAS Matematika Tingkat Lanjut Fase F: https://id.scribd.com/document/752285927/Sas-Mat-Tingkat-Lanjut-Fase-f-Genap-2023-2024
- 2024/2025 — kisi-kisi SAS matematika lanjut: https://id.scribd.com/document/887766791/Kisi-kisi-Soal-SAS-Matematika-Lanjut-2425
- 2025/2026 — kisi-kisi SAS matematika lanjut XII genap: https://id.scribd.com/document/1065308100/Kisi-kisi-Usas-Mtk-Lanjut-Xii-Genap
- 2025/2026 — naskah ujian sekolah contoh: https://id.scribd.com/document/1065308481/Soal-Usas-Matematika-Lanjut-Xii-Genap
- CP pemerintah 046/H/KR/2025 dan Panduan Mata Pelajaran Matematika Fase A–F: https://repositori.kemendikdasmen.go.id/33608/
- Contoh kebijakan sekolah yang mengatur jumlah soal sesuai mata pelajaran, tidak menyeragamkan secara nasional: https://smanegeri1pleret.sch.id/wp-content/uploads/2024/10/KSP-SMAN-1-PLERET-KUMER-TP-24_25-1.pdf

**Sumber historis digunakan untuk membaca pola materi dan bentuk soal, bukan menyalin soal berhak cipta.** Akses penuh terhadap sebagian dokumen pihak ketiga mungkin memerlukan akun; paket tidak mengklaim telah memperoleh seluruh naskah asli tahun tersebut. Penetapan 35 PG + 5 isian dan 90 menit adalah konfigurasi belajar berdasarkan salah satu contoh sekolah, bukan kewajiban nasional. Kurikulum Merdeka tidak menetapkan satu jumlah/durasi SAS yang seragam untuk seluruh sekolah.

## 6. Keamanan dan validasi

- Seluruh jawaban telah dibuat dengan perhitungan matematis eksak (pecahan) atau angka normal dibulatkan empat desimal dan melalui audit otomatis kesesuaian kunci, opsi dan jumlah.
- Pemilihan taksonomi dan akurasi pemahaman kontekstual tetap harus melalui telaah guru sebelum digunakan sebagai asesmen resmi.
- Jika gambar gagal dimuat, data matematika tersedia juga dalam teks alternatif/figcaption aplikasi agar siswa tetap dapat menjawab.
- Jangan menggunakan foto sekolah atau siswa tanpa izin. Gambar dalam paket berupa konten generasi orisinal dan anotasi raster.
