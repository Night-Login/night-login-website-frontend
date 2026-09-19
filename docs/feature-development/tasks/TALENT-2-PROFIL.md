# Tugas Talent 2 — Data dan Halaman Profil

**Branch:** `feature/talent-page`
**Pasangan:** Talent 1 — Daftar

## Wajib dibaca

1. [../STANDAR-BERSAMA.md](../STANDAR-BERSAMA.md)
2. [../KOORDINASI-BRANCH.md](../KOORDINASI-BRANCH.md)
3. [../TALENT-POOL.md](../TALENT-POOL.md), terutama bentuk data, privasi, dan halaman detail

> Sebelum mulai bekerja setiap hari dan sebelum berpindah tahap, cek kembali dokumen pada `docs/feature-development/`. Jangan hanya mengandalkan pesan WhatsApp karena aturan file, privasi data, dan checklist terbaru tersimpan di branch ini.

## Tugas pertama sebelum pasangan mulai

Satukan type dan data awal ke:

```text
src/modules/talent-pool/types.ts
src/modules/talent-pool/data/members.ts
```

Kontrak minimal mempunyai slug, nama, foto, role, division, batch, short bio, bio, dan skills. Push kontrak tersebut, lalu beri tahu Talent 1 agar melakukan pull.

## File milik Talent 2

Hanya Talent 2 yang mengubah:

```text
src/modules/talent-pool/types.ts
src/modules/talent-pool/data/members.ts
src/modules/talent-pool/data/TalentData.ts
src/modules/talent-pool/TalentDetailPage.tsx
src/modules/talent-pool/components/TalentProjectList.tsx
src/modules/talent-pool/components/Modal.tsx
app/(public)/talent-pool/[slug]/page.tsx
app/(public)/talent-pool/[slug]/not-found.tsx   # jika diperlukan
public/assets/images/photos/**
```

Talent 2 bertanggung jawab menghapus `TalentData.ts` dan `Modal.tsx` setelah semua import telah dilepas oleh Talent 1.

## Dilarang diubah

```text
app/(public)/talent-pool/page.tsx
src/modules/talent-pool/TalentPoolPage.tsx
src/modules/talent-pool/components/Card.tsx
src/modules/talent-pool/components/Chips.tsx
src/modules/talent-pool/components/TalentCard.tsx
src/modules/talent-pool/components/TalentExplorer.tsx
src/modules/talent-pool/components/TalentFilters.tsx
src/modules/talent-pool/components/SkillChip.tsx
```

Jika halaman daftar perlu disesuaikan, minta Talent 1 yang mengubah.

## Checklist

- [ ] Mengonfirmasi data dan izin publikasi setiap talent.
- [ ] Menggabungkan type/data yang terduplikasi.
- [ ] Membuat slug unik dan helper `getMemberBySlug`.
- [ ] Memperbaiki seluruh URL eksternal.
- [ ] Membuat `generateStaticParams` jika memakai data statis.
- [ ] Membuat profil detail dengan metadata per anggota.
- [ ] Menampilkan bio, skill, project nyata, organisasi relevan, link profesional, dan CTA sesuai data.
- [ ] Tidak menampilkan Grades, data dummy, atau kontak tanpa izin.
- [ ] Menggunakan `notFound()` untuk slug yang tidak ada.
- [ ] Memberi tahu Talent 1 ketika detail siap agar pemanggilan modal dapat dilepas.
- [ ] Setelah import modal dilepas, menghapus modal dan data lama.
- [ ] Menguji direct URL, refresh, 404, keyboard, serta ukuran 390, 768, dan 1280 px.

## Commit yang disarankan

```text
refactor(talent): consolidate member types and data
feat(talent): add profile detail route
feat(talent): add profile metadata and not found state
refactor(talent): remove dummy profile data and modal
```

Selesai berarti seluruh checklist milik Talent 2 terpenuhi dan perubahan sudah di-push. PR dibuat satu kali oleh wakil tim setelah pekerjaan Talent 1 dan Talent 2 selesai seluruhnya.
