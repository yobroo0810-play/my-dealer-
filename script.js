/* =========================================================
   DATA MOBIL — sumber tunggal untuk katalog & detail
   ========================================================= */
const CAR_DATA = {
  'avanza': {
    id: 'avanza', name: 'Avanza All New', brand: 'Toyota',
    category: 'mpv', categoryLabel: 'MPV',
    type: 'MPV 7 Penumpang · 1.500 cc',
    price: 235000000, installment: 'Rp 2,9 jt/bulan',
    tag: 'Best Seller', tagHot: true,
    colors: { c1: '#1e3a8a', c2: '#3b82f6' },
    chips: ['Matic CVT', 'Bensin', '7 Seat'],
    specs: {
      mesin: '1.500 cc, 4 Silinder, DOHC',
      tenaga: '106 PS @ 6.000 rpm',
      torsi: '138 Nm @ 4.200 rpm',
      transmisi: 'Matic CVT',
      bahanBakar: 'Bensin',
      konsumsi: '± 16 km/liter',
      kapasitas: '7 Penumpang',
      bagasi: '498 liter',
      dimensi: '4.395 × 1.730 × 1.700 mm',
      garansi: '3 Tahun / 100.000 km'
    },
    features: [
      '7-inch Touchscreen Display',
      'Apple CarPlay & Android Auto',
      'Kamera Belakang',
      'Keyless Entry & Push Start',
      '6 Airbags',
      'Vehicle Stability Control'
    ],
    description: 'Avanza All New adalah MPV keluarga terlaris di Indonesia dengan keseimbangan sempurna antara kapasitas, kenyamanan, dan efisiensi bahan bakar. Cocok untuk keluarga muda maupun mobilitas bisnis ringan.'
  },
  'hrv-turbo': {
    id: 'hrv-turbo', name: 'HR-V Turbo', brand: 'Honda',
    category: 'suv', categoryLabel: 'SUV',
    type: 'SUV Kompak · 1.500 cc Turbo',
    price: 375000000, installment: 'Rp 4,7 jt/bulan',
    tag: 'SUV', tagHot: false,
    colors: { c1: '#7c2d12', c2: '#f97316' },
    chips: ['Matic CVT', 'Turbo', '5 Seat'],
    specs: {
      mesin: '1.500 cc, 4 Silinder, DOHC Turbo',
      tenaga: '177 PS @ 6.000 rpm',
      torsi: '240 Nm @ 1.700–4.500 rpm',
      transmisi: 'Matic CVT',
      bahanBakar: 'Bensin',
      konsumsi: '± 14 km/liter',
      kapasitas: '5 Penumpang',
      bagasi: '431 liter',
      dimensi: '4.330 × 1.790 × 1.590 mm',
      garansi: '3 Tahun / 100.000 km'
    },
    features: [
      'Honda Sensing',
      'Touchscreen 8-inch',
      'Handsfree Power Tailgate',
      'Panoramic Sunroof',
      'Dual Zone Climate Control',
      '6 Airbags'
    ],
    description: 'HR-V Turbo hadir dengan mesin turbo bertenaga 177 PS yang responsif namun tetap efisien. Desain sporty dan fitur Honda Sensing menjadikannya SUV kompak premium pilihan keluarga modern.'
  },
  'xpander': {
    id: 'xpander', name: 'Xpander Ultimate', brand: 'Mitsubishi',
    category: 'mpv', categoryLabel: 'MPV',
    type: 'MPV 7 Penumpang · 1.500 cc',
    price: 265000000, installment: 'Rp 3,3 jt/bulan',
    tag: 'MPV', tagHot: false,
    colors: { c1: '#0f766e', c2: '#2dd4bf' },
    chips: ['Matic AT', 'Bensin', '7 Seat'],
    specs: {
      mesin: '1.500 cc, 4 Silinder, DOHC MIVEC',
      tenaga: '105 PS @ 6.000 rpm',
      torsi: '141 Nm @ 4.000 rpm',
      transmisi: 'Matic AT 4-percepatan',
      bahanBakar: 'Bensin',
      konsumsi: '± 15 km/liter',
      kapasitas: '7 Penumpang',
      bagasi: '495 liter',
      dimensi: '4.595 × 1.750 × 1.695 mm',
      garansi: '3 Tahun / 100.000 km'
    },
    features: [
      'Touchscreen 9-inch',
      '360° Camera',
      'Digital Climate Control',
      'Ambient Lighting',
      'Electronic Parking Brake',
      '6 Airbags'
    ],
    description: 'Xpander Ultimate menawarkan desain MPV futuristik dengan kenyamanan kabin kelas atas. Dilengkapi 360° camera dan beragam fitur premium, cocok untuk keluarga modern yang aktif.'
  },
  'fortuner': {
    id: 'fortuner', name: 'Fortuner VRZ', brand: 'Toyota',
    category: 'suv', categoryLabel: 'SUV',
    type: 'SUV Premium · 2.400 cc Diesel',
    price: 565000000, installment: 'Rp 7,1 jt/bulan',
    tag: 'Promo', tagHot: true,
    colors: { c1: '#111827', c2: '#4b5563' },
    chips: ['Matic AT', 'Diesel', '7 Seat'],
    specs: {
      mesin: '2.400 cc, 4 Silinder, DOHC Diesel',
      tenaga: '149 PS @ 3.400 rpm',
      torsi: '400 Nm @ 1.600–2.000 rpm',
      transmisi: 'Matic AT 6-percepatan',
      bahanBakar: 'Diesel',
      konsumsi: '± 12 km/liter',
      kapasitas: '7 Penumpang',
      bagasi: '510 liter',
      dimensi: '4.795 × 1.855 × 1.835 mm',
      garansi: '3 Tahun / 100.000 km'
    },
    features: [
      'Toyota Safety Sense',
      'Power Back Door',
      'Ventilated Seats',
      'Wireless Charger',
      '9-inch Touchscreen',
      '7 Airbags'
    ],
    description: 'Fortuner VRZ adalah SUV ladder-frame tangguh dengan mesin diesel 2.400 cc bertenaga. Cocok untuk medan berat maupun perjalanan keluarga premium di perkotaan.'
  },
  'brio': {
    id: 'brio', name: 'Brio Satya E', brand: 'Honda',
    category: 'hatchback', categoryLabel: 'Hatchback',
    type: 'Hatchback City · 1.200 cc',
    price: 168000000, installment: 'Rp 2,1 jt/bulan',
    tag: 'Hatchback', tagHot: false,
    colors: { c1: '#7f1d1d', c2: '#ef4444' },
    chips: ['Matic CVT', 'Bensin', '5 Seat'],
    specs: {
      mesin: '1.200 cc, 4 Silinder, i-VTEC',
      tenaga: '90 PS @ 6.000 rpm',
      torsi: '110 Nm @ 4.800 rpm',
      transmisi: 'Matic CVT',
      bahanBakar: 'Bensin',
      konsumsi: '± 20 km/liter',
      kapasitas: '5 Penumpang',
      bagasi: '258 liter',
      dimensi: '3.800 × 1.680 × 1.485 mm',
      garansi: '3 Tahun / 100.000 km'
    },
    features: [
      'Touchscreen 7-inch',
      'Kamera Belakang',
      'Power Window All',
      'ISOFIX',
      'Dual Airbags',
      'Audio Steering Control'
    ],
    description: 'Brio Satya E adalah pilihan cerdas untuk mobil pertama. Irit bahan bakar, lincah di perkotaan, dan banderolnya sangat kompetitif. Ideal untuk keluarga kecil dan mobilitas harian.'
  },
  'mazda3': {
    id: 'mazda3', name: 'Mazda 3 Sedan', brand: 'Mazda',
    category: 'sedan', categoryLabel: 'Sedan',
    type: 'Sedan Mewah · 2.000 cc',
    price: 480000000, installment: 'Rp 6,0 jt/bulan',
    tag: 'Sedan', tagHot: false,
    colors: { c1: '#312e81', c2: '#818cf8' },
    chips: ['Matic AT', 'Bensin', '5 Seat'],
    specs: {
      mesin: '2.000 cc, 4 Silinder, SKYACTIV-G',
      tenaga: '162 PS @ 6.000 rpm',
      torsi: '213 Nm @ 4.000 rpm',
      transmisi: 'Matic AT 6-percepatan',
      bahanBakar: 'Bensin',
      konsumsi: '± 15 km/liter',
      kapasitas: '5 Penumpang',
      bagasi: '444 liter',
      dimensi: '4.660 × 1.795 × 1.440 mm',
      garansi: '3 Tahun / 100.000 km'
    },
    features: [
      'MZD Connect 8.8-inch',
      'Bose 12 Speaker',
      'i-Activsense',
      'Leather Seats',
      'Head-Up Display',
      'Adaptive LED Headlights'
    ],
    description: 'Mazda 3 Sedan menghadirkan desain Kodo yang elegan dengan pengalaman berkendara premium. Interior berkualitas tinggi dan fitur i-Activsense menjadikannya sedan mewah pilihan eksekutif muda.'
  },
  'ertiga': {
    id: 'ertiga', name: 'Ertiga GX Hybrid', brand: 'Suzuki',
    category: 'mpv', categoryLabel: 'MPV',
    type: 'MPV Hemat BBM · 1.500 cc',
    price: 245000000, installment: 'Rp 3,0 jt/bulan',
    tag: 'MPV', tagHot: false,
    colors: { c1: '#164e63', c2: '#22d3ee' },
    chips: ['Matic AT', 'Hybrid', '7 Seat'],
    specs: {
      mesin: '1.500 cc, 4 Silinder, K15B + SHVS',
      tenaga: '105 PS @ 6.000 rpm',
      torsi: '138 Nm @ 4.400 rpm',
      transmisi: 'Matic AT 4-percepatan',
      bahanBakar: 'Bensin (Hybrid)',
      konsumsi: '± 19 km/liter',
      kapasitas: '7 Penumpang',
      bagasi: '180 liter',
      dimensi: '4.395 × 1.735 × 1.690 mm',
      garansi: '3 Tahun / 100.000 km'
    },
    features: [
      'Smart Hybrid SHVS',
      'Touchscreen 7-inch',
      'Kamera Belakang',
      'Auto Climate Control',
      'Keyless Entry & Push Start',
      '6 Airbags'
    ],
    description: 'Ertiga GX Hybrid menggabungkan kapasitas 7 penumpang dengan teknologi hybrid Suzuki SHVS yang irit bahan bakar. Solusi ekonomis untuk mobilitas keluarga besar.'
  },
  'civic': {
    id: 'civic', name: 'Civic RS Turbo', brand: 'Honda',
    category: 'sedan', categoryLabel: 'Sedan',
    type: 'Sedan Sport · 1.500 cc Turbo',
    price: 620000000, installment: 'Rp 7,8 jt/bulan',
    tag: 'Terlaris', tagHot: true,
    colors: { c1: '#1f2937', c2: '#9ca3af' },
    chips: ['Matic CVT', 'Turbo', '5 Seat'],
    specs: {
      mesin: '1.500 cc, 4 Silinder, VTEC Turbo',
      tenaga: '178 PS @ 6.000 rpm',
      torsi: '240 Nm @ 1.700–4.500 rpm',
      transmisi: 'Matic CVT',
      bahanBakar: 'Bensin',
      konsumsi: '± 15 km/liter',
      kapasitas: '5 Penumpang',
      bagasi: '452 liter',
      dimensi: '4.678 × 1.802 × 1.415 mm',
      garansi: '3 Tahun / 100.000 km'
    },
    features: [
      'Honda Sensing',
      '9-inch Touchscreen',
      'Bose Premium Audio',
      'Wireless Apple CarPlay',
      'Power Seat Driver',
      'Sunroof'
    ],
    description: 'Civic RS Turbo memadukan performa mesin turbo 178 PS dengan kenyamanan sedan eksekutif. Desain agresif dan fitur Honda Sensing menjadikannya sedan sport premium yang lengkap.'
  }
};

