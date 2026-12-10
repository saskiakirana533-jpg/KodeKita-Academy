/* KodeKita Academy — logika halaman (membutuhkan db.js dan Bootstrap) */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rupiah = n => 'Rp ' + Number(n).toLocaleString('id-ID');
const tgl = d => new Date(d + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
const qs = k => new URLSearchParams(location.search).get(k);
const WARNA = ['#3B6EF5', '#1E2A5A', '#22A06B', '#F08A24', '#8a4fff'];
const PAGE = document.body.dataset.page;

/* ---------- Layout bersama ---------- */
function renderLayout() {
  const home = PAGE === 'beranda' ? '' : 'index.html';
  const links = [[home + '#beranda', 'beranda', 'Beranda'], [home + '#program', 'program', 'Program'], [home + '#mentor', 'mentor', 'Mentor'], ['status.html', 'status', 'Cek Status'], ['akun.html', 'akun', 'Akun']];
  $('#navbar').innerHTML = `
  <nav class="navbar navbar-expand-lg navbar-kk sticky-top" data-bs-theme="dark">
    <div class="container">
      <a class="navbar-brand brand fs-4" href="index.html"><span class="tag">&lt;/&gt;</span> KodeKita</a>
      <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Buka menu"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
          ${links.map(([h, k, t]) => `<li class="nav-item"><a class="nav-link ${PAGE === k || (k === 'program' && PAGE === 'detail') ? 'active' : ''}" href="${h}">${t}</a></li>`).join('')}
          <li class="nav-item"><a class="nav-link ${PAGE === 'admin' ? 'active' : ''}" href="admin.html">Admin</a></li>
          <li class="nav-item ms-lg-2 my-2 my-lg-0"><button id="temaBtn" class="btn btn-sm btn-outline-light" aria-label="Ganti mode terang/gelap"><i class="bi bi-moon-stars"></i></button></li>
          <li class="nav-item ms-lg-2"><a class="btn btn-cta btn-sm px-3" href="daftar.html">Daftar</a></li>
        </ul>
      </div>
    </div>
  </nav>`;
  $('#footer').innerHTML = `
  <footer class="kk pt-5 pb-4 mt-0">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-5">
          <div class="brand fs-4 mb-2"><span class="tag">&lt;/&gt;</span> KodeKita Academy</div>
          <p class="mb-2">Dari nol sampai siap kerja, bareng mentor yang paham.</p>
          <small style="opacity:.7">Tempat kamu mulai ngoding, tanpa takut salah.</small>
        </div>
        <div class="col-6 col-lg-3">
          <h5>Tautan Cepat</h5>
          <ul class="list-unstyled mb-0 d-grid gap-1">
            <li><a href="program.html">Program</a></li><li><a href="mentor.html">Mentor</a></li>
            <li><a href="daftar.html">Daftar</a></li><li><a href="status.html">Cek Status</a></li>
          </ul>
        </div>
        <div class="col-6 col-lg-4">
          <h5>Kontak</h5>
          <ul class="list-unstyled mb-3 d-grid gap-1">
            <li><i class="bi bi-envelope me-2"></i><a class="text-break" href="mailto:saskiakirana533@gmail.com">saskiakirana533@gmail.com</a></li>
            <li><i class="bi bi-whatsapp me-2"></i><a href="https://wa.me/6285722453153" target="_blank" rel="noopener">0857-2245-3153</a></li>
            <li><i class="bi bi-geo-alt me-2"></i>Bandung, Indonesia</li>
          </ul>
          <div class="d-flex gap-3 fs-5">
            <a href="https://www.instagram.com/saskiakirana533" target="_blank" rel="noopener" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="https://www.linkedin.com/in/saskia-kirana-2b635737b" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
            <a href="https://github.com/saskiakirana533-jpg" target="_blank" rel="noopener" aria-label="GitHub"><i class="bi bi-github"></i></a>
          </div>
        </div>
      </div>
      <hr style="border-color:rgba(255,255,255,.15)" class="my-4">
      <div class="text-center small" style="opacity:.8">&copy; 2026 KodeKita Academy · Hak cipta dilindungi.</div>
    </div>
  </footer>`;
  // tema terang/gelap
  const setTema = t => { document.documentElement.setAttribute('data-bs-theme', t); const b = $('#temaBtn'); if (b) b.innerHTML = `<i class="bi bi-${t === 'dark' ? 'sun' : 'moon-stars'}"></i>`; };
  let t = 'light'; try { t = localStorage.getItem('kk_tema') || 'light'; } catch (e) {}
  setTema(t);
  $('#temaBtn').onclick = () => { t = t === 'dark' ? 'light' : 'dark'; setTema(t); try { localStorage.setItem('kk_tema', t); } catch (e) {} };
}

function reveal() {
  const els = $$('.reveal:not(.show)');
  if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('show'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }), { threshold: .12 });
  els.forEach(e => io.observe(e));
}

