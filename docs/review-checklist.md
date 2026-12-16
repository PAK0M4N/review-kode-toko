# Checklist Standarisasi Coding

Keterangan: ✅ sesuai | ⚠️ sebagian | ❌ tidak sesuai | ➖ tidak relevan

| Kategori               | Item                                       | Sebelum | Sesudah |
| ---------------------- | ------------------------------------------ | :-----: | :-----: |
| Penamaan               | Variabel camelCase                         |   ❌    |   ✅    |
| Penamaan               | Konstanta UPPER_SNAKE_CASE                 |   ➖    |   ➖    |
| Penamaan               | Nama deskriptif (bukan `x`, `d`, `p`)      |   ❌    |   ✅    |
| Penamaan               | Boolean diawali `is`/`has`/`can`           |   ❌    |   ✅    |
| Penamaan               | Fungsi diawali kata kerja                  |   ❌    |   ✅    |
| Formatting             | Indentasi konsisten                        |   ❌    |   ✅    |
| Formatting             | Spasi setelah koma dan di sekitar operator |   ❌    |   ✅    |
| Formatting             | Formatter otomatis (Prettier)              |   ❌    |   ✅    |
| Komentar & Dokumentasi | Fungsi publik memiliki JSDoc               |   ❌    |   ✅    |
| Komentar & Dokumentasi | README tersedia dan informatif             |   ❌    |   ✅    |
| Komentar & Dokumentasi | Tidak ada dead code                        |   ✅    |   ✅    |
| Struktur               | Fungsi satu tanggung jawab dan ≤ 50 baris  |   ✅    |   ✅    |
| Struktur               | Tidak ada duplikasi kode                   |   ✅    |   ✅    |
| Struktur               | Tidak ada magic number/string              |   ✅    |   ✅    |
| Keamanan & Praktik     | Tidak ada hardcoded credential             |   ❌    |   ✅    |
| Keamanan & Praktik     | Tidak ada `console.log` debug tertinggal   |   ❌    |   ✅    |
| Keamanan & Praktik     | Validasi input memadai                     |   ❌    |   ⚠️    |
| Version Control        | Commit mengikuti Conventional Commits      |   ✅    |   ✅    |
| Version Control        | Commit atomik                              |   ✅    |   ✅    |
| Version Control        | Tidak ada file build/secret ter-commit     |   ✅    |   ✅    |

Catatan: validasi input baru berupa pengecekan kuantitas pada `calculateTotalPrice`. Validasi tipe data dapat ditambahkan pada pengembangan berikutnya.
