# Spesifikasi Talent Pool

**Branch:** `feature/talent-page`
**Pemilik:** Tim Talent Pool (dua orang)
**Status:** rancangan untuk dievaluasi

## 1. Tujuan

Membuat direktori talent Night Login agar pengunjung dapat:

- menemukan talent berdasarkan nama, peran, divisi, atau skill;
- membaca ringkasan kemampuan dari card;
- membuka halaman profil lengkap;
- melihat project terpilih dan pengalaman yang relevan;
- menghubungi Night Login melalui jalur resmi.

## 2. Route

| URL | Fungsi |
| --- | --- |
| `/talent-pool` | Daftar dan filter talent |
| `/talent-pool/[slug]` | Profil lengkap satu talent |

Detail profil dibuat sebagai halaman penuh. Modal lama tidak menjadi pengalaman detail utama.

## 3. Halaman daftar `/talent-pool`

Pertahankan fungsi yang sudah baik:

- pencarian;
- filter skill;
- filter kategori skill;
- card responsive.

Perbaiki menjadi:

1. Hero singkat tentang Talent Pool.
2. Search dan filter yang rapi di mobile.
3. Informasi jumlah hasil, misalnya `12 talent ditemukan`.
4. Grid card.
5. Empty state dengan tombol `Reset Filter`.

Filter divisi dapat ditambahkan hanya jika data divisi tersedia pada seluruh anggota.

## 4. Isi `TalentCard`

| Elemen | Wajib | Catatan |
| --- | --- | --- |
| Foto | Ya | Rasio konsisten, fokus wajah jelas |
| Nama | Ya | Nama yang sudah disetujui untuk publik |
| Peran utama | Ya | Contoh `Frontend Developer` |
| Divisi | Ya | Salah satu dari enam divisi |
| Batch | Ya | Label singkat |
| Bio ringkas | Ya | Maksimal dua baris |
| Skill utama | Ya | Maksimal empat, sisanya `+N` |
| Badge certified | Opsional | Hanya jika kriterianya jelas dan benar |
| Tautan | Ya | `Lihat Profil` |

Card harus memakai `Link` ke `/talent-pool/[slug]`. Ikon email/GitHub/LinkedIn tidak perlu diletakkan di card karena membuat banyak target klik dan dapat mengganggu privasi. Tautan sosial ditempatkan di halaman detail.

## 5. Halaman detail `/talent-pool/[slug]`

Urutan konten:

1. `Kembali ke Talent Pool`.
2. Hero profil: foto, nama, peran, divisi, batch, certified (jika valid).
3. Bio lengkap.
4. Skill dan expertise yang dikelompokkan berdasarkan kategori.
5. Project terpilih.
6. Pengalaman organisasi yang relevan, jika ada.
7. Link profesional yang disetujui.
8. CTA `Hubungi Night Login`.

### Tombol halaman detail

| Tombol | Kondisi | Tujuan |
| --- | --- | --- |
| `Kembali ke Talent Pool` | Selalu | `/talent-pool` |
| `Lihat GitHub` | Jika tersedia dan disetujui | URL GitHub |
| `Lihat LinkedIn` | Jika tersedia dan disetujui | URL LinkedIn |
| `Lihat Portfolio` | Jika tersedia | URL portfolio |
| `Hubungi Night Login` | Selalu | Jalur request resmi, awalnya `/requests/login` |

Hindari tombol email langsung jika anggota tidak secara eksplisit menyetujui emailnya dipublikasikan.

## 6. Bagian yang tidak ditampilkan

Jangan tampilkan bagian berikut pada profil publik tahap pertama:

- nilai mata kuliah/Grades;
- nomor telepon pribadi;
- email pribadi tanpa persetujuan;
- alamat;
- availability atau tarif jika belum ada proses resmi untuk memperbaruinya;
- rating/endorsement palsu;
- project dan organisasi dummy.

Tab `Grades` pada modal lama sebaiknya dihapus, bukan dipindahkan ke halaman detail.

## 7. Bentuk data

