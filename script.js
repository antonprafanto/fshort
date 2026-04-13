/**
 * Facebook Reels ID 2026 — Landing Page Script
 * Neo Brutalism Interactive Effects
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==================== INTERSECTION OBSERVER ==================== */
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  // Animate bar charts when visible
  const barChartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll('.dbc-bar');
        bars.forEach(bar => bar.classList.add('is-animated'));
        barChartObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const barChart = document.getElementById('demo-bar-chart');
  if (barChart) barChartObserver.observe(barChart);

  // Generic fade-in on scroll
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const animatables = [
    '.hero-stat',
    '.algo-card',
    '.demo-card',
    '.id-fact',
    '.matrix-card',
    '.strat-card',
    '.qr-card',
    '.tz-card',
    '.dbc-item',
    '.ct-row',
  ];

  animatables.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
      fadeObserver.observe(el);
    });
  });


  /* ==================== TAB SWITCHER ==================== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const matrixContents = document.querySelectorAll('.matrix-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('tab-active'));
      btn.classList.add('tab-active');

      matrixContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === `matrix-${targetTab}`) {
          content.classList.add('active');
          // Re-animate cards in newly visible tab
          content.querySelectorAll('.matrix-card').forEach((card, i) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, i * 100);
          });
        }
      });
    });
  });


  /* ==================== NAVBAR SCROLL EFFECT ==================== */
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 100) {
      navbar.style.boxShadow = '0 4px 0 #000, 0 6px 20px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = '0 3px 0 #000';
    }
  }, { passive: true });


  /* ==================== ACTIVE NAV LINK ==================== */
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.borderColor = 'transparent';
          link.style.background = 'transparent';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.background = 'rgba(255,255,255,0.15)';
            link.style.borderColor = 'rgba(255,255,255,0.5)';
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(sec => navObserver.observe(sec));


  /* ==================== LIVE CLOCK / GOLDEN WINDOW CHECK ==================== */
  function updateLiveTime() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const wib   = new Date(utcMs + 7 * 3600000);

    // Determine if current time is in golden window
    const wibHour  = wib.getHours();
    const wibMin   = wib.getMinutes();
    const wibTotal = wibHour * 60 + wibMin;

    // Golden windows (in WIB minutes from midnight)
    const windows = [
      { start: 660,  end: 780,  name: 'Siang (Jeda Kerja)' },           // 11:00–13:00
      { start: 1080, end: 1200, name: '🏆 Golden Hour!' },               // 18:00–20:00
      { start: 1290, end: 1410, name: 'Larut Malam (Kompetisi Rendah)' }, // 21:30–23:30
    ];

    const activeWindow = windows.find(w => wibTotal >= w.start && wibTotal <= w.end);

    // Update nav brand label if inside golden window
    const navBrand = document.querySelector('.nav-brand span:nth-of-type(2)');
    if (navBrand && activeWindow) {
      navBrand.textContent = `FB Reels — ${activeWindow.name}`;
    }
  }

  // Run clock update only occasionally
  updateLiveTime();
  setInterval(updateLiveTime, 30000);


  /* ==================== HEATMAP TOOLTIPS ==================== */
  const timeLabels = [
    '06:00 – 09:00', '09:00 – 12:00', '12:00 – 14:00',
    '14:00 – 18:00', '18:00 – 21:00', '21:00 – 24:00'
  ];

  const levelLabels = { low: 'Rendah', medium: 'Sedang', high: 'Tinggi', peak: 'Puncak ⭐' };

  // Create tooltip
  const tooltip = document.createElement('div');
  tooltip.style.cssText = `
    position: fixed;
    background: #0A0A0A;
    color: #fff;
    font-family: 'Space Mono', monospace;
    font-size: 0.7rem;
    padding: 6px 12px;
    border: 2px solid #1877F2;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.15s;
    z-index: 9999;
    white-space: nowrap;
  `;
  document.body.appendChild(tooltip);

  document.querySelectorAll('.hm-hour').forEach((cell, idx) => {
    const dayIdx = Math.floor(idx / 6);
    const hourIdx = idx % 6;
    const days = ['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
    const level = cell.classList[1];

    cell.addEventListener('mouseenter', (e) => {
      tooltip.textContent = `${days[dayIdx]} | ${timeLabels[hourIdx]} → ${levelLabels[level] || ''}`;
      tooltip.style.opacity = '1';
    });

    cell.addEventListener('mousemove', (e) => {
      tooltip.style.left = (e.clientX + 14) + 'px';
      tooltip.style.top  = (e.clientY - 30) + 'px';
    });

    cell.addEventListener('mouseleave', () => {
      tooltip.style.opacity = '0';
    });

    cell.style.cursor = 'crosshair';
  });


  /* ==================== MATRIX CARD HOVER SOUND EFFECT (Visual) ==================== */
  document.querySelectorAll('.matrix-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'all 0.1s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'all 0.2s';
    });
  });


  /* ==================== WFH BAR ANIMATION ==================== */
  const wfhObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll('.wfh-bar');
        bars.forEach((bar, i) => {
          bar.style.height = '0';
          setTimeout(() => {
            // Fix #9: gunakan getComputedStyle untuk baca CSS custom property --h
            const targetH = getComputedStyle(bar).getPropertyValue('--h').trim()
                          || bar.getAttribute('style').match(/--h:\s*([^;]+)/)?.[1]
                          || '50%';
            bar.style.transition = `height 0.8s ease ${i * 0.1}s`;
            bar.style.height = targetH;
          }, 200);
        });
        wfhObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  const wfhBox = document.getElementById('wfh-box');
  if (wfhBox) wfhObserver.observe(wfhBox);


  /* ==================== SMOOTH ANCHOR SCROLL ==================== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });


  /* ==================== COUNTER ANIMATION (Hero Stats) ==================== */
  function animateCounter(el, target, decimals = 0, suffix = '') {
    const duration = 2000;
    const start = performance.now();
    const startVal = 0;

    function update(ts) {
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (target - startVal) * eased;

      el.textContent = current.toFixed(decimals).replace('.', ',') + suffix;

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // Fix #4: Counter animasi dijalankan saat fadeObserver reveal element
  // Stat nums dilepas dari fadeObserver dan langsung dianimate saat masuk viewport
  const statMappings = [
    { id: 'stat-users',    count: 3.07, decimals: 2, suffix: ' M' },
    { id: 'stat-id-users', count: 121,  decimals: 0, suffix: ' Jt' },
  ];

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counterObserver.unobserve(entry.target);
        const el = entry.target;
        animateCounter(el, el.dataset.count, parseInt(el.dataset.decimals || '0'), el.dataset.suffix || '');
      }
    });
  }, { threshold: 0.5 });

  statMappings.forEach(({ id, count, decimals, suffix }) => {
    const el = document.querySelector(`#${id} .stat-num`);
    if (el) {
      el.dataset.count    = count;
      el.dataset.decimals = decimals;
      el.dataset.suffix   = suffix;
      // Set initial text and ensure visible (hero is always visible at load)
      el.style.opacity = '1';
      el.style.transform = 'none';
      counterObserver.observe(el);
    }
  });


  /* ==================== MARQUEE PAUSE ON HOVER ==================== */
  const marqueeTrack = document.getElementById('marquee-track');
  if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', () => {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', () => {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }


  /* ==================== GOLDEN HOUR INDICATOR ==================== */
  function checkGoldenHour() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const wib = new Date(utcMs + 7 * 3600000);
    const h = wib.getHours();
    const m = wib.getMinutes();
    const totalMin = h * 60 + m;

    // 18:00-20:00 WIB = 1080-1200
    const isGolden = totalMin >= 1080 && totalMin <= 1200;

    const fridayCard = document.getElementById('mc-sore');
    if (fridayCard && isGolden) {
      fridayCard.style.animation = 'pulse 2s infinite';
    }
  }

  // Add pulse animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0%, 100% { box-shadow: 4px 4px 0 var(--gold-dark, #e6b800); }
      50% { box-shadow: 8px 8px 0 var(--gold-dark, #e6b800), 0 0 30px rgba(255,217,61,0.4); }
    }
    @keyframes glitch {
      0% { transform: translate(0); }
      20% { transform: translate(-2px, 2px); }
      40% { transform: translate(-2px, -2px); }
      60% { transform: translate(2px, 2px); }
      80% { transform: translate(2px, -2px); }
      100% { transform: translate(0); }
    }
  `;
  document.head.appendChild(style);

  checkGoldenHour();


  /* ==================== SECTION ENTRY ANIMATIONS ==================== */
  const sectionHeaders = document.querySelectorAll('.section-header');
  const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const tag = entry.target.querySelector('.section-tag');
        const title = entry.target.querySelector('.section-title');
        const desc = entry.target.querySelector('.section-desc');

        [tag, title, desc].forEach((el, i) => {
          if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `opacity 0.5s ease ${i * 0.15}s, transform 0.5s ease ${i * 0.15}s`;
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, 50);
          }
        });

        headerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  sectionHeaders.forEach(hdr => headerObserver.observe(hdr));


  /* ==================== FOOTER YEAR ==================== */
  const yearEl = document.querySelector('.footer-bottom span:first-child');
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    yearEl.textContent = yearEl.textContent.replace('2026', currentYear || '2026');
  }

  console.log('%c🎬 FB Reels ID 2026 — Neo Brutalism Landing Page', 'color:#1877F2;font-size:1.2rem;font-weight:bold;');
  console.log('%c⚡ Golden Hour: 18:00–20:00 WIB', 'color:#FFD93D;font-size:0.9rem;');
});
