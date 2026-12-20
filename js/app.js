/**
 * BEHIND THE SCENE (خلف المشهد) — DOCUMENTARY PROPOSAL PRESENTATION ENGINE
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
      '01 الغلاف', '02 الملخص التنفيذي', '03 الفكرة الرئيسية', '04 لماذا خلف المشهد؟',
      '05 الرؤية التحريرية', '06 شكل البرنامج', '07 البناء الدرامي',
      '08 خريطة الموسم', '09 حلقة 01: لندن', '10 حلقة 02: أمستردام', '11 حلقة 03: برلين',
      '12 حلقة 04: باريس', '13 حلقة 05: روما', '14 حلقة 06: برشلونة', '15 حلقة 07: ستوكهولم',
      '16 حلقة 08: براغ', '17 حلقة 09: أثينا', '18 حلقة 10: زيورخ', '19 حلقة 11: لشبونة',
      '20 حلقة 12: بروكسل', '21 الهوية البصرية', '22 البحث والتدقيق', '23 خطة الإنتاج',
      '24 الامتداد الرقمي', '25 القيمة للجزيرة 360', '26 عن بروميديا', '27 المقترح ورسالة الإرسال'
    ],
    en: [
      '01 Cover', '02 Executive Summary', '03 The Big Idea', '04 Why Behind the Scene?',
      '05 Editorial Vision', '06 Program Format', '07 Episode Structure',
      '08 Season One Map', '09 Ep 01: London', '10 Ep 02: Amsterdam', '11 Ep 03: Berlin',
      '12 Ep 04: Paris', '13 Ep 05: Rome', '14 Ep 06: Barcelona', '15 Ep 07: Stockholm',
      '16 Ep 08: Prague', '17 Ep 09: Athens', '18 Ep 10: Zurich', '19 Ep 11: Lisbon',
      '20 Ep 12: Brussels', '21 Visual Identity', '22 Research & Fact Checking', '23 Production Plan',
      '24 Digital Extensions', '25 Value for Al Jazeera 360', '26 About ProMedia', '27 Proposal & Cover Letter'
    ]
  };

  const pageTitles = {
    ar: 'الجزيرة 360 × بروميديا | خلف المشهد',
    en: 'AL JAZEERA 360 × PROMEDIA | BEHIND THE SCENE'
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