/* ---------- Komponen ---------- */
const stars = n => '<span class="stars">' + '★'.repeat(n) + '☆'.repeat(5 - n) + '</span>';
const badgeLevel = l => `<span class="badge badge-level ${l === 'Menengah' ? 'menengah' : ''}">${esc(l)}</span>`;
const badgeStatus = s => `<span class="badge ${s === 'lunas' ? 'st-lunas' : 'st-belum'} text-uppercase">${s === 'lunas' ? 'Lunas' : 'Belum bayar'}</span>`;
const avatar = (nama, i) => `<div class="avatar" style="background:${WARNA[i % WARNA.length]}">${esc(nama.split(' ').map(x => x[0]).slice(0, 2).join(''))}</div>`;
function kuotaText(sisa) {
  if (sisa <= 0) return '<span class="kuota-warn">Penuh</span>';
  if (sisa <= 5) return `<span class="kuota-warn"><i class="bi bi-exclamation-circle"></i> Sisa ${sisa} kursi</span>`;
  return `<span class="kuota-ok">Sisa ${sisa} kursi</span>`;
}
function programCard(p) {
  const sisa = DB.sisaProgram(p.id_program);
  return `<div class="col-md-6 col-lg-4 reveal"><div class="card-kk h-100 p-4 d-flex flex-column tw-gap-3">
    <div class="d-flex justify-content-between align-items-center">${badgeLevel(p.level)}<small class="text-muted-kk"><i class="bi bi-clock"></i> ${p.durasi} bulan</small></div>
    <h3 class="mb-0" style="font-size:22px">${esc(p.nama_program)}</h3>
    <p class="text-muted-kk mb-0 small">${esc(p.deskripsi)}</p>
    <div class="tw-flex tw-flex-wrap tw-gap-1.5">${p.teknologi.map(t => `<span class="tech">${esc(t)}</span>`).join('')}</div>
    <div class="mt-auto d-flex justify-content-between align-items-end pt-2">
      <div><div class="price">${rupiah(p.harga)}</div><small>${kuotaText(sisa)}</small></div>
      <a class="btn btn-navy btn-sm px-3" href="detail.html?id=${p.id_program}">Lihat detail</a>
    </div></div></div>`;
}
function mentorCard(m, i) {
  return `<div class="col-sm-6 col-lg-4 reveal"><div class="card-kk h-100 p-4 text-center">
    ${avatar(m.nama, i)}
    <h3 class="mt-3 mb-1" style="font-size:20px">${esc(m.nama)}</h3>
    <div class="mono mb-2" style="color:var(--blue)">${esc(m.keahlian)}</div>
    <p class="small text-muted-kk">${esc(m.bio)}</p>
    <div class="tw-flex tw-flex-wrap tw-gap-1.5 tw-justify-center">${DB.programsOf(m.id_mentor).map(p => `<a class="tech text-decoration-none" href="detail.html?id=${p.id_program}">${esc(p.nama_program)}</a>`).join('')}</div>
  </div></div>`;
}
function testiCard(t) {
  const p = DB.program(t.id_program);
  return `<div class="col-md-6 col-lg-4 reveal"><div class="card-flat p-4 h-100">
    ${stars(t.rating)}<p class="my-3">“${esc(t.isi)}”</p>
    <div class="fw-semibold" style="color:var(--heading)">${esc(t.nama_alumni)}</div>
    <small class="text-muted-kk">Alumni ${p ? esc(p.nama_program) : ''}</small></div></div>`;
}

