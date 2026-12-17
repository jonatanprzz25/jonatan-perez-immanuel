/* ===== DATA: ubah teks/daftar file di sini ===== */
const PROYEK = [
  { id:'kurlis', judul:'KURLIS-OPTINOMOUS: kursi roda listrik otonom', info:'Skripsi · Teknik Elektro Unsika · 2026',
    isi:'Sistem monitoring dan kontrol berbasis IoT untuk kursi roda listrik otonom. Dashboard web terhubung ke ROS 2 lewat WebSocket (rosbridge). Navigasi LiDAR, berhenti otomatis saat ada objek, dan beralih mode manual/otonom. Pengujian QoS TIPHON (30 percobaan per parameter) masuk kategori Good sampai Very Good.',
    tags:['ROS 2','Raspberry Pi 4B','LiDAR','Motor BLDC','WebSocket'], pdf:'images/proyek/kurlis.pdf', cover:'images/sampul/kurlis.png' },
  { id:'rfidenity', judul:'RFIDenity: smart door lock dua faktor', info:'Proyek kelompok dan publikasi ilmiah · 2026',
    isi:'Kunci pintu yang memverifikasi kartu RFID, lalu mengirim OTP lewat Telegram Bot sebagai lapisan kedua. Memakai dua mikrokontroler (Arduino Mega 2560 dan NodeMCU ESP8266). Hasilnya diterima di Jurnal Manutech dan terbit di JATI.',
    tags:['Arduino Mega 2560','RFID RC522','ESP8266','Telegram Bot','Servo'], pdf:'images/proyek/rfidenity.pdf', cover:'images/sampul/rfidentity.png' },
  { id:'smart-home', judul:'Smart home IoT', info:'Proyek pribadi',
    isi:'Prototipe pemantau suhu, kelembapan, dan cahaya yang mengendalikan LED dan kipas DC. Ada mode otomatis berbasis sensor dan mode manual lewat dashboard. Data dikirim via MQTT dan diolah di Node-RED, dengan aplikasi Android berfitur login.',
    tags:['ESP8266','DHT22','BH1750','MQTT','Node-RED','Android Studio'], pdf:'images/proyek/smart-home.pdf', cover:'images/sampul/smarthome.png' },
  { id:'elektropneumatik', judul:'Simulasi elektropneumatik dan star-delta di FluidSIM', info:'Proyek pribadi · Simulasi software',
    isi:'Dua rangkaian yang saya rancang dan simulasikan di FluidSIM. Pertama, elektropneumatik 3 silinder (A, B, C) dengan relay berurutan dan timer. Kedua, kontrol motor 3 fasa star-delta (kontaktor K1 sampai K3 dan timer T1) yang diuji pada kondisi star lalu delta.',
    tags:['FluidSIM','Elektropneumatik','Relay','Timer','Star-delta'], pdf:'images/proyek/elektropneumatik.pdf', cover:'images/sampul/fluidsim.png' }
];
const TOOLS_DIR = 'images/tools/';   // folder ikon software
const TOOLS = [
  ['arduinoide.png','Arduino IDE','Pemrograman Arduino Mega 2560 pada proyek RFIDenity'],
  ['node-red.png','Node-RED','Alur data dan dashboard pada proyek Smart Home IoT'],
  ['mqtt.png','MQTT','Pengiriman data sensor dan perintah pada Smart Home IoT'],
  ['ros2.png','ROS 2','Middleware sistem kursi roda otonom pada skripsi'],
  ['websocket.png','WebSocket','Komunikasi dashboard web dan ROS 2 lewat rosbridge'],
  ['androidstudio.png','Android Studio','Aplikasi Android dengan fitur login pada Smart Home IoT'],
  ['gxworks2.png','GX Works2','Pemrograman PLC Mitsubishi pada pelatihan PBK BBPVP Bekasi'],
  ['fluidsim.png','FluidSIM','Simulasi elektropneumatik dan star-delta (proyek pribadi)']
];
const GALERI = {
  'g-prestasi':[
    ['loa-1.jpg','Letter of Acceptance, Jurnal Manutech (SINTA 4)','Implementasi pengiriman OTP berbasis NodeMCU ESP8266 dan Telegram Bot pada sistem smart door lock · Vol 19 No 1, Juni 2027 · 13 Mei 2026'],
    ['loa-2.jpg','Letter of Acceptance, Jurnal JATI','Rancang bangun smart door lock dual mikrokontroler dengan autentikasi dua faktor RFID-OTP berbasis Telegram · Vol 10 No 4, Agustus 2026 · 15 Mei 2026'],
    ['loa-3.jpg','Letter of Acceptance, Jurnal Manutech (SINTA 4)','Perancangan dan analisis sistem kendali kecepatan motor DC dengan metode PID berbasis Arduino Mega 2560 · Vol 19 No 1, Juni 2027 · 13 Mei 2026']
  ].map(x=>['images/prestasi/'+x[0],x[1],x[2]]),
  'g-pelatihan':[
    ['pelatihan-1.jpg','Praktik PLC dan pneumatik','Rangkaian praktik PLC yang terhubung ke silinder pneumatik, lengkap dengan tombol dan lampu indikator. Dipakai untuk mempelajari pemrograman PLC dan pengendalian aktuator.'],
    ['pelatihan-2.jpg','Panel kontrol motor 3 fasa','Panel praktik berisi MCB, kontaktor, tombol ON/OFF, tombol emergency, dan lampu indikator, tempat saya merangkai dan menguji kontrol motor seperti DOL, forward-reverse, dan star-delta.']
  ].map(x=>['images/pengalaman/pelatihan/'+x[0],x[1],x[2]]),
  'g-kp':[
    ['kp-1.jpg','Seminar Kerja Praktik','Presentasi hasil PKL di PT Sharp Electronics Indonesia sebagai bagian dari kuliah, memaparkan pekerjaan dan hal yang dipelajari selama di pabrik.'],
    ['kp-2.jpg','Area Electrical Checking','Bekerja di meja pemeriksaan kelistrikan unit AC: mengecek PCB dan komponen pendukung dengan multimeter sebelum unit dilanjutkan ke proses berikutnya.']
  ].map(x=>['images/pengalaman/kerja-praktik/'+x[0],x[1],x[2]]),
  'g-sertifikat':[
    ['pbk-bbpvp.jpg','Pelatihan Berbasis Kompetensi Otomasi Elektronika Industri','BBPVP Bekasi (Kemnaker RI) · 260 jam · Okt–Nov 2026'],
    ['cisco-iot.jpg','Introduction to Internet of Things','Cisco Networking Academy · Sep 2026'],
    ['cisco-networking-basics.jpg','Networking Basics','Cisco Networking Academy · Des 2026'],
    ['k3-kelistrikan.jpg','K3 Kelistrikan Level Pemula','Mita Training · 19 Sep 2026'],
    ['iso-9001-45001.jpg','Awareness ISO 9001 dan 45001','Mita Training · 13 Sep 2026']
  ].map(x=>['images/sertifikat/'+x[0],x[1],x[2]])
};

