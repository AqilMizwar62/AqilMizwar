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
  // 5. PROJECT DETAIL MODALS
  // ========================================================================
  const projectData = {
    edubtop: {
      index: '01 / INTERNSHIP · BTOP WELLNESS',
      title: 'EduBTOP — Cloud LMS',
      tech: ['React', 'Node.js / Express MVC', 'MySQL / TiDB Cloud', 'Cloudflare R2'],
      duties: [
        'Developed and deployed EduBTOP, a live 3-tier cloud LMS for SPM students, teachers, and admins at BTOP Wellness Sdn. Bhd.',
        'Implemented verified attendance tracking, interactive quizzes, and Excel/PDF reporting workflows.'
      ],
      link: 'https://edu-btop.onrender.com',
      linkLabel: 'Visit Live EduBTOP Portal'
    },
    jobtracker: {
      index: '02 / AWS 3-TIER FULL-STACK & CI/CD',
      title: 'Job Application Tracker',
      tech: ['React', 'Node.js / Express 5', 'MySQL (AWS RDS)', 'Docker & Nginx', 'AWS (EC2, S3, CloudFront, IAM)', 'GitHub Actions'],
      duties: [
        'Built a 3-tier MVC job application tracker and containerized the stack with Docker and Docker Compose.',
        'Deployed across AWS using CloudFront, S3, EC2 (Nginx), RDS MySQL, and IAM roles.',
        'Automated Vitest testing and deployment workflows using GitHub Actions CI/CD.'
      ],
      link: 'https://d33qbhjpotb6at.cloudfront.net',
      linkLabel: 'Visit Live Demo',
      secondaryLink: 'https://github.com/AqilMizwar62/job_application_tracker.git',
      secondaryLinkLabel: 'View Repository on GitHub'
    },
    surveyportal: {
      index: '03 / INTERNSHIP · BTOP WELLNESS',
      title: 'Multi-Program Survey Portal',
      tech: ['JavaScript', 'Google Apps Script', 'Google Sheets'],
      duties: [
        'Built a multi-program survey portal for BTOP staff to manage HOPE/BEST questionnaires.',
        'Implemented an Admin Survey Builder, automated psychometric scoring, and CSV/JSON exports backed by Google Apps Script and Google Sheets.'
      ],
      link: ''
    },
    myscanleaf: {
      index: '04 / FINAL YEAR PROJECT',
      title: 'MyScanLeaf — Plant Disease Detection',
      tech: ['Python (PyTorch, FastAPI)', 'Java (JSP, Servlets)', 'MySQL', 'Groq API (Llama 3)'],
      duties: [
        'Developed and deployed a full-stack plant disease detection platform for the classification of leaf diseases across four crops: banana, tomato, corn, and paddy.',
        'Implemented a ResNet-50 deep learning model, Test Time Augmentation (TTA), and an interactive AI chatbot for treatment recommendations.'
      ],
      link: ''
    },
    dobidemo: {
      index: '05 / QA & TESTING',
      title: 'DobiDemo System',
      tech: ['Selenium IDE', 'IntelliJ IDEA', 'STP', 'STD'],
      duties: [
        'Executed automated UI test scripts using Selenium IDE to validate core CRUD workflows.',
        'Prepared comprehensive documentation, including Software Test Plan (STP) defining test strategies and resource requirements, and Software Test Description (STD) with detailed test cases and automated procedures.'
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
  // 6. COPY EMAIL WITH TOAST FEEDBACK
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