/* ---------- Halaman ---------- */
const pages = {
  beranda() {
    const d = DB.get();
    $('#programUnggulan').innerHTML = d.program.slice(0, 3).map(programCard).join('');
    $('#testi').innerHTML = d.testimoni.slice(0, 3).map(testiCard).join('');
    $('#mentorList').innerHTML = d.mentor.slice(0, 3).map(mentorCard).join('');
    $('#statProgram').textContent = d.program.length;
    $('#statMentor').textContent = d.mentor.length;
    $('#statPeserta').textContent = d.peserta.length + 480;
    // efek mengetik pada mockup kode
    const el = $('#typed'); const teks = 'const kamu = {\n  mulai: "dari nol",\n  tujuan: "siap kerja",\n  mentor: "yang paham"\n};\n\nkamu.belajar(); // ';
    let i = 0; (function t() { el.innerHTML = esc(teks.slice(0, i)).replace(/"([^"]*)"/g, '<span class="c-s">"$1"</span>').replace(/^const|(?<=\n)const/g, '<span class="c-k">const</span>').replace(/\/\/ $/, '<span class="c-c">// </span>') + '<span class="cursor"></span>'; if (i++ < teks.length) setTimeout(t, 45); })();
  },

  program() {
    const d = DB.get();
    const render = () => {
      const q = $('#cari').value.toLowerCase().trim(), lv = $('#fLevel').value, du = $('#fDurasi').value, hg = $('#fHarga').value;
      const hasil = d.program.filter(p =>
        (!q || (p.nama_program + ' ' + p.kategori + ' ' + p.teknologi.join(' ')).toLowerCase().includes(q)) &&
        (!lv || p.level === lv) &&
        (!du || (du === '3' ? p.durasi <= 3 : du === '4' ? p.durasi === 4 : p.durasi >= 5)) &&
        (!hg || p.harga <= Number(hg)));
      $('#hasilProgram').innerHTML = hasil.length ? hasil.map(programCard).join('') : '<div class="col-12 text-center py-5 text-muted-kk"><i class="bi bi-search fs-1"></i><p class="mt-2">Tidak ada program yang cocok dengan filter.</p></div>';
      $('#jumlah').textContent = hasil.length + ' program';
      reveal();
    };
    ['input', 'change'].forEach(ev => $$('#filter input,#filter select').forEach(e => e.addEventListener(ev, render)));
    $('#resetFilter').onclick = () => { $('#filter').reset(); render(); };
    render();
    initQuiz();
  },

  detail() {
    const p = DB.program(qs('id'));
    const root = $('#detailRoot');
    if (!p) { root.innerHTML = '<div class="container py-5 text-center"><h2>Program tidak ditemukan</h2><a class="btn btn-cta mt-3" href="program.html">Kembali ke Program</a></div>'; return; }
    document.title = p.nama_program + ' — KodeKita Academy';
    const batches = DB.batchesOf(p.id_program), mentors = DB.mentorsOf(p.id_program), testi = DB.testimoniOf(p.id_program);
    root.innerHTML = `
    <section class="page-head"><div class="container">
      <a class="text-decoration-none small" style="color:var(--yellow)" href="program.html"><i class="bi bi-arrow-left"></i> Semua program</a>
      <div class="d-flex flex-wrap gap-2 my-3">${badgeLevel(p.level)}<span class="badge badge-level">${esc(p.kategori)}</span></div>
      <h1>${esc(p.nama_program)}</h1><p class="mt-2" style="max-width:700px">${esc(p.deskripsi)}</p>
    </div></section>
    <section class="section"><div class="container"><div class="row g-4">
      <div class="col-lg-8">
        <h2 class="mb-3">Kurikulum per Minggu</h2>
        <div class="accordion mb-5" id="kur">${p.kurikulum.map((k, i) => `
          <div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button ${i ? 'collapsed' : ''}" style="font-size:17px" data-bs-toggle="collapse" data-bs-target="#k${i}">
            <span class="mono me-3" style="color:var(--blue)">Minggu ${i * Math.max(1, Math.round(p.durasi * 4 / p.kurikulum.length)) + 1}</span>${esc(k)}</button></h3>
            <div id="k${i}" class="accordion-collapse collapse ${i ? '' : 'show'}" data-bs-parent="#kur"><div class="accordion-body">Materi, latihan terarah, dan tugas mingguan dengan umpan balik dari mentor untuk topik <strong>${esc(k)}</strong>.</div></div></div>`).join('')}
        </div>
        <h2 class="mb-3">Jadwal Batch</h2>
        <div class="d-grid gap-3 mb-5">${batches.map(b => { const sisa = DB.sisa(b), isi = DB.terisi(b.id_batch);
          return `<div class="card-flat p-3 p-md-4"><div class="row align-items-center g-3">
            <div class="col-md-4"><div class="mono text-muted-kk">Mulai</div><div class="fw-bold" style="color:var(--heading)">${tgl(b.tanggal_mulai)}</div></div>
            <div class="col-md-5"><div class="d-flex justify-content-between small mb-1"><span>${isi} / ${b.kuota} terisi</span>${kuotaText(sisa)}</div>
              <div class="progress"><div class="progress-bar" style="width:${Math.min(100, isi / b.kuota * 100)}%;background:${sisa <= 5 ? 'var(--warn)' : 'var(--blue)'}"></div></div></div>
            <div class="col-md-3 text-md-end">${sisa > 0 ? `<a class="btn btn-cta btn-sm" href="daftar.html?batch=${b.id_batch}">Daftar batch ini</a>` : '<button class="btn btn-secondary btn-sm" disabled>Kuota penuh</button>'}</div>
          </div></div>`; }).join('') || '<p class="text-muted-kk">Belum ada batch dijadwalkan.</p>'}</div>
        ${testi.length ? `<h2 class="mb-3">Kata Alumni</h2><div class="row g-3">${testi.map(testiCard).join('')}</div>` : ''}
      </div>
      <div class="col-lg-4"><div class="card-flat p-4 sticky-top" style="top:90px">
        <div class="text-muted-kk small">Biaya program</div><div class="price mb-3" style="font-size:30px">${rupiah(p.harga)}</div>
        <ul class="list-unstyled d-grid gap-2 mb-3">
          <li><i class="bi bi-clock me-2" style="color:var(--blue)"></i>Durasi ${p.durasi} bulan</li>
          <li><i class="bi bi-bar-chart me-2" style="color:var(--blue)"></i>Level ${esc(p.level)}</li>
          <li><i class="bi bi-people me-2" style="color:var(--blue)"></i>${kuotaText(DB.sisaProgram(p.id_program))}</li>
        </ul>
        <div class="tw-flex tw-flex-wrap tw-gap-1.5 mb-3">${p.teknologi.map(t => `<span class="tech">${esc(t)}</span>`).join('')}</div>
        <a class="btn btn-cta w-100" href="daftar.html?program=${p.id_program}">Daftar Sekarang</a>
        <hr><h3 style="font-size:18px">Mentor</h3>
        <div class="d-grid gap-2">${mentors.map((m, i) => `<div class="d-flex align-items-center gap-3"><div class="avatar m-0" style="width:44px;height:44px;font-size:16px;background:${WARNA[(m.id_mentor - 1) % 5]}">${esc(m.nama.split(' ').map(x => x[0]).slice(0, 2).join(''))}</div><div><div class="fw-semibold lh-sm">${esc(m.nama)}</div><small class="mono text-muted-kk">${esc(m.keahlian)}</small></div></div>`).join('')}</div>
      </div></div>
    </div></div></section>`;
    reveal();
  },

  mentor() {
    $('#mentorList').innerHTML = DB.get().mentor.map((m, i) => mentorCard(m, i)).join('');
  },

  daftar() {
    const d = DB.get();
    const selP = $('#fProgram'), selB = $('#fBatch'), form = $('#formDaftar');
    selP.innerHTML = '<option value="">— Pilih program —</option>' + d.program.map(p => `<option value="${p.id_program}">${esc(p.nama_program)} (${rupiah(p.harga)})</option>`).join('');
    const isiBatch = (pilih) => {
      const bs = selP.value ? DB.batchesOf(selP.value) : [];
      selB.disabled = !bs.length;
      selB.innerHTML = '<option value="">— Pilih batch —</option>' + bs.map(b => { const s = DB.sisa(b); return `<option value="${b.id_batch}" ${s <= 0 ? 'disabled' : ''}>${tgl(b.tanggal_mulai)} — ${s <= 0 ? 'Penuh' : 'sisa ' + s + ' kursi'}</option>`; }).join('');
      if (pilih) selB.value = pilih;
      ringkas();
    };
    const ringkas = () => {
      const p = DB.program(selP.value), b = DB.batch(selB.value);
      $('#ringkasan').innerHTML = p ? `<div class="fw-semibold" style="color:var(--heading)">${esc(p.nama_program)}</div><div class="small text-muted-kk">${p.durasi} bulan · ${esc(p.level)}</div>${b ? `<div class="small mt-1"><i class="bi bi-calendar-event"></i> Mulai ${tgl(b.tanggal_mulai)}</div>` : ''}<div class="price mt-2">${rupiah(p.harga)}</div>` : '<span class="text-muted-kk small">Pilih program dan batch untuk melihat ringkasan.</span>';
    };
    selP.onchange = () => isiBatch(); selB.onchange = ringkas;
    const b0 = qs('batch'), p0 = qs('program');
    if (b0 && DB.batch(b0)) { selP.value = DB.batch(b0).id_program; isiBatch(b0); }
    else if (p0) { selP.value = p0; isiBatch(); } else isiBatch();

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const hp = $('#fHp'); hp.setCustomValidity(/^(\+62|62|0)8[0-9]{8,12}$/.test(hp.value.replace(/[\s-]/g, '')) ? '' : 'invalid');
      $('#alertDaftar').innerHTML = '';
      if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
      const res = DB.daftar({ nama: $('#fNama').value.trim(), email: $('#fEmail').value.trim(), no_hp: hp.value.trim(), id_batch: selB.value });
      if (!res.ok) { $('#alertDaftar').innerHTML = `<div class="alert alert-danger"><i class="bi bi-x-circle"></i> ${esc(res.pesan)}</div>`; return; }
      // simpan juga ke Firestore
      const tombol = form.querySelector('[type="submit"]');
      tombol.disabled = true; tombol.textContent = 'Menyimpan...';
      const lokal = DB.get().pendaftaran.find(x => x.kode === res.kode);
      const b = DB.batch(selB.value), p = DB.program(b.id_program);
      try {
        const kodeFinal = await window.simpanKeFirestore({
          kode: res.kode, nama: $('#fNama').value.trim(), email: $('#fEmail').value.trim(), no_hp: hp.value.trim(),
          id_batch: b.id_batch, program: p.nama_program, harga: p.harga, status_bayar: 'belum bayar', tanggal: lokal.tanggal
        });
        if (kodeFinal !== res.kode) { lokal.kode = res.kode = kodeFinal; DB.save(); }
      } catch (err) {
        console.error(err);
        DB.hapusPendaftaran(lokal.id_pendaftaran);
        $('#alertDaftar').innerHTML = '<div class="alert alert-danger"><i class="bi bi-x-circle"></i> Gagal menyimpan ke server. Periksa internetmu lalu coba lagi.</div>';
        return;
      } finally {
        tombol.disabled = false; tombol.textContent = 'Kirim Pendaftaran';
      }
      $('#kodeHasil').textContent = res.kode;
      $('#linkStatus').href = 'bayar.html?kode=' + res.kode;
      $('#linkStatus').textContent = 'Bayar sekarang';
      new bootstrap.Modal('#modalSukses').show();
      form.reset(); form.classList.remove('was-validated'); isiBatch();
    });
    $('#salinKode').onclick = () => { navigator.clipboard?.writeText($('#kodeHasil').textContent); $('#salinKode').innerHTML = '<i class="bi bi-check2"></i> Tersalin'; };
  },

  status() {
    const form = $('#formStatus'), out = $('#hasilStatus');
    const cari = kode => {
      const r = DB.byKode(kode);
      if (!r) { out.innerHTML = `<div class="alert alert-warning"><i class="bi bi-exclamation-triangle"></i> Kode <span class="mono">${esc(kode)}</span> tidak ditemukan. Periksa kembali penulisannya.</div>`; return; }
      const { pendaftaran: pd, peserta, batch, program } = r;
      out.innerHTML = `<div class="card-flat p-4">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3"><div><div class="text-muted-kk small">Kode pendaftaran</div><span class="mono fw-bold fs-5">${esc(pd.kode)}</span></div>${badgeStatus(pd.status_bayar)}</div>
        <dl class="row mb-0">
          <dt class="col-sm-4">Nama</dt><dd class="col-sm-8">${esc(peserta.nama)}</dd>
          <dt class="col-sm-4">Program</dt><dd class="col-sm-8">${esc(program?.nama_program || '-')}</dd>
          <dt class="col-sm-4">Batch mulai</dt><dd class="col-sm-8">${batch ? tgl(batch.tanggal_mulai) : '-'}</dd>
          <dt class="col-sm-4">Tanggal daftar</dt><dd class="col-sm-8">${tgl(pd.tanggal)}</dd>
          <dt class="col-sm-4">Biaya</dt><dd class="col-sm-8">${program ? rupiah(program.harga) : '-'}</dd>
        </dl>
        ${pd.status_bayar === 'lunas' ? '<div class="alert alert-success mt-3 mb-0"><i class="bi bi-check-circle"></i> Pembayaran sudah diterima. Sampai jumpa di kelas!</div>' : `<div class="alert alert-warning mt-3 mb-0"><i class="bi bi-hourglass-split"></i> Pembayaran belum diterima. <a class="alert-link" href="bayar.html?kode=${esc(pd.kode)}">Bayar sekarang</a></div>`}
      </div>`;
    };
    form.addEventListener('submit', e => { e.preventDefault(); const k = $('#fKode').value.trim(); if (k) cari(k); });
    const k0 = qs('kode'); if (k0) { $('#fKode').value = k0; cari(k0); }
  },

  admin() { initAdmin(); }
};

