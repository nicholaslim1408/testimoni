# Slicing Halaman Realisasi Anggaran, Aset Daerah, dan Pajak PBB

Ketiga halaman detail dibuat sesuai desain dan memakai data contoh (mock) dari Figma. Patch ini diterapkan **di atas patch login** (`feat-auth-login.patch`) dan tidak memerlukan halaman Impor Data.

## Cara menerapkan

```bash
git checkout development && git pull
git checkout -b feat/halaman-detail          # atau lanjut di branch login kamu
git apply --check halaman-detail.patch
git apply halaman-detail.patch
pnpm install                                  # memasang Recharts (sudah disetujui)
composer run dev                              # lalu login dan buka ketiga menu
```

`composer ci:check` sudah lulus: format, lint, tsc, Pint, PHPStan, dan Pest 44 test.

## Isi patch

| Bagian | File |
|---|---|
| Dependensi | `package.json`, `pnpm-lock.yaml`: **recharts 3** |
| Token warna | `resources/css/app.css`: warna grafik (biru, hijau, kuning, merah, ungu, pink), `panel`, `danger-light` |
| Komponen bersama (baru) | `components/charts/bar-chart.tsx`, `donut-chart.tsx`; `components/dashboard/panel.tsx`, `data-table.tsx`, `komentar-button.tsx` |
| Komponen bersama (diubah) | `components/dashboard/stat-card.tsx`: footer persen + keterangan, nilai non-rupiah, isi kustom. `lib/format.ts`: `formatRupiah(..., { compact })` untuk sumbu grafik dan `formatShare()` untuk "24,7%" |
| Halaman | `pages/realisasi-anggaran/`, `pages/aset-daerah/`, `pages/pajak-pbb/`, masing-masing dengan `mock.ts` |
| Tipe | `types/realisasi-anggaran.ts`, `types/aset-daerah.ts`, `types/pajak-pbb.ts` |
| Ringkasan | Tombol Komentar dipindah ke komponen bersama. Tampilan tidak berubah. |

File bersama yang diubah (wajib disebut di PR): `app.css`, `components/`, `lib/format.ts`, `package.json`.

## Yang sudah jalan

**Realisasi Anggaran**
- 4 kartu dan 2 progress bar.
- Rincian Pendapatan dan Belanja: tabel + grafik batang capaian %.
- 2 donut komposisi. Saat di-hover, irisan lain memudar dan muncul tooltip, misalnya "● PAD 29,3%".
- Tabel Surplus/Defisit dan Pembiayaan.

**Aset Daerah**
- Kotak Tahun/Kategori/Organisasi dan Perubahan Nilai Aset.
- 4 kartu. Kartu ketiga sudah diperbaiki menjadi **"Pengurangan Aset"**.
- Donut KIB dengan tab urutan:
  - **KIB A–F**: urut A sampai F.
  - **Tertinggi / Terendah**: urut berdasarkan persen.
- Grafik Mutasi + Ringkasan komposisi.
- Daftar bar OPD dan tabel OPD + Total.
- Tabel OPD yang bisa dibuka-tutup. Baris pertama terbuka secara default, seperti di desain.

**Pajak PBB**
- 2 progress dan 4 kartu.
- Grafik 12 kapanewon. Saat di-hover, kapanewon lain memudar dan muncul tooltip.
- Ranking Kapanewon dan Kalurahan, masing-masing dengan:
  - **Cari:** nomor ranking tetap mengikuti urutan penuh.
  - **Urutan:** Tertinggi atau Terendah.
  - **Ekspor:** masih placeholder "segera hadir".
- Warna bar kalurahan **mengikuti ranking**: makin rendah capaiannya makin merah tua, makin tinggi makin terang.
- Tombol `>` membuka panel detail kalurahan:
  - Lencana **Terendah** hanya muncul untuk kalurahan dengan capaian paling rendah.
  - Tombol Kembali, dan Selanjutnya untuk pindah ke kalurahan berikutnya sesuai urutan yang dipakai.
- Daftar 88 kalurahan/kelurahan bisa di-scroll atau dicari.

Semua angka memakai format `format.ts` (koma desimal, satuan Jt/M/T), termasuk sumbu dan tooltip grafik.

## Penyesuaian dari desain (perlu diketahui)

1. **Nama kapanewon di grafik ditulis lengkap.** Saya tidak menemukan singkatan resmi untuk 12 kapanewon. UU 119/2024 tentang Kabupaten Kulon Progo dan Perda/Perbup Kulon Progo memakai nama lengkap. Dengan lebar 1440 px, nama lengkap muat tanpa dipotong. Kalau tim punya daftar singkatan resmi, cukup ganti label di `pages/pajak-pbb/index.tsx`.
2. **Angka mock dibuat saling cocok.** Saldo Akhir di Ringkasan komposisi kini Rp8,72 T, sama dengan kartu. Nilai KIB juga dihitung dari persennya. Karena itu batang Penyesuaian/Penambahan/Pengurangan di grafik Mutasi terlihat sangat pendek dibanding Saldo Awal/Akhir. Bentuk grafiknya tetap sesuai desain.
3. **Tulisan "Data per 27 November 2026"** di kanan atas ditambahkan seperti di Ringkasan, sesuai aturan bahwa setiap tampilan menunjukkan tanggal data.
4. **Baris anak di tabel OPD** (misalnya "Bidang Bina Marga") hanya contoh, karena isinya masih ditanyakan (lihat pertanyaan 16).
5. **Teks panel detail untuk kalurahan lain.** Kalurahan selain yang terendah menampilkan "Kapanewon …" di bawah namanya. Teksnya belum ada di desain.
