# Security Spec — Portofolio Pendidikan Matematika (Owner-Only Edit)

## 1. Data Invariants
1. Hanya dokumen `portfolios/main` yang diizinkan ada; seluruh path lain ditolak secara default (`default-deny`).
2. Pembacaan dokumen tunggal (`get`) pada `portfolios/main` bersifat publik agar pengunjung dapat melihat portofolio terbaru pemilik. Operasi `list` ditutup (`allow list: if false`) untuk mencegah scraping koleksi.
3. Seluruh operasi tulis (`create`, `update`, `delete`) **hanya** diizinkan bagi pengguna yang login Google dengan:
   - `request.auth != null`
   - `request.auth.token.email == 'nur.whyni78@gmail.com'`
   - `request.auth.token.email_verified == true`
4. `ownerEmail` wajib bernilai `'nur.whyni78@gmail.com'` dan tidak dapat diubah (`immutable`). `createdAt` tidak dapat diubah setelah pembuatan.
5. `updatedByUid` wajib sama dengan `request.auth.uid`.
6. `createdAt` (saat `create`) dan `updatedAt` (saat `create` & `update`) wajib sama dengan `request.time`.
7. Seluruh key wajib cocok persis dengan whitelist (tidak ada ghost/shadow fields).
8. Setiap string dan array memiliki batas ukuran tegas (mencegah resource poisoning / Denial of Wallet).

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Write:** Pengunjung anonim mencoba `update` `portfolios/main`.
2. **Other Google Account:** Akun Google terverifikasi `budi@gmail.com` mencoba `update` `portfolios/main`.
3. **Unverified Owner Email Spoof:** Token dengan `email: 'nur.whyni78@gmail.com'` namun `email_verified: false`.
4. **Ghost / Shadow Field:** Pemilik mengirim field tambahan `isAdmin: true`.
5. **Owner Email Hijack:** Mencoba mengubah `ownerEmail` menjadi `attacker@gmail.com`.
6. **UID Spoofing:** Mengirim `updatedByUid` berbeda dari `request.auth.uid`.
7. **Client Timestamp Forgery:** Mengirim `updatedAt` berupa string/waktu palsu selain `request.time`.
8. **Immutable `createdAt` Overwrite:** Mengubah `createdAt` pada saat `update`.
9. **Wrong Document ID Poisoning:** Menulis ke `portfolios/other_id` atau ID 200 karakter.
10. **Collection Listing / Scraping:** Menjalankan `list` pada koleksi `portfolios`.
11. **Oversized Array / String:** Mengirim `experiences` > 100 item atau `customAiNote` > 4000 karakter.
12. **Type Poisoning:** Mengirim `profile` sebagai string atau `schemaVersion` sebagai boolean.

## 3. Verification Note
Seluruh aturan diuji dengan `@firebase/eslint-plugin-security-rules` serta audit manual Red Team terhadap 12 skenario di atas sebelum disalin ke `firestore.rules` dan di-deploy lewat RPC `DeployRules`.
