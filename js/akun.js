import { db, auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

$('#keluar').onclick = async () => { await signOut(auth); location.href = 'login.html'; };

onAuthStateChanged(auth, async u => {
  if (!u) { location.href = 'login.html'; return; }       // belum masuk
  $('#emailAkun').textContent = u.email; $('#keluar').classList.remove('d-none');
  const out = $('#daftarProgram');
  try {
    const snap = await getDocs(query(collection(db, 'pendaftaran'), where('email', '==', u.email.toLowerCase())));
    const data = snap.docs.map(x => x.data());
    out.innerHTML = data.map(d => {
      const b = DB.batch(d.id_batch), lunas = d.status_bayar === 'lunas';
      return `<div class="card-flat p-4"><div class="d-flex justify-content-between flex-wrap gap-2 mb-2"><h3 class="mb-0" style="font-size:20px">${esc(d.program)}</h3>${badgeStatus(d.status_bayar)}</div>
        <div class="small text-muted-kk">Nomor registrasi <span class="mono">${esc(d.kode)}</span>${b ? ' · Mulai ' + tgl(b.tanggal_mulai) : ''}${lunas && d.kode_transaksi ? '<br>Kode transaksi <span class="mono">' + esc(d.kode_transaksi) + '</span>' : ''}</div>
        <a class="btn btn-sm ${lunas ? 'btn-outline-kk' : 'btn-cta'} mt-3" href="bayar.html?kode=${encodeURIComponent(d.kode)}">${lunas ? 'Lihat bukti transaksi' : 'Bayar sekarang'}</a></div>`;
    }).join('') || '<p class="text-muted-kk">Belum ada pendaftaran untuk email ini. <a href="daftar.html">Daftar program</a>.</p>';
  } catch (err) {
    console.error(err);
    out.innerHTML = '<div class="alert alert-danger">Gagal memuat data. Muat ulang halaman.</div>';
  }
});
