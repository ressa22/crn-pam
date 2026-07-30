// ============================================================
// DATA.JS — Dummy data store untuk PAMSIMAS Desa Sukamaju
// ============================================================

const TARIF_PER_M3 = 4000;
const BIAYA_ADMIN = 2500;

// Pengaturan yang bisa diubah lewat menu Pengaturan > Tarif Air.
// wizardSelectCustomer() di app.js membaca nilai ini sebagai default
// saat membuat tagihan baru (tarif, biaya admin, tanggal jatuh tempo).
const DB_PENGATURAN = {
  tarifPerM3: TARIF_PER_M3,
  biayaAdmin: BIAYA_ADMIN,
  tanggalJatuhTempo: 20,   // tanggal jatuh tempo default tiap bulan
  denda: 2000,
};

const DB = {

  pelanggan: [
    {id:1, nomor:'PMS-240025', nama:'Budi Santoso', alamat:'Jl. Melati No.12 RT 02 / RW 04', telp:'0812-3456-7890', status:'Aktif', daftar:'2024-01-15', meterAwal:100},
    {id:2, nomor:'PMS-240026', nama:'Siti Aisyah', alamat:'Jl. Kenanga No.5 RT 02 / RW 04', telp:'0813-2233-4455', status:'Aktif', daftar:'2024-01-18', meterAwal:80},
    {id:3, nomor:'PMS-240027', nama:'Dedi Kurniawan', alamat:'Jl. Dahlia No.8 RT 03 / RW 04', telp:'0857-1122-3344', status:'Aktif', daftar:'2024-01-20', meterAwal:120},
    {id:4, nomor:'PMS-240028', nama:'Rina Marlina', alamat:'Jl. Mawar No.3 RT 01 / RW 04', telp:'0812-9988-1122', status:'Nonaktif', daftar:'2024-01-22', meterAwal:95},
    {id:5, nomor:'PMS-240029', nama:'Agus Setiawan', alamat:'Jl. Anggrek No.7 RT 02 / RW 04', telp:'0821-4455-6677', status:'Aktif', daftar:'2024-01-25', meterAwal:110},
    {id:6, nomor:'PMS-240030', nama:'Nur Hidayat', alamat:'Jl. Flamboyan No.9 RT 03 / RW 04', telp:'0813-7788-9900', status:'Aktif', daftar:'2024-02-02', meterAwal:88},
    {id:7, nomor:'PMS-240031', nama:'Hendra Gunawan', alamat:'Jl. Kenanga No.14 RT 02 / RW 04', telp:'0878-6655-4433', status:'Aktif', daftar:'2024-02-05', meterAwal:76},
    {id:8, nomor:'PMS-240032', nama:'Lestari Wulandari', alamat:'Jl. Kamboja No.3 RT 01 / RW 04', telp:'0819-3344-5566', status:'Aktif', daftar:'2024-02-09', meterAwal:132},
    {id:9, nomor:'PMS-240033', nama:'Fajar Ramadhan', alamat:'Jl. Cempaka No.9 RT 04 / RW 04', telp:'0821-9900-1122', status:'Aktif', daftar:'2024-02-14', meterAwal:65},
    {id:10, nomor:'PMS-240034', nama:'Nur Halimah', alamat:'Jl. Teratai No.6 RT 02 / RW 04', telp:'0812-6677-8899', status:'Nonaktif', daftar:'2024-02-19', meterAwal:70},
    {id:11, nomor:'PMS-240035', nama:'Wawan Setiawan', alamat:'Jl. Dahlia No.14 RT 03 / RW 04', telp:'0813-1234-5678', status:'Aktif', daftar:'2024-02-25', meterAwal:99},
    {id:12, nomor:'PMS-240036', nama:'Yuni Astuti', alamat:'Jl. Mawar No.8 RT 01 / RW 04', telp:'0821-8765-4321', status:'Aktif', daftar:'2024-03-01', meterAwal:112},
  ],

  // riwayat tagihan per pelanggan, urut bulan terlama -> terbaru
  tagihanHistory: {
    'PMS-240025': [
      {bulan:'Januari 2025', meterLalu:98, meterSekarang:111, status:'Lunas', tglBayar:'2025-01-10'},
      {bulan:'Februari 2025', meterLalu:111, meterSekarang:125, status:'Lunas', tglBayar:'2025-02-10'},
      {bulan:'Maret 2025', meterLalu:125, meterSekarang:138.5, status:'Lunas', tglBayar:'2025-03-08'},
      {bulan:'April 2025', meterLalu:138.5, meterSekarang:152.63, status:'Lunas', tglBayar:'2025-04-09'},
      {bulan:'Mei 2025', meterLalu:139, meterSekarang:153, status:'Lunas', tglBayar:'2025-05-10'},
      {bulan:'Juni 2025', meterLalu:153, meterSekarang:168, status:'Belum Lunas', tglBayar:null},
    ],
    'PMS-240026': [
      {bulan:'Mei 2025', meterLalu:96, meterSekarang:105, status:'Lunas', tglBayar:'2025-05-09'},
      {bulan:'Juni 2025', meterLalu:105, meterSekarang:116.25, status:'Lunas', tglBayar:'2025-06-08'},
    ],
    'PMS-240027': [
      {bulan:'Mei 2025', meterLalu:140, meterSekarang:150, status:'Lunas', tglBayar:'2025-05-11'},
      {bulan:'Juni 2025', meterLalu:150, meterSekarang:159.38, status:'Belum Lunas', tglBayar:null},
    ],
    'PMS-240029': [
      {bulan:'Mei 2025', meterLalu:125, meterSekarang:139, status:'Lunas', tglBayar:'2025-05-12'},
      {bulan:'Juni 2025', meterLalu:139, meterSekarang:154.63, status:'Belum Lunas', tglBayar:null},
    ],
  },

  // ringkasan tagihan terbaru (Juni 2025) yang tampil di dashboard & halaman tagihan
  tagihan: [
    {id:1, nomor:'PMS-240324', nama:'Budi Santoso', alamat:'Jl. Melati No.12 RT 02 / RW 04', bulan:'Juni 2025', meterLalu:153, meterSekarang:168, status:'Belum Lunas', tglTagih:'2025-06-01', jatuhTempo:'2025-06-20'},
    {id:2, nomor:'PMS-240299', nama:'Siti Aisyah', alamat:'Jl. Kenanga No.5 RT 02 / RW 04', bulan:'Juni 2025', meterLalu:105, meterSekarang:116.25, status:'Lunas', tglTagih:'2025-06-01', jatuhTempo:'2025-06-20'},
    {id:3, nomor:'PMS-240287', nama:'Dedi Kurniawan', alamat:'Jl. Dahlia No.8 RT 03 / RW 04', bulan:'Juni 2025', meterLalu:150, meterSekarang:159.38, status:'Belum Lunas', tglTagih:'2025-06-01', jatuhTempo:'2025-06-20'},
    {id:4, nomor:'PMS-240256', nama:'Rina Marlina', alamat:'Jl. Mawar No.3 RT 01 / RW 04', bulan:'Juni 2025', meterLalu:120, meterSekarang:133.75, status:'Lunas', tglTagih:'2025-06-01', jatuhTempo:'2025-06-20'},
    {id:5, nomor:'PMS-240201', nama:'Agus Setiawan', alamat:'Jl. Anggrek No.7 RT 02 / RW 04', bulan:'Juni 2025', meterLalu:139, meterSekarang:154.63, status:'Belum Lunas', tglTagih:'2025-06-01', jatuhTempo:'2025-06-20'},
    {id:6, nomor:'PMS-240030', nama:'Nur Hidayat', alamat:'Jl. Flamboyan No.9 RT 03 / RW 04', bulan:'Juni 2025', meterLalu:88, meterSekarang:99, status:'Lunas', tglTagih:'2025-06-01', jatuhTempo:'2025-06-20'},
    {id:7, nomor:'PMS-240031', nama:'Hendra Gunawan', alamat:'Jl. Kenanga No.14 RT 02 / RW 04', bulan:'Juni 2025', meterLalu:76, meterSekarang:84.5, status:'Lunas', tglTagih:'2025-06-01', jatuhTempo:'2025-06-20'},
    {id:8, nomor:'PMS-240032', nama:'Lestari Wulandari', alamat:'Jl. Kamboja No.3 RT 01 / RW 04', bulan:'Juni 2025', meterLalu:132, meterSekarang:145, status:'Belum Lunas', tglTagih:'2025-06-01', jatuhTempo:'2025-06-20'},
  ],

  pengumuman: [
    {id:1, judul:'Informasi Gangguan Distribusi', isi:'Akan ada perbaikan pipa utama pada hari Kamis, 27 Juni 2025 mulai pukul 09.00 - 15.00 WIB. Distribusi air ke seluruh pelanggan akan terhenti sementara selama proses perbaikan berlangsung. Mohon warga menyiapkan cadangan air.', tanggal:'2025-06-24', kategori:'Gangguan', icon:'wrench', color:'orange'},
    {id:2, judul:'Tarif Air Periode Juli 2025', isi:'Diberitahukan kepada seluruh pelanggan bahwa tarif air tidak mengalami perubahan untuk periode Juli 2025. Tarif tetap Rp4.000/m³ dengan biaya admin Rp2.500 per bulan.', tanggal:'2025-06-20', kategori:'Tarif', icon:'wallet2', color:'blue'},
    {id:3, judul:'Pembayaran Bisa Melalui Transfer', isi:'Kini pembayaran tagihan air bisa dilakukan melalui transfer ke rekening resmi PAMSIMAS Desa Sukamaju. Simpan bukti transfer sebagai referensi pembayaran Anda.', tanggal:'2025-06-18', kategori:'Info', icon:'info', color:'green'},
    {id:4, judul:'Jadwal Pencatatan Meter Bulanan', isi:'Petugas pencatatan meter akan berkeliling ke setiap rumah pelanggan pada tanggal 1-5 setiap bulannya. Mohon pastikan meter air mudah diakses petugas.', tanggal:'2025-06-12', kategori:'Info', icon:'calendar', color:'purple'},
  ],

  // pemakaian air bulanan (m3) - untuk grafik dashboard
  pemakaianBulanan: [
    {bulan:'Jan 2025', nilai:1520},
    {bulan:'Feb 2025', nilai:1680},
    {bulan:'Mar 2025', nilai:1610},
    {bulan:'Apr 2025', nilai:1920},
    {bulan:'Mei 2025', nilai:1830},
    {bulan:'Jun 2025', nilai:2150},
  ],

  // pendapatan bulanan (Rp) - untuk grafik laporan
  pendapatanBulanan: [
    {bulan:'Jan 2025', nilai:5300000},
    {bulan:'Feb 2025', nilai:5550000},
    {bulan:'Mar 2025', nilai:6020000},
    {bulan:'Apr 2025', nilai:5850000},
    {bulan:'Mei 2025', nilai:6480000},
    {bulan:'Jun 2025', nilai:6300000},
  ],
};

