// Halaman pembayaran (simulasi). $, esc, rupiah, DB berasal dari app.js dan db.js
import { db, auth } from "./firebase.js";
import { createUserWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, getDoc, runTransaction, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const kode = (qs('kode') || '').trim().toUpperCase();
const pesan = $('#pesanBayar'), area = $('#areaBayar'), hasil = $('#hasilBayar'), form = $('#formBayar');

const baris = (label, isi) => `<div class="d-flex justify-content-between gap-3 py-2 border-bottom"><span class="text-muted-kk">${label}</span><strong class="text-end">${esc(isi)}</strong></div>`;

function kodeTransaksi() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const acak = Array.from({ length: 6 }, () => abc[Math.floor(Math.random() * abc.length)]).join('');
  return 'TRX-' + new Date().toLocaleDateString('en-CA').replaceAll('-', '') + '-' + acak;
}

function tampilBerhasil(d) {
  pesan.classList.add('d-none'); area.classList.add('d-none');
  const b = DB.batch(d.id_batch);
  const waktu = d.dibayar?.toDate ? d.dibayar.toDate() : new Date();
  hasil.innerHTML = `<div class="card-flat p-4 mx-auto text-center" style="max-width:520px">
    <div class="hanya-cetak fw-bold mb-2">KodeKita Academy · Bukti Transaksi</div>
    <div class="fs-1" style="color:var(--ok)"><i class="bi bi-check-circle-fill"></i></div>
    <h2>Pembayaran berhasil!</h2>
    <div class="kode-badge my-3">${esc(d.kode_transaksi)}</div>
    <div class="text-start">${baris('Nomor registrasi', d.kode)}${baris('Nama', d.nama)}${baris('Program', d.program)}${baris('Batch mulai', b ? tgl(b.tanggal_mulai) : '-')}${baris('Tanggal bayar', waktu.toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' }))}${baris('Metode', d.metode)}${baris('Total', rupiah(d.harga))}${baris('Status', 'LUNAS')}</div>
    <div class="hanya-cetak small mt-3">Pembayaran simulasi untuk keperluan demo, tidak ada uang yang berpindah.</div>
    <div class="no-print d-flex gap-2 justify-content-center flex-wrap mt-4">
      <button class="btn btn-cta" id="cetak"><i class="bi bi-printer"></i> Cetak / Simpan PDF</button>
      <a class="btn btn-outline-kk" href="index.html">Kembali ke Beranda</a>
    </div></div>`;
  $('#cetak').onclick = () => window.print();
  buatAkun(d);
  // samakan data di browser supaya halaman Cek Status ikut "lunas"
  const lokal = DB.get().pendaftaran.find(p => p.kode === d.kode);
  if (lokal) DB.setStatus(lokal.id_pendaftaran, 'lunas');
}

async function bayar(metode) {
  const ref = doc(db, 'pendaftaran', kode);
  while (true) {
    const trx = kodeTransaksi();
    const refTrx = doc(db, 'transaksi', trx);
    const data = await runTransaction(db, async t => {
      const daftar = await t.get(ref);
      if (!daftar.exists()) throw new Error('Pendaftaran tidak ditemukan');
      const d = daftar.data();
      if (d.status_bayar === 'lunas') return d;          // jangan bayar dua kali
      if ((await t.get(refTrx)).exists()) return null;   // kode kembar, ulangi
      const baru = { status_bayar: 'lunas', kode_transaksi: trx, metode };
      t.update(ref, { ...baru, dibayar: serverTimestamp() });
      t.set(refTrx, { kode_transaksi: trx, kode_registrasi: kode, metode, total: d.harga, waktu: serverTimestamp() });
      return { ...d, ...baru };
    });
    if (data) return data;
  }
}

const nomor = () => $('#nomorTujuan').textContent = form.querySelector('input:checked').dataset.nomor;
form.addEventListener('change', nomor);
nomor();

