// -------------------------
// CONFIG FIREBASE
// -------------------------
const firebaseConfig = {
  apiKey: "AIzaSyAyHkrygv7XkpEiDBMcZtFmTyj_6Gcv7L4",
  authDomain: "comprami.firebaseapp.com",
  projectId: "comprami",
  storageBucket: "comprami.firebasestorage.app",
  messagingSenderId: "610772663080",
  appId: "1:610772663080:web:6938a736fbe64e0511ae1d",
  measurementId: "G-FN8JSK0JZK"
};


firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// -------------------------
// CONFIG GETFORM
// -------------------------
const GETFORM_URL = "https://getform.io/f/allgjrpa";

// -------------------------
// LOGIN PAGE (index.html)
// -------------------------
if (document.getElementById("btn-login")) {
  document.getElementById("btn-login").addEventListener("click", () => {
    window.location.href = "profile.html";
  });
}

// -------------------------
// PROFILE PAGE (profile.html)
// -------------------------
if (document.getElementById("save-profile")) {
  document.getElementById("save-profile").addEventListener("click", async () => {

    const username = document.getElementById("username").value.trim();
    const numero = document.getElementById("numero").value.trim();
    const posizione = document.getElementById("posizione").value.trim();
    const foto = document.getElementById("foto").files[0];

    if (!username || !numero) {
      alert("Compila tutti i campi obbligatori.");
      return;
    }

    // Envoi Getform (email)
    const formData = new FormData();
    formData.append("username", username);
    formData.append("numero", numero);
    formData.append("posizione", posizione);
    if (foto) {
      formData.append("foto", foto);
    }

    await fetch(GETFORM_URL, {
      method: "POST",
      body: formData
    });

    // Sauvegarde Firebase
    await db.collection("profili").add({
      username: username,
      numero: numero,
      posizione: posizione,
      timestamp: new Date()
    });

    alert("Profilo salvato con successo!");

    window.location.href = "index.html";
  });
}

// -------------------------
// BOUTON PAYER
// -------------------------
if (document.getElementById("btn-pay")) {
  document.getElementById("btn-pay").addEventListener("click", () => {
    alert("Pagamento inviato. L’azienda procederà tramite PayPal.");
  });
}

// -------------------------
// DEMANDE DE REMBOURSEMENT
// -------------------------
if (document.getElementById("btn-refund")) {
  document.getElementById("btn-refund").addEventListener("click", () => {
    alert("Richiesta di rimborso inviata all’azienda.");
  });
}
