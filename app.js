// ============================================================
// APP.JS — Admin Panel PAMSIMAS Desa Sukamaju
// ============================================================

const content = document.getElementById('content');
const pageTitle = document.getElementById('pageTitle');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const toastEl = document.getElementById('toast');

const BULAN_ID = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

const PAGE_TITLES = {
  dashboard:'Dashboard', pelanggan:'Data Pelanggan', inputmeter:'Input Meter', tagihan:'Tagihan',
  pembayaran:'Riwayat Pembayaran', laporan:'Laporan', pengumuman:'Pengumuman', pengaturan:'Pengaturan'
};

// ---------- Toast ----------
let toastTimer;
function toast(msg){
  toastEl.innerHTML = `<span class="dot-ok"></span> ${msg}`;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toastEl.classList.remove('show'), 2600);
}

// ---------- Modal ----------
function openModal(title, bodyHtml){
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalBackdrop.classList.add('show');
  mountIcons(modalBody);
}
function closeModal(){ modalBackdrop.classList.remove('show'); }
document.getElementById('modalClose').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', e=>{ if(e.target===modalBackdrop) closeModal(); });

// ---------- Navigation ----------
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
document.getElementById('menuToggle').addEventListener('click', ()=>{
  sidebar.classList.toggle('open'); overlay.classList.toggle('show');
});
overlay.addEventListener('click', ()=>{ sidebar.classList.remove('open'); overlay.classList.remove('show'); });

document.querySelectorAll('.menu-item[data-page]').forEach(btn=>{
  btn.addEventListener('click', ()=> navigate(btn.dataset.page));
});
document.getElementById('logoutBtn').addEventListener('click', ()=>{
  openModal('Keluar dari Sistem', `
    <p style="font-size:14px;color:var(--text-700);line-height:1.6;">Apakah Anda yakin ingin logout dari panel admin PAMSIMAS?</p>
    <div class="modal-foot">
      <button class="btn btn-outline" id="cancelLogout">Batal</button>
      <button class="btn btn-primary" id="confirmLogout">Ya, Logout</button>
    </div>
  `);
  document.getElementById('cancelLogout').onclick = closeModal;
  document.getElementById('confirmLogout').onclick = ()=>{ window.location.href='login.html'; };
});
document.getElementById('bellBtn').addEventListener('click', ()=>{
  openModal('Notifikasi', `
    <div class="list">
      ${notifRow('doc','blue','Tagihan Juni belum lunas','18 pelanggan belum membayar tagihan bulan ini','10 menit lalu')}
      ${notifRow('gauge','orange','Input meter tertunda','18 pelanggan belum diinput meternya','2 jam lalu')}
      ${notifRow('cardPay','green','Pembayaran diterima','Siti Aisyah membayar tagihan Juni 2025','4 jam lalu')}
      ${notifRow('megaphone','purple','Pengumuman baru','Gangguan distribusi dijadwalkan 27 Juni 2025','1 hari lalu')}
    </div>
  `);
});
function notifRow(icon,color,title,sub,time){
  return `<div class="list-row">
    <div class="list-icon ${color}">${iconSvg(icon,18)}</div>
    <div class="list-body"><div class="list-title">${title}</div><div class="list-sub">${sub}</div></div>
    <div class="list-time">${time}</div>
  </div>`;
}
document.getElementById('profileBtn').addEventListener('click', ()=> navigate('pengaturan'));

function navigate(page){
  document.querySelectorAll('.menu-item[data-page]').forEach(b=> b.classList.toggle('active', b.dataset.page===page));
  pageTitle.textContent = PAGE_TITLES[page] || 'Dashboard';
  sidebar.classList.remove('open'); overlay.classList.remove('show');
  content.innerHTML = RENDERERS[page] ? RENDERERS[page]() : '';
  mountIcons(content);
  window.scrollTo({top:0, behavior:'smooth'});
}

function statusChip(status){
  const map = {'Lunas':'green','Belum Lunas':'red','Aktif':'green','Nonaktif':'red','Baru':'blue'};
  return `<span class="chip ${map[status]||'gray'}">${status}</span>`;
}
function emptyState(icon,title,sub){
  return `<div class="empty-state"><div class="e-icon">${iconSvg(icon,56)}</div><h4>${title}</h4><p>${sub}</p></div>`;
}
function confirmDelete(msgHtml, onConfirm){
  openModal('Konfirmasi Hapus', `
    <p style="font-size:14px;color:var(--text-700);line-height:1.6;">${msgHtml}</p>
    <div class="modal-foot">
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn" style="background:var(--red);color:#fff;" id="confirmDelBtn">${iconSvg('trash',15)} Hapus</button>
    </div>
  `);
  document.getElementById('confirmDelBtn').onclick = ()=>{ closeModal(); onConfirm(); };
}

