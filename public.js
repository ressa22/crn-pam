// ============================================================
// PUBLIC.JS — Landing page behavior
// ============================================================

const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const toastEl = document.getElementById('toast');

let toastTimer;
function toast(msg){
  toastEl.innerHTML = `<span class="dot-ok"></span> ${msg}`;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toastEl.classList.remove('show'), 2800);
}
function openModal(title, bodyHtml){
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalBackdrop.classList.add('show');
  mountIcons(modalBody);
}
function closeModal(){ modalBackdrop.classList.remove('show'); }
document.getElementById('modalClose').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', e=>{ if(e.target===modalBackdrop) closeModal(); });

// ---------- Render pengumuman list ----------
function renderPengumumanList(limit){
  const items = limit ? DB.pengumuman.slice(0,limit) : DB.pengumuman;
  document.getElementById('pengumumanList').innerHTML = items.map(p=>`
    <div class="pub-announce-item">
      <div class="pub-announce-dot"></div>
      <div style="flex:1;">
        <div class="pub-announce-title-row">
          <b>${p.judul}</b>
          <span class="pub-announce-date">${formatTanggal(p.tanggal)}</span>
        </div>
        <p>${p.isi.length>90 ? p.isi.slice(0,90)+'…' : p.isi}</p>
      </div>
    </div>
  `).join('');
}
renderPengumumanList(3);
document.getElementById('lihatSemuaPengumuman').addEventListener('click', e=>{
  e.preventDefault();
  openModal('Semua Pengumuman', `<div id="allAnnounce"></div>`);
  const wrap = document.getElementById('allAnnounce');
  wrap.innerHTML = DB.pengumuman.map(p=>`
    <div class="pub-announce-item">
      <div class="pub-announce-dot"></div>
      <div style="flex:1;">
        <div class="pub-announce-title-row"><b>${p.judul}</b><span class="pub-announce-date">${formatTanggal(p.tanggal)}</span></div>
        <p>${p.isi}</p>
      </div>
    </div>
  `).join('');
});

// ---------- Cek Tagihan ----------
document.getElementById('btnCekTagihan').addEventListener('click', cekTagihan);
document.getElementById('cekNomor').addEventListener('keydown', e=>{ if(e.key==='Enter') cekTagihan(); });

function cekTagihan(){
  const nomor = document.getElementById('cekNomor').value.trim().toUpperCase();
  if(!nomor){
    toast('Silakan masukkan nomor pelanggan terlebih dahulu');
    return;
  }
  const pelanggan = DB.pelanggan.find(p=>p.nomor.toUpperCase()===nomor);
  if(!pelanggan){
    openModal('Nomor Tidak Ditemukan', `
      <div class="empty-state" style="padding:20px;">
        <div class="e-icon"><span data-icon="info" data-size="56"></span></div>
        <h4>Nomor Pelanggan "${nomor}" tidak ditemukan</h4>
        <p>Periksa kembali nomor pelanggan Anda pada struk atau kartu pelanggan, lalu coba lagi.</p>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" onclick="closeModal()">Tutup</button></div>
    `);
    return;
  }
  const tagihan = DB.tagihan.find(t=>t.nomor===pelanggan.nomor) || DB.tagihan.find(t=>t.nomor.slice(-5)===pelanggan.nomor.slice(-5));
  if(!tagihan){
    openModal('Detail Pelanggan', `
      <div class="detail-header-card">
        <div class="row-flex">
          <img class="avatar-sm" src="${avatarUrl(pelanggan.nama)}" style="width:46px;height:46px;">
          <div><b>${pelanggan.nama}</b><div class="addr" style="font-size:12.5px;color:var(--text-500);">${pelanggan.alamat}</div></div>
        </div>
        <span class="chip ${pelanggan.status==='Aktif'?'green':'red'}">${pelanggan.status}</span>
      </div>
      <p style="font-size:13.5px; color:var(--text-500);">Belum ada tagihan tercatat untuk pelanggan ini pada periode berjalan.</p>
      <div class="modal-foot"><button class="btn btn-primary" onclick="closeModal()">Tutup</button></div>
    `);
    return;
  }
  const hitung = hitungTagihan(tagihan.meterLalu, tagihan.meterSekarang);
  openModal('Tagihan Air Anda', `
    <div class="detail-header-card">
      <div class="row-flex">
        <img class="avatar-sm" src="${avatarUrl(pelanggan.nama)}" style="width:46px;height:46px;">
        <div><b>${pelanggan.nama}</b><div class="addr" style="font-size:12.5px;color:var(--text-500);">${pelanggan.nomor} · ${pelanggan.alamat}</div></div>
      </div>
      <span class="chip ${pelanggan.status==='Aktif'?'green':'red'}">${pelanggan.status}</span>
    </div>
    <div class="detail-row"><span class="k">Periode Tagihan</span><span class="v">${tagihan.bulan}</span></div>
    <div class="detail-row"><span class="k">Meter Bulan Lalu</span><span class="v">${tagihan.meterLalu} m³</span></div>
    <div class="detail-row"><span class="k">Meter Sekarang</span><span class="v">${tagihan.meterSekarang} m³</span></div>
    <div class="detail-row"><span class="k">Pemakaian</span><span class="v">${hitung.pemakaian} m³</span></div>
    <div class="detail-row"><span class="k">Tarif Air (${hitung.pemakaian} m³ × Rp4.000)</span><span class="v">${rupiah(hitung.tarifAir)}</span></div>
    <div class="detail-row"><span class="k">Biaya Admin</span><span class="v">${rupiah(hitung.biayaAdmin)}</span></div>
    <div class="detail-row total"><span class="k">Total Tagihan</span><span class="v">${rupiah(hitung.total)}</span></div>
    <div class="status-banner ${tagihan.status==='Lunas'?'lunas':'belum'}">
      ${tagihan.status==='Lunas' ? 'SUDAH LUNAS' : 'BELUM LUNAS — Jatuh tempo '+formatTanggal(tagihan.jatuhTempo)}
    </div>
    <div class="modal-foot"><button class="btn btn-primary" onclick="closeModal()">Tutup</button></div>
  `);
}

mountIcons(document);
