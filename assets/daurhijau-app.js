/* DaurHijau — Shared Interactive Prototype Logic (XSS-safe, zero-dependency) */
(function () {
  'use strict';

  function formatRupiah(num) {
    return 'Rp ' + Math.round(num).toLocaleString('id-ID');
  }

  function formatKg(num) {
    return num.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' kg';
  }

  function parseRupiah(text) {
    const digits = String(text || '').replace(/[^\d]/g, '');
    return digits ? Number(digits) : 0;
  }

  function getToastEl() {
    let el = document.getElementById('dh-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dh-toast';
      el.className = 'dh-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    return el;
  }

  let toastTimer = null;
  function showToast(message) {
    const el = getToastEl();
    el.textContent = message;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  function openDialog(title, lines, actionLabel, onAction) {
    const existing = document.getElementById('dh-modal');
    if (existing) existing.remove();

    const backdrop = document.createElement('div');
    backdrop.id = 'dh-modal';
    backdrop.className = 'dh-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', title);

    const card = document.createElement('div');
    card.className = 'w-full max-w-sm rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-xl';

    const header = document.createElement('div');
    header.className = 'flex items-center justify-between gap-gutter-sm';
    const h = document.createElement('h2');
    h.className = 'font-title text-title-md text-light-on-surface';
    h.textContent = title;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Tutup dialog');
    closeBtn.className = 'w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant';
    const closeIcon = document.createElement('span');
    closeIcon.className = 'material-symbols-outlined text-title-lg';
    closeIcon.textContent = 'close';
    closeBtn.appendChild(closeIcon);
    header.append(h, closeBtn);
    card.appendChild(header);

    const body = document.createElement('div');
    body.className = 'flex flex-col gap-gutter-xs';
    lines.forEach((line) => {
      const p = document.createElement('p');
      p.className = 'font-body text-body-sm text-light-on-surface-variant rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm';
      p.textContent = line;
      body.appendChild(p);
    });
    card.appendChild(body);

    const footer = document.createElement('div');
    footer.className = 'flex items-center justify-end gap-gutter-sm';
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container';
    okBtn.textContent = actionLabel || 'Mengerti';
    footer.appendChild(okBtn);
    card.appendChild(footer);

    backdrop.appendChild(card);
    document.body.appendChild(backdrop);

    function close() {
      backdrop.remove();
    }
    closeBtn.addEventListener('click', close);
    okBtn.addEventListener('click', () => {
      if (typeof onAction === 'function') onAction();
      close();
    });
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
  }

  function wireNotifications() {
    document.querySelectorAll('button[aria-label*="Notifikasi"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isAdmin = btn.getAttribute('aria-label').toLowerCase().includes('operasional');
        const dot = btn.querySelector('span.rounded-full');
        if (dot) dot.classList.add('hidden');
        const items = isAdmin
          ? [
              'SDN 03 Menteng selesai ditimbang: 24,5 kg (Kertas & Plastik).',
              'Kafe Nusantara sedang dalam rute penjemputan (estimasi 18,0 kg).',
              'Stok Plastik PET & HDPE siap dijual ke PT Polimer Nusantara (285 kg).'
            ]
          : [
              'Penjemputan berikutnya: Jum, 27 Nov 2026 pukul 08:00 WIB.',
              'Tagihan layanan November 2026 sebesar Rp 45.000 menunggu pembayaran.',
              'Total sampah terkelola bulan ini mencapai 42,5 kg.'
            ];
        openDialog(isAdmin ? 'Notifikasi Operasional' : 'Notifikasi Penjemputan', items, 'Tandai Dibaca', () => {
          showToast('Semua notifikasi telah dibaca.');
        });
      });
    });
  }

  function wireAuthLogin() {
    const form = document.querySelector('form[aria-label="Formulir masuk"]');
    if (!form) return;

    const emailInput = document.getElementById('login-email');
    const pwdInput = document.getElementById('login-password');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const idVal = emailInput ? emailInput.value.trim() : '';
      const pwdVal = pwdInput ? pwdInput.value.trim() : '';
      if (!idVal || !pwdVal) {
        showToast('Mohon isi email/No. HP dan password.');
        return;
      }
      const target = idVal.toLowerCase().includes('admin')
        ? '../admin_dasbor_pengelola/code.html'
        : '../pelanggan_beranda/code.html';
      showToast('Berhasil masuk (mode demo). Mengalihkan...');
      setTimeout(() => { window.location.href = target; }, 350);
    });

    const forgotLink = document.querySelector('a[href="#lupa-password"]');
    if (forgotLink) {
      forgotLink.addEventListener('click', (e) => {
        e.preventDefault();
        openDialog(
          'Atur Ulang Password',
          [
            'Masukkan email terdaftar pada formulir masuk lalu hubungi pengelola DaurHijau atau gunakan tautan verifikasi demo.',
            'Akun demo pelanggan: sari.wulandari@email.id • Akun demo admin: admin@daurhijau.id'
          ],
          'Kirim Tautan Demo',
          () => showToast('Tautan reset password (simulasi) telah dikirim.')
        );
      });
    }
  }

  function wireRegister() {
    const form = document.querySelector('form[aria-label="Formulir pendaftaran"]');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('register-name');
      const email = document.getElementById('register-email');
      const pwd = document.getElementById('register-password');
      if (nama && !nama.value.trim()) {
        showToast('Mohon isi nama lengkap terlebih dahulu.');
        nama.focus();
        return;
      }
      if (email && !email.value.trim()) {
        showToast('Mohon isi alamat email yang valid.');
        email.focus();
        return;
      }
      if (pwd && pwd.value.length < 8) {
        showToast('Password minimal 8 karakter.');
        pwd.focus();
        return;
      }
      showToast('Pendaftaran berhasil (mode demo). Mengalihkan...');
      setTimeout(() => { window.location.href = '../pelanggan_beranda/code.html'; }, 350);
    });
  }

  function wirePickupRequest() {
    const submitBtn = document.getElementById('ajukan-submit-btn');
    if (!submitBtn) return;

    submitBtn.addEventListener('click', () => {
      const selected = Array.from(document.querySelectorAll('[data-waste-chip][aria-pressed="true"]'))
        .map((c) => c.textContent.trim().replace(/\s+/g, ' '));
      const weightEl = document.getElementById('pickup-weight');
      const dateEl = document.getElementById('pickup-date');
      const addrEl = document.getElementById('pickup-address');

      if (!selected.length) {
        showToast('Pilih minimal 1 jenis sampah.');
        return;
      }
      const w = weightEl ? Number(weightEl.value) : 0;
      if (!w || w <= 0) {
        showToast('Perkiraan berat harus lebih dari 0 kg.');
        return;
      }
      if (addrEl && !addrEl.value.trim()) {
        showToast('Mohon isi alamat penjemputan.');
        return;
      }
      const dateText = dateEl && dateEl.value ? dateEl.value : 'sesuai jadwal';
      openDialog(
        'Penjemputan Diajukan',
        [
          'Jenis sampah: ' + selected.join(', '),
          'Perkiraan berat: ' + formatKg(w) + ' • Tanggal: ' + dateText,
          'Alamat: ' + (addrEl ? addrEl.value.trim() : '-')
        ],
        'Lihat Riwayat',
        () => { window.location.href = '../pelanggan_riwayat/code.html'; }
      );
    });
  }

  function wireAdminSampahMasuk() {
    const btn = document.getElementById('save-entry-btn');
    const list = document.getElementById('entry-list');
    if (!btn || !list) return;

    btn.addEventListener('click', () => {
      const pel = document.getElementById('input-pelanggan');
      const jenis = document.getElementById('input-jenis');
      const berat = document.getElementById('input-berat');
      const w = berat ? parseFloat(berat.value) : 0;
      if (!w || w <= 0) {
        showToast('Berat hasil timbang harus lebih dari 0 kg.');
        return;
      }
      const pelName = pel ? pel.value.split(' (')[0] : 'Pelanggan';
      const jenisVal = jenis ? jenis.value : 'Campuran';

      const article = document.createElement('article');
      article.className = 'rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-sm';
      const left = document.createElement('div');
      const pName = document.createElement('p');
      pName.className = 'font-title text-title-md text-light-on-surface';
      pName.textContent = pelName;
      const pMeta = document.createElement('p');
      pMeta.className = 'font-body text-body-sm text-light-on-surface-variant tabular-nums';
      pMeta.textContent = jenisVal + ' • Baru saja';
      left.append(pName, pMeta);

      const badge = document.createElement('span');
      badge.className = 'font-mono text-mono-md text-light-primary tabular-nums';
      badge.textContent = formatKg(w);

      article.append(left, badge);
      list.prepend(article);
      showToast('Catatan sampah masuk (' + formatKg(w) + ') tersimpan.');
    });
  }

  function wireAdminPengolahan() {
    const path = window.location.pathname;
    if (!path.includes('admin_pengolahan')) return;
    const btn = document.getElementById('save-processing-btn');
    const list = document.getElementById('batch-list');
    if (!btn || !list) return;

    btn.addEventListener('click', () => {
      const bahan = document.getElementById('olah-bahan');
      const produk = document.getElementById('olah-produk');
      const beratBahan = document.getElementById('olah-berat-bahan');
      const beratHasil = document.getElementById('olah-berat-hasil');

      const inKg = beratBahan ? parseFloat(beratBahan.value) : 0;
      const outKg = beratHasil ? parseFloat(beratHasil.value) : 0;
      if (!inKg || inKg <= 0 || !outKg || outKg <= 0) {
        showToast('Berat bahan dan hasil jadi harus lebih dari 0 kg.');
        return;
      }

      const artikel = document.createElement('article');
      artikel.className = 'rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-sm';
      const left = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.className = 'font-title text-title-md text-light-on-surface';
      h3.textContent = produk ? produk.options[produk.selectedIndex].text : 'Produk Olahan';
      const p = document.createElement('p');
      p.className = 'font-body text-body-sm text-light-on-surface-variant tabular-nums';
      p.textContent = 'Dari ' + inKg + ' kg ' + (bahan ? bahan.value : 'bahan') + ' • Baru saja';
      left.append(h3, p);

      const span = document.createElement('span');
      span.className = 'font-mono text-mono-md text-light-primary tabular-nums';
      span.textContent = '+' + outKg + ' kg';

      artikel.append(left, span);
      list.prepend(artikel);
      showToast('Batch pengolahan berhasil disimpan.');
    });
  }

  function wireAdminPenjualan() {
    const path = window.location.pathname;
    if (!path.includes('admin_penjualan')) return;
    const btn = document.getElementById('save-sale-btn');
    const list = document.getElementById('sales-list');
    if (!btn || !list) return;

    btn.addEventListener('click', () => {
      const pembeli = document.getElementById('jual-pembeli');
      const produk = document.getElementById('jual-produk');
      const berat = document.getElementById('jual-berat');
      const harga = document.getElementById('jual-harga');

      const w = berat ? parseFloat(berat.value) : 0;
      const total = harga ? parseRupiah(harga.value) : 0;
      if (!w || w <= 0 || !total || total <= 0) {
        showToast('Berat dan total harga harus lebih dari 0.');
        return;
      }

      const pembeliName = pembeli ? pembeli.options[pembeli.selectedIndex].text.split(' (')[0] : 'Mitra';
      const produkName = produk ? produk.options[produk.selectedIndex].text.split(' (')[0] : 'Produk';

      const artikel = document.createElement('article');
      artikel.className = 'rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-sm';
      const left = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.className = 'font-title text-title-md text-light-on-surface';
      h3.textContent = pembeliName;
      const p = document.createElement('p');
      p.className = 'font-body text-body-sm text-light-on-surface-variant tabular-nums';
      p.textContent = produkName + ' ' + w + ' kg • Baru saja';
      left.append(h3, p);

      const span = document.createElement('span');
      span.className = 'font-mono text-mono-md text-light-primary tabular-nums';
      span.textContent = formatRupiah(total);

      artikel.append(left, span);
      list.prepend(artikel);
      showToast('Transaksi penjualan ' + formatRupiah(total) + ' tercatat.');
    });
  }

  function wireAdminStokTabs() {
    if (!window.location.pathname.includes('admin_pemilahan_stok')) return;
    const tabs = document.querySelectorAll('[role="tablist"] [role="tab"]');
    const cards = document.querySelectorAll('section[aria-label="Daftar stok per kategori"] article');
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.textContent.trim();
        tabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute('aria-selected', String(active));
          t.classList.toggle('bg-light-primary', active);
          t.classList.toggle('text-light-on-primary', active);
          t.classList.toggle('bg-light-surface-container', !active);
          t.classList.toggle('text-light-on-surface-variant', !active);
        });
        cards.forEach((card) => {
          if (filter === 'Semua') {
            card.classList.remove('hidden');
            return;
          }
          const badge = card.querySelector('span.rounded-full');
          const match = badge && badge.textContent.trim() === filter;
          card.classList.toggle('hidden', !match);
        });
      });
    });
  }

  function wireAdminPenjemputan() {
    if (!window.location.pathname.includes('admin_penjemputan')) return;
    const tabs = document.querySelectorAll('[role="tablist"] [role="tab"]');
    const cards = document.querySelectorAll('section[aria-label="Daftar permintaan penjemputan"] article');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const isRutin = tab.textContent.includes('Rutin');
        tabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute('aria-selected', String(active));
          t.classList.toggle('bg-light-surface-container-lowest', active);
          t.classList.toggle('text-light-primary', active);
          t.classList.toggle('shadow-sm', active);
          t.classList.toggle('text-light-on-surface-variant', !active);
        });
        cards.forEach((card) => {
          const txt = card.textContent;
          const match = isRutin ? txt.includes('Rutin') : !txt.includes('Rutin');
          card.classList.toggle('hidden', !match);
        });
      });
    });

    const styleMap = {
      menunggu: { label: 'Menunggu', cls: 'px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-md shrink-0' },
      rute: { label: 'Dalam Rute', cls: 'px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-md shrink-0' },
      selesai: { label: 'Selesai', cls: 'px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md shrink-0' },
      batal: { label: 'Dibatalkan', cls: 'px-gutter-md py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container font-label text-label-md shrink-0' },
    };

    document.querySelectorAll('select[id^="status-"]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const card = sel.closest('article');
        const badge = card ? card.querySelector('header span.rounded-full') : null;
        const cfg = styleMap[sel.value];
        if (badge && cfg) {
          badge.className = cfg.cls;
          badge.textContent = cfg.label;
          showToast('Status diperbarui menjadi "' + cfg.label + '".');
        }
      });
    });
  }

  function wireAdminMitraTabs() {
    if (!window.location.pathname.includes('admin_pelanggan_mitra')) return;
    const tabs = document.querySelectorAll('[role="tablist"] [role="tab"]');
    const mitraList = document.querySelector('section[aria-label="Daftar mitra daur ulang"]');
    const pelList = document.getElementById('daftar-pelanggan-section');
    if (!tabs.length || !mitraList || !pelList) return;

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute('aria-selected', String(active));
          t.classList.toggle('bg-light-surface-container-lowest', active);
          t.classList.toggle('text-light-primary', active);
          t.classList.toggle('shadow-sm', active);
          t.classList.toggle('text-light-on-surface-variant', !active);
        });
        mitraList.classList.toggle('hidden', idx !== 0);
        pelList.classList.toggle('hidden', idx !== 1);
      });
    });
  }

  function wireAdminBiaya() {
    if (!window.location.pathname.includes('admin_biaya_operasional')) return;
    const btn = document.getElementById('add-expense-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      openDialog(
        'Catat Biaya Operasional',
        [
          'Total biaya saat ini: Rp 16.420.000 (Tenaga Kerja, Transportasi, Fasilitas, Peralatan, Sistem IT).',
          'Fitur pencatatan transaksi biaya penuh tersedia saat terhubung ke backend/database.'
        ],
        'Tutup',
        () => showToast('Mode prototipe — data biaya bersifat simulasi.')
      );
    });
  }

  function wireAdminLaporan() {
    if (!window.location.pathname.includes('admin_laporan')) return;
    const periodSel = document.getElementById('laporan-periode');
    const exportBtn = document.getElementById('export-laporan-btn');

    const periodData = {
      'November 2026': { kg: '1.180,0 kg', inc: 'Rp 24.850.000', exp: 'Rp 16.420.000', net: '+Rp 8.430.000' },
      'Oktober 2026': { kg: '1.050,5 kg', inc: 'Rp 22.140.000', exp: 'Rp 15.800.000', net: '+Rp 6.340.000' },
      'Triwulan IV 2026': { kg: '3.290,5 kg', inc: 'Rp 68.490.000', exp: 'Rp 47.920.000', net: '+Rp 20.570.000' },
    };

    if (periodSel) {
      periodSel.addEventListener('change', () => {
        const d = periodData[periodSel.value];
        if (!d) return;
        const map = { 'lap-kg': d.kg, 'lap-inc': d.inc, 'lap-exp': d.exp, 'lap-net': d.net };
        Object.keys(map).forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.textContent = map[id];
        });
        showToast('Menampilkan laporan ' + periodSel.value + '.');
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const periode = periodSel ? periodSel.value : 'November 2026';
        const d = periodData[periode] || periodData['November 2026'];
        const csv = [
          'Periode,Total Sampah Masuk,Total Pendapatan,Biaya Operasional,Surplus Bersih',
          `"${periode}","${d.kg}","${d.inc}","${d.exp}","${d.net}"`
        ].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'laporan-daurhijau-' + periode.toLowerCase().replace(/\s+/g, '-') + '.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Laporan CSV berhasil diunduh.');
      });
    }
  }

  function wirePelangganRiwayat() {
    if (!window.location.pathname.includes('pelanggan_riwayat')) return;
    const sel = document.getElementById('riwayat-periode');
    if (!sel) return;
    sel.addEventListener('change', () => {
      const label = sel.options[sel.selectedIndex].text;
      showToast('Menampilkan data simulasi untuk ' + label + '.');
    });
  }

  function wireDesktopDashboard() {
    const mobileBtn = document.getElementById('toggle-admin-sidebar');
    const sidebar = document.getElementById('admin-sidebar');
    if (mobileBtn && sidebar) {
      mobileBtn.addEventListener('click', () => {
        sidebar.classList.toggle('hidden');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    wireNotifications();
    wireAuthLogin();
    wireRegister();
    wirePickupRequest();
    wireAdminSampahMasuk();
    wireAdminPengolahan();
    wireAdminPenjualan();
    wireAdminStokTabs();
    wireAdminPenjemputan();
    wireAdminMitraTabs();
    wireAdminBiaya();
    wireAdminLaporan();
    wirePelangganRiwayat();
    wireDesktopDashboard();
  });
})();
