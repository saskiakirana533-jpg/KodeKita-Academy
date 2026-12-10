import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const pesan = (jenis, isi) => $('#pesanLogin').innerHTML = `<div class="alert alert-${jenis} py-2 small">${isi}</div>`;

onAuthStateChanged(auth, u => { if (u) location.href = 'akun.html'; });   // sudah masuk

$('#formLogin').addEventListener('submit', async e => {
  e.preventDefault();
  const tombol = e.target.querySelector('[type="submit"]'); tombol.disabled = true; tombol.textContent = 'Masuk...';
  try {
    await signInWithEmailAndPassword(auth, $('#lEmail').value.trim(), $('#lPass').value);
    location.href = 'akun.html';
  } catch (err) {
    console.error(err);
    pesan('danger', ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-email'].includes(err.code) ? 'Email atau password salah.' : 'Gagal masuk. Periksa internetmu lalu coba lagi.');
    tombol.disabled = false; tombol.textContent = 'Masuk';
  }
});

$('#lupa').addEventListener('click', async e => {
  e.preventDefault();
  const email = $('#lEmail').value.trim();
  if (!email) return pesan('warning', 'Isi email dulu, lalu klik Lupa password.');
  try { await sendPasswordResetEmail(auth, email); } catch (err) { console.error(err); }
  pesan('success', 'Kalau email itu terdaftar, tautan untuk mengatur ulang password sudah dikirim. Cek juga folder spam.');
});
