/* ════════════════════════════════════════════════════
   SCROLL REVEAL — OSSIBAN.DEV
   Pure IntersectionObserver, no dependencies
════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── 1. ADD DATA-REVEAL ATTRIBUTES TO ELEMENTS ── */
  function tagElements() {
    // Section tags (// IDENTITY etc.) — fade up first, fast
    document.querySelectorAll('.section-tag, .contact-left-tag').forEach((el, i) => {
      el.dataset.reveal = 'fade-up';
      el.dataset.delay  = '0';
    });

    // Section titles
    document.querySelectorAll('.section-title, .about-title, .big-text').forEach(el => {
      el.dataset.reveal = 'fade-up';
      el.dataset.delay  = '80';
    });

    // Paragraphs / body text
    document.querySelectorAll('.about-text, .projects-desc, .contact-blurb, .hero-sub').forEach((el, i) => {
      el.dataset.reveal = 'fade-up';
      el.dataset.delay  = String(100 + i * 40);
    });

    // About grid sides
    const aboutGrid = document.querySelector('.about-grid');
    if (aboutGrid) {
      const [left, right] = aboutGrid.children;
      if (left) { left.dataset.reveal = 'slide-left';  left.dataset.delay = '0'; }
      if (right){ right.dataset.reveal = 'slide-right'; right.dataset.delay = '80'; }
    }

    // Foundation cards — stagger
    document.querySelectorAll('.foundation-grid .card').forEach((el, i) => {
      el.dataset.reveal = 'fade-up';
      el.dataset.delay  = String(i * 120);
    });

    // Skill cards — stagger
    document.querySelectorAll('.skill-card').forEach((el, i) => {
      el.dataset.reveal = 'fade-up';
      el.dataset.delay  = String(i * 100);
    });

    // Skill bars — triggered separately
    document.querySelectorAll('.skill-bar-fill').forEach(el => {
      el.dataset.revealBar = 'true';
      const width = el.style.width;
      el.style.width = '0%';
      el.dataset.targetWidth = width;
    });

    // Project cards — stagger slide up
    document.querySelectorAll('.project-card').forEach((el, i) => {
      el.dataset.reveal = 'fade-up';
      el.dataset.delay  = String(i * 150);
    });

    // Contact sides
    const contactLeft = document.querySelector('.contact-left');
    const contactForm = document.querySelector('.contact-form-card, .contact-form');
    if (contactLeft) { contactLeft.dataset.reveal = 'slide-left'; contactLeft.dataset.delay = '0'; }
    if (contactForm) { contactForm.dataset.reveal = 'slide-right'; contactForm.dataset.delay = '100'; }

    // Contact info lines
    document.querySelectorAll('.contact-line').forEach((el, i) => {
      el.dataset.reveal = 'fade-up';
      el.dataset.delay  = String(200 + i * 80);
    });

    // Contact status badge
    const statusBadge = document.querySelector('.contact-status');
    if (statusBadge) { statusBadge.dataset.reveal = 'fade-up'; statusBadge.dataset.delay = '360'; }

    // Dividers — thin slide in
    document.querySelectorAll('.contact-divider').forEach(el => {
      el.dataset.reveal = 'divider';
      el.dataset.delay  = '160';
    });
  }

  /* ── 2. CSS INITIAL STATES (inject once) ── */
  function injectBaseCSS() {
    const style = document.createElement('style');
    style.textContent = `
      /* Base hidden state */
      [data-reveal] {
        opacity: 0;
        transition-property: opacity, transform;
        transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        transition-duration: 0.75s;
        will-change: opacity, transform;
      }
      [data-reveal="fade-up"]    { transform: translateY(28px); }
      [data-reveal="slide-left"] { transform: translateX(-40px); }
      [data-reveal="slide-right"]{ transform: translateX(40px); }
      [data-reveal="divider"]    { transform: scaleX(0); transform-origin: left; opacity: 0.5; }

      /* Revealed (visible) state */
      [data-reveal].is-revealed {
        opacity: 1;
        transform: none;
      }
      [data-reveal="divider"].is-revealed { opacity: 0.5; transform: none; }

      /* Skill bar smooth transition */
      [data-reveal-bar] {
        transition: width 1.1s cubic-bezier(0.22, 1, 0.36, 1) !important;
      }
    `;
    document.head.appendChild(style);
  }

  /* ── 3. INTERSECTION OBSERVER ── */
  function initObserver() {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el    = entry.target;
        const delay = parseFloat(el.dataset.delay || 0);
        setTimeout(() => el.classList.add('is-revealed'), delay);
        revealObs.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

    // Skill bars observer
    const barObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        setTimeout(() => {
          bar.style.width = bar.dataset.targetWidth;
        }, 200);
        barObs.unobserve(bar);
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('[data-reveal-bar]').forEach(el => barObs.observe(el));
  }

  /* ── 4. NAV ACTIVE LINK on SCROLL ── */
  function initNavHighlight() {
    const sections = document.querySelectorAll('section[id], div[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(s => obs.observe(s));
  }

  /* ── 5. NAV SCROLL SHADOW ── */
  function initNavShadow() {
    const nav = document.querySelector('nav');
    if (!nav) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        nav.style.boxShadow = '0 8px 32px rgba(0,0,0,0.35)';
      } else {
        nav.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  /* ── 6. CHAR-BY-CHAR REVEAL for section-tags ── */
  function initCharReveal() {
    document.querySelectorAll('.section-tag, .contact-left-tag').forEach(el => {
      const text = el.textContent;
      el.innerHTML = '';
      el.removeAttribute('data-reveal');
      el.classList.add('char-reveal-wrap');
      el.style.opacity = '1';
      el.style.transform = 'none';

      [...text].forEach((ch, i) => {
        const span = document.createElement('span');
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        span.style.cssText = `
          display: inline-block;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.35s ease ${i * 28}ms, transform 0.35s ease ${i * 28}ms;
        `;
        el.appendChild(span);
      });
    });

    const charObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('span').forEach(s => {
          s.style.opacity = '1';
          s.style.transform = 'none';
        });
        charObs.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.char-reveal-wrap').forEach(el => charObs.observe(el));
  }

  /* ── INIT ── */
  function init() {
    injectBaseCSS();
    tagElements();
    // Small delay so CSS is applied before observer starts
    requestAnimationFrame(() => {
      initObserver();
      initCharReveal();
      initNavHighlight();
      initNavShadow();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

/* ════════════════════════════════════════════════════
   CERT MODAL — click cert-entry to open fullscreen
════════════════════════════════════════════════════ */
(function () {
  'use strict';

  function initCertModal() {
    const overlay   = document.getElementById('certModal');
    const closeBtn  = document.getElementById('certModalClose');
    const imgEl     = document.getElementById('certModalImg');
    const titleEl   = document.getElementById('certModalTitle');
    const subEl     = document.getElementById('certModalSub');
    const provEl    = document.getElementById('certModalProvider');
    const yearEl    = document.getElementById('certModalYear');

    if (!overlay) return;

    // Provider tag colour classes
    const providerClass = {
      META:   'meta-tag',
      GOOGLE: 'goog-tag',
      AWS:    'aws-tag',
    };

    function openModal(entry) {
      const img      = entry.dataset.certImg;
      const title    = entry.querySelector('.cert-name') ? entry.querySelector('.cert-name').textContent : entry.dataset.certTitle;
      const sub      = entry.querySelector('.cert-sub') ? entry.querySelector('.cert-sub').textContent : entry.dataset.certSub;
      const provider = entry.dataset.certProvider;
      const year     = entry.dataset.certYear;

      imgEl.src        = img;
      titleEl.textContent = title;
      subEl.textContent   = sub;
      provEl.textContent  = provider;
      yearEl.textContent  = year;

      // Reset provider tag class
      provEl.className = 'cert-modal-provider';
      if (providerClass[provider]) provEl.classList.add(providerClass[provider]);

      overlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    // Open on cert-entry click
    document.querySelectorAll('.cert-entry').forEach(entry => {
      entry.style.cursor = 'pointer';
      entry.addEventListener('click', () => openModal(entry));
    });

    // Close on button / overlay click / Escape
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCertModal);
  } else {
    initCertModal();
  }
})();

/* ════════════════════════════════════════════════════
   LANGUAGE TRANSLATION LOGIC
════════════════════════════════════════════════════ */
const translations = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_foundation: "Foundation",
    nav_stack: "Stack",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_eyebrow: "BACK-END & WEB DEVELOPER",
    hero_sub: "Crafting Immersive Digital Experiences Where Precision<br>Engineering Meets Modern Visual Expression",
    about_tag: "// IDENTITY PROFILE",
    about_title: "Back - End &<br>Web Developer",
    about_p1: "Hello I am Ammar fairuz wahyudi, a passionate learner and aspiring backend and web developer who is deeply interested in building high performance digital systems that seamlessly blend functionality with purposeful design. I focus on crafting scalable and efficient backend architectures while ensuring that every solution I develop remains user centered and impactful. I constantly explore ways to bridge the gap between complex system capabilities and intuitive user experiences.",
    about_p2: "My approach is driven by results prioritizing reliability, performance, and clean structure while continuously evolving to create digital solutions that are not only functional, but also meaningful and accessible for everyone.",
    about_caption: "// developer profile",
    foundation_tag: "// FOUNDATION",
    foundation_title: "Education & Standard Certificates",
    edu_card_title: "Education",
    edu_graduated: "✓ Graduated",
    edu_ongoing: "▶ Ongoing",
    edu_soon: "⬡ Coming Soon",
    edu_soon_plain: "Coming Soon",
    edu_deg1: "Kemala Bhayangkari 1 Elementary School Surabaya",
    edu_desc1: "The foundation of basic education forms character, discipline, and curiosity from an early age.",
    edu_deg2: "Kemala Bhayangkari 1 Junior High School Surabaya",
    edu_desc2: "Development of logic and critical thinking skills and starting to be interested in the world of technology.",
    edu_deg3: "State Vocational School 1 Surabaya",
    edu_desc3: "Focus on programming, web development, and systems engineering. Build a tangible digital portfolio.",
    edu_deg4: "Higher Education",
    cert_card_title: "Certifications",
    cert_sub1: "Certificate Dicoding Prompt Engineering for Developer",
    cert_sub2: "Certificate RevoU Intro to Software Engineering",
    cert_view: "VIEW →",
    stack_tag: "// STACK",
    stack_title: "SKILLS",
    skill_group3: "Engineering Tools",
    proj_tag: "// PROJECT",
    proj_title: "Selected Projects",
    proj_desc: "Each project is a manifestation of applied research built thoughtfully, with intention, and to sit at the intersection of systems design, backend, and digital expertise.",
    proj_desc1: "A project aimed at creating a remake version and implementing new innovations from the original SMKN 1 Surabaya website",
    proj_desc2: "Project to-do list which is carried out as a requirement for graduation from a RevoU training program",
    proj_view: "VIEW →",
    contact_big: "LET'S<br><em>BUILD</em> SOME<br>PROJECTS",
    contact_blurb: "Available to build collaborations and some team projects, or just want to ask some questions? of course don't hesitate",
    contact_lbl_fname: "First Name",
    contact_ph_fname: "John",
    contact_lbl_lname: "Last Name",
    contact_ph_lname: "Doe",
    contact_lbl_email: "Email Address",
    contact_lbl_subj: "Subject",
    contact_ph_subj: "Project Inquiry",
    contact_lbl_msg: "Message",
    contact_ph_msg: "Describe your project or your idea...",
    contact_btn: "SUBMIT MESSAGE"
  },
  id: {
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_foundation: "Landasan",
    nav_stack: "Keahlian",
    nav_projects: "Proyek",
    nav_contact: "Kontak",
    hero_eyebrow: "PENGEMBANG BACK-END & WEB",
    hero_sub: "Menciptakan Pengalaman Digital Imersif Tempat Presisi<br>Bertemu dengan Ekspresi Visual Modern",
    about_tag: "// PROFIL IDENTITAS",
    about_title: "Pengembang Back-End<br>& Web",
    about_p1: "Halo, saya Ammar Fairuz Wahyudi, seorang pembelajar yang antusias dan calon pengembang backend dan web yang sangat tertarik membangun sistem digital berkinerja tinggi yang memadukan fungsionalitas dengan desain yang bertujuan. Saya berfokus pada pembuatan arsitektur backend yang terukur dan efisien namun tetap memastikan setiap solusi yang saya kembangkan berpusat pada pengguna dan berdampak besar. Saya terus mengeksplorasi cara menjembatani kesenjangan antara kemampuan sistem yang kompleks dan pengalaman pengguna yang intuitif.",
    about_p2: "Pendekatan saya didorong oleh hasil yang memprioritaskan keandalan, performa, dan struktur yang rapi, sekaligus terus berinovasi untuk menciptakan solusi digital yang tidak hanya fungsional, tetapi juga bermakna dan dapat diakses oleh semua pihak.",
    about_caption: "// profil pengembang",
    foundation_tag: "// LANDASAN",
    foundation_title: "Pendidikan & Sertifikat Standar",
    edu_card_title: "Pendidikan",
    edu_graduated: "✓ Lulus",
    edu_ongoing: "▶ Sedang Berlangsung",
    edu_soon: "⬡ Segera Hadir",
    edu_soon_plain: "Segera Hadir",
    edu_deg1: "SD Kemala Bhayangkari 1 Surabaya",
    edu_desc1: "Pondasi pendidikan dasar yang membentuk karakter, kedisiplinan, dan rasa ingin tahu sejak usia dini.",
    edu_deg2: "SMP Kemala Bhayangkari 1 Surabaya",
    edu_desc2: "Pengembangan logika dan keterampilan berpikir kritis, serta awal mula ketertarikan pada dunia teknologi.",
    edu_deg3: "SMK Negeri 1 Surabaya",
    edu_desc3: "Fokus pada pemrograman, pengembangan web, dan rekayasa sistem. Membangun portofolio digital yang nyata.",
    edu_deg4: "Pendidikan Tinggi",
    cert_card_title: "Sertifikasi",
    cert_sub1: "Sertifikat Dicoding Prompt Engineering for Developer",
    cert_sub2: "Sertifikat RevoU Intro to Software Engineering",
    cert_view: "LIHAT →",
    stack_tag: "// KEAHLIAN",
    stack_title: "KEAHLIAN",
    skill_group3: "Alat Rekayasa",
    proj_tag: "// PROYEK",
    proj_title: "Proyek Pilihan",
    proj_desc: "Setiap proyek adalah wujud nyata penelitian terapan yang dibangun dengan penuh pertimbangan serta berada di titik temu antara desain sistem, backend, dan keahlian digital.",
    proj_desc1: "Proyek yang bertujuan untuk membuat versi pembaruan dan menerapkan inovasi baru dari situs web asli SMKN 1 Surabaya",
    proj_desc2: "Proyek daftar tugas (To-Do List) yang dibuat sebagai syarat kelulusan dari program pelatihan tingkat dasar RevoU",
    proj_view: "LIHAT →",
    contact_big: "MARI KITA<br><em>BANGUN</em> SEBUAH<br>PROYEK",
    contact_blurb: "Tersedia untuk berkolaborasi dan mengerjakan proyek tim, atau sekadar ingin bertanya? jangan ragu untuk menghubungi",
    contact_lbl_fname: "Nama Depan",
    contact_ph_fname: "Budi",
    contact_lbl_lname: "Nama Belakang",
    contact_ph_lname: "Utomo",
    contact_lbl_email: "Alamat Email",
    contact_lbl_subj: "Subjek",
    contact_ph_subj: "Pertanyaan Proyek",
    contact_lbl_msg: "Pesan",
    contact_ph_msg: "Jelaskan proyek atau ide Anda...",
    contact_btn: "KIRIM PESAN"
  }
};

(function() {
  'use strict';

  function setLanguage(lang) {
    if (!translations[lang]) lang = 'en'; // default to English
    
    // Update active button state
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`lang-${lang}`);
    if (activeBtn) activeBtn.classList.add('active');

    // Update texts
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key]) {
        el.innerHTML = translations[lang][key];
        
        // Re-init char reveal if it's a section tag (spans get cleared on innerHTML)
        if (el.classList.contains('char-reveal-wrap')) {
          const text = el.textContent;
          el.innerHTML = '';
          [...text].forEach((ch, i) => {
            const span = document.createElement('span');
            span.textContent = ch === ' ' ? '\\u00A0' : ch;
            span.style.cssText = `
              display: inline-block;
              opacity: 1;
              transform: none;
            `;
            el.appendChild(span);
          });
        }
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[lang][key]) {
        el.setAttribute('placeholder', translations[lang][key]);
      }
    });

    // Store preference
    localStorage.setItem('portfolio_language', lang);
  }

  function initLanguageSwitcher() {
    const savedLang = localStorage.getItem('portfolio_language') || 'en';
    setLanguage(savedLang);

    const enBtn = document.getElementById('lang-en');
    const idBtn = document.getElementById('lang-id');

    if (enBtn) {
      enBtn.addEventListener('click', (e) => {
        e.preventDefault();
        setLanguage('en');
      });
    }

    if (idBtn) {
      idBtn.addEventListener('click', (e) => {
        e.preventDefault();
        setLanguage('id');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
  } else {
    initLanguageSwitcher();
  }
})();

/* ════════════════════════════════════════════════════
   THEME TOGGLE (Dark / Light Mode)
════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const STORAGE_KEY = 'portfolio_theme';
  const root = document.documentElement;

  // Apply theme immediately to avoid flash
  function applyTheme(theme) {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    localStorage.setItem(STORAGE_KEY, theme);
  }

  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    // Honor system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    // Apply saved or preferred theme on load
    const initialTheme = getPreferredTheme();
    applyTheme(initialTheme);

    // Toggle on click
    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'light' ? 'dark' : 'light');
    });

    // Listen for OS-level preference changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
        // Only auto-switch if user hasn't set a manual preference
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(e.matches ? 'light' : 'dark');
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeToggle);
  } else {
    initThemeToggle();
  }
})();