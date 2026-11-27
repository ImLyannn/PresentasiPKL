/* =========================================================
   Mind Mapping — presentasi interaktif (10 halaman)
   Ubah isi halaman di bagian DATA. Sisanya adalah mesin.
   ========================================================= */
'use strict';

/* ---------- DATA: tujuh materi (halaman 3–9) ---------- */
// [nama, warna aksen, judul, paragraf, tiga poin, visual]
const MATERI = [
  ['Pengantar','#B93E24','Awali dari gambaran besar','Mind mapping membantu kita melihat hubungan antar gagasan secara cepat, terstruktur, dan menyenangkan.',['Dimulai dari satu ide inti','Menghubungkan informasi terkait','Mengubah ide rumit menjadi visual'],()=>peta('Ide inti',['Informasi','Hubungan','Visual'])],
  ['Poin utama','#8F6100','Satu ide, banyak kemungkinan','Setiap cabang utama mewakili satu kategori. Gunakan kata kunci singkat agar informasi mudah dipindai.',['Tuliskan kata kunci','Bedakan kategori dengan warna','Prioritaskan informasi penting'],()=>peta('Topik',['Kata kunci','Warna','Prioritas'])],
  ['Perbandingan','#1F6AA3','Linear atau visual?','Catatan biasa baik untuk detail, sedangkan mind map unggul saat kita perlu memahami pola dan keterkaitan.',['Catatan linear: urut dan detail','Mind map: ringkas dan terhubung','Keduanya dapat saling melengkapi'],()=>perbandingan()],
  ['Tahapan','#0E7560','Bangun peta pikiranmu','Mulai sederhana, lalu kembangkan secara bertahap. Tidak perlu langsung sempurna pada percobaan pertama.',['Tentukan topik inti','Buat cabang kategori','Tambahkan detail pendukung'],()=>tahapan()],
  ['Contoh','#66731A','Gunakan di kehidupan <span class="nw">sehari-hari</span>','Peta pikiran dapat dipakai untuk belajar, menyusun presentasi, merencanakan proyek, hingga mencatat ide.',['Rangkuman materi pelajaran','Rencana tugas kelompok','Persiapan ujian dan presentasi'],()=>peta('Fotosintesis',['Cahaya','Air','CO₂','Glukosa','Oksigen'])],
  ['Rangkuman','#B03A5E','Lihat, hubungkan, pahami','Mind mapping mengubah kumpulan informasi menjadi struktur visual yang lebih mudah diingat dan dijelaskan.',['Visual memperkuat ingatan','Cabang menunjukkan hubungan','Kata kunci menjaga fokus'],()=>peta('Paham',['Visual','Cabang','Kata kunci'])],
  ['Refleksi','#476775','Apa yang akan kamu petakan?','Pilih satu topik yang sedang kamu pelajari, kemudian coba pecah menjadi tiga sampai tujuh cabang utama.',['Apa inti topiknya?','Bagian mana yang paling penting?','Apa hubungan antar bagiannya?'],()=>peta('Topikmu',['?','?','?','?'],{putus:true})]
];