/* SVG mobil (dipakai di semua kartu & detail) */
const CAR_SVG = `<svg viewBox="0 0 260 110" xmlns="http://www.w3.org/2000/svg">
  <path fill="#fff" fill-opacity=".92" d="M26 76 L34 52 Q38 42 52 40 L92 35 L116 16 Q122 11 133 11 L168 11 Q181 11 190 22 L205 44 L226 48 Q240 51 240 64 L240 73 Q240 78 233 78 L212 78 A20 20 0 0 0 172 78 L104 78 A20 20 0 0 0 64 78 L33 78 Q26 78 26 73 Z"/>
  <circle cx="84" cy="78" r="17" fill="#0a1020"/><circle cx="84" cy="78" r="7" fill="#c9d3e6"/>
  <circle cx="192" cy="78" r="17" fill="#0a1020"/><circle cx="192" cy="78" r="7" fill="#c9d3e6"/>
</svg>`;

/* =========================================================
   TEMPLATE HEADER & FOOTER
   ========================================================= */
const HEADER_HTML = `
<div class="topbar">
  <div class="container topbar__inner">
    <div>🚗 <b>PROMO AKHIR TAHUN</b> — DP mulai 10%, cicilan mulai Rp 2,1 juta/bulan!</div>
    <div class="topbar__right">
      <span>📍 Jl. Soekarno-Hatta No. 123, Bandung</span>
      <a href="tel:+62221234567">📞 (022) 123-4567</a>
    </div>
  </div>
</div>
<nav class="nav" id="nav">
  <div class="container nav__inner">
    <a href="index.html" class="logo">
      <span class="logo__mark">P</span>
      <span class="logo__txt">PRIMA MOTOR<small>Bandung</small></span>
    </a>
    <ul class="nav__menu" id="menu">
      <li><a href="index.html" data-nav="home">Beranda</a></li>
      <li><a href="katalog.html" data-nav="katalog">Katalog</a></li>
      <li><a href="promo.html" data-nav="promo">Promo</a></li>
      <li><a href="simulasi.html" data-nav="simulasi">Simulasi Kredit</a></li>
      <li><a href="testimoni.html" data-nav="testimoni">Testimoni</a></li>
      <li><a href="faq.html" data-nav="faq">FAQ</a></li>
      <li><a href="kontak.html" data-nav="kontak">Kontak</a></li>
    </ul>
    <a href="kontak.html" class="nav__cta">Hubungi Kami →</a>
    <button class="nav__toggle" id="toggle" aria-label="Buka menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer>
  <div class="container">
    <div class="foot__grid">
      <div class="foot__brand">
        <div class="logo">
          <span class="logo__mark">P</span>
          <span class="logo__txt">PRIMA MOTOR<small>Bandung</small></span>
        </div>
        <p>Dealer mobil resmi terpercaya di Bandung sejak 2009. Melayani pembelian tunai, kredit, trade-in, dan corporate fleet untuk seluruh Jawa Barat.</p>
        <div class="foot__soc">
          <a href="#" aria-label="Instagram">📷</a>
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="YouTube">▶</a>
          <a href="#" aria-label="TikTok">♪</a>
        </div>
      </div>
      <div class="foot">
        <h4>Navigasi</h4>
        <ul>
          <li><a href="index.html">Beranda</a></li>
          <li><a href="katalog.html">Katalog Mobil</a></li>
          <li><a href="promo.html">Promo</a></li>
          <li><a href="simulasi.html">Simulasi Kredit</a></li>
          <li><a href="faq.html">FAQ</a></li>
        </ul>
      </div>
      <div class="foot">
        <h4>Layanan</h4>
        <ul>
          <li><a href="katalog.html">Pembelian Tunai</a></li>
          <li><a href="simulasi.html">Kredit &amp; Leasing</a></li>
          <li><a href="kontak.html">Trade-In</a></li>
          <li><a href="kontak.html">Test Drive</a></li>
          <li><a href="kontak.html">Service Berkala</a></li>
        </ul>
      </div>
      <div class="foot">
        <h4>Kontak</h4>
        <ul>
          <li>📍 Jl. Soekarno-Hatta No. 123, Bandung</li>
          <li>📞 (022) 123-4567</li>
          <li>💬 0812-3456-7890</li>
          <li>✉️ info@primamotor.co.id</li>
          <li>🕒 Senin–Sabtu, 08.00–18.00 WIB</li>
        </ul>
      </div>
    </div>
    <div class="foot__bottom">
      <span>© 2025 Prima Motor Bandung. Seluruh hak cipta dilindungi.</span>
      <span><a href="#">Kebijakan Privasi</a> · <a href="#">Syarat &amp; Ketentuan</a></span>
    </div>
  </div>
</footer>
<a class="wa" href="https://wa.me/6281234567890?text=Halo%20Prima%20Motor%2C%20saya%20ingin%20bertanya%20tentang%20mobil."
   target="_blank" rel="noopener" aria-label="Chat WhatsApp">💬</a>`;

