# refactor: rename functions, add JSDoc, and remove hardcoded password

## Ringkasan

Hasil self-review terhadap `user.js` dan `order.js` (lihat `docs/review-report.md`).

## Perubahan

- Mengganti nama `p`, `chk`, `d`, `getData`, dan `order_total` menjadi nama yang deskriptif
- Memindahkan password yang di-hardcode ke environment variable (`.env.example` ditambahkan)
- Menghapus `console.log` debug dan mengganti `var` dengan `const`
- Memformat kode dengan Prettier dan menambahkan JSDoc
- Menambahkan unit test (`npm test`)

## Verifikasi

- [x] `npm run lint` tanpa masalah
- [x] `npm run format:check` lulus
- [x] `npm test` (5 test lulus)

## Catatan

Password lama masih ada di riwayat commit `main`. Ganti password tersebut jika pernah dipakai sungguhan.