/* ---------- Pembantu ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f1 = n => n.toFixed(1);

/* ---------- Generator diagram SVG ---------- */
function peta(pusat, cabang, o = {}) {
  const n = cabang.length, cx = 220, cy = 200;
  const rx = o.mini ? 135 : 150, ry = o.mini ? 125 : 135, r = o.mini ? 44 : 64;
  let garis = '', node = '', sub = '';
  cabang.forEach((t, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    garis += `<line class="ln${o.putus ? ' dz' : ''}" pathLength="1" x1="${cx}" y1="${cy}" x2="${f1(x)}" y2="${f1(y)}"/>`;
    if (o.sub) [-.55, .55].forEach(d => {
      const sx = x + 48 * Math.cos(a + d), sy = y + 48 * Math.sin(a + d);
      garis += `<line class="ln" pathLength="1" x1="${f1(x)}" y1="${f1(y)}" x2="${f1(sx)}" y2="${f1(sy)}"/>`;
      sub += `<circle class="sd" cx="${f1(sx)}" cy="${f1(sy)}" r="8"/>`;
    });
    if (o.mini) node += `<circle class="dot" cx="${f1(x)}" cy="${f1(y)}" r="15"/>`;
    else {
      const w = Math.max(46, t.length * 8.4 + 32);
      node += `<g class="nd${o.putus ? ' dz' : ''}"><rect x="${f1(x - w / 2)}" y="${f1(y - 18)}" width="${f1(w)}" height="36" rx="18"/><text x="${f1(x)}" y="${f1(y + 5)}">${esc(t)}</text></g>`;
    }
  });
  const kata = pusat.split(' ');
  const teks = o.mini ? '' : (kata.length > 1 && pusat.length > 9
    ? kata.map((k, i) => `<tspan x="${cx}" y="${cy + (i ? 10 : -8)}">${esc(k)}</tspan>`).join('')
    : `<tspan x="${cx}" y="${cy + 6}">${esc(pusat)}</tspan>`);
  return `<svg viewBox="0 0 440 400" role="img" aria-label="Peta pikiran: ${esc(pusat || 'topik')}">${garis}${sub}<circle class="ct" cx="${cx}" cy="${cy}" r="${r}"/><text class="cl">${teks}</text>${node}</svg>`;
}
function perbandingan() {
  const lebar = [300, 240, 280, 180, 260, 140];
  const bar = `<svg viewBox="0 0 440 400" aria-hidden="true">${lebar.map((w, i) => `<rect x="40" y="${50 + i * 52}" width="${w}" height="24" rx="12"/>`).join('')}</svg>`;
  return `<div class="cmp"><div class="mc"><b>Catatan linear</b>${bar}</div><div class="mc"><b>Mind map</b>${peta('', ['', '', '', '', ''], {mini: 1, sub: 1})}</div></div>`;
}
function tahapan() {
  const t = [['1 · Topik', []], ['2 · Cabang', ['', '', '']], ['3 · Detail', ['', '', '']]];
  return `<div class="cmp">${t.map((x, i) => `<div class="mc"><b>${x[0]}</b>${peta('', x[1], {mini: 1, sub: i === 2})}</div>`).join('')}</div>`;
}

/* ---------- Penyusun halaman ---------- */
const bagian = (i, c, isi) => `<section class="s s${i} wrap" id="s${i}" style="--c:${c}" hidden>${isi}</section>`;
const detail = (i, eb, c, h, p, poin, v, kembali = true, kelas = '') => bagian(i, c,
  `<div class="tx">${kembali ? '<button class="back" type="button" data-go="1">← Peta materi</button>' : ''}<p class="eb">${eb}</p><h1>${h}</h1><p class="lead">${p}</p><ol class="pts">${poin.map(x => `<li>${x}</li>`).join('')}</ol></div><div class="vis ${kelas}">${v}</div>`);

// posisi tujuh bubble di halaman 2 (melingkar)
const titik = MATERI.map((m, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / MATERI.length; return [50 + 35 * Math.cos(a), 50 + 40 * Math.sin(a), m, i]; });

let html = '';
// Halaman 1 — hero
html += bagian(0, '#B93E24', `<div class="tx"><p class="pill"><i></i>Presentasi interaktif</p><p class="eb">Belajar menyusun ide</p><h1>Berpikir lebih <span class="hl">terarah</span> dengan mind mapping.</h1><p class="lead">Sebuah perjalanan visual untuk menemukan hubungan, menyederhanakan informasi, dan menyampaikan gagasan.</p><button class="btn p" type="button" data-go="1">Mulai menjelajah →</button></div>
<div class="vis idc"><div class="card"><svg class="arcs" viewBox="0 0 300 300" aria-hidden="true"><circle cx="190" cy="110" r="100"/><circle cx="250" cy="150" r="100"/></svg><div class="av" id="av">S</div><div class="fl"><small>Disusun oleh</small><b id="nm" contenteditable="true" spellcheck="false" role="textbox" aria-label="Nama siswa">Nama Panjang Siswa</b><span>NIS · <span id="ni" contenteditable="true" spellcheck="false" role="textbox" aria-label="NIS">123456789</span></span></div><hr><div class="fl"><small>Nama sekolah</small><b id="sc" contenteditable="true" spellcheck="false" role="textbox" aria-label="Nama sekolah">SMA Nusantara</b></div></div></div>`);
// Halaman 2 — peta materi
html += bagian(1, '#1B3566', `<div class="tx"><p class="eb">02 · Peta materi</p><h1>Satu inti, tujuh sudut pandang.</h1><p class="lead">Klik salah satu bubble untuk membuka bagian yang ingin kamu jelajahi.</p></div>
<div class="stage"><svg class="sl" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="none" stroke="var(--line)" stroke-dasharray="1 1.5" stroke-width=".3"/>${titik.map(n => `<line class="ln" pathLength="1" style="stroke-width:.5" x1="50" y1="50" x2="${f1(n[0])}" y2="${f1(n[1])}"/>`).join('')}</svg><div class="core"><span>Mind Mapping<small>Ide menjadi terhubung</small></span></div>${titik.map(n => `<button class="node" type="button" style="left:${f1(n[0])}%;top:${f1(n[1])}%;--c:${n[2][1]}" data-go="${n[3] + 2}"><i>${n[3] + 1}</i>${n[2][0]}<span aria-hidden="true">↗</span></button>`).join('')}</div>`);
// Halaman 3–9 — materi
MATERI.forEach((m, i) => { html += detail(i + 2, `0${i + 1} · ${m[0]}`, m[1], m[2], m[3], m[4], m[5]()); });
// Halaman 10 — diskusi
html += detail(9, 'Diskusi', '#B93E24', 'Ada yang ingin <span class="hl">ditanyakan?</span>', 'Mari diskusikan ide, hubungan, atau bagian dari mind mapping yang masih ingin kamu pahami lebih dalam.', ['Bagaimana cara menentukan ide inti?', 'Berapa jumlah cabang yang ideal?', 'Kapan mind map sebaiknya digunakan?'], peta('?', ['Ide', 'Koneksi', 'Diskusi']), false, 'dk');

