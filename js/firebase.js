import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore, doc, runTransaction, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDgGshXxphKOYrDqewp6Jy_zvLIX_sCfeY",
  authDomain: "kodekita-academy.firebaseapp.com",
  projectId: "kodekita-academy",
  storageBucket: "kodekita-academy.firebasestorage.app",
  messagingSenderId: "449311687736",
  appId: "1:449311687736:web:ec6c69a988bfadc2fb12cd"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Simpan pendaftaran. Nomor registrasi dipakai sebagai ID dokumen supaya tidak kembar.
window.simpanKeFirestore = async function (data) {
  let kode = data.kode;
  while (true) {
    const ref = doc(db, "pendaftaran", kode);
    const berhasil = await runTransaction(db, async t => {
      if ((await t.get(ref)).exists()) return false;   // sudah dipakai
      t.set(ref, { ...data, email: data.email.toLowerCase(), kode, dibuat: serverTimestamp() });
      return true;
    });
    if (berhasil) return kode;
    kode = DB.newKode();   // buat kode baru lalu coba lagi
  }
};