// ============================================================
// DASHBOARD
// ============================================================
function renderDashboard(){
  const total = 325, sudahMeter = 235, belumMeter = 18, belumDitagih = 72;
  const totalTagihan = 8250000, sudahBayar = 6300000, belumBayar = 1950000;
  const pctBayar = 76.36;

  return `
  <div class="page active">
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon blue">${iconSvg('users',22)}</div>
        <div><div class="stat-label">Total Pelanggan</div><div class="stat-value">${total}</div><div class="stat-foot">Pelanggan Aktif</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green">${iconSvg('checkCircle',22)}</div>
        <div><div class="stat-label">Sudah Input Meter</div><div class="stat-value">${sudahMeter}</div><div class="stat-foot">(72.31%)</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon orange">${iconSvg('gauge',22)}</div>
        <div><div class="stat-label">Belum Input Meter</div><div class="stat-value">${belumMeter}</div><div class="stat-foot">(5.54%)</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon purple">${iconSvg('doc',22)}</div>
        <div><div class="stat-label">Belum Ditagih</div><div class="stat-value">${belumDitagih}</div><div class="stat-foot">(22.15%)</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon blue">${iconSvg('report',22)}</div>
        <div><div class="stat-label">Total Tagihan Bulan Ini</div><div class="stat-value">${rupiah(totalTagihan)}</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green">${iconSvg('cardPay',22)}</div>
        <div><div class="stat-label">Sudah Dibayar</div><div class="stat-value">${rupiah(sudahBayar)}</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon red">${iconSvg('wallet2',22)}</div>
        <div><div class="stat-label">Belum Dibayar</div><div class="stat-value">${rupiah(belumBayar)}</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon blue">${iconSvg('gauge',22)}</div>
        <div><div class="stat-label">Persentase Pembayaran</div><div class="stat-value">${pctBayar}%</div></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-head"><h3>Grafik Pemakaian Air (m³)</h3><div class="line-chart-legend"><span class="dot"></span>Pemakaian (m³)</div></div>
        ${lineChartSvg(DB.pemakaianBulanan)}
      </div>
      <div class="panel">
        <div class="panel-head"><h3>Status Pembayaran</h3></div>
        <div class="donut-wrap" style="justify-content:center;">
          ${donutSvg([{v:76.36,c:'#17b06b'},{v:23.64,c:'#e6483f'}], 100, 'Lunas', '%')}
        </div>
        <div class="legend" style="flex-direction:row; justify-content:space-around; margin-top:14px;">
          <div class="legend-item"><span class="legend-dot" style="background:#17b06b"></span><div>Lunas<br><b>76.36%</b> <span class="pct">(248)</span></div></div>
          <div class="legend-item"><span class="legend-dot" style="background:#e6483f"></span><div>Belum Lunas<br><b>23.64%</b> <span class="pct">(77)</span></div></div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-head"><h3>Tagihan Terbaru</h3><a class="link-btn" onclick="navigate('tagihan')">Lihat Semua</a></div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>No</th><th>Nomor Pelanggan</th><th>Nama</th><th>Bulan</th><th>Total Tagihan</th><th>Status</th></tr></thead>
            <tbody>
              ${DB.tagihan.slice(0,5).map((t,i)=>{
                const h = hitungTagihan(t.meterLalu,t.meterSekarang);
                return `<tr style="cursor:pointer;" onclick="viewDetailTagihan(${t.id})">
                  <td>${i+1}</td><td class="cell-main">${t.nomor}</td><td>${t.nama}</td><td>${t.bulan}</td>
                  <td>${rupiah(h.total)}</td><td>${statusChip(t.status)}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>Pengumuman</h3><a class="link-btn" onclick="navigate('pengumuman')">Lihat Semua</a></div>
        <div class="list">
          ${DB.pengumuman.slice(0,3).map(p=>`
            <div class="list-row" style="cursor:pointer;" onclick="viewPengumuman(${p.id})">
              <div class="list-icon ${p.color}">${iconSvg(p.icon,18)}</div>
              <div class="list-body"><div class="list-title">${p.judul}</div><div class="list-sub">${p.isi.length>55?p.isi.slice(0,55)+'…':p.isi}</div></div>
              <div class="list-time">${formatTanggal(p.tanggal)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="footer-note"><span>© 2025 PAMSIMAS Desa Sukamaju. All rights reserved.</span><span>Versi 1.0.0</span></div>
  </div>`;
}

function lineChartSvg(data){
  const w=560, h=210, padL=40, padR=10, padT=10, padB=28;
  const max = Math.max(...data.map(d=>d.nilai)) * 1.15;
  const min = 0;
  const stepX = (w-padL-padR)/(data.length-1);
  const yFor = v => padT + (h-padT-padB) * (1 - (v-min)/(max-min));
  const pts = data.map((d,i)=> [padL + i*stepX, yFor(d.nilai)]);
  const linePath = pts.map((p,i)=> (i===0?'M':'L')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  const areaPath = linePath + ` L ${pts[pts.length-1][0].toFixed(1)} ${h-padB} L ${pts[0][0].toFixed(1)} ${h-padB} Z`;
  const gridLines = [0,0.25,0.5,0.75,1].map(f=>{
    const y = padT + (h-padT-padB)*f;
    const val = Math.round((max-min)*(1-f));
    return `<line x1="${padL}" y1="${y}" x2="${w-padR}" y2="${y}" stroke="#eef0f5" stroke-width="1"/>
      <text x="${padL-8}" y="${y+4}" font-size="10" fill="#9aa3b5" text-anchor="end">${val>=1000?(val/1000).toFixed(1)+'k':val}</text>`;
  }).join('');
  const dots = pts.map((p,i)=> `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="#2166f0" stroke="#fff" stroke-width="2"/>`).join('');
  const labels = data.map((d,i)=> `<text x="${(padL+i*stepX).toFixed(1)}" y="${h-8}" font-size="10.5" fill="#7a8399" text-anchor="middle">${d.bulan.split(' ')[0]}<tspan x="${(padL+i*stepX).toFixed(1)}" dy="11">${d.bulan.split(' ')[1]}</tspan></text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2166f0" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#2166f0" stop-opacity="0"/>
    </linearGradient></defs>
    ${gridLines}
    <path d="${areaPath}" fill="url(#areaGrad)"/>
    <path d="${linePath}" fill="none" stroke="#2166f0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}
    ${labels}
  </svg>`;
}

function donutSvg(segments, total, centerLabel, suffix=''){
  const r = 58, cx=80, cy=80, circ = 2*Math.PI*r;
  let offset = 0;
  const paths = segments.map(seg=>{
    const frac = seg.v/total;
    const len = frac*circ;
    const dash = `${len} ${circ-len}`;
    const rotate = (offset/total)*360;
    offset += seg.v;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.c}" stroke-width="20" stroke-dasharray="${dash}" transform="rotate(${rotate-90} ${cx} ${cy})" stroke-linecap="butt"/>`;
  }).join('');
  return `<div class="donut-box">
    <svg viewBox="0 0 160 160" width="160" height="160">${paths}</svg>
    <div class="donut-center"><b>${total}${suffix}</b><span>${centerLabel}</span></div>
  </div>`;
}

function viewPengumuman(id){
  const p = DB.pengumuman.find(x=>x.id===id);
  openModal(p.judul, `
    <div style="display:flex; gap:10px; margin-bottom:14px;">
      <span class="chip blue">${p.kategori}</span>
      <span style="font-size:12px; color:var(--text-400); align-self:center;">${formatTanggal(p.tanggal)}</span>
    </div>
    <p style="font-size:14px; line-height:1.7; color:var(--text-700);">${p.isi}</p>
    <div class="modal-foot"><button class="btn btn-primary" onclick="closeModal()">Tutup</button></div>
  `);
}

// ============================================================
// PELANGGAN
// ============================================================
function renderPelanggan(){
  return `
  <div class="page active">
    <div class="toolbar">
      <div class="toolbar-left">
        <div class="search-box">${iconSvg('search',16)}<input id="plgSearch" placeholder="Cari pelanggan..."></div>
        <select class="select-filter" id="plgFilterStatus"><option value="">Semua Status</option><option>Aktif</option><option>Nonaktif</option></select>
      </div>
      <button class="btn btn-primary" onclick="formPelanggan()">${iconSvg('plus',16)} Tambah Pelanggan</button>
    </div>
    <div class="table-card">
      <div class="table-scroll">
        <table>
          <thead><tr><th>No</th><th>Nomor</th><th>Nama</th><th>Alamat</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody id="plgTbody">${pelangganRows(DB.pelanggan)}</tbody>
        </table>
      </div>
      <div class="table-footer">
        <span>Menampilkan 1 - ${DB.pelanggan.length} dari 325 pelanggan</span>
        <div class="pagination">
          <button class="page-btn">${iconSvg('chevleft',14)}</button>
          <button class="page-btn active">1</button><button class="page-btn">2</button><button class="page-btn">3</button>
          <span style="padding:0 4px;">…</span><button class="page-btn">55</button>
          <button class="page-btn" style="transform:rotate(180deg)">${iconSvg('chevleft',14)}</button>
        </div>
      </div>
    </div>
  </div>`;
}
function pelangganRows(rows){
  if(!rows.length) return `<tr><td colspan="6">${emptyState('users','Data tidak ditemukan','Coba ubah kata kunci pencarian Anda')}</td></tr>`;
  return rows.map((p,i)=>`
    <tr>
      <td>${i+1}</td>
      <td class="cell-main">${p.nomor}</td>
      <td><div class="row-flex"><img class="avatar-sm" src="${avatarUrl(p.nama)}">${p.nama}</div></td>
      <td>${p.alamat}</td>
      <td>${statusChip(p.status)}</td>
      <td><div class="actions-cell">
        <button class="action-icon" onclick="viewPelanggan(${p.id})">${iconSvg('eye',15)}</button>
        <button class="action-icon" onclick="formPelanggan(${p.id})">${iconSvg('edit',15)}</button>
        <button class="action-icon danger" onclick="deletePelanggan(${p.id})">${iconSvg('trash',15)}</button>
      </div></td>
    </tr>
  `).join('');
}
function filterPelanggan(){
  const q = document.getElementById('plgSearch').value.toLowerCase();
  const st = document.getElementById('plgFilterStatus').value;
  const rows = DB.pelanggan.filter(p=> (p.nama.toLowerCase().includes(q)||p.nomor.toLowerCase().includes(q)||p.alamat.toLowerCase().includes(q)) && (!st||p.status===st));
  document.getElementById('plgTbody').innerHTML = pelangganRows(rows);
  mountIcons(document.getElementById('plgTbody'));
}
function viewPelanggan(id){
  const p = DB.pelanggan.find(x=>x.id===id);
  openModal('Detail Pelanggan', `
    <div class="detail-header-card">
      <div class="row-flex"><img class="avatar-sm" src="${avatarUrl(p.nama)}" style="width:46px;height:46px;"><div><b>${p.nama}</b><div style="font-size:12.5px;color:var(--text-500);">${p.nomor}</div></div></div>
      ${statusChip(p.status)}
    </div>
    <div class="detail-row"><span class="k">Alamat</span><span class="v">${p.alamat}</span></div>
    <div class="detail-row"><span class="k">No. HP</span><span class="v">${p.telp}</span></div>
    <div class="detail-row"><span class="k">Tanggal Daftar</span><span class="v">${formatTanggal(p.daftar)}</span></div>
    <div class="detail-row"><span class="k">Meter Awal</span><span class="v">${p.meterAwal} m³</span></div>
    <div class="modal-foot">
      <button class="btn btn-outline" onclick="closeModal(); showRiwayatPembayaran('${p.nomor}')">${iconSvg('cardPay',15)} Riwayat Pembayaran</button>
      <button class="btn btn-primary" onclick="closeModal()">Tutup</button>
    </div>
  `);
}
function formPelanggan(id){
  const p = id ? DB.pelanggan.find(x=>x.id===id) : null;
  openModal(p?'Edit Pelanggan':'Tambah Pelanggan Baru', `
    <div class="form-grid">
      <div class="form-group"><label>Nomor Pelanggan</label><input id="fp_nomor" value="${p?p.nomor:'PMS-'+Math.floor(240100+Math.random()*900)}" ${p?'readonly':''}></div>
      <div class="form-group"><label>Nama Lengkap</label><input id="fp_nama" value="${p?p.nama:''}" placeholder="Nama pelanggan"></div>
      <div class="form-group full"><label>Alamat</label><input id="fp_alamat" value="${p?p.alamat:''}" placeholder="Alamat lengkap"></div>
      <div class="form-group"><label>No. HP</label><input id="fp_telp" value="${p?p.telp:''}" placeholder="08xx-xxxx-xxxx"></div>
      <div class="form-group"><label>Status</label><select id="fp_status"><option ${p&&p.status==='Aktif'?'selected':''}>Aktif</option><option ${p&&p.status==='Nonaktif'?'selected':''}>Nonaktif</option></select></div>
      <div class="form-group"><label>Meter Awal (m³)</label><input type="number" id="fp_meter" value="${p?p.meterAwal:0}"></div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="savePelanggan(${id||'null'})">${iconSvg('check',15)} Simpan</button>
    </div>
  `);
}
function savePelanggan(id){
  const data = {
    nomor: document.getElementById('fp_nomor').value,
    nama: document.getElementById('fp_nama').value || 'Tanpa Nama',
    alamat: document.getElementById('fp_alamat').value || '-',
    telp: document.getElementById('fp_telp').value || '-',
    status: document.getElementById('fp_status').value,
    meterAwal: Number(document.getElementById('fp_meter').value)||0,
    daftar: new Date().toISOString().slice(0,10)
  };
  if(id){ Object.assign(DB.pelanggan.find(x=>x.id===id), data); toast('Data pelanggan berhasil diperbarui'); }
  else { data.id = Math.max(...DB.pelanggan.map(p=>p.id))+1; DB.pelanggan.unshift(data); toast('Pelanggan baru berhasil ditambahkan'); }
  closeModal(); navigate('pelanggan');
}
function deletePelanggan(id){
  const p = DB.pelanggan.find(x=>x.id===id);
  confirmDelete(`Hapus data pelanggan <b>${p.nama}</b> (${p.nomor})? Tindakan ini tidak dapat dibatalkan.`, ()=>{
    DB.pelanggan = DB.pelanggan.filter(x=>x.id!==id);
    toast('Data pelanggan berhasil dihapus');
    navigate('pelanggan');
  });
}

// ============================================================
// INPUT METER (wizard 3 langkah)
// ============================================================
let wizardState = {step:1, pelanggan:null, meterLalu:0, meterSekarang:0};

function renderInputMeter(){
  wizardState = {step:1, pelanggan:null, meterLalu:0, meterSekarang:0};
  return `
  <div class="page active">
    <div class="panel">
      <div class="wizard-steps">
        ${wizardStepHtml(1,'Cari Pelanggan')}
        ${wizardStepHtml(2,'Input Meter')}
        ${wizardStepHtml(3,'Konfirmasi')}
      </div>
      <div id="wizardBody">${wizardStepBody()}</div>
    </div>
  </div>`;
}
function wizardStepHtml(step, label){
  const cls = wizardState.step===step ? 'active' : (wizardState.step>step ? 'done' : '');
  return `<div class="wizard-step ${cls}"><div class="circle">${wizardState.step>step?iconSvg('check',15):step}</div><span>${label}</span></div>`;
}
function refreshWizard(){
  content.querySelector('.wizard-steps').outerHTML = `<div class="wizard-steps">${wizardStepHtml(1,'Cari Pelanggan')}${wizardStepHtml(2,'Input Meter')}${wizardStepHtml(3,'Konfirmasi')}</div>`;
  document.getElementById('wizardBody').innerHTML = wizardStepBody();
  mountIcons(document.getElementById('wizardBody'));
  mountIcons(content.querySelector('.wizard-steps'));
}
function wizardStepBody(){
  if(wizardState.step===1) return `
    <div class="customer-search-box">
      <input id="wizSearch" placeholder="Cari nomor pelanggan atau nama... (contoh: PMS-240025)">
      <button onclick="wizardSearch()">${iconSvg('search',16)}</button>
    </div>
    <div id="wizResults"></div>
  `;
  if(wizardState.step===2){
    const p = wizardState.pelanggan;
    return `
    <div class="selected-customer-card">
      <img class="avatar-sm" src="${avatarUrl(p.nama)}">
      <div><b>${p.nomor}</b><div class="addr">${p.nama} · ${p.alamat}</div></div>
      ${statusChip(p.status)}
    </div>
    <div class="meter-form-grid">
      <div class="meter-field"><label>Bulan Periode Tagihan</label>
        <select id="wm_bulan" onchange="wizardUpdatePeriode()">
          ${BULAN_ID.map(b=>`<option ${b===wizardState.bulan?'selected':''}>${b}</option>`).join('')}
        </select>
      </div>
      <div class="meter-field"><label>Tahun</label><input type="number" id="wm_tahun" value="${wizardState.tahun}" oninput="wizardUpdatePeriode()"></div>
      <div class="meter-field"><label>Tanggal Jatuh Tempo</label><input type="date" id="wm_jatuhtempo" value="${wizardState.jatuhTempo}" oninput="wizardUpdatePeriode()"></div>
    </div>
    <div class="meter-form-grid">
      <div class="meter-field"><label>Meter Bulan Lalu (m³)</label><input type="number" id="wm_lalu" value="${wizardState.meterLalu}" readonly></div>
      <div class="meter-field"><label>Meter Sekarang (m³)</label><input type="number" id="wm_sekarang" value="${wizardState.meterSekarang}" oninput="wizardUpdatePemakaian()"></div>
      <div class="meter-field"><label>Pemakaian (m³)</label><input type="text" id="wm_pemakaian" value="${(wizardState.meterSekarang-wizardState.meterLalu).toFixed(2)}" readonly></div>
    </div>
    <div class="wizard-actions">
      <button class="btn btn-outline" onclick="wizardBack()">Batal</button>
      <button class="btn btn-primary" onclick="wizardToConfirm()">Lanjutkan</button>
    </div>
    `;
  }
  if(wizardState.step===3){
    const p = wizardState.pelanggan;
    const h = hitungTagihan(wizardState.meterLalu, wizardState.meterSekarang);
    return `
    <div class="selected-customer-card">
      <img class="avatar-sm" src="${avatarUrl(p.nama)}">
      <div><b>${p.nomor}</b><div class="addr">${p.nama} · ${p.alamat}</div></div>
      ${statusChip(p.status)}
    </div>
    <div class="detail-row"><span class="k">Periode Tagihan</span><span class="v">${wizardState.bulan} ${wizardState.tahun}</span></div>
    <div class="detail-row"><span class="k">Tanggal Jatuh Tempo</span><span class="v">${formatTanggal(wizardState.jatuhTempo)}</span></div>
    <div class="meter-summary-grid">
      <div class="summary-box"><span>Meter Bulan Lalu</span><b>${wizardState.meterLalu} m³</b></div>
      <div class="summary-box"><span>Meter Sekarang</span><b>${wizardState.meterSekarang} m³</b></div>
      <div class="summary-box"><span>Pemakaian</span><b>${h.pemakaian} m³</b></div>
    </div>
    <div class="detail-row"><span class="k">Tarif / m³</span><span class="v">${rupiah(DB_PENGATURAN.tarifPerM3)}</span></div>
    <div class="detail-row"><span class="k">Biaya Admin</span><span class="v">${rupiah(DB_PENGATURAN.biayaAdmin)}</span></div>
    <div class="total-tagihan-box">
      <div><span>Total Tagihan</span><b>${rupiah(h.total)}</b></div>
      ${iconSvg('cardPay',34)}
    </div>
    <div class="wizard-actions">
      <button class="btn btn-outline" onclick="wizardState.step=2; refreshWizard();">Kembali</button>
      <button class="btn btn-primary" onclick="wizardSubmit()">${iconSvg('check',15)} Simpan Tagihan</button>
    </div>
    `;
  }
}
function wizardSearch(){
  const q = document.getElementById('wizSearch').value.trim().toLowerCase();
  const results = q ? DB.pelanggan.filter(p=> p.nomor.toLowerCase().includes(q) || p.nama.toLowerCase().includes(q)) : DB.pelanggan.slice(0,5);
  document.getElementById('wizResults').innerHTML = results.length ? results.map(p=>`
    <div class="customer-hit-card" onclick="wizardSelectCustomer(${p.id})">
      <img class="avatar-sm" src="${avatarUrl(p.nama)}">
      <div style="flex:1;"><b style="font-size:13.5px;">${p.nomor}</b><div style="font-size:12.5px;color:var(--text-500);">${p.nama} · ${p.alamat}</div></div>
      ${statusChip(p.status)}
    </div>
  `).join('') : emptyState('users','Pelanggan tidak ditemukan','Coba kata kunci lain');
  mountIcons(document.getElementById('wizResults'));
}
function wizardSelectCustomer(id){
  const p = DB.pelanggan.find(x=>x.id===id);
  const history = DB.tagihanHistory[p.nomor];
  const meterLalu = history && history.length ? history[history.length-1].meterSekarang : p.meterAwal;
  const now = new Date();
  wizardState.pelanggan = p;
  wizardState.meterLalu = meterLalu;
  wizardState.meterSekarang = meterLalu;
  wizardState.bulan = BULAN_ID[now.getMonth()];
  wizardState.tahun = now.getFullYear();
  wizardState.jatuhTempo = new Date(now.getFullYear(), now.getMonth(), DB_PENGATURAN.tanggalJatuhTempo).toISOString().slice(0,10);
  wizardState.step = 2;
  refreshWizard();
}
function wizardUpdatePemakaian(){
  wizardState.meterSekarang = Number(document.getElementById('wm_sekarang').value)||0;
  document.getElementById('wm_pemakaian').value = (wizardState.meterSekarang-wizardState.meterLalu).toFixed(2);
}
function wizardUpdatePeriode(){
  wizardState.bulan = document.getElementById('wm_bulan').value;
  wizardState.tahun = Number(document.getElementById('wm_tahun').value) || new Date().getFullYear();
  wizardState.jatuhTempo = document.getElementById('wm_jatuhtempo').value;
}
function wizardToConfirm(){
  if(wizardState.meterSekarang < wizardState.meterLalu){
    toast('Meter sekarang tidak boleh lebih kecil dari meter bulan lalu');
    return;
  }
  if(!wizardState.tahun || wizardState.tahun < 2000 || wizardState.tahun > 2100){
    toast('Tahun periode tidak valid');
    return;
  }
  const p = wizardState.pelanggan;
  const history = DB.tagihanHistory[p.nomor] || [];
  const periodeLabel = `${wizardState.bulan} ${wizardState.tahun}`;
  const sudahAda = history.some(h=> h.bulan === periodeLabel);
  if(sudahAda){
    toast(`Tagihan untuk periode ${periodeLabel} sudah pernah dibuat untuk pelanggan ini`);
    return;
  }
  wizardState.step = 3;
  refreshWizard();
}
function wizardBack(){
  wizardState = {step:1, pelanggan:null, meterLalu:0, meterSekarang:0};
  refreshWizard();
}
function wizardSubmit(){
  const p = wizardState.pelanggan;
  const h = hitungTagihan(wizardState.meterLalu, wizardState.meterSekarang);
  const periodeLabel = `${wizardState.bulan} ${wizardState.tahun}`;
  DB.tagihan.unshift({
    id:Date.now(), nomor:p.nomor, nama:p.nama, alamat:p.alamat, bulan:periodeLabel,
    meterLalu:wizardState.meterLalu, meterSekarang:wizardState.meterSekarang, status:'Belum Lunas',
    tglTagih:new Date().toISOString().slice(0,10), jatuhTempo:wizardState.jatuhTempo
  });
  if(!DB.tagihanHistory[p.nomor]) DB.tagihanHistory[p.nomor]=[];
  DB.tagihanHistory[p.nomor].push({bulan:periodeLabel, meterLalu:wizardState.meterLalu, meterSekarang:wizardState.meterSekarang, status:'Belum Lunas', tglBayar:null});
  toast(`Tagihan periode ${periodeLabel} untuk ${p.nama} berhasil disimpan (${rupiah(h.total)})`);
  navigate('inputmeter');
}

// ============================================================
// TAGIHAN (list + detail drill-down)
// ============================================================
let currentTagihanView = 'list';
let currentTagihanId = null;
function renderTagihan(){
  if(currentTagihanView==='detail' && currentTagihanId!==null) return renderDetailTagihan(currentTagihanId);
  const belum = DB.tagihan.filter(t=>t.status==='Belum Lunas').length;
  const lunas = DB.tagihan.filter(t=>t.status==='Lunas').length;
  return `
  <div class="page active">
    <div class="stats-grid" style="grid-template-columns:repeat(3,1fr);">
      <div class="stat-card"><div class="stat-icon blue">${iconSvg('doc',20)}</div><div><div class="stat-label">Total Tagihan Bulan Ini</div><div class="stat-value">${DB.tagihan.length}</div></div></div>
      <div class="stat-card"><div class="stat-icon green">${iconSvg('checkCircle',20)}</div><div><div class="stat-label">Lunas</div><div class="stat-value">${lunas}</div></div></div>
      <div class="stat-card"><div class="stat-icon red">${iconSvg('wallet2',20)}</div><div><div class="stat-label">Belum Lunas</div><div class="stat-value">${belum}</div></div></div>
    </div>
    <div class="toolbar">
      <div class="toolbar-left">
        <div class="search-box">${iconSvg('search',16)}<input id="tgSearch" placeholder="Cari nomor atau nama pelanggan..."></div>
        <select class="select-filter" id="tgFilterStatus"><option value="">Semua Status</option><option>Lunas</option><option>Belum Lunas</option></select>
      </div>
      <button class="btn btn-primary" onclick="navigate('inputmeter')">${iconSvg('plus',16)} Buat Tagihan</button>
    </div>
    <div class="table-card">
      <div class="table-scroll">
        <table>
          <thead><tr><th>No</th><th>Nomor Pelanggan</th><th>Nama</th><th>Bulan</th><th>Total Tagihan</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody id="tgTbody">${tagihanRows(DB.tagihan)}</tbody>
        </table>
      </div>
    </div>
  </div>`;
}
function tagihanRows(rows){
  if(!rows.length) return `<tr><td colspan="7">${emptyState('doc','Belum ada tagihan','Data tagihan akan muncul di sini')}</td></tr>`;
  return rows.map((t,i)=>{
    const h = hitungTagihan(t.meterLalu,t.meterSekarang);
    return `<tr>
      <td>${i+1}</td><td class="cell-main">${t.nomor}</td><td>${t.nama}</td><td>${t.bulan}</td>
      <td>${rupiah(h.total)}</td><td>${statusChip(t.status)}</td>
      <td><div class="actions-cell">
        <button class="action-icon" onclick="viewDetailTagihan(${t.id})">${iconSvg('eye',15)}</button>
        ${t.status==='Belum Lunas' ? `<button class="btn btn-sm btn-green" onclick="tandaiLunas(${t.id})">Tandai Lunas</button>` : ''}
      </div></td>
    </tr>`;
  }).join('');
}
function filterTagihan(){
  const q = document.getElementById('tgSearch').value.toLowerCase();
  const st = document.getElementById('tgFilterStatus').value;
  const rows = DB.tagihan.filter(t=> (t.nomor.toLowerCase().includes(q)||t.nama.toLowerCase().includes(q)) && (!st||t.status===st));
  document.getElementById('tgTbody').innerHTML = tagihanRows(rows);
  mountIcons(document.getElementById('tgTbody'));
}
function tandaiLunas(id){
  const t = DB.tagihan.find(x=>x.id===id);
  t.status = 'Lunas';
  const hist = DB.tagihanHistory[t.nomor];
  if(hist){ const last = hist[hist.length-1]; if(last){ last.status='Lunas'; last.tglBayar=new Date().toISOString().slice(0,10); } }
  toast(`Tagihan ${t.nomor} ditandai lunas`);
  navigate('tagihan');
}
function viewDetailTagihan(id){
  currentTagihanView='detail'; currentTagihanId=id;
  navigate('tagihan');
}
function renderDetailTagihan(id){
  const t = DB.tagihan.find(x=>x.id===id);
  const p = findPelanggan(t.nomor) || {nama:t.nama, alamat:t.alamat, status:'Aktif', nomor:t.nomor};
  const h = hitungTagihan(t.meterLalu, t.meterSekarang);
  return `
  <div class="page active">
    <a class="back-link" onclick="currentTagihanView='list'; navigate('tagihan');">${iconSvg('chevleft',16)} Kembali</a>
    <div class="grid-2" style="grid-template-columns:1fr;">
      <div class="panel" style="max-width:560px;">
        <div class="panel-head">
          <h3>${t.nomor}</h3>
          <button class="btn btn-outline btn-sm" onclick="toast('Menyiapkan dokumen untuk dicetak...')">${iconSvg('print',15)} Cetak</button>
        </div>
        <div class="detail-header-card">
          <div class="row-flex"><img class="avatar-sm" src="${avatarUrl(p.nama)}" style="width:44px;height:44px;"><div><b>${p.nama}</b><div style="font-size:12.5px;color:var(--text-500);">${p.alamat}</div></div></div>
          ${statusChip(p.status)}
        </div>
        <div class="detail-row"><span class="k">Bulan / Tahun</span><span class="v">${t.bulan}</span></div>
        <div class="detail-row"><span class="k">Tanggal Tagih</span><span class="v">${formatTanggal(t.tglTagih)}</span></div>
        <div class="detail-row"><span class="k">Meter Bulan Lalu</span><span class="v">${t.meterLalu} m³</span></div>
        <div class="detail-row"><span class="k">Meter Sekarang</span><span class="v">${t.meterSekarang} m³</span></div>
        <div class="detail-row"><span class="k">Pemakaian</span><span class="v">${h.pemakaian} m³</span></div>
        <div class="detail-row"><span class="k">Tarif Air (${h.pemakaian} m³ × Rp4.000)</span><span class="v">${rupiah(h.tarifAir)}</span></div>
        <div class="detail-row"><span class="k">Biaya Admin</span><span class="v">${rupiah(h.biayaAdmin)}</span></div>
        <div class="detail-row total"><span class="k">Total Tagihan</span><span class="v">${rupiah(h.total)}</span></div>
        <div class="detail-row"><span class="k">Status Pembayaran</span><span class="v">${statusChip(t.status)}</span></div>
        <div class="detail-row"><span class="k">Jatuh Tempo</span><span class="v">${formatTanggal(t.jatuhTempo)}</span></div>
        <div class="wizard-actions">
          <button class="btn btn-outline" onclick="showRiwayatPembayaran('${t.nomor}')">${iconSvg('cardPay',15)} Riwayat Pembayaran</button>
          ${t.status==='Belum Lunas' ? `<button class="btn btn-primary" onclick="tandaiLunas(${t.id})">${iconSvg('check',15)} Tandai Lunas</button>` : ''}
        </div>
      </div>
    </div>
  </div>`;
}

// ============================================================
// PEMBAYARAN (riwayat per pelanggan)
// ============================================================
let riwayatNomor = null;
function renderPembayaran(){
  if(riwayatNomor) return renderRiwayatDetail(riwayatNomor);
  return `
  <div class="page active">
    <div class="panel">
      <div class="panel-head"><h3>Pilih Pelanggan</h3></div>
      <div class="search-box" style="margin-bottom:14px;">${iconSvg('search',16)}<input id="pmbSearch" placeholder="Cari nomor pelanggan atau nama..." oninput="filterPembayaranList()"></div>
      <div id="pmbList">${pembayaranListHtml(DB.pelanggan)}</div>
    </div>
  </div>`;
}
function pembayaranListHtml(rows){
  if(!rows.length) return emptyState('users','Pelanggan tidak ditemukan','Coba kata kunci lain');
  return rows.map(p=>`
    <div class="customer-hit-card" onclick="showRiwayatPembayaran('${p.nomor}')">
      <img class="avatar-sm" src="${avatarUrl(p.nama)}">
      <div style="flex:1;"><b style="font-size:13.5px;">${p.nomor}</b><div style="font-size:12.5px;color:var(--text-500);">${p.nama} · ${p.alamat}</div></div>
      ${statusChip(p.status)}
      ${iconSvg('arrowRight',16)}
    </div>
  `).join('');
}
function filterPembayaranList(){
  const q = document.getElementById('pmbSearch').value.toLowerCase();
  const rows = DB.pelanggan.filter(p=> p.nama.toLowerCase().includes(q)||p.nomor.toLowerCase().includes(q));
  document.getElementById('pmbList').innerHTML = pembayaranListHtml(rows);
  mountIcons(document.getElementById('pmbList'));
}
function showRiwayatPembayaran(nomor){
  riwayatNomor = nomor;
  navigate('pembayaran');
}
function renderRiwayatDetail(nomor){
  const p = findPelanggan(nomor);
  const history = (DB.tagihanHistory[nomor] || []).slice().reverse();
  return `
  <div class="page active">
    <a class="back-link" onclick="riwayatNomor=null; navigate('pembayaran');">${iconSvg('chevleft',16)} Kembali</a>
    <div class="panel" style="max-width:640px;">
      <div class="detail-header-card">
        <div class="row-flex"><img class="avatar-sm" src="${avatarUrl(p.nama)}" style="width:46px;height:46px;"><div><b>${p.nomor}</b><div style="font-size:12.5px;color:var(--text-500);">${p.nama}</div></div></div>
        ${statusChip(p.status)}
      </div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Bulan</th><th>Tagihan</th><th>Bayar</th><th>Status</th><th>Tanggal Bayar</th></tr></thead>
          <tbody>
            ${history.length ? history.map(h=>{
              const hit = hitungTagihan(h.meterLalu, h.meterSekarang);
              return `<tr>
                <td class="cell-main">${h.bulan}</td>
                <td>${rupiah(hit.total)}</td>
                <td>${h.status==='Lunas'?rupiah(hit.total):'-'}</td>
                <td>${statusChip(h.status)}</td>
                <td>${h.tglBayar?formatTanggal(h.tglBayar):'-'}</td>
              </tr>`;
            }).join('') : `<tr><td colspan="5">${emptyState('cardPay','Belum ada riwayat','Riwayat pembayaran pelanggan ini belum tersedia')}</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

// ============================================================
// LAPORAN
// ============================================================
function renderLaporan(){
  const max = Math.max(...DB.pendapatanBulanan.map(d=>d.nilai));
  return `
  <div class="page active">
    <div class="panel" style="margin-bottom:18px;">
      <div class="laporan-filter-row">
        <div class="laporan-filter-field"><label>Jenis Laporan</label><select><option>Laporan Bulanan</option><option>Laporan Tahunan</option><option>Laporan Per Pelanggan</option></select></div>
        <div class="laporan-filter-field"><label>Bulan</label><select><option>Juni</option><option>Mei</option><option>April</option></select></div>
        <div class="laporan-filter-field"><label>Tahun</label><select><option>2025</option><option>2024</option></select></div>
        <button class="btn btn-primary" onclick="toast('Menampilkan laporan sesuai filter')">Tampilkan</button>
        <div style="flex:1;"></div>
        <button class="btn btn-outline" onclick="toast('Mengekspor laporan ke Excel...')"><span style="color:var(--green);">${iconSvg('fileExcel',16)}</span> Export Excel</button>
        <button class="btn btn-outline" onclick="toast('Mengekspor laporan ke PDF...')"><span style="color:var(--red);">${iconSvg('filePdf',16)}</span> Export PDF</button>
      </div>

      <div class="stats-grid" style="grid-template-columns:repeat(4,1fr); margin-bottom:0;">
        <div class="stat-card"><div class="stat-icon blue">${iconSvg('users',20)}</div><div><div class="stat-label">Jumlah Pelanggan</div><div class="stat-value">325</div></div></div>
        <div class="stat-card"><div class="stat-icon green">${iconSvg('checkCircle',20)}</div><div><div class="stat-label">Sudah Bayar</div><div class="stat-value">248</div><div class="stat-foot">(76.36%)</div></div></div>
        <div class="stat-card"><div class="stat-icon red">${iconSvg('wallet2',20)}</div><div><div class="stat-label">Belum Bayar</div><div class="stat-value">77</div><div class="stat-foot">(23.64%)</div></div></div>
        <div class="stat-card"><div class="stat-icon purple">${iconSvg('report',20)}</div><div><div class="stat-label">Total Pendapatan</div><div class="stat-value">Rp6.300.000</div></div></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Grafik Pendapatan (6 Bulan Terakhir)</h3></div>
      <div class="bar-chart">
        ${DB.pendapatanBulanan.map(d=>`
          <div class="bar-col">
            <div class="bar-value">${(d.nilai/1000000).toFixed(1)}jt</div>
            <div class="bar-fill" style="height:${(d.nilai/max)*140}px;"></div>
            <div class="bar-label">${d.bulan.split(' ')[0]}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="table-card" style="margin-top:18px;">
      <div class="panel-head" style="padding:18px 22px 0;"><h3>Daftar Laporan Tersedia</h3></div>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Nama Laporan</th><th>Periode</th><th>Dibuat</th><th>Aksi</th></tr></thead>
          <tbody>
            ${laporanRow('Laporan Tagihan Bulanan','Juni 2025','1 Jul 2025')}
            ${laporanRow('Laporan Pembayaran','Juni 2025','1 Jul 2025')}
            ${laporanRow('Laporan Pemakaian Air','Semester I 2025','1 Jul 2025')}
            ${laporanRow('Laporan Data Pelanggan','Juni 2025','30 Jun 2025')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}
function laporanRow(nama, periode, dibuat){
  return `<tr>
    <td class="row-flex"><div class="list-icon blue">${iconSvg('report',16)}</div><span class="cell-main">${nama}</span></td>
    <td>${periode}</td><td>${dibuat}</td>
    <td><div class="actions-cell">
      <button class="action-icon" onclick="toast('Membuka pratinjau laporan')">${iconSvg('eye',15)}</button>
      <button class="action-icon" onclick="toast('Mengunduh laporan...')">${iconSvg('download',15)}</button>
    </div></td>
  </tr>`;
}

// ============================================================
// PENGUMUMAN
// ============================================================
function renderPengumuman(){
  return `
  <div class="page active">
    <div class="toolbar">
      <div class="toolbar-left"><div class="search-box">${iconSvg('search',16)}<input placeholder="Cari pengumuman..."></div></div>
      <button class="btn btn-primary" onclick="formPengumuman()">${iconSvg('plus',16)} Buat Pengumuman</button>
    </div>
    <div class="grid-3">
      ${DB.pengumuman.map(p=>`
        <div class="panel" style="display:flex; flex-direction:column; gap:12px;">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <div class="list-icon ${p.color}">${iconSvg(p.icon,20)}</div>
            <span class="chip gray">${p.kategori}</span>
          </div>
          <div>
            <div style="font-weight:700; font-size:15px; margin-bottom:6px;">${p.judul}</div>
            <div style="font-size:13px; color:var(--text-500); line-height:1.6;">${p.isi.length>100?p.isi.slice(0,100)+'…':p.isi}</div>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-top:auto; padding-top:10px; border-top:1px solid var(--border);">
            <span style="font-size:11.5px; color:var(--text-400);">${formatTanggal(p.tanggal)}</span>
            <div style="display:flex; gap:6px;">
              <button class="action-icon" onclick="viewPengumuman(${p.id})">${iconSvg('eye',14)}</button>
              <button class="action-icon" onclick="formPengumuman(${p.id})">${iconSvg('edit',14)}</button>
              <button class="action-icon danger" onclick="deletePengumuman(${p.id})">${iconSvg('trash',14)}</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  </div>`;
}
function formPengumuman(id){
  const p = id ? DB.pengumuman.find(x=>x.id===id) : null;
  openModal(p?'Edit Pengumuman':'Buat Pengumuman Baru', `
    <div class="form-grid">
      <div class="form-group full"><label>Judul</label><input id="fpg_judul" value="${p?p.judul:''}" placeholder="Judul pengumuman"></div>
      <div class="form-group"><label>Kategori</label>
        <select id="fpg_kategori">
          ${['Gangguan','Tarif','Info','Kegiatan'].map(k=>`<option ${p&&p.kategori===k?'selected':''}>${k}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label>Tanggal</label><input type="date" id="fpg_tanggal" value="${p?p.tanggal:new Date().toISOString().slice(0,10)}"></div>
      <div class="form-group full"><label>Isi Pengumuman</label><textarea id="fpg_isi" rows="4" placeholder="Tulis isi pengumuman di sini...">${p?p.isi:''}</textarea></div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="savePengumuman(${id||'null'})">${iconSvg('send',15)} ${p?'Simpan Perubahan':'Publikasikan'}</button>
    </div>
  `);
}
function savePengumuman(id){
  const judul = document.getElementById('fpg_judul').value || 'Tanpa Judul';
  const kategori = document.getElementById('fpg_kategori').value;
  const tanggal = document.getElementById('fpg_tanggal').value || new Date().toISOString().slice(0,10);
  const isi = document.getElementById('fpg_isi').value || '-';
  const iconMap = {Gangguan:'wrench', Tarif:'wallet2', Info:'info', Kegiatan:'calendar'};
  const colorMap = {Gangguan:'orange', Tarif:'blue', Info:'green', Kegiatan:'purple'};
  if(id){
    Object.assign(DB.pengumuman.find(x=>x.id===id), {judul, kategori, tanggal, isi, icon:iconMap[kategori], color:colorMap[kategori]});
    toast('Pengumuman berhasil diperbarui');
  } else {
    DB.pengumuman.unshift({id:Date.now(), judul, isi, kategori, tanggal, icon:iconMap[kategori], color:colorMap[kategori]});
    toast('Pengumuman berhasil dipublikasikan');
  }
  closeModal(); navigate('pengumuman');
}
function deletePengumuman(id){
  confirmDelete('Hapus pengumuman ini?', ()=>{
    DB.pengumuman = DB.pengumuman.filter(x=>x.id!==id);
    toast('Pengumuman berhasil dihapus');
    navigate('pengumuman');
  });
}

// ============================================================
// PENGATURAN
// ============================================================
let settingsTab = 'profil';
function renderPengaturan(){
  return `
  <div class="page active">
    <div class="settings-grid">
      <div class="settings-nav">
        ${settingsNavBtn('profil','users','Profil Admin')}
        ${settingsNavBtn('sistem','building','Data Sistem')}
        ${settingsNavBtn('tarif','wallet2','Tarif Air')}
        ${settingsNavBtn('notifikasi','bell','Notifikasi')}
        ${settingsNavBtn('keamanan','lock','Keamanan')}
        ${settingsNavBtn('tampilan','palette','Tampilan')}
      </div>
      <div class="panel" id="settingsPanel">${settingsPanelContent()}</div>
    </div>
  </div>`;
}
function settingsNavBtn(id,icon,label){
  return `<button class="${settingsTab===id?'active':''}" onclick="switchSettingsTab('${id}')">${iconSvg(icon,17)} ${label}</button>`;
}
function switchSettingsTab(id){ settingsTab = id; navigate('pengaturan'); }
function settingsPanelContent(){
  if(settingsTab==='profil') return `
    <div class="panel-head"><h3>Profil Admin</h3></div>
    <div class="avatar-upload">
      <img src="${avatarUrl('AdminPamsimas','b6e3f4')}">
      <div><button class="btn btn-outline btn-sm">${iconSvg('camera',14)} Ganti Foto</button><div style="font-size:12px; color:var(--text-500); margin-top:6px;">JPG, PNG maksimal 2MB</div></div>
    </div>
    <div class="form-grid">
      <div class="form-group"><label>Nama Lengkap</label><input value="${CURRENT_ADMIN.nama}"></div>
      <div class="form-group"><label>Jabatan</label><input value="${CURRENT_ADMIN.jabatan}"></div>
      <div class="form-group"><label>Email</label><input value="${CURRENT_ADMIN.email}"></div>
      <div class="form-group"><label>No. HP</label><input value="${CURRENT_ADMIN.hp}"></div>
    </div>
    <div class="modal-foot"><button class="btn btn-primary" onclick="toast('Profil berhasil disimpan')">${iconSvg('check',15)} Simpan Perubahan</button></div>
  `;
  if(settingsTab==='sistem') return `
    <div class="panel-head"><h3>Data Sistem PAMSIMAS</h3></div>
    <div class="form-grid">
      <div class="form-group full"><label>Nama Instansi</label><input value="PAMSIMAS Desa Sukamaju"></div>
      <div class="form-group"><label>Desa</label><input value="Sukamaju"></div>
      <div class="form-group"><label>Kecamatan</label><input value="Cimahi Tengah"></div>
      <div class="form-group"><label>No. Telepon</label><input value="0812-3456-7890"></div>
      <div class="form-group"><label>Email</label><input value="pamsimas.sukamaju@gmail.com"></div>
      <div class="form-group full"><label>Alamat Kantor</label><input value="Kantor PAMSIMAS, Desa Sukamaju, Kec. Cimahi Tengah"></div>
    </div>
    <div class="modal-foot"><button class="btn btn-primary" onclick="toast('Data sistem berhasil disimpan')">${iconSvg('check',15)} Simpan Perubahan</button></div>
  `;
  if(settingsTab==='tarif') return `
    <div class="panel-head"><h3>Tarif Air</h3></div>
    <div class="form-grid">
      <div class="form-group"><label>Tarif per m³ (Rp)</label><input type="number" id="setTarif" value="${DB_PENGATURAN.tarifPerM3}"></div>
      <div class="form-group"><label>Biaya Admin (Rp)</label><input type="number" id="setAdmin" value="${DB_PENGATURAN.biayaAdmin}"></div>
      <div class="form-group"><label>Tanggal Jatuh Tempo (tiap bulan)</label><input type="number" id="setJatuhTempo" min="1" max="28" value="${DB_PENGATURAN.tanggalJatuhTempo}"></div>
      <div class="form-group"><label>Denda Keterlambatan (Rp)</label><input type="number" id="setDenda" value="${DB_PENGATURAN.denda}"></div>
    </div>
    <p style="font-size:12px;color:var(--text-500);">Perubahan di sini jadi nilai default saat membuat tagihan baru lewat Input Meter — periode (bulan/tahun) dan tanggal jatuh tempo tetap bisa diubah manual per tagihan.</p>
    <div class="modal-foot"><button class="btn btn-primary" onclick="saveTarifSetting()">${iconSvg('check',15)} Simpan Perubahan</button></div>
  `;
  if(settingsTab==='notifikasi') return `
    <div class="panel-head"><h3>Preferensi Notifikasi</h3></div>
    ${toggleRow('Tagihan Baru Terbit','Notifikasi setiap kali tagihan baru diterbitkan', true)}
    ${toggleRow('Pembayaran Diterima','Notifikasi saat pelanggan melakukan pembayaran', true)}
    ${toggleRow('Pengingat Input Meter','Pengingat harian untuk pelanggan yang belum diinput meternya', true)}
    ${toggleRow('Ringkasan Mingguan via Email','Kirim ringkasan aktivitas setiap minggu', false)}
  `;
  if(settingsTab==='keamanan') return `
    <div class="panel-head"><h3>Keamanan Akun</h3></div>
    <div class="form-grid">
      <div class="form-group full"><label>Password Saat Ini</label><input type="password" placeholder="••••••••"></div>
      <div class="form-group"><label>Password Baru</label><input type="password" placeholder="••••••••"></div>
      <div class="form-group"><label>Konfirmasi Password</label><input type="password" placeholder="••••••••"></div>
    </div>
    <div class="modal-foot"><button class="btn btn-primary" onclick="toast('Password berhasil diperbarui')">${iconSvg('lock',15)} Perbarui Password</button></div>
  `;
  if(settingsTab==='tampilan') return `
    <div class="panel-head"><h3>Tampilan</h3></div>
    ${toggleRow('Mode Gelap','Gunakan tema gelap untuk seluruh tampilan sistem', false)}
    ${toggleRow('Sidebar Ringkas','Tampilkan sidebar dalam mode ikon saja', false)}
    ${toggleRow('Animasi Antarmuka','Aktifkan efek transisi halus saat berpindah halaman', true)}
  `;
  return '';
}
function saveTarifSetting(){
  DB_PENGATURAN.tarifPerM3 = Number(document.getElementById('setTarif').value) || DB_PENGATURAN.tarifPerM3;
  DB_PENGATURAN.biayaAdmin = Number(document.getElementById('setAdmin').value) || DB_PENGATURAN.biayaAdmin;
  DB_PENGATURAN.tanggalJatuhTempo = Math.min(28, Math.max(1, Number(document.getElementById('setJatuhTempo').value) || DB_PENGATURAN.tanggalJatuhTempo));
  DB_PENGATURAN.denda = Number(document.getElementById('setDenda').value) || DB_PENGATURAN.denda;
  toast('Tarif air berhasil diperbarui. Nilai ini jadi default untuk tagihan baru.');
}
function toggleRow(title, desc, checked){
  return `<div class="toggle-row">
    <div><div class="t-title">${title}</div><div class="t-desc">${desc}</div></div>
    <label class="switch"><input type="checkbox" ${checked?'checked':''} onchange="toast('Preferensi diperbarui')"><span class="slider"></span></label>
  </div>`;
}

// ============================================================
// REGISTER RENDERERS + INIT
// ============================================================
const RENDERERS = {
  dashboard: renderDashboard, pelanggan: renderPelanggan, inputmeter: renderInputMeter,
  tagihan: renderTagihan, pembayaran: renderPembayaran, laporan: renderLaporan,
  pengumuman: renderPengumuman, pengaturan: renderPengaturan
};

content.addEventListener('input', e=>{
  if(e.target.id==='plgSearch') filterPelanggan();
  if(e.target.id==='tgSearch') filterTagihan();
});
content.addEventListener('change', e=>{
  if(e.target.id==='plgFilterStatus') filterPelanggan();
  if(e.target.id==='tgFilterStatus') filterTagihan();
});

mountIcons(document);
navigate('dashboard');