$('#main').innerHTML = html;

/* ---------- Navigasi ---------- */
const HALAMAN = [...document.querySelectorAll('.s')];
const N = HALAMAN.length;               // = 10
let kini = -1;
$('#tot').textContent = String(N);

function pergi(i) {
  i = Math.max(0, Math.min(N - 1, Number.isFinite(i) ? i : 0));
  if (i === kini) return;
  kini = i;
  HALAMAN.forEach((s, k) => { s.hidden = k !== i; s.classList.toggle('on', k === i); });
  $('#cur').textContent = String(i + 1).padStart(2, '0');
  $('#pg').style.width = (i + 1) / N * 100 + '%';
  $('#pv').disabled = i === 0;
  $('#nx').disabled = i === N - 1;
  $('#main').scrollTop = 0;
  $('#st').textContent = `Halaman ${i + 1} dari ${N}: ${HALAMAN[i].querySelector('h1').textContent}`;
  try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) { /* file:// tertentu */ }
}
const dariHash = () => (parseInt(location.hash.slice(1), 10) || 1) - 1;

document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) pergi(+g.dataset.go); });
$('#pv').addEventListener('click', () => pergi(kini - 1));
$('#nx').addEventListener('click', () => pergi(kini + 1));
addEventListener('hashchange', () => pergi(dariHash()));

addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,[contenteditable]')) {
    if (e.key === 'Enter' && e.target.isContentEditable) { e.preventDefault(); e.target.blur(); }
    return;
  }
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight') pergi(kini + 1);
  else if (e.key === 'ArrowLeft') pergi(kini - 1);
  else if (e.key === 'Home') pergi(0);
  else if (e.key === 'End') pergi(N - 1);
});

// geser jari di layar sentuh
let sx = null, sy = null;
const main = $('#main');
main.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive: true});
main.addEventListener('touchend', e => {
  if (sx === null) return;
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) pergi(kini + (dx < 0 ? 1 : -1));
  sx = sy = null;
}, {passive: true});

/* ---------- Kartu identitas: edit langsung ---------- */
const nm = $('#nm');
const inisial = () => { $('#av').textContent = (nm.textContent.trim()[0] || 'S').toUpperCase(); };
nm.addEventListener('input', inisial);
document.querySelectorAll('[contenteditable]').forEach(el => {
  el.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData.getData('text') || '').replace(/\s+/g, ' ')); });
  el.addEventListener('blur', () => { if (!el.textContent.trim()) el.textContent = el.dataset.awal; inisial(); });
  el.dataset.awal = el.textContent;
});

/* ---------- Tema terang / gelap ---------- */
const root = document.documentElement, tombolTema = $('#tema');
const meta = document.querySelector('meta[name="theme-color"]');
function setTema(t, simpan) {
  root.setAttribute('data-theme', t);
  tombolTema.setAttribute('aria-label', t === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
  if (meta) meta.content = t === 'dark' ? '#0A1224' : '#F6F3EC';
  if (simpan) { try { localStorage.setItem('mm-tema', t); } catch (e) { /* penyimpanan diblokir */ } }
}
setTema(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
tombolTema.addEventListener('click', () => setTema(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true));
// ikuti perangkat selama pengguna belum memilih sendiri
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  let ada = null; try { ada = localStorage.getItem('mm-tema'); } catch (x) {}
  if (!ada) setTema(e.matches ? 'dark' : 'light', false);
});

inisial();
pergi(dariHash());