/* =========================================================
   INJECT HEADER & FOOTER
   ========================================================= */
const headerSlot = document.getElementById('site-header');
const footerSlot = document.getElementById('site-footer');
if (headerSlot) headerSlot.innerHTML = HEADER_HTML;
if (footerSlot) footerSlot.innerHTML = FOOTER_HTML;

/* =========================================================
   UTIL
   ========================================================= */
const rupiah = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];

const page = document.body.dataset.page || '';

/* =========================================================
   NAV — scroll + active + mobile
   ========================================================= */
const nav = document.getElementById('nav');
const toggle = document.getElementById('toggle');
const menu = document.getElementById('menu');

if (nav) {
  if (page === 'home') {
    const onScroll = () => nav.classList.toggle('nav--solid', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  } else {
    nav.classList.add('nav--solid');
  }
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    toggle.classList.toggle('active');
  });
  $$('a', menu).forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.classList.remove('active');
  }));
}

$$('[data-nav]').forEach(a => {
  if (a.dataset.nav === page) a.classList.add('active');
});

/* =========================================================
   REVEAL ON SCROLL
   ========================================================= */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  $$('[data-reveal]').forEach(el => io.observe(el));
}

/* =========================================================
   RENDER KARTU MOBIL
   ========================================================= */
function carCardHTML(car) {
  return `<a class="car" href="detail.html?id=${car.id}" data-category="${car.category}">
    <div class="car__img" style="--c1:${car.colors.c1};--c2:${car.colors.c2}">
      ${car.tag ? `<span class="car__tag ${car.tagHot ? 'car__tag--hot' : ''}">${car.tag}</span>` : ''}
      ${CAR_SVG}
    </div>
    <div class="car__body">
      <h3>${car.name}</h3>
      <p class="car__type">${car.type}</p>
      <div class="car__specs">${car.chips.map(c => `<span>${c}</span>`).join('')}</div>
      <div class="car__price">
        <small>Harga OTR</small>
        <b>${rupiah(car.price)}</b>
        <em>Cicilan mulai ${car.installment}</em>
      </div>
      <span class="car__more">Lihat Detail →</span>
    </div>
  </a>`;
}

