 export class Symptom {
   constructor(id, label, description) {
     this.id = id;
     this.label = label;
     this.description = description;
   }
 
   static getAllSymptoms() {
     return [
       new Symptom('G1', 'Masalah daya atau baterai', 'Laptop tidak menyala, baterai cepat habis, atau tidak bisa dicharge'),
       new Symptom('G2', 'Masalah tampilan layar', 'Layar gelap, garis-garis, flickering, atau tidak menampilkan gambar'),
       new Symptom('G3', 'Laptop terlalu panas', 'Laptop cepat panas, kipas berisik, atau mati sendiri karena panas'),
       new Symptom('G4', 'Masalah performa atau boot', 'Laptop lambat, sering hang, atau tidak bisa booting'),
       new Symptom('G5', 'Masalah audio', 'Suara tidak keluar, speaker berdengung, atau audio tidak jelas'),
       new Symptom('G6', 'Masalah port USB', 'Port USB tidak berfungsi, perangkat tidak terdeteksi'),
       new Symptom('G7', 'Masalah keyboard', 'Tombol tidak merespon, stuck, atau tidak bisa mengetik'),
       new Symptom('G8', 'Masalah WiFi atau jaringan', 'Tidak bisa terhubung ke WiFi, sinyal lemah, atau koneksi terputus-putus'),
       new Symptom('G9', 'Masalah kamera', 'Kamera tidak aktif, gambar buram, atau tidak bisa digunakan'),
       new Symptom('G10', 'Masalah touchpad', 'Touchpad tidak merespon, gerakan tidak lancar, atau tidak sensitif'),
       new Symptom('G11', 'Masalah hard drive/SSD', 'Penyimpanan tidak terdeteksi, akses lambat, atau muncul error I/O'),
       new Symptom('G12', 'Masalah kartu grafis', 'Gambar pecah, garis-garis aneh, atau tampilan tidak normal'),
       new Symptom('G13', 'Masalah BIOS/UEFI', 'Tidak bisa masuk BIOS, error saat startup, atau konfigurasi tidak tersimpan')
     ];
   }
 
   static findById(id) {
     return this.getAllSymptoms().find(symptom => symptom.id === id);
   }
 }