/* ---------- Kuis ---------- */
function initQuiz() {
  const Q = [
    { t: 'Kegiatan mana yang paling kamu suka?', o: [['Mendesain tampilan yang menarik', [3]], ['Membuat fitur di website', [1, 2]], ['Menganalisis angka dan data', [4]], ['Mengatur sistem di balik layar', [5]]] },
    { t: 'Seberapa jauh pengalaman ngodingmu?', o: [['Belum pernah sama sekali', [1, 3, 4]], ['Sudah paham dasar HTML dan CSS', [2, 3]], ['Sudah bisa JavaScript', [2, 5]]] },
    { t: 'Berapa lama kamu ingin belajar?', o: [['3 bulan, intensif', [2, 5]], ['4 sampai 6 bulan, lebih santai', [1, 3, 4]]] },
    { t: 'Kamu ingin bekerja sebagai…', o: [['Web developer', [1, 2]], ['Product / UI/UX designer', [3]], ['Data analyst', [4]], ['Backend engineer', [5]]] }
  ];
  let i = 0, skor = {};
  const body = $('#quizBody');
  const tampil = () => {
    if (i >= Q.length) {
      const [id] = Object.entries(skor).sort((a, b) => b[1] - a[1])[0] || [1];
      const p = DB.program(id) || DB.get().program[0];
      body.innerHTML = `<div class="text-center"><div class="fs-1">🎯</div><p class="mb-1">Program yang cocok untukmu:</p><h3>${esc(p.nama_program)}</h3><p class="text-muted-kk small">${esc(p.deskripsi)}</p><a class="btn btn-cta me-2" href="detail.html?id=${p.id_program}">Lihat program</a><button class="btn btn-outline-kk" id="ulangQuiz">Ulangi</button></div>`;
      $('#ulangQuiz').onclick = () => { i = 0; skor = {}; tampil(); };
      return;
    }
    const q = Q[i];
    body.innerHTML = `<div class="mono text-muted-kk mb-1">Pertanyaan ${i + 1} dari ${Q.length}</div><div class="progress mb-3"><div class="progress-bar" style="width:${i / Q.length * 100}%;background:var(--blue)"></div></div><h3 style="font-size:20px" class="mb-3">${q.t}</h3><div class="d-grid gap-2">${q.o.map((o, n) => `<button class="btn btn-outline-kk text-start" data-n="${n}">${o[0]}</button>`).join('')}</div>`;
    $$('button[data-n]', body).forEach(b => b.onclick = () => { q.o[b.dataset.n][1].forEach(id => skor[id] = (skor[id] || 0) + 1); i++; tampil(); });
  };
  $('#quizBtn').onclick = () => { i = 0; skor = {}; tampil(); new bootstrap.Modal('#modalQuiz').show(); };
}

