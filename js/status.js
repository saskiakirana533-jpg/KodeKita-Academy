// Cek Status membaca langsung dari Firestore (menggantikan pages.status di app.js)
import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

pages.status = function () {
  const form = $('#formStatus'), out = $('#hasilStatus');
  const peringatan = isi => out.innerHTML = `<div class="alert alert-warning"><i class="bi bi-exclamation-triangle"></i> ${isi}</div>`;
  const baris = (label, isi) => `<dt class="col-sm-4">${label}</dt><dd class="col-sm-8">${esc(isi)}</dd>`;

  async function cari(teks) {
    const kode = teks.trim().toUpperCase();
    if (!/^KK-[A-Z0-9]+$/.test(kode)) return peringatan('Nomor registrasi diawali <span class="mono">KK-</span>, contohnya <span class="mono">KK-AB12CD</span>.');
    out.innerHTML = '<p class="text-center text-muted-kk">Mencari...</p>';
    try {
      const snap = await getDoc(doc(db, 'pendaftaran', kode));
      if (!snap.exists()) return peringatan(`Kode <span class="mono">${esc(kode)}</span> tidak ditemukan. Periksa kembali penulisannya.`);
      const d = snap.data(), b = DB.batch(d.id_batch), lunas = d.status_bayar === 'lunas';
      out.innerHTML = `<div class="card-flat p-4">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3"><div><div class="text-muted-kk small">Nomor registrasi</div><span class="mono fw-bold fs-5">${esc(d.kode)}</span></div>${badgeStatus(d.status_bayar)}</div>
        <dl class="row mb-0">
          ${baris('Nama', d.nama)}${baris('Program', d.program)}${baris('Batch mulai', b ? tgl(b.tanggal_mulai) : '-')}
          ${baris('Tanggal daftar', tgl(d.tanggal))}${baris('Biaya', rupiah(d.harga))}${lunas ? baris('Kode transaksi', d.kode_transaksi || '-') : ''}
        </dl>
        <div class="alert alert-${lunas ? 'success' : 'warning'} mt-3 mb-0">${lunas ? 'Pembayaran sudah diterima.' : 'Pembayaran belum diterima.'}
          <a class="alert-link" href="bayar.html?kode=${encodeURIComponent(d.kode)}">${lunas ? 'Lihat bukti transaksi' : 'Bayar sekarang'}</a></div>
        ${lunas ? `<a class="btn btn-cta mt-3" href="bayar.html?kode=${encodeURIComponent(d.kode)}#kartuAkun"><i class="bi bi-person-plus"></i> Buat akun</a> <a class="btn btn-outline-kk mt-3" href="login.html">Sudah punya akun? Masuk</a>` : ''}
      </div>`;
    } catch (err) {
      console.error(err);
      peringatan('Gagal mengambil data. Periksa internetmu lalu coba lagi.');
    }
  }

  form.addEventListener('submit', e => { e.preventDefault(); cari($('#fKode').value); });
  const k0 = qs('kode'); if (k0) { $('#fKode').value = k0; cari(k0); }
};