const CURRENT_ADMIN = {
  nama: 'Admin Pamsimas',
  jabatan: 'Petugas',
  email: 'admin@pamsimas-sukamaju.id',
  hp: '0812-3456-7890',
};

// ============ HELPERS ============
function rupiah(n){
  return 'Rp' + Math.round(Number(n)).toLocaleString('id-ID');
}
function formatTanggal(iso){
  if(!iso) return '-';
  const d = new Date(iso);
  const bulan = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  return `${String(d.getDate()).padStart(2,'0')} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
}
function hitungTagihan(meterLalu, meterSekarang, tarif=DB_PENGATURAN.tarifPerM3, biayaAdmin=DB_PENGATURAN.biayaAdmin){
  const pemakaian = Math.round((meterSekarang - meterLalu) * 100) / 100;
  const tarifAir = pemakaian * tarif;
  const total = tarifAir + biayaAdmin;
  return {pemakaian, tarifAir, biayaAdmin, total};
}
function avatarUrl(seed, bg){
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}&backgroundColor=${bg||'c8d6f5'}`;
}
function findPelanggan(nomor){
  return DB.pelanggan.find(p=>p.nomor===nomor);
}
function getTagihanBulanIni(nomor){
  return DB.tagihan.find(t=>t.nomor===nomor || t.nomor.slice(-5)===nomor.slice(-5));
}
