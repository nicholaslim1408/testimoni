# Login 4 Peran, Perbaikan Keamanan, dan Homepage per Peran

Paket perubahan untuk repo `dinas-Keuangan` (basis: branch `development`).
Branch yang disarankan: **`feat/auth-scope`** (sesuai tabel modul di README).

## Isi paket

| Isi | Kegunaan |
|---|---|
| `feat-auth-login.patch` | Semua perubahan dalam satu patch. Cara termudah untuk menerapkannya. |
| `files/` | Salinan file baru/berubah dengan struktur folder repo (untuk dilihat satu per satu). |
| `deleted.txt` | File yang dihapus. |
| `preview/` | Screenshot hasil di browser (1440 px). |

## Cara menerapkan

```bash
git checkout development && git pull
git checkout -b feat/auth-scope
git apply --check path/ke/feat-auth-login.patch   # cek dulu, tidak mengubah apa pun
git apply path/ke/feat-auth-login.patch
php artisan migrate
php artisan db:seed        # akun demo, hanya di luar production
composer ci:check
```

Akun demo (kata sandi `password`, **tidak dibuat di production**):

| Peran di dropdown | Username |
|---|---|
| Admin | `admin` |
| Pimpinan | `pimpinan` |
| Wilayah / OPD | `wilayah` |
| Publik | tanpa akun, langsung masuk |

## Yang berubah

### 1. Login sesuai desain
- Tanpa kartu. Judul 34/51 bold, subjudul 14/21, label 14/21 medium dengan `*` merah.
- Field 40 px memakai Lato 16/24. Tombol `#0040C1` memakai Inter Medium 16/24.
- Ikon mata ada di kiri, kata sandi tampil sebagai titik.
- Toast "Terjadi Kesalahan" muncul di kanan bawah dan punya tombol X.
- **Font Inter & Lato** dimuat dari fonts.bunny.net lewat link yang sama dengan Plus Jakarta Sans di `app.blade.php`. **Tidak ada dependensi npm/composer baru.**
- Warna baru dijadikan token di `app.css`, tanpa hex di komponen: `brand`, `brand-hover`, `label`, `subtle`, `placeholder`, `danger-tint`.

### 2. Dropdown 4 peran
- **Admin, Pimpinan, Wilayah / OPD**: wajib username + kata sandi. Server mengecek peran, username, kata sandi, dan status aktif **sekaligus**. Kata sandi benar dengan peran yang salah tetap ditolak.
- **Publik**: kolom username & kata sandi disembunyikan dan diganti keterangan singkat. Tombol Masuk langsung membuka `/publik`.
  - Tidak ada sesi dan tidak ada data yang dikirim ke endpoint login.
  - Server menolak `publik` sebagai peran login.
- Halaman `/publik` masih placeholder, karena jalur publik ditunda Kominfo untuk Tahap 1. Halaman ini sudah memakai batas 60 request/menit per IP (fixed window, lalu 429).

### 3. Celah keamanan yang ditutup
| Sebelumnya | Sekarang |
|---|---|
| Tamu tanpa login otomatis dianggap **Pimpinan** (`use-role.ts`) | Tidak ada peran default. Tamu = `null`. |
| Semua halaman bisa dibuka tanpa login | Semua halaman internal wajib login (`auth`). Tamu diarahkan ke `/login`. |
| Peran bisa diganti dari URL `?as=admin` | Override dihapus. Peran hanya berasal dari sesi server. |
| Halaman impor terbuka untuk semua | Middleware `role:admin,wilayah`. Pimpinan mendapat **403**. |
| Login dummy (email apa pun + "password") | Login asli: `Auth::attempt` + `session()->regenerate()` + logout yang menghapus sesi. |
| — | Maksimal 5 percobaan gagal per username+IP, lalu dikunci 60 detik. |
| — | Akun yang dinonaktifkan Admin langsung keluar pada request berikutnya. |
| — | Pesan gagal selalu sama ("Username atau kata sandi Anda salah. Coba lagi!"), tidak membocorkan field mana yang salah. |
| — | Username hanya menerima huruf, angka, `.` `_` `-` (maks. 50). Teks berisi `<script>`, `' OR '1'='1`, atau `../` ditolak sebelum menyentuh database. Semua teks dirender React sebagai teks biasa, bukan HTML. |
| — | Props Inertia hanya berisi `id, name, username, role, canUpload`, tanpa email atau hash kata sandi. |

