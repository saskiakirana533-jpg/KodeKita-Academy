/* "Database" KodeKita Academy */
const DB_KEY = 'kodekita_db_v1';
let _mem = null;

function seedData() {
  return {
    program: [
      { id_program: 1, nama_program: 'Web Development Fullstack', kategori: 'Web Development', deskripsi: 'Belajar membangun website lengkap dari tampilan sampai database. Cocok untuk pemula yang ingin jadi web developer.', level: 'Pemula', durasi: 6, harga: 7500000, teknologi: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
        kurikulum: ['Dasar internet, Git, dan HTML', 'CSS, Flexbox, Grid, dan responsif', 'JavaScript dasar dan DOM', 'Bootstrap, Tailwind, dan proyek landing page', 'PHP dan MySQL: CRUD', 'Autentikasi dan REST API', 'Proyek akhir tim', 'Deploy, portofolio, dan persiapan kerja'] },
      { id_program: 2, nama_program: 'Frontend Intensif', kategori: 'Web Development', deskripsi: 'Program 3 bulan untuk kamu yang sudah paham dasar HTML dan CSS dan ingin cepat siap melamar kerja sebagai frontend developer.', level: 'Menengah', durasi: 3, harga: 4500000, teknologi: ['JavaScript', 'React', 'Tailwind'],
        kurikulum: ['JavaScript modern (ES6+)', 'Asynchronous JS dan fetch API', 'React: komponen dan state', 'React Router dan manajemen data', 'Tailwind CSS dan desain sistem', 'Testing dan performa', 'Proyek akhir', 'Portofolio dan simulasi wawancara'] },
      { id_program: 3, nama_program: 'UI/UX Design', kategori: 'UI/UX Design', deskripsi: 'Pelajari riset pengguna, wireframe, prototipe, dan desain visual di Figma sampai punya portofolio studi kasus.', level: 'Pemula', durasi: 4, harga: 5200000, teknologi: ['Figma', 'Wireframe', 'Prototyping'],
        kurikulum: ['Pengantar UI/UX dan design thinking', 'Riset pengguna dan persona', 'Wireframe dan alur pengguna', 'Tipografi, warna, dan layout', 'Komponen dan design system di Figma', 'Prototipe interaktif', 'Usability testing', 'Studi kasus dan portofolio'] },
      { id_program: 4, nama_program: 'Data Analytics', kategori: 'Data Analytics', deskripsi: 'Dari Excel dan SQL sampai visualisasi data dengan Python. Belajar mengubah data jadi keputusan bisnis.', level: 'Pemula', durasi: 4, harga: 5800000, teknologi: ['Excel', 'SQL', 'Python', 'Tableau'],
        kurikulum: ['Pengantar data dan Excel lanjutan', 'SQL dasar: SELECT dan JOIN', 'SQL lanjutan dan database', 'Python untuk analisis data (Pandas)', 'Visualisasi data', 'Statistik dasar', 'Dashboard bisnis', 'Proyek akhir dan portofolio'] },
      { id_program: 5, nama_program: 'Backend Node.js', kategori: 'Web Development', deskripsi: 'Bangun REST API dan sistem backend modern dengan Node.js, Express, dan database relasional.', level: 'Menengah', durasi: 3, harga: 4900000, teknologi: ['Node.js', 'Express', 'PostgreSQL'],
        kurikulum: ['Node.js dan npm', 'Express dan routing', 'Database relasional dan ERD', 'REST API dan validasi', 'Autentikasi JWT', 'Testing dan dokumentasi API', 'Proyek akhir', 'Deploy dan portofolio'] }
    ],
    batch: [
      { id_batch: 1, id_program: 1, tanggal_mulai: '2027-01-18', kuota: 25 },
      { id_batch: 2, id_program: 1, tanggal_mulai: '2027-03-15', kuota: 25 },
      { id_batch: 3, id_program: 2, tanggal_mulai: '2027-01-25', kuota: 20 },
      { id_batch: 4, id_program: 2, tanggal_mulai: '2027-04-05', kuota: 20 },
      { id_batch: 5, id_program: 3, tanggal_mulai: '2027-02-01', kuota: 4 },
      { id_batch: 6, id_program: 3, tanggal_mulai: '2027-03-22', kuota: 20 },
      { id_batch: 7, id_program: 4, tanggal_mulai: '2027-02-08', kuota: 25 },
      { id_batch: 8, id_program: 5, tanggal_mulai: '2027-02-15', kuota: 20 }
    ],
    mentor: [
      { id_mentor: 1, nama: 'Rizky Pratama', keahlian: 'Fullstack Developer', bio: '8 tahun pengalaman membangun produk web di startup dan perusahaan teknologi.' },
      { id_mentor: 2, nama: 'Dewi Anggraini', keahlian: 'Frontend Engineer', bio: 'Spesialis React dan aksesibilitas web. Suka menjelaskan konsep rumit dengan sederhana.' },
      { id_mentor: 3, nama: 'Bagas Wicaksono', keahlian: 'Backend Engineer', bio: 'Berpengalaman merancang API dan database untuk aplikasi dengan jutaan pengguna.' },
      { id_mentor: 4, nama: 'Nadia Putri', keahlian: 'Product Designer', bio: 'Product designer yang pernah menangani aplikasi fintech dan e-commerce.' },
      { id_mentor: 5, nama: 'Fajar Nugraha', keahlian: 'Data Analyst', bio: 'Data analyst di perusahaan logistik, senang mengajar SQL dan visualisasi data.' }
    ],
    program_mentor: [
      { id_program: 1, id_mentor: 1 }, { id_program: 1, id_mentor: 2 }, { id_program: 1, id_mentor: 3 },
      { id_program: 2, id_mentor: 2 }, { id_program: 3, id_mentor: 4 }, { id_program: 4, id_mentor: 5 },
      { id_program: 5, id_mentor: 3 }, { id_program: 5, id_mentor: 1 }
    ],
    testimoni: [
      { id_testimoni: 1, nama_alumni: 'Aulia Rahma', isi: 'Awalnya nol sama sekali soal coding. Tiga bulan setelah lulus saya sudah diterima jadi junior web developer.', rating: 5, id_program: 1 },
      { id_testimoni: 2, nama_alumni: 'Dimas Saputra', isi: 'Mentornya sabar dan materinya runtut. Proyek akhirnya jadi portofolio utama saya saat melamar kerja.', rating: 5, id_program: 2 },
      { id_testimoni: 3, nama_alumni: 'Sinta Maharani', isi: 'Belajar UI/UX di sini terasa praktis, setiap minggu ada tugas nyata dan umpan balik langsung.', rating: 4, id_program: 3 },
      { id_testimoni: 4, nama_alumni: 'Yoga Firmansyah', isi: 'Dari staf administrasi pindah karier jadi data analyst. Jadwal kelasnya pas untuk yang masih bekerja.', rating: 5, id_program: 4 },
      { id_testimoni: 5, nama_alumni: 'Laras Wulandari', isi: 'Materi backend-nya padat tapi mudah diikuti. Sekarang saya sudah bisa bikin API sendiri.', rating: 4, id_program: 5 }
    ],
    peserta: [
      { id_peserta: 1, nama: 'Contoh Peserta Satu', email: 'peserta1@contoh.id', no_hp: '081234567801', tanggal_daftar: '2026-11-20' },
      { id_peserta: 2, nama: 'Contoh Peserta Dua', email: 'peserta2@contoh.id', no_hp: '081234567802', tanggal_daftar: '2026-11-22' },
      { id_peserta: 3, nama: 'Contoh Peserta Tiga', email: 'peserta3@contoh.id', no_hp: '081234567803', tanggal_daftar: '2026-11-25' }
    ],
    pendaftaran: [
      { id_pendaftaran: 1, kode: 'KK-DEMO01', id_peserta: 1, id_batch: 5, status_bayar: 'lunas', tanggal: '2026-11-20' },
      { id_pendaftaran: 2, kode: 'KK-DEMO02', id_peserta: 2, id_batch: 5, status_bayar: 'belum bayar', tanggal: '2026-11-22' },
      { id_pendaftaran: 3, kode: 'KK-DEMO03', id_peserta: 3, id_batch: 5, status_bayar: 'belum bayar', tanggal: '2026-11-25' }
    ]
  };
}

