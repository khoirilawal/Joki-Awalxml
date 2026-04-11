/* =====================================================
   INIT AOS (ANIMATION ON SCROLL)
   hanya jalan sekali & durasi 900ms
===================================================== */
AOS.init({
  duration: 900,
  once: true
});

/* =====================================================
   MODE TOGGLE (DARK / LIGHT)
===================================================== */
function toggleMode(){
  document.body.classList.toggle("light");
}

/* =====================================================
   DATA HARGA PER RANK
===================================================== */
const hargaRank = {
  Epic: 3000,
  Legend: 5000,
  Mythic: 7000
};

/* =====================================================
   AMBIL ELEMENT FORM
===================================================== */
const form       = document.getElementById("orderForm");
const nick       = document.getElementById("nick");
const rank       = document.getElementById("rank");
const bintang    = document.getElementById("bintang");
const role       = document.getElementById("role");
const hero       = document.getElementById("hero");
const hargaEl    = document.getElementById("harga");
const estimasiEl = document.getElementById("estimasi");
const btn        = form.querySelector("button");

/* =====================================================
   HITUNG TOTAL HARGA
===================================================== */
function hitungHarga(){
  const total = (hargaRank[rank.value] || 0) * (bintang.value || 0);
  hargaEl.textContent = `Rp ${total.toLocaleString("id-ID")}`;
  hargaEl.classList.add("price-glow");
  setTimeout(()=> hargaEl.classList.remove("price-glow"), 300);
}

/* =====================================================
   HITUNG ESTIMASI WAKTU
===================================================== */
function hitungEstimasi(){
  let jamPerBintang = 0;
  if(rank.value === "Epic")   jamPerBintang = 0.5;
  if(rank.value === "Legend") jamPerBintang = 0.5;
  if(rank.value === "Mythic") jamPerBintang = 1;

  const totalJam = jamPerBintang * (bintang.value || 0);
  estimasiEl.textContent = totalJam ? `${totalJam} Jam` : "-";
}

/* =====================================================
   EVENT INPUT FORM
===================================================== */
rank.addEventListener("change", ()=>{hitungHarga(); hitungEstimasi();});
bintang.addEventListener("input", ()=>{hitungHarga(); hitungEstimasi();});

/* =====================================================
   SUBMIT ORDER KE WHATSAPP
===================================================== */
form.addEventListener("submit", e=>{
  e.preventDefault();
  btn.innerHTML = "⏳ Memproses...";
  btn.disabled = true;

  const pesan = `
Halo Admin Joki ML 🔥
Nick: ${nick.value}
Rank: ${rank.value}
Bintang: ${bintang.value}
Role: ${role.value || "-"}
Hero: ${hero.value || "-"}
Total: ${hargaEl.textContent}
`;

  setTimeout(()=>{
    window.open(
      `https://wa.me/6285878884169?text=${encodeURIComponent(pesan)}`,
      "_blank"
    );
    btn.innerHTML = "ORDER SEKARANG";
    btn.disabled = false;
  }, 800);
});

/* =====================================================
   ROTASI TESTIMONI OTOMATIS
===================================================== */
const testimoni = [
  '⭐⭐⭐⭐⭐ "Rank naik sehari!"',
  '⭐⭐⭐⭐⭐ "Admin fast response"',
  '⭐⭐⭐⭐⭐ "Akun aman no drama"'
];
let indexTesti = 0;
setInterval(()=>{
  document.getElementById("testi").textContent = testimoni[indexTesti];
  indexTesti = (indexTesti + 1) % testimoni.length;
}, 3000);

/* =====================================================
   IDLE USER REMINDER
===================================================== */
let idleTimer;
const idleBox = document.getElementById("idleReminder");
const IDLE_TIME = 20000;

function showIdleReminder(){ idleBox.classList.add("show"); }
function resetIdleTimer(){
  clearTimeout(idleTimer);
  idleBox.classList.remove("show");
  idleTimer = setTimeout(showIdleReminder, IDLE_TIME);
}
["mousemove","keydown","scroll","click","touchstart"].forEach(evt=>{
  document.addEventListener(evt, resetIdleTimer);
});
resetIdleTimer();