```ts
export type SkillCategory =
  | "frontend"
  | "backend"
  | "mobile"
  | "ai-ml"
  | "game-dev"
  | "cybersecurity"
  | "devops"
  | "web3"
  | "design"
  | "other";

export type TalentSkill = {
  id: number;
  name: string;
  category: SkillCategory;
};

export type TalentMember = {
  id: number;
  slug: string;
  name: string;
  photo: string;
  role: string;
  division: "nadc" | "ncsc" | "ndsc" | "ngdc" | "nhci" | "nwdc";
  batch: string;
  shortBio: string;
  bio: string;
  skills: TalentSkill[];
  isCertified?: boolean;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  projectSlugs?: string[];
  organizations?: Array<{
    name: string;
    role: string;
    period: string;
  }>;
};
```

`projectSlugs` menghubungkan talent dengan detail project tanpa menyalin seluruh data project. Integrasi dapat dilakukan setelah kedua branch digabungkan. Sebelum itu, tampilkan project lokal talent hanya jika datanya nyata atau sembunyikan section-nya.

## 8. Struktur folder

```text
app/(public)/talent-pool/
├─ page.tsx
└─ [slug]/
   └─ page.tsx

src/modules/talent-pool/
├─ components/
│  ├─ TalentCard.tsx
│  ├─ TalentExplorer.tsx
│  ├─ TalentFilters.tsx
│  ├─ SkillChip.tsx
│  └─ TalentProjectList.tsx
├─ data/
│  └─ members.ts
├─ TalentPoolPage.tsx
├─ TalentDetailPage.tsx
└─ types.ts
```

Migrasi nama yang ada:

```text
Card.tsx        → TalentCard.tsx
Chips.tsx       → SkillChip.tsx (atau pertahankan sementara jika rename terlalu berisiko)
Modal.tsx       → dihapus setelah halaman detail selesai
TalentData.ts   → types.ts; data duplikatnya dihapus
members.ts      → satu-satunya sumber data talent
```

Jangan menghapus modal sebelum route detail dan seluruh link card bekerja agar perubahan mudah diperiksa.

## 9. Perbaikan data saat ini

- Tambahkan `slug` unik pada setiap anggota.
- Tambahkan `division` dan `shortBio`.
- Gabungkan data dari `TalentData.ts` dan `members.ts` agar tidak duplikat.
- Hapus `dummyProjects`, `dummyOrganizations`, dan `dummyGrades` dari pengalaman publik.
- Perbaiki URL `github.com/...` menjadi `https://github.com/...`.
- Ganti identitas contoh dengan data yang sudah mendapat persetujuan, atau tandai jelas sebagai contoh untuk development saja.

## 10. Urutan pengerjaan

1. Audit data anggota dan minta persetujuan publikasi.
2. Rapikan type dan satu sumber data.
3. Tambahkan slug, division, short bio, dan bio.
4. Ubah card menjadi link semantik.
5. Buat dynamic route dan halaman detail.
6. Pindahkan konten valid dari modal ke halaman detail.
7. Perbaiki filter, jumlah hasil, empty state, dan reset.
8. Hapus modal serta fallback dummy setelah penggantinya stabil.
9. Tambahkan metadata per profil.
10. Uji seluruh state dan jalankan quality checks.

## 11. Definition of Done

- Search dan seluruh filter bekerja.
- Reset filter dan empty state tersedia.
- Setiap card membuka URL profil yang benar.
- Halaman profil bisa dibuka langsung dan di-refresh.
- Slug tidak valid menghasilkan 404.
- Tidak ada data dummy yang muncul sebagai data nyata.
- Tidak ada nilai akademik atau kontak pribadi tanpa persetujuan.
- Seluruh URL eksternal valid dan aman.
- Layout rapi pada 390, 768, dan 1280 px.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, dan `pnpm build` lulus.
- PR ke `main` baru dibuat setelah seluruh checklist selesai.

## 12. Hal yang perlu dikonfirmasi mentor

- Daftar talent yang memang boleh dipublikasikan.
- Foto, nama, batch, divisi, bio, skill, dan link profesional yang disetujui.
- Arti dan kriteria badge `NL Certified`.
- Jalur kontak resmi: login/request form, email organisasi, atau kanal lain.
- Apakah organisasi dan project personal boleh ditampilkan.

## 13. Pembagian dua pengembang Talent Pool

Keduanya bekerja pada branch:

```powershell
git switch feature/talent-page
git pull origin feature/talent-page
```

Pembagian individual:

| Orang | Fokus | Panduan |
| --- | --- | --- |
| Talent 1 | Halaman daftar, card, search, filter, chips, dan empty state | [tasks/TALENT-1-DAFTAR.md](tasks/TALENT-1-DAFTAR.md) |
| Talent 2 | Type, data, helper, dynamic route, profil detail, dan pembersihan modal | [tasks/TALENT-2-PROFIL.md](tasks/TALENT-2-PROFIL.md) |

Talent 2 menyelesaikan kontrak data terlebih dahulu. Setelah commit kontrak data di-push, Talent 1 melakukan pull dan menyesuaikan halaman daftar. Setelah itu mereka tidak mengubah file milik satu sama lain.

Jangan mengubah file berikut tanpa persetujuan mentor karena digunakan oleh seluruh website:

```text
app/layout.tsx
app/(public)/layout.tsx
src/styles/globals.css
src/components/**
tailwind.config.ts
package.json
pnpm-lock.yaml
```

Pengembang Talent Pool tidak perlu mengubah `src/modules/projects/**`. Hubungan talent dengan project dapat diselesaikan setelah kedua fitur masuk ke `main`.

## 14. Checklist gabungan tim Talent Pool

### Tahap 1 — Siapkan konten dan data

- [ ] Konfirmasi anggota yang boleh dipublikasikan.
- [ ] Konfirmasi izin foto, bio, dan link profesional.
- [ ] Gabungkan type yang diperlukan ke `types.ts`.
- [ ] Jadikan `members.ts` satu-satunya sumber data.
- [ ] Tambahkan slug, division, short bio, dan bio.
- [ ] Perbaiki seluruh URL eksternal.

### Tahap 2 — Perbaiki halaman daftar

- [ ] Tambahkan hero dan pengantar.
- [ ] Ubah `Card.tsx` menjadi `TalentCard.tsx` bila aman.
- [ ] Ubah seluruh card menjadi `Link` ke profil detail.
- [ ] Rapikan responsive grid.
- [ ] Pertahankan search dan filter yang sudah bekerja.
- [ ] Tambahkan jumlah hasil, reset filter, dan empty state.

### Tahap 3 — Buat halaman profil

- [ ] Buat `app/(public)/talent-pool/[slug]/page.tsx`.
- [ ] Tampilkan bio, skill, project nyata, organisasi relevan, dan link profesional.
- [ ] Tambahkan tombol kembali dan CTA resmi.
- [ ] Tambahkan metadata berdasarkan anggota.
- [ ] Pastikan slug tidak dikenal menghasilkan 404.

### Tahap 4 — Bersihkan implementasi lama

- [ ] Pastikan seluruh fungsi detail sudah tersedia di halaman baru.
- [ ] Hapus modal lama setelah penggantinya stabil.
- [ ] Hapus fallback project, organisasi, dan nilai dummy.
- [ ] Hapus tab Grades dari pengalaman publik.
- [ ] Hapus data talent yang terduplikasi.

### Tahap 5 — Pengujian

- [ ] Uji 390 px, 768 px, dan 1280 px.
- [ ] Uji keyboard, search, filter, reset, detail route, refresh, dan 404.
- [ ] Pastikan data opsional tidak menghasilkan area kosong.
- [ ] Jalankan seluruh quality checks.

## 15. Commit dan Pull Request tim Talent Pool

Commit dibuat bertahap selama bekerja:

```text
refactor(talent): consolidate member data
feat(talent): add talent profile route
feat(talent): link cards to profile pages
feat(talent): add filter empty state
refactor(talent): remove legacy profile modal
```

Setelah satu commit selesai, push ke branch yang sama:

```powershell
git push origin feature/talent-page
```

> **Jangan membuat Pull Request hanya karena card atau halaman profil selesai.** Pull Request `feature/talent-page` → `main` dibuat hanya setelah seluruh checklist Talent Pool, Definition of Done, dan pengujian selesai.

Deskripsi PR minimal memuat:

- ringkasan halaman dan data yang diperbaiki;
- cara menguji search, filter, profil detail, dan 404;
- hasil `pnpm lint`, `pnpm typecheck`, `pnpm test`, dan `pnpm build`;
- screenshot daftar dan profil pada desktop serta mobile;
- konfirmasi bahwa data dummy dan data pribadi tidak muncul sebagai data publik.