### 4. Homepage berbeda untuk yang bisa dan tidak bisa unggah
- **Homepage 1** (Admin BKAD, Wilayah/OPD): ada strip "Jenis: Unggah Excel · Jenis Data · Kategori · Organisasi".
- **Homepage 2** (Pimpinan): sama, tetapi tanpa strip unggah.
- Penentunya `canUpload` dari server (`Role::canUpload()`), bukan pengecekan nama peran di frontend.
- Baris tambahan "Pajak Daerah / Sisa Piutang PBB" dihapus karena tidak ada di desain.
- Header: semua peran mendapat tombol lonceng seperti di desain. Tombol "Kelola Data" khusus Admin dihapus karena unggah sudah lewat strip.

## Perlu diketahui tim (file bersama yang diubah)

Sesuai `AGENTS.md`, tulis ini di deskripsi PR:
- `routes/web.php`: grup `auth`, `role`, `throttle:publik`; route `logout`, `publik`.
- `resources/css/app.css`: token warna dan font baru.
- `resources/js/components/app-header.tsx`: lonceng untuk semua peran + tombol Keluar.
- `resources/js/components/password-input.tsx` dan `components/feedback/error-toast.tsx`: baru.
- `resources/js/layouts/auth-layout.tsx`: dihapus (tidak dipakai lagi).
- `resources/js/hooks/use-role.ts`: `useRole()` sekarang bisa `null`, override `?as=` dihapus, ditambah `useAuthUser()` dan `useCanUpload()`.

## Hal yang belum ada di desain (perlu dikonfirmasi desainer)

1. **Tombol Keluar.** Desain belum punya tempat untuk logout, padahal setiap akun wajib bisa keluar (terutama di komputer kantor bersama). Sementara ini berupa ikon kecil di sebelah lonceng (desktop) dan item "Keluar" di menu mobile.
2. **Teks Publik.** Teks keterangan saat Publik dipilih belum ada di desain.
3. **Placeholder field.** Placeholder memakai "Masukkan username" / "Masukkan kata sandi", karena contoh di Figma (fatimah@badr.co.id) adalah data contoh, bukan teks petunjuk.

## Catatan teknis

- Route impor tetap `/admin/impor` supaya tidak bentrok dengan branch `feat/impor`. Karena Wilayah/OPD juga boleh unggah, sebaiknya pemilik modul impor mengganti path-nya menjadi `/impor`.
- Pembatasan data per wilayah (scope prefiks kode) belum dibuat karena tabel `units` dan datanya belum ada. Sekarang yang dicek baru **peran**. Saat modul impor menambahkan `units`, tambahkan `users.unit_id` dan terapkan scope di setiap Service.
- Migration baru menambah `username`, `role`, `is_active` dan membuat `email` nullable. Migration lama tidak diubah. Kode tidak memakai fitur khusus PostgreSQL, jadi tetap aman kalau nanti database diganti.

## Hasil pengecekan

`composer ci:check` lulus:
- `vp check`: format + lint
- `tsc`
- Pint
- PHPStan level 7: 0 error
- **Pest 44 test / 305 assertion**

Pengecekan di browser (Playwright):
- Login ketiga peran berhasil.
- Peran yang salah ditolak.
- Teks `<img onerror>` tidak dirender.
- Publik masuk ke `/publik`.
- Admin & Wilayah bisa membuka impor; Pimpinan mendapat 403.
- Setelah logout, membuka `/ringkasan` kembali ke `/login`.