const DB = {
  get() {
    if (_mem) return _mem;
    try { const raw = localStorage.getItem(DB_KEY); if (raw) _mem = JSON.parse(raw); } catch (e) {}
    if (!_mem) { _mem = seedData(); this.save(); }
    return _mem;
  },
  save() { try { localStorage.setItem(DB_KEY, JSON.stringify(_mem)); } catch (e) {} },
  reset() { _mem = seedData(); this.save(); },
  nextId(table, field) { return this.get()[table].reduce((m, r) => Math.max(m, r[field]), 0) + 1; },

  // ----- query helper -----
  program(id) { return this.get().program.find(p => p.id_program == id); },
  batch(id) { return this.get().batch.find(b => b.id_batch == id); },
  batchesOf(idProgram) { return this.get().batch.filter(b => b.id_program == idProgram).sort((a, b) => a.tanggal_mulai.localeCompare(b.tanggal_mulai)); },
  terisi(idBatch) { return this.get().pendaftaran.filter(p => p.id_batch == idBatch).length; },
  sisa(batch) { return batch.kuota - this.terisi(batch.id_batch); },
  sisaProgram(idProgram) { return this.batchesOf(idProgram).reduce((s, b) => s + this.sisa(b), 0); },
  mentorsOf(idProgram) {
    const d = this.get();
    return d.program_mentor.filter(x => x.id_program == idProgram).map(x => d.mentor.find(m => m.id_mentor == x.id_mentor)).filter(Boolean);
  },
  programsOf(idMentor) {
    const d = this.get();
    return d.program_mentor.filter(x => x.id_mentor == idMentor).map(x => this.program(x.id_program)).filter(Boolean);
  },
  testimoniOf(idProgram) { return this.get().testimoni.filter(t => t.id_program == idProgram); },
  byKode(kode) {
    const d = this.get();
    const pd = d.pendaftaran.find(p => p.kode === String(kode).trim().toUpperCase());
    if (!pd) return null;
    const batch = this.batch(pd.id_batch);
    return { pendaftaran: pd, peserta: d.peserta.find(x => x.id_peserta == pd.id_peserta), batch, program: batch && this.program(batch.id_program) };
  },
  newKode() {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let k;
    do { k = 'KK-' + Array.from({ length: 6 }, () => abc[Math.floor(Math.random() * abc.length)]).join(''); }
    while (this.get().pendaftaran.some(p => p.kode === k));
    return k;
  },

  // ----- tulis data -----
  daftar({ nama, email, no_hp, id_batch }) {
    const d = this.get();
    const batch = this.batch(id_batch);
    if (!batch) return { ok: false, pesan: 'Batch tidak ditemukan.' };
    if (this.sisa(batch) <= 0) return { ok: false, pesan: 'Maaf, kuota batch ini sudah penuh. Silakan pilih batch lain.' };
    const today = new Date().toLocaleDateString('en-CA');  // agar tanggal sesuai jam laptop
    let peserta = d.peserta.find(p => p.email.toLowerCase() === email.toLowerCase());
    if (peserta && d.pendaftaran.some(p => p.id_peserta == peserta.id_peserta && p.id_batch == id_batch))
      return { ok: false, pesan: 'Email ini sudah terdaftar di batch yang sama. Gunakan menu Cek Status.' };
    if (!peserta) {
      peserta = { id_peserta: this.nextId('peserta', 'id_peserta'), nama, email, no_hp, tanggal_daftar: today };
      d.peserta.push(peserta);
    }
    const pd = { id_pendaftaran: this.nextId('pendaftaran', 'id_pendaftaran'), kode: this.newKode(), id_peserta: peserta.id_peserta, id_batch: Number(id_batch), status_bayar: 'belum bayar', tanggal: today };
    d.pendaftaran.push(pd);
    this.save();
    return { ok: true, kode: pd.kode };
  },
  simpanProgram(data) {
    const d = this.get();
    if (data.id_program) {
      Object.assign(this.program(data.id_program), data);
    } else {
      data.id_program = this.nextId('program', 'id_program');
      d.program.push(data);
      d.batch.push({ id_batch: this.nextId('batch', 'id_batch'), id_program: data.id_program, tanggal_mulai: data.tanggal_mulai_batch, kuota: data.kuota_batch });
    }
    delete data.tanggal_mulai_batch; delete data.kuota_batch;
    this.save();
  },
  hapusProgram(id) {
    const d = this.get();
    const batchIds = d.batch.filter(b => b.id_program == id).map(b => b.id_batch);
    d.pendaftaran = d.pendaftaran.filter(p => !batchIds.includes(p.id_batch));
    d.batch = d.batch.filter(b => b.id_program != id);
    d.program_mentor = d.program_mentor.filter(x => x.id_program != id);
    d.testimoni = d.testimoni.filter(t => t.id_program != id);
    d.program = d.program.filter(p => p.id_program != id);
    this.save();
  },
  setStatus(idPendaftaran, status) { this.get().pendaftaran.find(p => p.id_pendaftaran == idPendaftaran).status_bayar = status; this.save(); },
  hapusPendaftaran(id) { const d = this.get(); d.pendaftaran = d.pendaftaran.filter(p => p.id_pendaftaran != id); this.save(); }
};