/* Katalog lengkap */
const carsEl = document.getElementById('cars');
if (carsEl) {
  carsEl.innerHTML = Object.values(CAR_DATA).map(carCardHTML).join('');
}

/* Beranda — featured */
const featuredEl = document.getElementById('featured');
if (featuredEl) {
  const featuredIds = ['avanza', 'hrv-turbo', 'brio', 'civic'];
  featuredEl.innerHTML = featuredIds.map(id => carCardHTML(CAR_DATA[id])).join('');
}

/* =========================================================
   FILTER KATALOG
   ========================================================= */
const tabsEl = document.getElementById('tabs');
if (tabsEl) {
  $$('.tab', tabsEl).forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.tab', tabsEl).forEach(t => t.classList.remove('tab--active'));
      tab.classList.add('tab--active');
      const f = tab.dataset.filter;
      $$('#cars .car').forEach(c => {
        c.style.display = (f === 'semua' || c.dataset.category === f) ? '' : 'none';
      });
    });
  });
}

/* =========================================================
   DETAIL PAGE
   ========================================================= */
const detailInfo = document.getElementById('detail-info');
if (detailInfo) {
  const params = new URLSearchParams(location.search);
  const id = params.get('id') || 'avanza';
  const car = CAR_DATA[id];

  if (!car) {
    location.replace('katalog.html');
  } else {
    document.title = `${car.name} — Prima Motor Bandung`;

    /* visual */
    const visual = document.getElementById('detail-visual');
    visual.style.setProperty('--c1', car.colors.c1);
    visual.style.setProperty('--c2', car.colors.c2);
    visual.innerHTML = CAR_SVG;

    /* breadcrumb name */
    const crumb = document.getElementById('crumb-name');
    if (crumb) crumb.textContent = car.name;

    /* info */
    detailInfo.innerHTML = `
      <span class="car__tag">${car.categoryLabel}</span>
      <h1>${car.name}</h1>
      <p class="detail-type">${car.type}</p>
      <div class="detail-price">
        <small>Harga OTR Bandung</small>
        <b>${rupiah(car.price)}</b>
        <em>Cicilan mulai ${car.installment}</em>
      </div>
      <div class="detail-cta">
        <a href="simulasi.html?harga=${car.price}" class="btn btn--gold">Simulasi Kredit</a>
        <a href="kontak.html?model=${car.id}" class="btn btn--ghost">Hubungi Sales</a>
      </div>
      <ul class="detail-highlights">
        ${car.chips.map(c => `<li>${c}</li>`).join('')}
      </ul>
    `;

    /* spesifikasi */
    const specLabels = {
      mesin: 'Mesin', tenaga: 'Tenaga Maksimal', torsi: 'Torsi Maksimal',
      transmisi: 'Transmisi', bahanBakar: 'Bahan Bakar', konsumsi: 'Konsumsi BBM',
      kapasitas: 'Kapasitas', bagasi: 'Bagasi', dimensi: 'Dimensi', garansi: 'Garansi'
    };
    const tabSpek = document.getElementById('tab-spek');
    if (tabSpek) {
      tabSpek.innerHTML = `
        <h2>Spesifikasi Lengkap</h2>
        <div class="spec-grid">
          ${Object.entries(car.specs).map(([k, v]) => `
            <div class="spec-item">
              <small>${specLabels[k] || k}</small>
              <b>${v}</b>
            </div>
          `).join('')}
        </div>
      `;
    }

    /* fitur */
    const tabFitur = document.getElementById('tab-fitur');
    if (tabFitur) {
      tabFitur.innerHTML = `
        <h2>Fitur Unggulan</h2>
        <ul class="feature-list">
          ${car.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      `;
    }

    /* deskripsi */
    const tabDesc = document.getElementById('tab-desc');
    if (tabDesc) {
      tabDesc.innerHTML = `
        <h2>Tentang ${car.name}</h2>
        <p style="font-size:.96rem;color:#3a465f;line-height:1.8;max-width:780px">${car.description}</p>
      `;
    }

    /* tabs */
    $$('.dtab').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.dtab').forEach(t => t.classList.remove('dtab--active'));
        tab.classList.add('dtab--active');
        const target = tab.dataset.tab;
        $$('.dt-content').forEach(c => c.hidden = true);
        const el = document.getElementById('tab-' + target);
        if (el) el.hidden = false;
      });
    });

    /* related */
    const relatedEl = document.getElementById('related-cars');
    if (relatedEl) {
      const sameCat = Object.values(CAR_DATA).filter(c => c.id !== car.id && c.category === car.category);
      const others = Object.values(CAR_DATA).filter(c => c.id !== car.id && c.category !== car.category);
      const related = [...sameCat, ...others].slice(0, 3);
      relatedEl.innerHTML = related.map(carCardHTML).join('');
      $$('[data-reveal]', relatedEl).forEach(el => el.classList.add('in'));
    }
  }
}

