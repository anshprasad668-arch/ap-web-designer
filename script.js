/* ==========================================================================
   AP Web Designer — Interactive Studio Engine
   Vanilla JS · Zero Dependencies · High Performance
   ========================================================================== */

(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // ---------- Toast ----------
  const toastEl = $('#toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600);
  }

  // ---------- Fast Intro Veil ----------
  const veil = $('#introVeil');
  if (veil) {
    const dismiss = () => veil.classList.add('is-done');
    if (document.readyState === 'complete') {
      setTimeout(dismiss, 280);
    } else {
      window.addEventListener('load', () => setTimeout(dismiss, 280), { once: true });
      setTimeout(dismiss, 950);
    }
  }

  // ---------- Theme Toggle ----------
  const themeToggle = $('#themeToggle');
  const themeIcon = $('#themeIcon');
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f6f4ef' : '#0b0c0f');
    }
    try { localStorage.setItem('ap-theme', theme); } catch (e) {}
  }
  const initTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(initTheme);
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      showToast(next === 'light' ? 'Switched to Paper Light theme' : 'Switched to Obsidian Dark theme');
    });
  }

  // ---------- Scroll Progress, Header & Top Button ----------
  const progressBar = $('#scrollProgress');
  const siteHeader = $('#siteHeader');
  const topBtn = $('#topBtn');

  function onScroll() {
    const y = window.scrollY || 0;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) progressBar.style.width = Math.min(100, (y / max) * 100) + '%';
    if (siteHeader && !siteHeader.dataset.alwaysSolid) {
      siteHeader.classList.toggle('is-scrolled', y > 24);
    }
    if (topBtn) topBtn.classList.toggle('is-visible', y > 420);
  }
  if (siteHeader && siteHeader.classList.contains('is-scrolled')) {
    siteHeader.dataset.alwaysSolid = '1';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (topBtn) {
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---------- Mobile Drawer ----------
  const menuToggle = $('#menuToggle');
  const mobileDrawer = $('#mobileDrawer');
  const drawerClose = $('#drawerClose');

  function setDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (menuToggle) menuToggle.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) setDrawer(false);
    });
    $$('a', mobileDrawer).forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  }

  // ---------- Scroll Reveal & Animated Skill Bars ----------
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-ready');
    const revIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    $$('[data-reveal]').forEach((el) => revIO.observe(el));

    const skillsWrap = $('#skillsBars');
    if (skillsWrap) {
      const skillIO = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          $$('.skill-fill', skillsWrap).forEach((bar, i) => {
            setTimeout(() => { bar.style.width = bar.dataset.width || '0%'; }, i * 75);
          });
          skillIO.disconnect();
        }
      }, { threshold: 0.2 });
      skillIO.observe(skillsWrap);
    }
  } else {
    $$('.skill-fill').forEach((bar) => { bar.style.width = bar.dataset.width || '0%'; });
  }

  // ---------- Active Nav Highlight ----------
  const sections = $$('main section[id]');
  const navLinks = $$('.nav-links a[href^="#"]');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  // ---------- Live IST Clock ----------
  const clockEl = $('#liveIstClock');
  if (clockEl) {
    const updateClock = () => {
      try {
        const t = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(new Date());
        clockEl.textContent = 'IST · ' + t.toUpperCase();
      } catch (e) {
        clockEl.textContent = 'India · IST';
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // ---------- Interactive 3D Hero Showcase ----------
  const slides = [
    {
      title: 'Prince Pharma',
      desc: 'Bilingual Hindi & English wholesale website',
      url: 'anshprasad668-arch.github.io/Prince-Pharma',
      badge: 'Live',
      img: 'assets/prince-pharma.webp',
      alt: 'Prince Pharma website built by AP Web Designer',
      link: 'https://anshprasad668-arch.github.io/Prince-Pharma-Bihar-Saran/'
    },
    {
      title: 'AP Study Hub',
      desc: 'Lectures, notes & practice for students',
      url: 'ap-study-hub-bd1g.onrender.com',
      badge: 'Live',
      img: 'assets/ap-study-hub.webp',
      alt: 'AP Study Hub learning platform built by Ansh Prasad',
      link: 'https://ap-study-hub-bd1g.onrender.com/'
    },
    {
      title: 'AP Assistant',
      desc: 'AI-powered assistant web app',
      url: 'anshprasad668-arch.github.io/AP-Assistant',
      badge: 'Live',
      img: 'assets/ap-assistant.webp',
      alt: 'AP Assistant AI web app interface',
      link: 'https://anshprasad668-arch.github.io/AP-Assistant/'
    },
    {
      title: 'Clock Orbit',
      desc: 'Live IST focus clock & motivation',
      url: 'anshprasad668-arch.github.io/ansh-orbit',
      badge: 'Live',
      img: 'assets/clock-orbit.webp',
      alt: 'Clock Orbit starry focus clock screenshot',
      link: 'https://anshprasad668-arch.github.io/ansh-orbit/'
    }
  ];

  const heroShowcase = $('#heroShowcase');
  const scImg = $('#showcaseImg');
  const scTitle = $('#showcaseTitle');
  const scDesc = $('#showcaseDesc');
  const scUrl = $('#showcaseUrl');
  const scBadge = $('#showcaseBadge');
  const scLink = $('#showcaseLink');
  const scTabs = $$('.showcase-tab');
  let activeSlide = 0;

  function setSlide(idx) {
    const s = slides[idx];
    if (!s || !scImg) return;
    activeSlide = idx;
    scImg.style.opacity = '0.25';
    setTimeout(() => {
      scImg.src = s.img;
      scImg.alt = s.alt;
      scTitle.textContent = s.title;
      scDesc.textContent = s.desc;
      scUrl.textContent = s.url;
      scBadge.textContent = s.badge;
      scLink.href = s.link;
      scImg.style.opacity = '1';
    }, 140);
    scTabs.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  let autoSlide = setInterval(() => setSlide((activeSlide + 1) % slides.length), 5500);
  scTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      clearInterval(autoSlide);
      setSlide(Number(btn.dataset.slide) || 0);
      autoSlide = setInterval(() => setSlide((activeSlide + 1) % slides.length), 6500);
    });
  });

  if (heroShowcase && window.matchMedia('(pointer: fine)').matches) {
    heroShowcase.addEventListener('pointermove', (e) => {
      const r = heroShowcase.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 7;
      const ry = (px - 0.5) * 9;
      heroShowcase.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      heroShowcase.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      heroShowcase.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    });
    heroShowcase.addEventListener('pointerleave', () => {
      heroShowcase.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  // ---------- Portfolio Filter & Case Study Modal ----------
  const filterBtns = $$('.filter-btn');
  const workCards = $$('.work-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      workCards.forEach((card) => {
        const show = f === 'all' || card.dataset.category === f;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  const projectData = {
    'prince-pharma': {
      title: 'Prince Pharma',
      meta: 'Business Website · Bilingual Hindi & English · Live',
      img: 'assets/prince-pharma.webp',
      desc: 'A complete business website built for Prince Pharma, a pharmacy wholesaler in Saran, Bihar. Designed to work effortlessly for local buyers in both Hindi and English.',
      highlights: [
        'Instant Hindi & English language chooser on entry and inside the header',
        'Clear wholesale discount banner (15–20% OFF) and direct call/WhatsApp CTAs',
        'Fast mobile-first layout built for reliable viewing on phones'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Bilingual UI', 'WhatsApp Integration'],
      ctaLabel: 'Open Live Site',
      ctaUrl: 'https://anshprasad668-arch.github.io/Prince-Pharma-Bihar-Saran/'
    },
    'ap-study-hub': {
      title: 'AP Study Hub',
      meta: 'Education Platform · Cloud Deployed · Live',
      img: 'assets/ap-study-hub.webp',
      desc: 'An all-in-one learning hub created by Ansh Prasad to organize lectures, study notes, live classes, and daily practice in one focused workspace.',
      highlights: [
        'Clean personalized greeting dashboard for students',
        'Structured access to lectures, notes, and Study Zone',
        'Hosted live on Render for fast global access'
      ],
      tags: ['Web App', 'Education UX', 'Responsive UI', 'Render Hosting'],
      ctaLabel: 'Visit AP Study Hub',
      ctaUrl: 'https://ap-study-hub-bd1g.onrender.com/'
    },
    'ap-assistant': {
      title: 'AP Assistant',
      meta: 'AI Web Tool · Live',
      img: 'assets/ap-assistant.webp',
      desc: 'An interactive AI assistant web app built under the AP Web Designer ecosystem to explore smart, responsive browser-based helper experiences.',
      highlights: [
        'Fast chat-focused interface crafted for mobile and desktop',
        'Clean navigation and distraction-free conversation view',
        'Publicly deployed on GitHub Pages'
      ],
      tags: ['AI Interface', 'JavaScript', 'GitHub Pages', 'UI/UX'],
      ctaLabel: 'Launch AP Assistant',
      ctaUrl: 'https://anshprasad668-arch.github.io/AP-Assistant/'
    },
    'cell-study': {
      title: 'Cell Study Material',
      meta: 'Education Portal · Live',
      img: 'assets/cell-study-material.webp',
      desc: 'A chapter-focused biology portal featuring complete notes, key revision points, DPP practice questions, and interactive quiz feedback.',
      highlights: [
        'Color-coded quick navigation cards for Notes, Key Points, DPP & Test Solutions',
        'Built-in direct feedback button to Ansh',
        'Zero clutter layout tailored for exam revision'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'EdTech'],
      ctaLabel: 'Open Study Portal',
      ctaUrl: 'https://anshprasad668-arch.github.io/Cell-Study-material/'
    },
    'clock-orbit': {
      title: 'Clock Orbit (Ansh Orbit)',
      meta: 'Creative Web Experience · Live',
      img: 'assets/clock-orbit.webp',
      desc: 'A calm, atmospheric starry focus clock showing live Indian Standard Time (IST) paired with study motivation for deep focus sessions.',
      highlights: [
        'Real-time synchronized IST digital display',
        'Distraction-free full-screen study companion',
        'Lightweight custom CSS animation'
      ],
      tags: ['Creative UI', 'Live Time API', 'Animation', 'Minimalism'],
      ctaLabel: 'Open Clock Orbit',
      ctaUrl: 'https://anshprasad668-arch.github.io/ansh-orbit/'
    },
    'ap-app': {
      title: 'AP Web Designer App v1.2',
      meta: 'Android Application · Direct APK Download',
      img: 'assets/ap-mobile-app.webp',
      desc: 'The official Android app version of AP Web Designer so clients and followers can explore services, projects, and contact options straight from their Android phone.',
      highlights: [
        'Direct APK download hosted transparently on GitHub',
        'Quick mobile access to portfolio and inquiry links',
        'Built alongside the web studio ecosystem'
      ],
      tags: ['Android APK', 'v1.2', 'Mobile Experience'],
      ctaLabel: 'Download APK (v1.2)',
      ctaUrl: 'https://github.com/anshprasad668-arch/ap-web-designer/raw/refs/heads/main/ap%20web%20designer%20v1.2.apk'
    },
    'ap-ai-maker': {
      title: 'AP AI Website Maker',
      meta: 'R&D Project · In Development',
      img: 'assets/ap-ai-maker.webp',
      desc: 'An upcoming AI-assisted website builder tool aimed at helping small businesses and students go from idea to wireframe to live responsive code faster.',
      highlights: [
        'Focused on clean, fast, SEO-friendly output',
        'Guided templates for Indian small businesses and portfolios',
        'Reach out to request early preview access'
      ],
      tags: ['AI', 'Website Builder', 'R&D', 'Coming Soon'],
      ctaLabel: 'Ask About Early Access',
      ctaUrl: '#contact'
    }
  };

  const projectModal = $('#projectModal');
  const modalImg = $('#modalImg');
  const modalMeta = $('#modalMeta');
  const modalTitle = $('#modalTitle');
  const modalDesc = $('#modalDesc');
  const modalHighlights = $('#modalHighlights');
  const modalTags = $('#modalTags');
  const modalCta = $('#modalCta');
  const modalClose = $('#modalClose');
  const modalCloseBtn = $('#modalCloseBtn');

  function openProjectModal(key) {
    const p = projectData[key];
    if (!p || !projectModal) return;
    modalImg.src = p.img;
    modalImg.alt = p.title + ' preview';
    modalMeta.textContent = p.meta;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.desc;
    modalHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
    modalTags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join('');
    modalCta.textContent = p.ctaLabel;
    modalCta.href = p.ctaUrl;
    if (p.ctaUrl.startsWith('#')) {
      modalCta.removeAttribute('target');
    } else {
      modalCta.setAttribute('target', '_blank');
      modalCta.setAttribute('rel', 'noopener');
    }
    projectModal.classList.add('is-open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  $$('.work-details-btn').forEach((b) => {
    b.addEventListener('click', () => openProjectModal(b.dataset.project));
  });
  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalCta) {
    modalCta.addEventListener('click', () => {
      if (modalCta.getAttribute('href').startsWith('#')) closeProjectModal();
    });
  }
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // ---------- Accordions (Services & FAQ) ----------
  function bindAccordion(containerSel, itemSel, triggerSel) {
    const container = $(containerSel);
    if (!container) return;
    $$(triggerSel, container).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest(itemSel);
        const isOpen = item.classList.contains('is-open');
        $$(itemSel, container).forEach((other) => {
          other.classList.remove('is-open');
          const t = $(triggerSel, other);
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
  bindAccordion('#servicesList', '.service-row', '.service-trigger');
  bindAccordion('#faqList', '.faq-item', '.faq-trigger');

  // ---------- Drag-to-Rotate 3D Website Layers ----------
  const layersStage = $('#layersStage');
  const layersStack = $('#layersStack');
  if (layersStage && layersStack) {
    let rx = 18;
    let ry = -32;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const render = () => {
      layersStack.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    render();

    layersStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      layersStack.classList.remove('is-auto');
      layersStage.setPointerCapture(e.pointerId);
    });
    layersStage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      ry += (e.clientX - lastX) * 0.45;
      rx = Math.max(-55, Math.min(45, rx - (e.clientY - lastY) * 0.35));
      lastX = e.clientX;
      lastY = e.clientY;
      render();
    });
    const endDrag = () => {
      dragging = false;
      layersStack.classList.add('is-auto');
    };
    layersStage.addEventListener('pointerup', endDrag);
    layersStage.addEventListener('pointercancel', endDrag);

    const explodeBtn = $('#explodeBtn');
    const collapseBtn = $('#collapseBtn');
    const resetBtn = $('#resetLayersBtn');
    if (explodeBtn && collapseBtn) {
      explodeBtn.addEventListener('click', () => {
        layersStack.style.setProperty('--spread', '1');
        explodeBtn.classList.add('is-active');
        collapseBtn.classList.remove('is-active');
      });
      collapseBtn.addEventListener('click', () => {
        layersStack.style.setProperty('--spread', '0.14');
        collapseBtn.classList.add('is-active');
        explodeBtn.classList.remove('is-active');
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        rx = 18;
        ry = -32;
        layersStack.classList.add('is-auto');
        layersStack.style.setProperty('--spread', '1');
        if (explodeBtn) explodeBtn.classList.add('is-active');
        if (collapseBtn) collapseBtn.classList.remove('is-active');
        render();
      });
    }
  }

  // ---------- Project Cost Estimator ----------
  const estTypes = $('#estTypes');
  const estPages = $('#estPages');
  const estPagesVal = $('#estPagesVal');
  const estAddons = $('#estAddons');
  const sumPrice = $('#sumPrice');
  const sumTime = $('#sumTime');
  const sumType = $('#sumType');
  const sumPages = $('#sumPages');
  const sumUpgrades = $('#sumUpgrades');
  const sumWaBtn = $('#sumWhatsAppBtn');
  const sumFillBtn = $('#sumFillFormBtn');

  const formatINR = (n) => {
    const rounded = Math.round(n / 100) * 100;
    return '₹' + rounded.toLocaleString('en-IN');
  };

  function calcEstimate() {
    if (!estTypes || !estPages) return null;
    const selType = $('.est-opt.is-selected', estTypes);
    const base = Number(selType.dataset.base) || 3500;
    const baseDays = Number(selType.dataset.days) || 4;
    const typeName = selType.dataset.name || 'Website';
    const pages = Number(estPages.value) || 4;
    const extraPages = Math.max(0, pages - 2);
    const pageCost = extraPages * 550;

    const addons = $$('.est-chip.is-selected', estAddons);
    const addonCost = addons.reduce((acc, el) => acc + Number(el.dataset.price || 0), 0);
    const addonDays = addons.reduce((acc, el) => acc + Number(el.dataset.days || 0), 0);
    const addonLabels = addons.map((el) => el.dataset.label);

    const low = base + pageCost + addonCost;
    const high = Math.round(low * 1.28);
    const minDays = Math.max(2, baseDays + Math.floor(extraPages / 2) + addonDays);
    const maxDays = minDays + 3;

    estPagesVal.textContent = pages === 1 ? '1 page' : `${pages} pages`;
    sumPrice.textContent = `${formatINR(low)} – ${formatINR(high)}`;
    sumTime.textContent = `Estimated delivery: ${minDays}–${maxDays} days`;
    sumType.textContent = typeName;
    sumPages.textContent = estPagesVal.textContent;
    sumUpgrades.textContent = addonLabels.length ? `${addonLabels.length} selected` : 'None selected';

    const summaryText = `Hi Ansh! I estimated a project on AP Web Designer:\n• Type: ${typeName}\n• Scope: ${pages} page(s)\n• Upgrades: ${addonLabels.length ? addonLabels.join(', ') : 'Standard'}\n• Est. Budget: ${formatINR(low)} – ${formatINR(high)}\n• Est. Timeline: ${minDays}–${maxDays} days`;
    sumWaBtn.href = `https://wa.me/917982466366?text=${encodeURIComponent(summaryText)}`;

    return { typeName, pages, addonLabels, low, high, minDays, maxDays, summaryText };
  }

  if (estTypes && estPages) {
    $$('.est-opt', estTypes).forEach((opt) => {
      opt.addEventListener('click', () => {
        $$('.est-opt', estTypes).forEach((o) => o.classList.remove('is-selected'));
        opt.classList.add('is-selected');
        calcEstimate();
      });
    });
    estPages.addEventListener('input', calcEstimate);
    $$('.est-chip', estAddons).forEach((chip) => {
      chip.addEventListener('click', () => {
        chip.classList.toggle('is-selected');
        calcEstimate();
      });
    });
    if (sumFillBtn) {
      sumFillBtn.addEventListener('click', () => {
        const res = calcEstimate();
        if (!res) return;
        const fProject = $('#fProject');
        const fBudget = $('#fBudget');
        const fMessage = $('#fMessage');
        if (fProject) fProject.value = res.typeName;
        if (fBudget) {
          if (res.low < 5000) fBudget.value = 'Under ₹5,000';
          else if (res.low <= 15000) fBudget.value = '₹5,000 to ₹15,000';
          else fBudget.value = 'Above ₹15,000';
        }
        if (fMessage) {
          fMessage.value = `Project Estimate: ${res.typeName} (${res.pages} pages)\nUpgrades: ${res.addonLabels.length ? res.addonLabels.join(', ') : 'Standard'}\nEstimated range: ${formatINR(res.low)} – ${formatINR(res.high)}\n\nAdditional details: `;
        }
        $('#contact')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => fMessage?.focus(), 600);
        showToast('Estimate copied into the contact form!');
      });
    }
    calcEstimate();
  }

  // ---------- Interactive Mini Terminal ----------
  const termBody = $('#terminalBody');
  const termForm = $('#terminalForm');
  const termInput = $('#terminalInput');
  const commands = {
    help: () => 'Available commands: about, whoami, projects, skills, seo, app, contact, date, clear',
    whoami: () => 'visitor@web — inspecting AP Web Designer, founded by Ansh Prasad (Class 9, India).',
    about: () => 'Ansh Prasad · Age 14 · Class 9 Student · India\nFounder of AP Web Designer — "Web Design, AI & Technology".\nBuilds fast, responsive, SEO-ready websites & AI tools.',
    projects: () => 'Live Shipped Work:\n  1. Prince Pharma       → bilingual Hindi/English wholesale site\n  2. AP Study Hub        → lectures, notes & practice hub\n  3. AP Assistant        → AI web assistant app\n  4. Cell Study Material → notes, DPP & quizzes\n  5. Clock Orbit         → live IST focus clock\n  6. AP Web Designer App → Android APK v1.2',
    skills: () => 'HTML5 (95%) · CSS3 & Motion (92%) · JavaScript (86%)\nResponsive UI/UX (100%) · Technical SEO & Schema (92%) · AI & Apps (82%)',
    seo: () => 'SEO Stack Active on This Site:\n  ✓ @graph JSON-LD (WebSite, Organization, Person, ProfessionalService, ItemList, FAQPage)\n  ✓ robots.txt + sitemap.xml + Open Graph + Twitter Cards\n  ✓ Compressed WebP assets + Semantic HTML5 + Single H1',
    app: () => 'AP Web Designer Android App v1.2 is live for direct APK download.\nFind it in the Work section or footer!',
    contact: () => 'Email    : apwebdesigner271@gmail.com\nWhatsApp : +91 7982466366\nGitHub   : github.com/anshprasad668-arch\nInstagram: @apwebdesigner_official',
    date: () => new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'medium'
    }).format(new Date()) + ' IST'
  };

  function runTerminalCmd(raw) {
    if (!termBody) return;
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      termBody.innerHTML = '<div class="term-line term-muted">Console cleared. Type <span class="term-accent">help</span> to view commands.</div>';
      return;
    }
    const lineIn = document.createElement('div');
    lineIn.className = 'term-line';
    lineIn.innerHTML = `<span class="term-prompt">$</span> ${cmd.replace(/[<>]/g, '')}`;
    termBody.appendChild(lineIn);

    const lineOut = document.createElement('div');
    lineOut.className = 'term-line term-muted';
    lineOut.textContent = commands[cmd]
      ? commands[cmd]()
      : `Command not found: "${cmd}". Try: help, about, projects, skills, seo, app, contact, clear`;
    termBody.appendChild(lineOut);
    termBody.scrollTop = termBody.scrollHeight;
  }

  if (termForm && termInput) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runTerminalCmd(termInput.value);
      termInput.value = '';
    });
    $$('.terminal-quick button').forEach((btn) => {
      btn.addEventListener('click', () => runTerminalCmd(btn.dataset.cmd));
    });
  }

  // ---------- Copy to Clipboard ----------
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast('Copied: ' + val);
      } catch (e) {
        showToast('Value: ' + val);
      }
    });
  });

  // ---------- Command Palette (⌘K / Ctrl+K) ----------
  const cmdModal = $('#cmdModal');
  const cmdOpenBtn = $('#cmdOpenBtn');
  const cmdClose = $('#cmdClose');
  const cmdInput = $('#cmdInput');
  const cmdList = $('#cmdList');

  const cmdActions = [
    { icon: 'fa-briefcase', label: 'View Selected Work', meta: 'Section', run: () => location.href = '#work' },
    { icon: 'fa-layer-group', label: 'Explore Services', meta: 'Section', run: () => location.href = '#services' },
    { icon: 'fa-cube', label: '3D Website Layer Stack', meta: 'Interactive', run: () => location.href = '#craft' },
    { icon: 'fa-calculator', label: 'Instant Project Estimate', meta: 'Tool', run: () => location.href = '#estimator' },
    { icon: 'fa-user', label: 'Meet Founder Ansh Prasad', meta: 'Story', run: () => location.href = 'about.html' },
    { icon: 'fa-envelope', label: 'Copy Email (apwebdesigner271@gmail.com)', meta: 'Copy', run: () => navigator.clipboard?.writeText('apwebdesigner271@gmail.com').then(() => showToast('Email copied!')) },
    { icon: 'fa-brands fa-whatsapp', label: 'Chat on WhatsApp (+91 7982466366)', meta: 'External', run: () => window.open('https://wa.me/917982466366', '_blank', 'noopener') },
    { icon: 'fa-robot', label: 'Launch AP Assistant', meta: 'Live App', run: () => window.open('https://anshprasad668-arch.github.io/AP-Assistant/', '_blank', 'noopener') },
    { icon: 'fa-download', label: 'Download Android App APK v1.2', meta: 'Download', run: () => window.open('https://github.com/anshprasad668-arch/ap-web-designer/raw/refs/heads/main/ap%20web%20designer%20v1.2.apk', '_blank', 'noopener') },
    { icon: 'fa-circle-half-stroke', label: 'Toggle Dark / Light Theme', meta: 'Theme', run: () => themeToggle?.click() }
  ];

  function renderCmds(query = '') {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const filtered = cmdActions.filter((a) => a.label.toLowerCase().includes(q) || a.meta.toLowerCase().includes(q));
    cmdList.innerHTML = '';
    if (!filtered.length) {
      cmdList.innerHTML = '<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.9rem;">No matching actions</div>';
      return;
    }
    filtered.forEach((a, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item' + (idx === 0 ? ' is-active' : '');
      const iconCls = a.icon.startsWith('fa-brands') ? a.icon : 'fa-solid ' + a.icon;
      btn.innerHTML = `<span class="cmd-item-left"><i class="${iconCls}"></i><span>${a.label}</span></span><small>${a.meta}</small>`;
      btn.addEventListener('click', () => {
        closeCmd();
        a.run();
      });
      cmdList.appendChild(btn);
    });
  }

  function openCmd() {
    if (!cmdModal) return;
    cmdModal.classList.add('is-open');
    cmdModal.setAttribute('aria-hidden', 'false');
    cmdInput.value = '';
    renderCmds('');
    setTimeout(() => cmdInput.focus(), 60);
  }
  function closeCmd() {
    if (!cmdModal) return;
    cmdModal.classList.remove('is-open');
    cmdModal.setAttribute('aria-hidden', 'true');
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmd);
  if (cmdClose) cmdClose.addEventListener('click', closeCmd);
  if (cmdModal) {
    cmdModal.addEventListener('click', (e) => {
      if (e.target === cmdModal) closeCmd();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener('input', () => renderCmds(cmdInput.value));
    cmdInput.addEventListener('keydown', (e) => {
      const items = $$('.cmd-item', cmdList);
      if (!items.length) return;
      const cur = items.findIndex((i) => i.classList.contains('is-active'));
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[cur]?.classList.remove('is-active');
        items[(cur + 1) % items.length].classList.add('is-active');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[cur]?.classList.remove('is-active');
        items[(cur - 1 + items.length) % items.length].classList.add('is-active');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        items[cur >= 0 ? cur : 0].click();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && cmdModal) {
      e.preventDefault();
      cmdModal.classList.contains('is-open') ? closeCmd() : openCmd();
    }
    if (e.key === 'Escape') {
      closeCmd();
      closeProjectModal();
      setDrawer(false);
    }
  });
})();