form.addEventListener('submit', async e => {
  e.preventDefault();
  const tombol = form.querySelector('[type="submit"]');
  tombol.disabled = true; tombol.textContent = 'Memproses...';
  try {
    tampilBerhasil(await bayar(form.querySelector('input:checked').value));
  } catch (err) {
    console.error(err);
    hasil.innerHTML = '<div class="alert alert-danger mt-3">Pembayaran gagal diproses. Periksa internetmu lalu coba lagi.</div>';
    tombol.disabled = false; tombol.textContent = 'Konfirmasi Bayar';
  }
});

// muat data pendaftaran
try {
  const snap = kode ? await getDoc(doc(db, 'pendaftaran', kode)) : null;
  if (!snap || !snap.exists()) {
    pesan.innerHTML = 'Nomor registrasi tidak ditemukan. <a href="daftar.html">Daftar dulu</a>.';
  } else if (snap.data().status_bayar === 'lunas') {
    tampilBerhasil(snap.data());
  } else {
    const d = snap.data();
    $('#rincian').innerHTML = baris('Nomor registrasi', d.kode) + baris('Nama', d.nama) + baris('Program', d.program) + `<div class="price mt-3">${rupiah(d.harga)}</div>`;
    pesan.classList.add('d-none'); area.classList.remove('d-none');
  }
} catch (err) {
  console.error(err);
  pesan.textContent = 'Gagal memuat data. Periksa internetmu lalu muat ulang halaman.';
}

// Setelah lunas: buat akun login dengan email pendaftaran
function buatAkun(d) {
  const email = (d.email || '').toLowerCase();
  hasil.insertAdjacentHTML('beforeend', `<div id="kartuAkun" class="card-flat p-4 mx-auto mt-4 no-print" style="max-width:520px">
    <h3 style="font-size:20px">Buat akun</h3>
    <p class="small text-muted-kk">Dengan akun, kamu bisa masuk kapan saja untuk melihat program dan bukti transaksimu.</p>
    <form id="formAkun" novalidate>
      <label class="form-label fw-semibold">Email</label><input class="form-control mb-3" value="${esc(email)}" disabled>
      <label class="form-label fw-semibold" for="pw1">Password</label><input id="pw1" type="password" class="form-control mb-1" minlength="6" autocomplete="new-password" required>
      <div class="small text-muted-kk mb-3">Minimal 6 karakter.</div>
      <label class="form-label fw-semibold" for="pw2">Ulangi password</label><input id="pw2" type="password" class="form-control mb-3" autocomplete="new-password" required>
      <div id="pesanAkun"></div>
      <button class="btn btn-cta w-100" type="submit">Buat Akun</button>
    </form></div>`);
  onAuthStateChanged(auth, u => {
    if (u && u.email.toLowerCase() === email) $('#kartuAkun').innerHTML = `<p class="mb-2"><i class="bi bi-check-circle-fill" style="color:var(--ok)"></i> Kamu sudah masuk sebagai <strong>${esc(u.email)}</strong>.</p><a class="btn btn-cta" href="akun.html">Buka Akun Saya</a>`;
  });
  const f = $('#formAkun'), pesanAkun = txt => $('#pesanAkun').innerHTML = `<div class="alert alert-danger py-2 small">${txt}</div>`;
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const pw = $('#pw1').value;
    if (pw.length < 6) return pesanAkun('Password minimal 6 karakter.');
    if (pw !== $('#pw2').value) return pesanAkun('Kedua password tidak sama.');
    const tombol = f.querySelector('[type="submit"]'); tombol.disabled = true; tombol.textContent = 'Membuat akun...';
    try {
      await createUserWithEmailAndPassword(auth, email, pw);   // otomatis masuk setelah akun dibuat
    } catch (err) {
      console.error(err);
      pesanAkun(err.code === 'auth/email-already-in-use' ? 'Email ini sudah punya akun. <a href="login.html">Masuk di sini</a>.' : 'Akun gagal dibuat. Periksa internetmu lalu coba lagi.');
      tombol.disabled = false; tombol.textContent = 'Buat Akun';
    }
  });
}