/* =========================================================
   COUNTDOWN
   ========================================================= */
const cdH = document.getElementById('cd-h');
if (cdH) {
  const deadline = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
  const tick = () => {
    let diff = deadline - new Date();
    if (diff < 0) diff = 0;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    const totalHours = days * 24 + hours;
    document.getElementById('cd-h').textContent = String(totalHours).padStart(2, '0');
    document.getElementById('cd-m').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cd-s').textContent = String(seconds).padStart(2, '0');
  };
  tick();
  setInterval(tick, 1000);
}

/* =========================================================
   SIMULASI KREDIT
   ========================================================= */
const elHarga = document.getElementById('harga');
if (elHarga) {
  const elDp = document.getElementById('dp');
  const elTenor = document.getElementById('tenor');
  const elBunga = document.getElementById('bunga');

  const setFill = el => {
    const min = +el.min, max = +el.max, val = +el.value;
    el.style.setProperty('--p', ((val - min) / (max - min) * 100) + '%');
  };

  const hitung = () => {
    const harga = +elHarga.value, dpPct = +elDp.value;
    const tenor = +elTenor.value, bunga = +elBunga.value;
    const dp = harga * dpPct / 100;
    const pokok = harga - dp;
    const i = bunga / 100 / 12;
    const angsuran = i === 0 ? pokok / tenor : pokok * i / (1 - Math.pow(1 + i, -tenor));

    document.getElementById('v-harga').textContent = rupiah(harga);
    document.getElementById('v-dp').textContent = dpPct + '%';
    document.getElementById('v-tenor').textContent = tenor + ' Bulan';
    document.getElementById('v-bunga').textContent = bunga.toFixed(1) + '%';

    document.getElementById('r-harga').textContent = rupiah(harga);
    document.getElementById('r-dp').textContent = rupiah(dp);
    document.getElementById('r-pokok').textContent = rupiah(pokok);
    document.getElementById('r-tenor').textContent = tenor + ' Bulan';
    document.getElementById('r-angsuran').textContent = rupiah(angsuran);

    [elHarga, elDp, elTenor, elBunga].forEach(setFill);
  };

  [elHarga, elDp, elTenor, elBunga].forEach(el => el.addEventListener('input', hitung));

  /* pre-fill dari ?harga= */
  const hargaParam = new URLSearchParams(location.search).get('harga');
  if (hargaParam && +hargaParam >= +elHarga.min && +hargaParam <= +elHarga.max) {
    elHarga.value = hargaParam;
  }
  hitung();
}

/* =========================================================
   FORM KONTAK
   ========================================================= */
const form = document.getElementById('form');
if (form) {
  const msg = document.getElementById('msg');

  /* pre-select model dari ?model= */
  const modelParam = new URLSearchParams(location.search).get('model');
  const modelSelect = document.getElementById('model');
  if (modelParam && modelSelect) {
    [...modelSelect.options].forEach(o => {
      if (o.value === modelParam) modelSelect.value = modelParam;
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const nama = document.getElementById('nama').value.trim();
    const telp = document.getElementById('telp').value.trim();
    if (!nama || !telp) return;
    msg.classList.add('show');
    form.reset();
    setTimeout(() => msg.classList.remove('show'), 6000);
  });
}

/* =========================================================
   FAQ ACCORDION
   ========================================================= */
$$('.faq__q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    $$('.faq__item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* =========================================================
   SMOOTH SCROLL untuk anchor internal
   ========================================================= */
$$('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = (nav ? nav.offsetHeight : 0) + 12;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});