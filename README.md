# Sistem Pakar Diagnosis Hardware

Aplikasi web berbasis Next.js yang menggunakan sistem pakar untuk mendiagnosis masalah perangkat keras komputer/laptop berdasarkan gejala-gejala yang dialami pengguna.

## Deskripsi

Sistem pakar ini dirancang khusus untuk mengidentifikasi komponen hardware mana yang bermasalah berdasarkan gejala-gejala yang dialami pengguna. Sistem ini tidak mencakup diagnosis masalah sistem operasi, aplikasi, atau jaringan.

### Batasan Sistem
- **Tidak** mencakup masalah sistem operasi (Windows, macOS, Linux)
- **Tidak** mencakup masalah aplikasi atau perangkat lunak
- **Tidak** mencakup masalah jaringan atau koneksi internet

## Fitur Utama

- Sistem pakar berbasis aturan IF-THEN
- 13 kategori gejala utama yang dapat dianalisis
- 18 jenis diagnosis hardware yang dapat diidentifikasi
- Rekomendasi solusi untuk setiap diagnosis
- Penilaian tingkat keparahan dan kepercayaan diagnosis

## Gejala yang Dideteksi

1. **G1**: Masalah daya atau baterai
2. **G2**: Masalah tampilan layar
3. **G3**: Laptop terlalu panas
4. **G4**: Masalah performa atau boot
5. **G5**: Masalah audio
6. **G6**: Masalah port USB
7. **G7**: Masalah keyboard
8. **G8**: Masalah WiFi atau jaringan
9. **G9**: Masalah kamera
10. **G10**: Masalah touchpad
11. **G11**: Masalah hard drive/SSD
12. **G12**: Masalah kartu grafis
13. **G13**: Masalah BIOS/UEFI

## Jenis Diagnosis

- Baterai rusak
- Layar atau kabel fleksibel LCD rusak
- Overheat karena kipas mati atau debu berlebih
- RAM longgar atau hard disk bad sector
- Speaker internal rusak
- Port USB rusak
- Keyboard rusak
- Adapter WiFi rusak
- Kamera internal rusak
- Touchpad rusak
- Hard drive atau SSD rusak
- Kartu grafis rusak
- Error BIOS/UEFI
- Motherboard error
- Dan lainnya

## Instalasi

1. Clone repository ini
2. Install dependensi:
```bash
npm install
```

3. Jalankan aplikasi dalam mode development:
```bash
npm run dev
```

4. Buka [http://localhost:3000](http://localhost:3000) di browser Anda

## Teknologi yang Digunakan

- [Next.js](https://nextjs.org/) - Framework React
- [React](https://reactjs.org/) - Library JavaScript
- CSS - Styling

## Struktur Proyek

```
sistem_pakar/
├── public/
├── src/
│   ├── components/
│   │   ├── SymptomForm.js
│   │   └── DiagnosisResult.js
│   ├── lib/
│   │   └── expertSystem.js
│   └── app/
│       ├── page.js
│       └── globals.css
├── package.json
└── README.md
```

## Cara Kerja

1. Pengguna memilih gejala-gejala yang dialami (Ya/Tidak)
2. Sistem memproses gejala menggunakan aturan IF-THEN
3. Sistem memberikan diagnosis dan rekomendasi solusi
4. Tingkat kepercayaan dan keparahan ditampilkan

## Kontribusi

Kontribusi sangat diterima. Silakan buat pull request atau issue untuk perbaikan.

## Lisensi

Proyek ini bersifat open source dan gratis untuk digunakan.