# Tugas Talent 1 — Daftar, Card, dan Filter

**Branch:** `feature/talent-page`
**Pasangan:** Talent 2 — Data & Profil

## Wajib dibaca

1. [../STANDAR-BERSAMA.md](../STANDAR-BERSAMA.md)
2. [../KOORDINASI-BRANCH.md](../KOORDINASI-BRANCH.md)
3. [../TALENT-POOL.md](../TALENT-POOL.md), terutama halaman daftar dan isi card

> Sebelum mulai bekerja setiap hari dan sebelum berpindah tahap, cek kembali dokumen pada `docs/feature-development/`. Jangan hanya mengandalkan pesan WhatsApp karena aturan file, privasi data, dan checklist terbaru tersimpan di branch ini.

## Kapan mulai

Mulai setelah Talent 2 mengabarkan bahwa `types.ts` dan `data/members.ts` sudah di-push. Lakukan pull sebelum menyesuaikan halaman daftar.

## File milik Talent 1

Hanya Talent 1 yang mengubah:

```text
app/(public)/talent-pool/page.tsx
src/modules/talent-pool/TalentPoolPage.tsx
src/modules/talent-pool/components/TalentCard.tsx
src/modules/talent-pool/components/TalentExplorer.tsx
src/modules/talent-pool/components/TalentFilters.tsx
src/modules/talent-pool/components/SkillChip.tsx
```

File lama berikut juga menjadi milik Talent 1 selama proses rename/migrasi:

```text
src/modules/talent-pool/components/Card.tsx
src/modules/talent-pool/components/Chips.tsx
```

## Dilarang diubah

```text
src/modules/talent-pool/types.ts
src/modules/talent-pool/data/members.ts
src/modules/talent-pool/data/TalentData.ts
src/modules/talent-pool/TalentDetailPage.tsx
src/modules/talent-pool/components/Modal.tsx
src/modules/talent-pool/components/TalentProjectList.tsx
app/(public)/talent-pool/[slug]/**
public/assets/images/photos/**
```

Jika data atau type kurang, minta Talent 2 memperbaruinya.

## Checklist

- [ ] Membuat hero dan pengantar Talent Pool.
- [ ] Mengubah card menjadi `TalentCard` yang semantik.
- [ ] Menampilkan foto, nama, role, divisi, batch, short bio, skill utama, dan badge valid.
- [ ] Membuat seluruh card sebagai `Link` ke `/talent-pool/[slug]`.
- [ ] Mempertahankan dan merapikan search/filter.
- [ ] Membuat jumlah hasil, reset filter, dan empty state.
- [ ] Membatasi jumlah skill pada card agar tinggi konsisten.
- [ ] Menghapus pemanggilan modal dari `TalentPoolPage` hanya setelah Talent 2 menyatakan profil detail siap.
- [ ] Menguji keyboard dan ukuran 390, 768, serta 1280 px.

## Commit yang disarankan

```text
feat(talent): improve talent listing and cards
feat(talent): add filter result and empty states
refactor(talent): link cards to profile pages
refactor(talent): remove modal usage from listing
```

Selesai berarti seluruh checklist milik Talent 1 terpenuhi dan perubahan sudah di-push. Jangan menghapus `Modal.tsx`; file tersebut milik Talent 2.
