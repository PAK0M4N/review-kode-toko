# Laporan Review Kode

Self-review proyek `review-kode-toko` | Achmad Kevin Arisandi (E41250212) | Standarisasi Coding

## 1. Informasi Proyek

| Item          | Keterangan                                                      |
| ------------- | --------------------------------------------------------------- |
| Nama proyek   | review-kode-toko                                                |
| Repository    | https://github.com/<username>/review-kode-toko                  |
| Bahasa        | JavaScript (Node.js)                                            |
| File direview | `user.js` (4 baris) dan `order.js` (2 baris) pada branch `main` |

## 2. Metodologi

1. **Review otomatis:** ESLint 8.57 (`eslint:recommended`, `camelcase`, `no-console`, `max-lines-per-function` 50, `no-unused-vars`) dan Prettier 3.3 (`npm run lint`, `npm run format:check`). Hasil: [`before-eslint.txt`](before-eslint.txt).
2. **Review manual:** checklist standarisasi coding pada [`review-checklist.md`](review-checklist.md) (penamaan, formatting, dokumentasi, struktur, keamanan, version control).
3. **Kategorisasi:** Critical, Major, Minor, Nitpick.

## 3. Ringkasan Temuan

| No  | File                  | Baris | Kategori    | Deskripsi                                                         | Severity |
| --- | --------------------- | ----- | ----------- | ----------------------------------------------------------------- | -------- |
| 1   | `user.js`             | 3     | Keamanan    | `PASSWORD = "admin123"` ditulis langsung di kode                  | Critical |
| 2   | `user.js`             | 2     | Naming      | Fungsi `p` dan parameter `a`, `b`, `x` tidak deskriptif           | Major    |
| 3   | `order.js`            | 2     | Naming      | Fungsi `chk` dan parameter `o` tidak deskriptif                   | Major    |
| 4   | `user.js`             | 3-4   | Naming      | Variabel `d` dan fungsi `getData` tidak menjelaskan isi data      | Minor    |
| 5   | `order.js`            | 2     | Naming      | `order_total` tidak mengikuti camelCase (3 kali muncul di ESLint) | Minor    |
| 6   | `user.js`, `order.js` | 2     | Praktik     | `console.log` debug tertinggal                                    | Minor    |
| 7   | `user.js`, `order.js` | 2-4   | Formatting  | Seluruh fungsi ditulis dalam satu baris tanpa spasi               | Minor    |
| 8   | `user.js`, `order.js` | semua | Dokumentasi | Tidak ada JSDoc pada fungsi                                       | Minor    |
| 9   | `user.js`, `order.js` | semua | Praktik     | Memakai `var`; sebaiknya `const` atau `let`                       | Minor    |

Total 9 temuan: 1 Critical, 2 Major, 6 Minor.

## 4. Analisis

**Critical.** Password yang di-hardcode akan ikut tersimpan di riwayat Git. Siapa pun yang dapat membaca repository
dapat melihatnya, dan menghapusnya pada commit berikutnya tidak menghilangkannya dari riwayat.

**Dampak terhadap maintainability dan readability.** Nama `p`, `a`, `b`, `chk`, dan `o` memaksa pembaca membaca isi fungsi
untuk memahami tujuannya. Kode yang ditulis dalam satu baris menyulitkan pembacaan dan membuat perubahan sulit dilihat pada
diff. `console.log` yang tertinggal mencetak data ke log produksi, dan tidak adanya dokumentasi membuat kontrak fungsi
(misalnya perilaku saat kuantitas tidak valid) tidak jelas.

## 5. Rekomendasi Perbaikan

| Temuan | Rekomendasi                                                                                                                                                                          |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1      | Pindahkan ke environment variable (`process.env.DB_PASSWORD`), simpan contoh di `.env.example`, tambahkan `.env` ke `.gitignore`, dan ganti password yang sudah terlanjur ter-commit |
| 2, 3   | Ganti nama menjadi `calculateTotalPrice(quantity, unitPrice)` dan `isOrderValid(order)`                                                                                              |
| 4, 5   | Ganti menjadi `registeredUsers`, `getRegisteredUsers`, dan `orderTotal`                                                                                                              |
| 6      | Hapus `console.log`; gunakan logger jika memang perlu                                                                                                                                |
| 7      | Jalankan Prettier dan aktifkan format otomatis di editor                                                                                                                             |
| 8      | Tambahkan JSDoc pada fungsi publik                                                                                                                                                   |
| 9      | Gunakan `const` dan `let`                                                                                                                                                            |

Contoh komentar review pada Pull Request:

> Nama fungsi `p` kurang deskriptif. Saran: ganti menjadi `calculateTotalPrice` agar tujuan fungsi langsung terbaca.
> Parameter `a` dan `b` juga dapat diperjelas menjadi `quantity` dan `unitPrice`. (Major)

## 6. Refactoring yang Dilakukan

Seluruh perubahan ada pada branch `refactor/naming-and-docs`, dibagi menjadi commit atomik:

| Commit                                                                     | Tujuan                            |
| -------------------------------------------------------------------------- | --------------------------------- |
| `refactor: rename p to calculateTotalPrice and clarify parameters`         | Temuan 2, 6, 9 pada `user.js`     |
| `refactor: rename chk to isOrderValid and use camelCase`                   | Temuan 3, 5, 6, 9 pada `order.js` |
| `refactor: rename d and getData to registeredUsers and getRegisteredUsers` | Temuan 4                          |
| `fix: move hardcoded password to environment variable`                     | Temuan 1                          |
| `style: format code with prettier`                                         | Temuan 7                          |
| `refactor: export public functions`                                        | Agar fungsi dapat diuji           |
| `docs: add JSDoc to public functions`                                      | Temuan 8                          |
| `test: add unit tests for user and order modules`                          | Verifikasi hasil refactoring      |

Contoh sebelum dan sesudah:

```js
// Sebelum
function p(a, b) {
  if (a > 0) {
    var x = a * b;
    console.log(x);
    return x;
  } else {
    return 0;
  }
}

// Sesudah
function calculateTotalPrice(quantity, unitPrice) {
  if (quantity <= 0) {
    return 0;
  }
  return quantity * unitPrice;
}
```

**Alasan:** nama menjelaskan tujuan, kondisi tidak valid ditangani lebih awal (guard clause), `console.log` dihapus, dan
format satu pernyataan per baris memudahkan pembacaan.

## 7. Kesimpulan & Pembelajaran

Setelah refactoring, ESLint tidak menemukan masalah (sebelumnya 9), Prettier lulus, dan 5 unit test berhasil
(lihat [`after-eslint.txt`](after-eslint.txt)). Linter dapat mendeteksi variabel tidak terpakai dan gaya penulisan, tetapi
password yang di-hardcode hanya terlihat melalui review manual, sehingga kombinasi otomatis dan manual diperlukan.
Pembelajaran lainnya: pisahkan temuan berdasarkan severity, tulis feedback yang spesifik dan konstruktif, serta buat commit
kecil agar mudah ditinjau.
