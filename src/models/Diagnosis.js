 export class Diagnosis {
   constructor(id, name, symptoms, description, solutions, severity) {
     this.id = id;
     this.name = name;
     this.symptoms = symptoms; // object with symptom id as key and expected value ('Ya'/'Tidak') as value
     this.description = description;
     this.solutions = solutions;
     this.severity = severity;
   }
 
   static getAllDiagnoses() {
     return [
       new Diagnosis(
         'BATERAI_RUSAK',
         'Baterai Rusak',
         { 
           G1: 'Ya', G2: 'Tidak', G3: 'Tidak', G4: 'Tidak', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Baterai laptop mengalami kerusakan atau sudah mencapai akhir masa pakainya.',
         [
           'Cek kondisi fisik baterai (apakah menggembung atau bocor)',
           'Coba reset baterai dengan menekan tombol power selama 30 detik',
           'Ganti baterai dengan yang baru atau original',
           'Pastikan charger berfungsi dengan baik'
         ],
         'Medium'
       ),
       new Diagnosis(
         'LAYAR_RUSAK',
         'Layar atau Kabel Fleksibel LCD Rusak',
         { 
           G1: 'Tidak', G2: 'Ya', G3: 'Tidak', G4: 'Tidak', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Kerusakan pada panel LCD atau kabel fleksibel yang menghubungkan motherboard ke layar.',
         [
           'Cek koneksi kabel fleksibel LCD',
           'Pastikan kabel tidak terlepas atau rusak',
           'Ganti panel LCD jika rusak',
           'Periksa inverter (untuk laptop lama)'
         ],
         'High'
       ),
       new Diagnosis(
         'OVERHEAT',
         'Overheat karena Kipas Mati atau Debu Berlebih',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Ya', G4: 'Tidak', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Sistem pendingin tidak berfungsi optimal, menyebabkan suhu berlebihan.',
         [
           'Bersihkan debu dari kipas dan heatsink',
           'Ganti thermal paste processor',
           'Pastikan kipas berputar normal',
           'Gunakan laptop di permukaan datar dan ventilasi baik'
         ],
         'Medium'
       ),
       new Diagnosis(
         'RAM_HDD_RUSAK',
         'RAM Longgar atau Hard Disk Bad Sector',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Ya', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Komponen penyimpanan atau memori mengalami kerusakan atau koneksi longgar.',
         [
           'Cek koneksi RAM (reseat RAM)',
           'Ganti RAM jika rusak',
           'Cek hard disk dengan software diagnostik',
           'Backup data sebelum ganti hard disk',
           'Pertimbangkan upgrade ke SSD'
         ],
         'High'
       ),
       new Diagnosis(
         'SPEAKER_RUSAK',
         'Speaker Internal Rusak',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Tidak', G5: 'Ya', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Speaker internal laptop mengalami kerusakan atau kabel putus.',
         [
           'Cek pengaturan volume dan driver audio',
           'Coba headphone eksternal untuk memastikan',
           'Bersihkan speaker dari debu',
           'Ganti speaker internal jika rusak'
         ],
         'Low'
       ),
       new Diagnosis(
         'USB_RUSAK',
         'Port USB Rusak',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Tidak', G5: 'Tidak', G6: 'Ya', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Port USB mengalami kerusakan fisik atau masalah koneksi.',
         [
           'Coba port USB lain yang berfungsi',
           'Cek pengaturan USB di BIOS',
           'Update driver USB controller',
           'Ganti port USB jika rusak secara fisik'
         ],
         'Low'
       ),
       new Diagnosis(
         'KEYBOARD_RUSAK',
         'Keyboard Rusak',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Tidak', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Ya', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Tombol tidak merespon, stuck, atau tidak bisa mengetik.',
         [
           'Bersihkan keyboard dari debu dan kotoran',
           'Cek koneksi internal keyboard',
           'Ganti keyboard jika rusak',
           'Gunakan keyboard eksternal sementara'
         ],
         'Low'
       ),
       new Diagnosis(
         'WIFI_RUSAK',
         'Adapter WiFi Rusak',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Tidak', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Ya', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Tidak bisa terhubung ke jaringan WiFi, adapter tidak terdeteksi.',
         [
           'Cek pengaturan jaringan di BIOS',
           'Update driver WiFi adapter',
           'Ganti adapter WiFi internal',
           'Gunakan USB WiFi adapter'
         ],
         'Medium'
       ),
       new Diagnosis(
         'CAMERA_RUSAK',
         'Kamera Internal Rusak',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Tidak', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Ya', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Kamera internal tidak aktif atau mengalami kerusakan.',
         [
           'Cek izin akses kamera di sistem operasi',
           'Update driver kamera',
           'Ganti kabel koneksi kamera',
           'Ganti kamera internal jika rusak'
         ],
         'Low'
       ),
       new Diagnosis(
         'TOUCHPAD_RUSAK',
         'Touchpad Rusak',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Tidak', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Ya', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Touchpad tidak merespon atau tidak sensitif.',
         [
           'Cek pengaturan touchpad di sistem operasi',
           'Update driver touchpad',
           'Matikan touchpad lalu hidupkan kembali',
           'Ganti touchpad jika rusak secara fisik'
         ],
         'Low'
       ),
       new Diagnosis(
         'STORAGE_RUSAK',
         'Hard Drive atau SSD Rusak',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Ya', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Ya', G12: 'Tidak', G13: 'Tidak' 
         },
         'Data tidak bisa diakses, suara bunyi klik pada HDD, atau error I/O.',
         [
           'Segera backup data yang tersisa',
           'Gunakan software recovery data jika perlu',
           'Ganti storage device dengan yang baru',
           'Pertimbangkan upgrade ke SSD untuk performa lebih baik'
         ],
         'High'
       ),
       new Diagnosis(
         'GPU_RUSAK',
         'Kartu Grafis Rusak',
         { 
           G1: 'Tidak', G2: 'Ya', G3: 'Ya', G4: 'Ya', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Masalah tampilan grafis parah, garis-garis aneh, atau tidak bisa boot ke OS.',
         [
           'Cek koneksi GPU internal',
           'Update driver grafis',
           'Ganti kartu grafis jika rusak',
           'Konsultasi dengan teknisi untuk repair'
         ],
         'Critical'
       ),
       new Diagnosis(
         'BIOS_ERROR',
         'BIOS/UEFI Error',
         { 
           G1: 'Tidak', G2: 'Ya', G3: 'Tidak', G4: 'Ya', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Ya' 
         },
         'Laptop tidak bisa POST, layar hitam saat startup, atau error BIOS.',
         [
           'Reset BIOS ke default settings',
           'Update BIOS ke versi terbaru',
           'Cek baterai CMOS',
           'Konsultasi dengan teknisi untuk flashing BIOS'
         ],
         'Critical'
       ),
       new Diagnosis(
         'MOTHERBOARD_ERROR',
         'Motherboard Error',
         { 
           G1: 'Ya', G2: 'Ya', G3: 'Ya', G4: 'Ya', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Kerusakan pada motherboard yang mempengaruhi multiple komponen.',
         [
           'Cek semua kabel dan koneksi motherboard',
           'Periksa komponen yang terbakar',
           'Ganti motherboard jika rusak',
           'Konsultasi dengan teknisi profesional'
         ],
         'Critical'
       ),
       new Diagnosis(
         'KOMBO_DAYA_LAYAR',
         'Kombinasi Baterai dan Layar',
         { 
           G1: 'Ya', G2: 'Ya', G3: 'Tidak', G4: 'Tidak', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Masalah pada sistem daya dan tampilan secara bersamaan.',
         [
           'Cek kabel fleksibel LCD',
           'Pastikan baterai terpasang dengan benar',
           'Coba tanpa baterai (gunakan charger langsung)',
           'Periksa koneksi motherboard'
         ],
         'High'
       ),
       new Diagnosis(
         'KOMBO_OVERHEAT_PERFORMA',
         'Kombinasi Overheat dan Performa',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Ya', G4: 'Ya', G5: 'Tidak', G6: 'Tidak', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Tidak', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Overheat menyebabkan penurunan performa sistem.',
         [
           'Bersihkan sistem pendingin',
           'Ganti thermal paste',
           'Pastikan ventilasi baik',
           'Monitor suhu dengan software'
         ],
         'High'
       ),
       new Diagnosis(
         'KOMBO_AUDIO_USB',
         'Kombinasi Audio dan USB',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Tidak', G5: 'Ya', G6: 'Ya', 
           G7: 'Tidak', G8: 'Tidak', G9: 'Ya', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Masalah pada sistem audio, port USB, dan kamera.',
         [
           'Cek driver audio, USB controller, dan kamera',
           'Update BIOS',
           'Periksa kabel internal',
           'Ganti motherboard jika diperlukan'
         ],
         'Medium'
       ),
       new Diagnosis(
         'KOMBO_USB_KEYBOARD_CAMERA',
         'Kombinasi USB, Keyboard, dan Kamera',
         { 
           G1: 'Tidak', G2: 'Tidak', G3: 'Tidak', G4: 'Tidak', G5: 'Tidak', G6: 'Ya', 
           G7: 'Ya', G8: 'Tidak', G9: 'Ya', G10: 'Tidak', G11: 'Tidak', G12: 'Tidak', G13: 'Tidak' 
         },
         'Masalah pada port USB, keyboard, dan kamera secara bersamaan.',
         [
           'Cek driver USB, keyboard, dan kamera',
           'Update BIOS',
           'Periksa kabel internal',
           'Ganti motherboard jika diperlukan'
         ],
         'Medium'
       )
     ];
   }
 
   static findById(id) {
     return this.getAllDiagnoses().find(diagnosis => diagnosis.id === id);
   }
 }