/* ---------- Admin ---------- */
function initAdmin() {
  const PASS = 'admin123';
  const ok = () => { try { return sessionStorage.getItem('kk_admin') === '1'; } catch (e) { return window._adm; } };
  const login = $('#loginBox'), panel = $('#adminPanel');
  const tampil = () => { login.classList.toggle('d-none', ok()); panel.classList.toggle('d-none', !ok()); if (ok()) renderAdmin(); };
  $('#formLogin').addEventListener('submit', e => {
    e.preventDefault();
    if ($('#fPass').value === PASS) { try { sessionStorage.setItem('kk_admin', '1'); } catch (er) { window._adm = true; } tampil(); }
    else $('#loginErr').classList.remove('d-none');
  });
  $('#logout').onclick = () => { try { sessionStorage.removeItem('kk_admin'); } catch (e) {} window._adm = false; tampil(); };
  $('#resetData').onclick = () => { if (confirm('Kembalikan data program dan pendaftar ke kondisi awal? Perubahan yang sudah dibuat akan hilang.')) { DB.reset(); renderAdmin(); } };

  const modal = new bootstrap.Modal('#modalProgram');
  const fp = $('#formProgram');
  $('#tambahProgram').onclick = () => {
    fp.reset(); fp.classList.remove('was-validated'); $('#pId').value = '';
    $('#modalProgramJudul').textContent = 'Tambah Program'; $('#blokBatch').classList.remove('d-none');
    $('#pTgl').required = $('#pKuota').required = true; modal.show();
  };
  fp.addEventListener('submit', e => {
    e.preventDefault();
    if (!fp.checkValidity()) { fp.classList.add('was-validated'); return; }
    const id = $('#pId').value;
    const kur = $('#pKur').value.split('\n').map(s => s.trim()).filter(Boolean);
    const data = {
      nama_program: $('#pNama').value.trim(), kategori: $('#pKat').value, level: $('#pLevel').value,
      durasi: Number($('#pDurasi').value), harga: Number($('#pHarga').value), deskripsi: $('#pDesk').value.trim(),
      teknologi: $('#pTek').value.split(',').map(s => s.trim()).filter(Boolean),
      kurikulum: kur.length ? kur : ['Materi akan diumumkan']
    };
    if (id) data.id_program = Number(id); else { data.tanggal_mulai_batch = $('#pTgl').value; data.kuota_batch = Number($('#pKuota').value); }
    DB.simpanProgram(data); modal.hide(); renderAdmin();
  });

  function renderAdmin() {
    const d = DB.get();
    $('#aProgram').textContent = d.program.length; $('#aDaftar').textContent = d.pendaftaran.length;
    $('#aLunas').textContent = d.pendaftaran.filter(p => p.status_bayar === 'lunas').length;
    $('#aBelum').textContent = d.pendaftaran.filter(p => p.status_bayar !== 'lunas').length;
    $('#tbProgram').innerHTML = d.program.map(p => `<tr>
      <td><div class="fw-semibold">${esc(p.nama_program)}</div><small class="text-muted-kk">${esc(p.kategori)}</small></td>
      <td>${esc(p.level)}</td><td>${p.durasi} bln</td><td>${rupiah(p.harga)}</td><td>${DB.batchesOf(p.id_program).length}</td>
      <td class="text-end text-nowrap"><button class="btn btn-sm btn-outline-kk" data-edit="${p.id_program}"><i class="bi bi-pencil"></i></button> <button class="btn btn-sm btn-outline-danger" data-del="${p.id_program}"><i class="bi bi-trash"></i></button></td></tr>`).join('') || '<tr><td colspan="6" class="text-center text-muted-kk py-4">Belum ada program.</td></tr>';
    $$('[data-edit]').forEach(b => b.onclick = () => {
      const p = DB.program(b.dataset.edit); fp.classList.remove('was-validated');
      $('#modalProgramJudul').textContent = 'Ubah Program'; $('#pId').value = p.id_program; $('#pNama').value = p.nama_program; $('#pKat').value = p.kategori; $('#pLevel').value = p.level;
      $('#pDurasi').value = p.durasi; $('#pHarga').value = p.harga; $('#pDesk').value = p.deskripsi; $('#pTek').value = p.teknologi.join(', '); $('#pKur').value = p.kurikulum.join('\n');
      $('#blokBatch').classList.add('d-none'); $('#pTgl').required = $('#pKuota').required = false; modal.show();
    });
    $$('[data-del]').forEach(b => b.onclick = () => { const p = DB.program(b.dataset.del); if (confirm(`Hapus program "${p.nama_program}" beserta batch dan pendaftarnya?`)) { DB.hapusProgram(p.id_program); renderAdmin(); } });

    const filter = $('#fStatus').value;
    const rows = d.pendaftaran.filter(p => !filter || p.status_bayar === filter).map(pd => {
      const ps = d.peserta.find(x => x.id_peserta == pd.id_peserta), b = DB.batch(pd.id_batch), pr = b && DB.program(b.id_program);
      return `<tr><td class="mono">${esc(pd.kode)}</td><td><div class="fw-semibold">${esc(ps?.nama)}</div><small class="text-muted-kk">${esc(ps?.email)} · ${esc(ps?.no_hp)}</small></td>
        <td>${esc(pr?.nama_program || '-')}<br><small class="text-muted-kk">${b ? tgl(b.tanggal_mulai) : ''}</small></td><td>${badgeStatus(pd.status_bayar)}</td>
        <td class="text-end text-nowrap"><button class="btn btn-sm ${pd.status_bayar === 'lunas' ? 'btn-outline-secondary' : 'btn-navy'}" data-toggle="${pd.id_pendaftaran}">${pd.status_bayar === 'lunas' ? 'Tandai belum bayar' : 'Tandai lunas'}</button> <button class="btn btn-sm btn-outline-danger" data-delpd="${pd.id_pendaftaran}"><i class="bi bi-trash"></i></button></td></tr>`;
    });
    $('#tbDaftar').innerHTML = rows.join('') || '<tr><td colspan="5" class="text-center text-muted-kk py-4">Belum ada pendaftar.</td></tr>';
    $$('[data-toggle]').forEach(b => b.onclick = () => { const pd = d.pendaftaran.find(x => x.id_pendaftaran == b.dataset.toggle); DB.setStatus(pd.id_pendaftaran, pd.status_bayar === 'lunas' ? 'belum bayar' : 'lunas'); renderAdmin(); });
    $$('[data-delpd]').forEach(b => b.onclick = () => { if (confirm('Hapus data pendaftaran ini?')) { DB.hapusPendaftaran(b.dataset.delpd); renderAdmin(); } });
  }
  $('#fStatus').onchange = () => renderAdmin();
  tampil();
}

/* ---------- Smooth scroll & menu aktif di beranda ---------- */
function navScroll() {
  if (PAGE !== 'beranda') return;
  const update = () => {
    let aktif = 'beranda';
    ['beranda', 'program', 'mentor'].forEach(id => {
      if (document.getElementById(id).getBoundingClientRect().top <= 120) aktif = id;
    });
    $$('#menu .nav-link[href^="#"]').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + aktif));
  };
  addEventListener('scroll', update, { passive: true });
  // tutup menu HP setelah diklik
  $$('#menu a[href^="#"]').forEach(a => a.addEventListener('click', () => bootstrap.Collapse.getInstance($('#menu'))?.hide()));
  // kalau datang dari halaman lain, langsung ke bagiannya
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  update();
}

document.addEventListener('DOMContentLoaded', () => {
  renderLayout();
  pages[PAGE]?.();
  reveal();
  navScroll();
});