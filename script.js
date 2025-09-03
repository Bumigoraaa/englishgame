// script.js
const soal = {
  "apple": "apel",
  "book": "buku",
  "cat": "kucing",
  "house": "rumah",
  "school": "sekolah",
  "teacher": "guru",
  "car": "mobil",
  "dog": "anjing",
  "water": "air",
  "friend": "teman"
};

let kataRandom = [];
let skor = 0;
let indexSoal = 0;
let namaPemain = "";

const elIntro = document.getElementById("intro");
const elNama = document.getElementById("nama");
const elBtnMulai = document.getElementById("btnMulai");
const elGame = document.getElementById("game");
const elSoal = document.getElementById("soal");
const elJawaban = document.getElementById("jawaban");
const elBtnSubmit = document.getElementById("btnSubmit");
const elFeedback = document.getElementById("feedback");
const elSkor = document.getElementById("skor");
const elSelesai = document.getElementById("selesai");
const elHasil = document.getElementById("hasil");
const elBtnUlang = document.getElementById("btnUlang");

elBtnMulai.addEventListener("click", mulaiGame);
elBtnSubmit.addEventListener("click", cekJawaban);
elBtnUlang.addEventListener("click", () => location.reload());

function mulaiGame() {
  namaPemain = elNama.value.trim();
  if (!namaPemain) {
    alert("Masukkan nama dulu!");
    return;
  }

  elIntro.classList.add("hidden");
  elNama.classList.add("hidden");
  elBtnMulai.classList.add("hidden");
  elGame.classList.remove("hidden");

  kataRandom = Object.keys(soal)
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  tampilkanSoal();
}

function tampilkanSoal() {
  if (indexSoal < kataRandom.length) {
    elSoal.textContent = `Soal ${indexSoal + 1}: Apa arti dari "${kataRandom[indexSoal]}" ?`;
    elJawaban.value = "";
    elFeedback.textContent = "";
    elJawaban.focus();
  } else {
    selesaiGame();
  }
}

function cekJawaban() {
  const jawaban = elJawaban.value.trim().toLowerCase();
  const kata = kataRandom[indexSoal];

  if (jawaban === soal[kata]) {
    elFeedback.textContent = "✅ Betul!";
    skor += 20;
  } else {
    elFeedback.textContent = `❌ Salah! Jawaban benar: ${soal[kata]}`;
  }

  indexSoal++;
  elSkor.textContent = `Skor: ${skor}`;
  setTimeout(tampilkanSoal, 900);
}

function selesaiGame() {
  elGame.classList.add("hidden");
  elSelesai.classList.remove("hidden");

  let hasil = `Skor akhir ${namaPemain}: ${skor} dari 100. `;
  if (skor === 100) {
    hasil += "🔥 PERFECT! Kamu master Bahasa Inggris!";
  } else if (skor >= 60) {
    hasil += "👍 Mantap, lumayan jago!";
  } else {
    hasil += "💪 Masih perlu belajar lagi, semangat!";
  }

  elHasil.textContent = hasil;
}