/* ===== Slide proyek ===== */
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const anchor = document.getElementById('prestasi');
const sp = document.createElement('section');
sp.className = 'slide'; sp.id = 'proyek'; sp.dataset.title = 'Proyek';
sp.innerHTML = '<h2>Proyek</h2><div class="cards">' + PROYEK.map(p => `<article class="card">
  <a href="${p.pdf}" target="_blank" rel="noopener" aria-label="Buka dokumentasi ${esc(p.judul)}"><img class="cover" src="${p.cover}" alt="Sampul ${esc(p.judul)}"></a>
  <div class="body"><p class="meta">${esc(p.info)}</p><h3>${esc(p.judul)}</h3><p>${esc(p.isi)}</p>
  <ul class="tags">${p.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
  <a class="btn main" href="${p.pdf}" target="_blank" rel="noopener">Dokumentasi lengkap (PDF)</a></div></article>`).join('') + '</div>';
anchor.before(sp);
sp.querySelectorAll('img.cover').forEach(im => im.addEventListener('error', () => {
  const d = document.createElement('div'); d.className = 'nocover'; d.textContent = 'Sampul belum ditambahkan'; im.replaceWith(d);
}));
Object.entries(GALERI).forEach(([id, arr]) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = arr.map(([src, alt, cap]) => cap
    ? `<figure><img src="${src}" alt="${esc(alt)}" loading="lazy"><figcaption><b>${esc(alt)}</b><span>${esc(cap)}</span></figcaption></figure>`
    : `<img src="${src}" alt="${esc(alt)}" loading="lazy">`).join('');
});


