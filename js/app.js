/**
 * WESH TANY (وَشّ تاني) — DOCUMENTARY PROPOSAL PRESENTATION ENGINE
 * Pure Arabic (RTL) & Pure English (LTR) Switcher + Continuous Vertical Scroll
 */

document.addEventListener('DOMContentLoaded', () => {
  const sections = Array.from(document.querySelectorAll('.slide-section'));
  const navTrack = document.querySelector('.nav-timeline-fill');
  const navSteps = Array.from(document.querySelectorAll('.nav-timeline-step'));
  const navCounterCurrent = document.querySelector('.nav-counter-current');
  const navCounterTotal = document.querySelector('.nav-counter-total');
  const navbar = document.querySelector('.top-navbar');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const galleryModal = document.getElementById('galleryModal');
  const modalCloseBtns = document.querySelectorAll('.modal-close-btn');
  const langBtns = document.querySelectorAll('.lang-btn');

  let currentSectionIndex = 0;
  let currentLang = 'ar';
  const totalSections = sections.length;

  if (navCounterTotal) {
    navCounterTotal.textContent = String(totalSections).padStart(2, '0');
  }

  const timelineTitles = {
    ar: [
      '01 الغلاف', '02 الملخص التنفيذي', '03 الفكرة الرئيسية', '04 لماذا وش تاني؟',
      '05 الرؤية التحريرية', '06 شكل البرنامج', '07 مقدمو البرنامج', '08 البناء الدرامي',
      '09 خريطة الموسم', '10 حلقة 01: لندن', '11 حلقة 02: أمستردام', '12 حلقة 03: برلين',
      '13 حلقة 04: باريس', '14 حلقة 05: روما', '15 حلقة 06: برشلونة', '16 حلقة 07: ستوكهولم',
      '17 حلقة 08: براغ', '18 حلقة 09: أثينا', '19 حلقة 10: زيورخ', '20 حلقة 11: لشبونة',
      '21 حلقة 12: بروكسل', '22 الهوية البصرية', '23 البحث والتدقيق', '24 خطة الإنتاج',
      '25 الامتداد الرقمي', '26 القيمة للتلفزيون العربي', '27 عن شركة الإنتاج', '28 المقترح ورسالة الإرسال'
    ],
    en: [
      '01 Cover', '02 Executive Summary', '03 The Big Idea', '04 Why This Program?',
      '05 Editorial Vision', '06 Program Format', '07 The Presenters', '08 Episode Structure',
      '09 Season One Map', '10 Ep 01: London', '11 Ep 02: Amsterdam', '12 Ep 03: Berlin',
      '13 Ep 04: Paris', '14 Ep 05: Rome', '15 Ep 06: Barcelona', '16 Ep 07: Stockholm',
      '17 Ep 08: Prague', '18 Ep 09: Athens', '19 Ep 10: Zurich', '20 Ep 11: Lisbon',
      '21 Ep 12: Brussels', '22 Visual Identity', '23 Research & Fact Checking', '24 Production Plan',
      '25 Digital Extensions', '26 Value for Alaraby TV', '27 About ProMedia', '28 Proposal & Cover Letter'
    ]
  };

  const pageTitles = {
    ar: 'وَشّ تاني — مقترح برنامج وثائقي اجتماعي للتلفزيون العربي',
    en: 'WESH TANY — Social Documentary Proposal for Alaraby TV'
  };

  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = pageTitles[currentLang];

    langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });

    navSteps.forEach((step, idx) => {
      const tooltip = step.querySelector('.nav-timeline-tooltip');
      const dot = step.querySelector('.nav-timeline-dot');
      const label = timelineTitles[currentLang][idx] || `${idx + 1}`;
      if (tooltip) tooltip.textContent = label;
      if (dot) dot.setAttribute('aria-label', label);
    });

    if (prevBtn && nextBtn) {
      if (currentLang === 'ar') {
        prevBtn.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
        nextBtn.innerHTML = '<i class="fa-solid fa-arrow-left"></i>';
        prevBtn.title = 'الشريحة السابقة';
        nextBtn.title = 'الشريحة التالية';
      } else {
        prevBtn.innerHTML = '<i class="fa-solid fa-arrow-left"></i>';
        nextBtn.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
        prevBtn.title = 'Previous Slide';
        nextBtn.title = 'Next Slide';
      }
    }

    try {
      localStorage.setItem('weshtany_lang', currentLang);
    } catch (e) {}

    updateNav(currentSectionIndex);
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  function updateNav(index) {
    currentSectionIndex = index;

    if (navCounterCurrent) {
      navCounterCurrent.textContent = String(index + 1).padStart(2, '0');
    }

    if (navTrack && totalSections > 1) {
      const progressPercent = (index / (totalSections - 1)) * 100;
      navTrack.style.width = `${Math.max(3, progressPercent)}%`;
    }

    navSteps.forEach((step, i) => {
      if (i === index) {
        step.classList.add('active');
        step.classList.remove('passed');
      } else if (i < index) {
        step.classList.remove('active');
        step.classList.add('passed');
      } else {
        step.classList.remove('active', 'passed');
      }
    });

    const activeSection = sections[index];
    if (activeSection && navbar) {
      const isDark =
        activeSection.classList.contains('theme-cinematic') ||
        activeSection.classList.contains('theme-blue') ||
        activeSection.classList.contains('cover-section') ||
        activeSection.classList.contains('closing-section');

      navbar.classList.toggle('is-dark-section', isDark);
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = sections.indexOf(entry.target);
          if (index !== -1) {
            updateNav(index);
          }
        }
      });
    },
    {
      root: null,
      rootMargin: '-25% 0px -25% 0px',
      threshold: 0.12
    }
  );

  sections.forEach((section) => observer.observe(section));

  // ProMedia Intro Screen
  const promediaIntro = document.getElementById('promedia-intro');
  const enterBtn = document.getElementById('enterPresentationBtn');
  if (enterBtn) {
    enterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(0);
    });
  }

  if (promediaIntro) {
    const introObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (navbar) navbar.classList.add('is-dark-section');
            if (navCounterCurrent) navCounterCurrent.textContent = '00';
            if (navTrack) navTrack.style.width = '0%';
            navSteps.forEach((s) => s.classList.remove('active', 'passed'));
          }
        });
      },
      { threshold: 0.35 }
    );
    introObserver.observe(promediaIntro);
  }

  function goToSlide(index) {
    if (index < 0 || index >= totalSections) return;
    updateNav(index);
    const targetSection = sections[index];
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  navSteps.forEach((step, i) => {
    step.addEventListener('click', () => goToSlide(i));
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(Math.max(0, currentSectionIndex - 1));
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(Math.min(totalSections - 1, currentSectionIndex + 1));
    });
  }

  // Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      return;
    }

    if (galleryModal && galleryModal.classList.contains('active')) return;

    const isRtl = document.documentElement.dir === 'rtl';

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(isRtl ? Math.max(0, currentSectionIndex - 1) : Math.min(totalSections - 1, currentSectionIndex + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(isRtl ? Math.min(totalSections - 1, currentSectionIndex + 1) : Math.max(0, currentSectionIndex - 1));
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSections - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    }
  });

  function toggleFullscreen() {
    const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
    if (!isFullscreen) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    }
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', toggleFullscreen);
  }

  // Lightbox Modal
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    if (galleryModal) galleryModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalCloseBtns.forEach((btn) => btn.addEventListener('click', closeAllModals));

  if (galleryModal) {
    galleryModal.addEventListener('click', (e) => {
      if (e.target === galleryModal) closeAllModals();
    });
  }

  document.querySelectorAll('[data-gallery-src]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const imgSrc = el.getAttribute('data-gallery-src');
      const imgTitle =
        currentLang === 'en'
          ? el.getAttribute('data-gallery-title-en') || 'Image Preview'
          : el.getAttribute('data-gallery-title-ar') || 'معاينة الصورة';
      const modalImg = document.getElementById('galleryModalImg');
      const modalTitle = document.getElementById('galleryModalTitle');
      if (modalImg) modalImg.src = imgSrc;
      if (modalTitle) modalTitle.textContent = imgTitle;
      openModal(galleryModal);
    });
  });

  // Smooth jump for Season Map cards
  document.querySelectorAll('[data-jump-slide]').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const idx = parseInt(card.getAttribute('data-jump-slide'), 10);
      if (!Number.isNaN(idx)) goToSlide(idx);
    });
  });

  // Initialize language (default Arabic, or saved preference)
  let savedLang = 'ar';
  try {
    const stored = localStorage.getItem('weshtany_lang');
    if (stored === 'en' || stored === 'ar') savedLang = stored;
  } catch (e) {}
  setLanguage(savedLang);
});
