# review-kode-toko

Tugas **Standarisasi Coding - Pertemuan 14: Review Proyek Kode** (self-review dan refactoring).

- Nama: Achmad Kevin Arisandi
- NIM: E41250212
- Dosen pengampu: Didit Rahmat Hartadi, S.Kom., M.T.

Proyek kecil (modul pengguna dan pesanan toko) yang sengaja dibuat dengan banyak pelanggaran standar coding,
lalu direview menggunakan checklist, ESLint, dan Prettier, kemudian direfaktor.

## Struktur Proyek

```text
review-kode-toko/
├── user.js               # modul pengguna dan perhitungan harga
├── order.js              # modul validasi pesanan
├── config.js             # konfigurasi dari environment variable
├── tests/                # unit test (node:test)
├── docs/
│   ├── review-report.md      # laporan review kode
│   ├── review-checklist.md   # checklist standarisasi coding (sebelum dan sesudah)
│   ├── before-eslint.txt     # hasil ESLint sebelum refactoring
│   ├── after-eslint.txt      # hasil ESLint sesudah refactoring
│   └── PULL_REQUEST.md       # deskripsi pull request
├── .eslintrc.json  .prettierrc  .editorconfig  .env.example
└── package.json
```

## Cara Menjalankan

Prasyarat: Node.js 20 atau lebih baru dan Git.

```bash
git clone https://github.com/<username>/review-kode-toko.git
cd review-kode-toko
npm install
cp .env.example .env        # isi DB_PASSWORD
npm run lint                # ESLint
npm run format:check        # Prettier
npm test                    # unit test
```

## Branch dan Alur Kerja

| Branch                     | Isi                                                           |
| -------------------------- | ------------------------------------------------------------- |
| `main`                     | Kode awal **sebelum** review (bermasalah)                     |
| `refactor/naming-and-docs` | Kode **sesudah** refactoring, tes, dan dokumentasi (untuk PR) |

Commit mengikuti [Conventional Commits](https://www.conventionalcommits.org) (`feat`, `refactor`, `fix`, `style`, `docs`, `test`, `chore`).

## Ringkasan Hasil Review

| Pemeriksaan     | Sebelum                        | Sesudah   |
| --------------- | ------------------------------ | --------- |
| ESLint          | 9 masalah (7 error, 2 warning) | 0 masalah |
| Prettier        | Gagal pada 2 file              | Lulus     |
| Temuan Critical | 1 (password hardcoded)         | 0         |
| Unit test       | Tidak ada                      | 5 lulus   |

Detail lengkap ada di [`docs/review-report.md`](docs/review-report.md).