/* ===== Ikon software (slide Keahlian) ===== */
const tg = document.getElementById('g-tools');
if (tg) tg.innerHTML = TOOLS.map(([f, n, d]) => `<div class="tool"><img src="${TOOLS_DIR}${f}" alt="" loading="lazy"><div><b>${esc(n)}</b><span>${esc(d)}</span></div></div>`).join('');

/* ===== Navigasi slide ===== */
const track = document.getElementById('track');
const slides = [...track.querySelectorAll('.slide')];
const menu = document.getElementById('menu'), dots = document.getElementById('dots');
slides.forEach((s, i) => {
  const a = document.createElement('a'); a.href = '#' + s.id; a.textContent = s.dataset.title; menu.append(a);
  const d = document.createElement('button'); d.setAttribute('aria-label', s.dataset.title);
  d.onclick = () => go(i); dots.append(d);
});
let cur = 0;
function go(i, smooth = true) {
  i = Math.max(0, Math.min(slides.length - 1, i));
  track.scrollTo({ left: slides[i].offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
}
function mark(i) {
  cur = i;
  [...menu.children].forEach((a, k) => a.classList.toggle('on', k === i));
  [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
  document.getElementById('prev').disabled = i === 0;
  document.getElementById('next').disabled = i === slides.length - 1;
  menu.children[i].scrollIntoView({ inline: 'center', block: 'nearest' });
  if (location.hash !== '#' + slides[i].id) history.replaceState(null, '', '#' + slides[i].id);
}
let t;
track.addEventListener('scroll', () => {
  clearTimeout(t);
  t = setTimeout(() => mark(Math.round(track.scrollLeft / track.clientWidth)), 80);
});
document.getElementById('prev').onclick = () => go(cur - 1);
document.getElementById('next').onclick = () => go(cur + 1);
menu.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  e.preventDefault(); go([...menu.children].indexOf(a));
});
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || menu.contains(a)) return;
  const i = slides.findIndex(s => '#' + s.id === a.getAttribute('href'));
  if (i >= 0) { e.preventDefault(); go(i); }
});
document.addEventListener('keydown', e => {
  if (!lb.hidden) { if (e.key === 'Escape') lb.hidden = true; return; }
  if (e.key === 'ArrowRight') go(cur + 1);
  if (e.key === 'ArrowLeft') go(cur - 1);
});
window.addEventListener('resize', () => go(cur, false));

/* ===== Perbesar gambar ===== */
const lb = document.getElementById('lb'), lbImg = lb.querySelector('img');
document.addEventListener('click', e => {
  const im = e.target.closest('.thumbs img, .certs img');
  if (im) { lbImg.src = im.src; lbImg.alt = im.alt; lb.hidden = false; }
  else if (e.target.closest('#lb')) lb.hidden = true;
});

/* ===== Awal: buka slide sesuai alamat (#kurlis, dst.) ===== */
const start = slides.findIndex(s => '#' + s.id === location.hash);
go(Math.max(0, start), false); mark(Math.max(0, start));