// script.js - Biodata Dika Pratama Putra

// ===== 1. HITUNG UMUR OTOMATIS =====
// GANTI tanggal ini (format YYYY-MM-DD) dengan tanggal lahir Anda yang sebenarnya
const tglLahir = new Date("2007-06-07");

function hitungUmur(tgl) {
  const kini = new Date();
  let umur = kini.getFullYear() - tgl.getFullYear();
  const belumUlangTahun = kini < new Date(kini.getFullYear(), tgl.getMonth(), tgl.getDate());
  return belumUlangTahun ? umur - 1 : umur;
}
document.getElementById("umur").textContent = hitungUmur(tglLahir) + " tahun";
document.getElementById("tglLahirTeks").textContent =
  tglLahir.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

// ===== 2. JAM & TANGGAL HARI INI =====
function perbaruiJam() {
  const sekarang = new Date();
  document.getElementById("jam").textContent = sekarang.toLocaleTimeString("id-ID");
  document.getElementById("tanggal").textContent = sekarang.toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}
perbaruiJam();
setInterval(perbaruiJam, 1000);

// ===== 3. MODE GELAP / TERANG =====
const btnTema = document.getElementById("btnTema");
function setTema(gelap) {
  document.body.classList.toggle("gelap", gelap);
  btnTema.textContent = gelap ? "☀️ Mode terang" : "🌙 Mode gelap";
  btnTema.setAttribute("aria-pressed", String(gelap));
  try { localStorage.setItem("tema", gelap ? "gelap" : "terang"); } catch (e) { /* abaikan */ }
}
let temaTersimpan = null;
try { temaTersimpan = localStorage.getItem("tema"); } catch (e) { /* abaikan */ }
setTema(temaTersimpan === "gelap");
btnTema.addEventListener("click", () => setTema(!document.body.classList.contains("gelap")));

// ===== 4. TAB RIWAYAT PENDIDIKAN =====
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => { t.classList.remove("aktif"); t.setAttribute("aria-selected", "false"); });
    panels.forEach((p) => p.classList.remove("aktif"));
    tab.classList.add("aktif");
    tab.setAttribute("aria-selected", "true");
    document.getElementById("tab-" + tab.dataset.tab).classList.add("aktif");
  });
});

// ===== 5. DATA KEAHLIAN (array of object) + PERULANGAN =====
const dataKeahlian = [
  { nama: "HTML & CSS", level: 30 },
  { nama: "JavaScript", level: 10 },
  { nama: "ESP32 / Mikrokontroler", level: 10 },
  { nama: "Jaringan Komputer", level: 10 },
  { nama: "Cybersecurity (dasar)", level: 10 }
];

const daftarSkill = document.getElementById("daftarSkill");
dataKeahlian.forEach((skill, i) => {
  const li = document.createElement("li");
  li.style.animationDelay = i * 0.1 + "s";
  li.innerHTML =
    '<div class="skill-top"><span>' + skill.nama + "</span><span>" + skill.level + '%</span></div>' +
    '<div class="bar"><span data-level="' + skill.level + '"></span></div>';
  daftarSkill.appendChild(li);
});
// Animasi bar saat halaman siap
requestAnimationFrame(() => {
  setTimeout(() => {
    document.querySelectorAll(".bar span").forEach((b) => { b.style.width = b.dataset.level + "%"; });
  }, 100);
});

// ===== 6. VALIDASI FORM (pesan di halaman, tanpa alert) =====
const form = document.getElementById("formKontak");
const pesanForm = document.getElementById("pesanForm");
const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function tampilPesan(teks, jenis) {
  pesanForm.textContent = teks;
  pesanForm.className = "pesan-form " + jenis;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const kolom = ["nama", "email", "subjek", "pesan"];
  kolom.forEach((id) => document.getElementById(id).classList.remove("salah"));

  for (const id of kolom) {
    const el = document.getElementById(id);
    if (el.value.trim() === "") {
      el.classList.add("salah");
      el.focus();
      tampilPesan("Kolom " + id + " tidak boleh kosong.", "error");
      return;
    }
  }
  const emailEl = document.getElementById("email");
  if (!polaEmail.test(emailEl.value.trim())) {
    emailEl.classList.add("salah");
    emailEl.focus();
    tampilPesan("Format email tidak valid. Contoh: nama@email.com", "error");
    return;
  }
  tampilPesan("Terima kasih, " + document.getElementById("nama").value.trim() + "! Pesan Anda berhasil dikirim.", "sukses");
  form.reset();
});

// ===== 7. TOMBOL KEMBALI KE ATAS =====
const btnAtas = document.getElementById("btnAtas");
window.addEventListener("scroll", () => {
  btnAtas.classList.toggle("tampil", window.scrollY > 300);
});
btnAtas.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
