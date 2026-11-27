/* =========================================================
   Laporan PKL — presentasi interaktif (10 halaman)
   Ubah isi halaman di bagian DATA. Sisanya adalah mesin.
   ========================================================= */
'use strict';

/* ---------- DATA: tujuh bagian laporan (halaman 3–9) ---------- */
// [nama, warna aksen, judul, paragraf, poin-poin, visual, (opsional) tombol tautan]
const MATERI = [
  ['Pengantar','#B93E24','Belajar langsung di dunia kerja','PKL wajib bagi siswa kelas XI SMK TI Bali Global Denpasar untuk melatih adaptasi, tanggung jawab, dan penerapan ilmu di dunia kerja.',['Waktu: 24 Juli – 11 Desember 2026','Tempat: CV Karya Pratama Perkasa (JPT Retailindo), Denpasar','Jam kerja: Senin–Jumat 09.00–18.00, Sabtu 09.00–16.00'],()=>peta('PKL',['Waktu','Tempat','Jam kerja'])],
  ['Perusahaan','#8F6100','Dari toko kecil di Sesetan','CV Karya Pratama Perkasa (JPT Retailindo) berkembang dari UD Jaya Pratama Teknik, usaha alat teknik di Denpasar sejak Februari 2001.',['2001: berawal dari toko alat teknik di Sesetan','2014: CV Karya Pratama Perkasa berdiri dengan konsep one-stop shopping','2023: mengembangkan e-commerce setelah masa pandemi'],()=>peta('JPT Retailindo',['2001','2008','2012','2014','2023'])],
  ['Visi dan misi','#1F6AA3','Solusi alat teknik nomor 1 di Bali','Visi perusahaan: menjadi solusi kebutuhan alat-alat teknik dan industri nomor 1 di Bali. Tiga dari sembilan misinya:',['Memberikan pelayanan prima dan cepat','Menjalin hubungan saling menguntungkan dengan supplier dan konsumen','Meningkatkan potensi SDM agar lebih profesional'],()=>peta('Visi',['SDM','Pelayanan','Supplier'])],
  ['Struktur','#0E7560','Lima bagian yang saling terhubung','Board of Director memimpin empat departemen yang bekerja sama menjaga operasional perusahaan.',['Sales: mencari pelanggan dan mencapai target penjualan','Customer Service (CS): informasi, bantuan, dan keluhan pelanggan','Warehouse: stok, penyimpanan, dan pengiriman barang','Accounting & Finance: transaksi, kas, dan laporan keuangan'],()=>peta('Direksi',['Sales','CS','Gudang','Keuangan'])],
  ['Produk dan jasa','#66731A','Dari power tools sampai perlengkapan safety','Dijual lewat toko fisik di Jl. Raya Sesetan, Denpasar, dan situs resmi jptretailindo.com.',['Merek: Makita, Bosch, RYU, Ramco, Wipro, San Ei','Barang: perkakas, mesin industri, bengkel, pertanian, plumbing, listrik, safety','Jasa: pengadaan proyek, kemitraan distributor, konsultasi produk'],()=>peta('Produk',['Power tools','Mesin','Bengkel','Pertanian','Plumbing','Safety'])],
  ['Kegiatan','#B03A5E','Kegiatan dari bulan ke bulan','Tugas dari atasan mencakup melengkapi gambar website perusahaan, belajar Git dan pemrograman, hingga projek besar.',['Juli–November: membuat gambar dengan ChatGPT untuk website perusahaan','Juli–Agustus: belajar Git, GitHub, dan pengantar pemrograman','September–Oktober: wallpaper karyawan dan suara paging pengumuman'],()=>peta('Kegiatan',['Gambar','Git & GitHub','Wallpaper','Paging','Portofolio'])],
  ['Proyek','#476775','Membangun website portofolio pribadi','Projek besar dari pengarah PKL, dibuat dengan HTML, CSS, dan JavaScript dengan bantuan tools AI.',['Lima bagian: Home, About, Skill, Project, dan Contact','Riset di Perplexity dan ChatGPT, kerangka di Figma, kode bersama Claude','Versi dicatat dengan Git dan GitHub, dipublikasikan lewat Vercel'],()=>peta('Portofolio',['Home','About','Skill','Project','Contact']),
    '<a class="btn p" href="https://portfoliopkl-psi.vercel.app/" target="_blank" rel="noopener">Buka website ↗</a><a class="btn" href="https://github.com/ImLyannn/portfoliopkl" target="_blank" rel="noopener">Lihat GitHub ↗</a>']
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
/* ---------- Penyusun halaman ---------- */
const bagian = (i, c, isi) => `<section class="s s${i} wrap" id="s${i}" style="--c:${c}" hidden>${isi}</section>`;
const detail = (i, eb, c, h, p, poin, v, kembali = true, kelas = '', aksi = '') => bagian(i, c,
  `<div class="tx">${kembali ? '<button class="back" type="button" data-go="1">← Peta laporan</button>' : ''}<p class="eb">${eb}</p><h1>${h}</h1><p class="lead">${p}</p><ol class="pts">${poin.map(x => `<li>${x}</li>`).join('')}</ol>${aksi ? `<div class="act">${aksi}</div>` : ''}</div><div class="vis ${kelas}">${v}</div>`);

// posisi tujuh bubble di halaman 2 (melingkar)
const titik = MATERI.map((m, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / MATERI.length; return [50 + 35 * Math.cos(a), 50 + 40 * Math.sin(a), m, i]; });

let html = '';
// Halaman 1 — hero
html += bagian(0, '#B93E24', `<div class="tx"><p class="pill"><i></i>Laporan PKL · Rekayasa Perangkat Lunak</p><p class="eb">Praktik Kerja Lapangan 2026</p><h1>Praktik kerja lapangan di <span class="hl">JPT Retailindo</span>.</h1><p class="lead">Perjalanan PKL di CV Karya Pratama Perkasa, Denpasar, pada 24 Juli sampai 11 Desember 2026: mengenal perusahaan, mengerjakan tugas, dan membangun website portofolio.</p><button class="btn p" type="button" data-go="1">Mulai menjelajah →</button></div>
<div class="vis idc"><div class="card"><svg class="arcs" viewBox="0 0 300 300" aria-hidden="true"><circle cx="190" cy="110" r="100"/><circle cx="250" cy="150" r="100"/></svg><div class="av" id="av">B</div><div class="fl"><small>Disusun oleh</small><b id="nm" contenteditable="true" spellcheck="false" role="textbox" aria-label="Nama siswa">Brilliant Almighty Nimbuzz Dafolky</b><span>NIS · <span id="ni" contenteditable="true" spellcheck="false" role="textbox" aria-label="NIS">7415</span> · <span id="kl" contenteditable="true" spellcheck="false" role="textbox" aria-label="Kelas">XI RPL 1</span></span></div><hr><div class="fl"><small>Nama sekolah</small><b id="sc" contenteditable="true" spellcheck="false" role="textbox" aria-label="Nama sekolah">SMK TI Bali Global Denpasar</b></div></div></div>`);
// Halaman 2 — peta materi
html += bagian(1, '#1B3566', `<div class="tx"><p class="eb">02 · Peta laporan</p><h1>Satu laporan, tujuh bagian.</h1><p class="lead">Klik salah satu bubble untuk membuka bagian laporan yang ingin kamu lihat.</p></div>
<div class="stage"><svg class="sl" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="none" stroke="var(--line)" stroke-dasharray="1 1.5" stroke-width=".3"/>${titik.map(n => `<line class="ln" pathLength="1" style="stroke-width:.5" x1="50" y1="50" x2="${f1(n[0])}" y2="${f1(n[1])}"/>`).join('')}</svg><div class="core"><span>Laporan PKL<small>JPT Retailindo</small></span></div>${titik.map(n => `<button class="node" type="button" style="left:${f1(n[0])}%;top:${f1(n[1])}%;--c:${n[2][1]}" data-go="${n[3] + 2}"><i>${n[3] + 1}</i>${n[2][0]}<span aria-hidden="true">↗</span></button>`).join('')}</div>`);
// Halaman 3–9 — materi
MATERI.forEach((m, i) => { html += detail(i + 2, `0${i + 1} · ${m[0]}`, m[1], m[2], m[3], m[4], m[5](), true, '', m[6] || ''); });
// Halaman 10 — penutup
html += detail(9, 'Penutup', '#B93E24', 'Terima kasih, ada yang <span class="hl">ditanyakan?</span>', 'PKL memberi pengalaman kerja yang tidak selalu didapat di sekolah: ketelitian, kemandirian, dan tanggung jawab, serta pemahaman bahwa prompt yang jelas menentukan kualitas hasil AI.', ['Saran untuk perusahaan: pertahankan bimbingan dan beri tugas yang bervariasi sesuai bidang keahlian', 'Saran untuk sekolah: perbarui materi prompting, tools AI, Word, Git dan GitHub, serta HTML, CSS, JavaScript', 'Silakan sampaikan pertanyaan atau tanggapan'], peta('Terima kasih', ['Kesimpulan', 'Saran', 'Diskusi']), false, 'dk');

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