/* =====================================================
   GLITCH SAAT SCROLL
===================================================== */
const glitch = document.querySelector('.glitch-pro');
let scrollTimeout;
window.addEventListener('scroll', ()=>{
  if(!glitch) return;
  glitch.classList.add('scroll-active');
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(()=> glitch.classList.remove('scroll-active'), 150);
});
setTimeout(()=> glitch?.classList.add('neon'), 200);

/* =====================================================
   PAKET COMBO CLICK → WHATSAPP
===================================================== */
document.querySelectorAll('.paket-combo-card').forEach(card=>{
  card.addEventListener('click', ()=>{
    const rankPaket = card.dataset.rank || "-";
    const bintangPaket = card.dataset.bintang || "-";
    const pesan = `
Halo Admin Joki ML 🔥
Saya mau order Paket Combo:
Rank: ${rankPaket}
Bintang: ${bintangPaket}
Nick: -
Role: -
Hero: -
Total: -
`;
    window.open(
      `https://wa.me/6285878884169?text=${encodeURIComponent(pesan)}`,
      "_blank"
    );
  });
});
/* =====================================================
   PAKET COMBO PRO (UPGRADE)
===================================================== */

document.querySelectorAll('.paket-combo-card').forEach(card=>{
  card.addEventListener('click', ()=>{

    const rankPaket    = card.dataset.rank || "-";
    const bintangPaket = card.dataset.bintang || "-";

    // =========================
    // DISKON OTOMATIS
    // =========================
    let hargaAsli = 0;

    if(rankPaket === "Epic")   hargaAsli = 3000 * bintangPaket;
    if(rankPaket === "Legend") hargaAsli = 5000 * bintangPaket;
    if(rankPaket === "Mythic") hargaAsli = 7000 * bintangPaket;

    const diskon = 0.2; // 20% diskon
    const hargaFinal = hargaAsli - (hargaAsli * diskon);

    // =========================
    // EFEK KLIK (ANIMASI)
    // =========================
    card.style.transform = "scale(0.95)";
    setTimeout(()=> card.style.transform = "scale(1)", 150);

    // =========================
    // FORMAT PESAN LEBIH PRO
    // =========================
    const pesan = `
🔥 ORDER PAKET JOKI ML 🔥

📦 Paket : ${rankPaket}
⭐ Bintang : ${bintangPaket}

💸 Harga Normal : Rp ${hargaAsli.toLocaleString("id-ID")}
🎯 Diskon 20% : Rp ${hargaFinal.toLocaleString("id-ID")}

Nick : -
Role : -
Hero : -

Mohon diproses ya admin 🙏
`;

    window.open(
      `https://wa.me/6285878884169?text=${encodeURIComponent(pesan)}`,
      "_blank"
    );
  });
});

// =======================
// COUNTDOWN PROMO
// =======================
const countdownEl = document.getElementById("countdown");

// set waktu 1 jam dari sekarang
let waktuPromo = new Date().getTime() + (60 * 60 * 1000);

setInterval(()=>{
  const sekarang = new Date().getTime();
  const sisa = waktuPromo - sekarang;

  const menit = Math.floor((sisa % (1000*60*60)) / (1000*60));
  const detik = Math.floor((sisa % (1000*60)) / 1000);

  countdownEl.textContent = `🔥 Promo berakhir dalam ${menit}m ${detik}s`;
},1000);

// =======================
// FAKE LIVE ORDER
// =======================
const liveBox = document.getElementById("liveOrder");

const namaRandom = ["Budi","Rizky","Andi","Fajar","Dika","Asep","Rian"];
const rankRandom = ["Epic","Legend","Mythic"];

setInterval(()=>{
  const nama = namaRandom[Math.floor(Math.random()*namaRandom.length)];
  const rank = rankRandom[Math.floor(Math.random()*rankRandom.length)];

  liveBox.textContent = `🔥 ${nama} baru saja order Joki ${rank}`;

  liveBox.classList.add("show");

  setTimeout(()=>{
    liveBox.classList.remove("show");
  },3000);

},6000);

// =======================
// AUTO SUGGEST NICK
// =======================
const nickList = ["ProPlayer123","NoobSlayer","DarkHero","MythicKing"];

nick.addEventListener("focus", ()=>{
  nick.value = nickList[Math.floor(Math.random()*nickList.length)];
});

const notif = document.getElementById("notif");

function showNotif(text){
  notif.textContent = text;
  notif.classList.add("show");
  setTimeout(()=> notif.classList.remove("show"),2000);
}