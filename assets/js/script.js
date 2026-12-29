'use strict';

/* ==========================================================================
   AQIL MIZWAR — LIGHTWEIGHT PORTFOLIO INTERACTIONS & SUBTLE ANIMATIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Dynamic footer year
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ========================================================================
  // 1. THEME CONTROLLER (Obsidian Ember Dark <-> Gallery Ivory Light)
  // ========================================================================
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('[data-theme-toggle]');

  const getInitialTheme = () => {
    try {
      const stored = localStorage.getItem('aqil-portfolio-theme');
      if (stored === 'dark' || stored === 'light') return stored;
    } catch (_) {
      // Ignore storage restrictions
    }
    return 'dark';
  };

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('aqil-portfolio-theme', theme);
    } catch (_) {
      // Ignore storage restrictions
    }
  };

  applyTheme(getInitialTheme());

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  });

  // ========================================================================
  // 2. SUBTLE SCROLL REVEAL (IntersectionObserver)
  // ========================================================================
  if (!prefersReducedMotion && typeof IntersectionObserver !== 'undefined') {
    document.documentElement.classList.add('reveal-ready');
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));
  }

  // ========================================================================
  // 3. HEADER SCROLL STATE & ACTIVE NAV TRACKING
  // ========================================================================
  const header = document.querySelector('[data-header]');
  const navSectionLinks = document.querySelectorAll('[data-nav-section]');
  const trackedSections = Array.from(navSectionLinks)
    .map((link) => document.getElementById(link.dataset.navSection))
    .filter(Boolean);

  const onScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 32);
    }

    const scrollPos = window.scrollY + window.innerHeight * 0.34;
    let currentId = '';
    trackedSections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    });

    navSectionLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.navSection === currentId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ========================================================================
  // 4. MOBILE NAVIGATION DRAWER
  // ========================================================================
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  const mobileLinks = document.querySelectorAll('[data-mobile-link]');

  const setDrawerState = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
    document.body.classList.toggle('modal-open', open);
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setDrawerState(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });
  }

  // ========================================================================
  // 5. PROJECT FILTERING & DETAIL MODALS
  // ========================================================================
  const projectData = {
    edubtop: {
      index: '01 / FLAGSHIP INTERNSHIP · BTOP WELLNESS',
      title: 'EduBTOP — Online Learning Platform',
      tech: ['React & Vite', 'Node.js & Express MVC', 'TiDB Cloud (MySQL)', 'Cloudflare R2', 'Render CI/CD', 'PDF.js', 'Docker'],
      duties: [
        'Architected and deployed BTOP Wellness\'s 3-tier cloud LMS supporting BEST 3.0 SPM students, Akademi Guru teachers, and system admins across light and dark modes.',
        'Refactored the monolithic Express backend into a modular MVC structure and migrated the frontend from legacy multi-page HTML into a responsive React + Vite single-page application.',
        'Engineered 2-condition verified attendance (configurable study timer with Page Visibility auto-pause, 15s heartbeats, cumulative session resume, and comprehension Quick Quiz gate).',
        'Built a custom PDF.js canvas viewer backed by an Express Cloudflare R2 proxy (solving browser CORS blocks), multi-format quiz engine (MCQ, fill-in-the-blank, handwritten photo upload), "Saya Tak Faham" SOS Help Flags, 4-tier cascading filters, and Excel (.xlsx) + A4 PDF reports.',
        'Hardened production reliability with account-based rate limiting (preventing shared school Wi-Fi lockouts), Malay name regex normalization (BIN/BINTI/BT), and TiDB Cloud (MySQL) TCP keep-alive & MYT timezone sync.'
      ],
      link: 'https://edu-btop.onrender.com',
      linkLabel: 'Visit Live EduBTOP Portal'
    },
    jobtracker: {
      index: '02 / CLOUD & DOCKER · AWS 3-TIER',
      title: 'Job Application Tracker',
      tech: ['React 19 & Vite', 'Tailwind CSS v4', 'Node.js 22 / Express 5', 'MySQL 8 (AWS RDS)', 'Docker & Nginx', 'AWS (EC2, S3, CloudFront, IAM)', 'GitHub Actions CI/CD', 'Vitest'],
      duties: [
        'Built a full-stack job application pipeline tracker with 5-stage Kanban & sortable Table views (Wishlist, Applied, Interview, Offer, Rejected), drag-and-drop, search/filter/sort, media attachments, JSON/CSV import & export, and light/dark Editorial Stationery themes.',
        'Containerized the entire stack with multi-stage Dockerfiles (Nginx frontend + Node 22 Alpine Express API + MySQL 8) and Docker Compose for reproducible local and cloud environments.',
        'Deployed a production 3-tier AWS architecture: React UI served via Amazon CloudFront HTTPS edge backed by private S3 (OAC), Dockerized Express API on AWS EC2 (Ubuntu) behind Nginx reverse proxy, and isolated Amazon RDS MySQL 8 accepting TLS-only port 3306 traffic exclusively from the EC2 Security Group.',
        'Secured file attachments in a private S3 media bucket accessed via a least-privilege EC2 IAM Role (zero hardcoded AWS credentials) and served through 5-minute presigned URLs.',
        'Automated CI/CD via GitHub Actions to run frontend and backend Vitest suites, build the production frontend bundle, sync to S3, and invalidate CloudFront on every push to main.'
      ],
      link: 'https://d33qbhjpotb6at.cloudfront.net',
      linkLabel: 'Visit Live AWS Demo',
      secondaryLink: 'https://github.com/AqilMizwar62/job_application_tracker.git',
      secondaryLinkLabel: 'View Repository on GitHub'
    },
    btopweb: {
      index: '03 / INTERNSHIP · BTOP WELLNESS',
      title: 'BTOP Wellness Corporate Service Catalogue',
      tech: ['HTML5', 'Tailwind CSS', 'Modular Vanilla JS', 'Cloudflare Pages', 'GitHub CI/CD', 'WCAG AA'],
      duties: [
        'Built BTOP Wellness Sdn. Bhd.\'s bilingual corporate website showcasing all four service pillars: Project Funding, Corporate EAP (with 3D flip cards), Training & Development, and Counseling & Therapy (Kaunseling2U & SeniorCare).',
        'Implemented full client-side English & Bahasa Melayu localization covering 340 text strings, 13 accessibility attributes, and persistent language preference.',
        'Audited WCAG AA color contrast and responsive breakpoints across mobile, tablet, and desktop with zero horizontal overflow, deployed via Cloudflare Pages and GitHub CI/CD.'
      ],
      link: ''
    },
    leafsense: {
      index: '04 / FINAL YEAR PROJECT',
      title: 'LeafSense — Plant Disease Detection',
      tech: ['Python (PyTorch, FastAPI)', 'Java (JSP, Servlets)', 'MySQL', 'Groq API (Llama 3)'],
      duties: [
        'Developed a full-stack, AI-driven web platform classifying 30 distinct leaf diseases across 5 Malaysian crops (Paddy, Tomato, Chili, Papaya, and Eggplant).',
        'Implemented a ResNet-50 deep learning model with Test Time Augmentation (TTA) served via FastAPI for improved inference reliability.',
        'Integrated an interactive AI chatbot powered by Groq API (Llama 3) to provide actionable plant treatment recommendations.'
      ],
      link: ''
    },
    pulseon: {
      index: '05 / IOT MONITORING SYSTEM',
      title: 'PulseOn — Wind & Environmental Monitoring',
      tech: ['Python', 'ThingSpeak', 'Raspberry Pi Pico', 'DHT22 Sensor', 'Carbon Monoxide Sensor'],
      duties: [
        'Developed a deployable, automated weather station designed to continuously track real-world environmental parameters.',
        'Implemented hardware sensors to collect and stream real-time wind direction, ambient temperature, humidity, and carbon monoxide (CO) air quality data to ThingSpeak.'
      ],
      link: ''
    },
    hotel: {
      index: '06 / FULL-STACK PLATFORM',
      title: 'Hotel Management System',
      tech: ['Node.js', 'Express.js', 'MySQL', 'WebSockets', 'HTML / CSS / JS'],
      duties: [
        'Developed a full-stack web platform for hotel staff to streamline room management, booking approvals, and sales tracking.',
        'Built multi-image room management (CRUD), booking payment verification, and dynamic sales and revenue tracking.',
        'Integrated real-time room availability status updates using WebSockets.'
      ],
      link: 'https://github.com/AqilMizwar62/Hotel-Management-System.git',
      linkLabel: 'View Repository on GitHub'
    },
    fitalchemy: {
      index: '07 / FITNESS & NUTRITION',
      title: 'FitAlchemy',
      tech: ['Node.js', 'Express.js', 'MySQL', 'HTML / CSS / JS', 'wger API', 'Spoonacular API'],
      duties: [
        'Developed a full-stack web application serving as a comprehensive platform for personal fitness and nutrition tracking.',
        'Integrated wger (exercises) and Spoonacular (recipes) APIs for dynamic content, enabling users to build and save custom workout routines and meal plans to MySQL.'
      ],
      link: 'https://github.com/AqilMizwar62/FitAlchemy.git',
      linkLabel: 'View Repository on GitHub'
    },
    agritrack: {
      index: '08 / AGRICULTURAL WEB APP',
      title: 'AgriTrack',
      tech: ['Java (Servlets, JSP, JSTL)', 'MySQL', 'HTML / CSS', 'JavaScript'],
      duties: [
        'Developed a full-stack web application for farmers to manage agricultural operations.',
        'Implemented complete CRUD functionality for crop tracking with photo uploads and a dynamic harvest scheduling system to plan and monitor farming activities.'
      ],
      link: 'https://github.com/AqilMizwar62/AgriTrack.git',
      linkLabel: 'View Repository on GitHub'
    },
    dobidemo: {
      index: '09 / QUALITY ASSURANCE',
      title: 'DobiDemo System',
      tech: ['IntelliJ IDEA', 'Automated Test Scripts', 'STP', 'STD'],
      duties: [
        'Executed automated test scripts using IntelliJ IDEA to validate system functionality and performance.',
        'Prepared formal QA documentation including Software Test Plan (STP) defining test strategies and resource requirements, and Software Test Description (STD) with detailed test cases and automated procedures.'
      ],
      link: ''
    }
  };

  // Shared Modal Controls
  const allModals = document.querySelectorAll('[data-modal]');
  let lastFocusedEl = null;

  const openModal = (modalEl) => {
    if (!modalEl) return;
    lastFocusedEl = document.activeElement;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const closeBtn = modalEl.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.focus();
  };

  const closeAllModals = () => {
    allModals.forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
    if (!mobileDrawer || !mobileDrawer.classList.contains('is-open')) {
      document.body.classList.remove('modal-open');
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  };

  allModals.forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
    modal.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      setDrawerState(false);
    }
  });

  // Project Detail Modal
  const projectModal = document.querySelector('[data-modal="project"]');
  document.querySelectorAll('[data-project-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = projectData[btn.dataset.projectOpen];
      if (!data || !projectModal) return;

      projectModal.querySelector('[data-pm-index]').textContent = data.index;
      projectModal.querySelector('[data-pm-title]').textContent = data.title;

      const footerEl = projectModal.querySelector('[data-pm-footer]');
      const linkEl = projectModal.querySelector('[data-pm-link]');
      const linkLabelEl = projectModal.querySelector('[data-pm-link-label]');
      const secondaryLinkEl = projectModal.querySelector('[data-pm-secondary-link]');
      const secondaryLabelEl = projectModal.querySelector('[data-pm-secondary-label]');
      if (data.link) {
        linkEl.href = data.link;
        if (linkLabelEl) linkLabelEl.textContent = data.linkLabel || 'View Repository on GitHub';
        linkEl.style.display = '';
      } else {
        linkEl.removeAttribute('href');
        linkEl.style.display = 'none';
      }
      if (secondaryLinkEl) {
        if (data.secondaryLink) {
          secondaryLinkEl.href = data.secondaryLink;
          if (secondaryLabelEl) secondaryLabelEl.textContent = data.secondaryLinkLabel || 'View Repository on GitHub';
          secondaryLinkEl.style.display = '';
        } else {
          secondaryLinkEl.removeAttribute('href');
          secondaryLinkEl.style.display = 'none';
        }
      }
      if (footerEl) {
        footerEl.style.display = (data.link || data.secondaryLink) ? '' : 'none';
      }

      const techList = projectModal.querySelector('[data-pm-tech]');
      techList.innerHTML = '';
      data.tech.forEach((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        techList.appendChild(li);
      });

      const dutiesList = projectModal.querySelector('[data-pm-duties]');
      dutiesList.innerHTML = '';
      data.duties.forEach((d) => {
        const li = document.createElement('li');
        li.textContent = d;
        dutiesList.appendChild(li);
      });

      openModal(projectModal);
    });
  });

  // Reference Modal
  const refModal = document.querySelector('[data-modal="reference"]');
  document.querySelectorAll('[data-ref-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!refModal) return;
      refModal.querySelector('[data-rm-role]').textContent = btn.dataset.refRole.toUpperCase();
      refModal.querySelector('[data-rm-name]').textContent = btn.dataset.refName;
      const contactLink = refModal.querySelector('[data-rm-contact]');
      contactLink.textContent = btn.dataset.refContact;
      contactLink.href = btn.dataset.refContactHref;
      openModal(refModal);
    });
  });

  // Certificate Fullscreen Lightbox
  const certModal = document.querySelector('[data-modal="certificate"]');
  document.querySelectorAll('[data-cert-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!certModal) return;
      const title = btn.dataset.certTitle || 'Certificate';
      const imgSrc = btn.dataset.certImg || '';
      const pdfHref = btn.dataset.certPdf || '';
      const verifyHref = btn.dataset.certVerify || '';

      const titleEl = certModal.querySelector('[data-cert-modal-title]');
      const imgEl = certModal.querySelector('[data-cert-modal-img]');
      const pdfEl = certModal.querySelector('[data-cert-modal-pdf]');
      const verifyEl = certModal.querySelector('[data-cert-modal-verify]');

      if (titleEl) titleEl.textContent = title;
      if (imgEl) {
        imgEl.src = imgSrc;
        imgEl.alt = `${title} certificate preview`;
      }
      if (pdfEl) {
        if (pdfHref) {
          pdfEl.href = pdfHref;
          pdfEl.style.display = '';
        } else {
          pdfEl.removeAttribute('href');
          pdfEl.style.display = 'none';
        }
      }
      if (verifyEl) {
        if (verifyHref) {
          verifyEl.href = verifyHref;
          verifyEl.style.display = '';
        } else {
          verifyEl.removeAttribute('href');
          verifyEl.style.display = 'none';
        }
      }

      openModal(certModal);
    });
  });

  // Resume Fullscreen Lightbox
  const resumeModal = document.querySelector('[data-modal="resume"]');
  document.querySelectorAll('[data-resume-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(resumeModal));
  });

  // ========================================================================
  // 6. COURSEWORK ACCORDION
  // ========================================================================
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      accordionItems.forEach((other) => {
        other.classList.remove('active');
        const otherBtn = other.querySelector('.accordion-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ========================================================================
  // 7. COPY EMAIL WITH TOAST FEEDBACK
  // ========================================================================
  const toastEl = document.querySelector('[data-toast]');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  };

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const input = document.createElement('textarea');
          input.value = email;
          input.style.position = 'fixed';
          input.style.opacity = '0';
          document.body.appendChild(input);
          input.select();
          document.execCommand('copy');
          document.body.removeChild(input);
        }
        const badge = btn.querySelector('[data-copy-feedback]');
        if (badge) {
          const prev = badge.textContent;
          badge.textContent = 'Copied';
          setTimeout(() => { badge.textContent = prev; }, 1800);
        }
        showToast('Email copied to clipboard');
      } catch (_) {
        showToast(email);
      }
    });
  });
});
