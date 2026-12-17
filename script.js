/**
 * कला STUDIOS — Luxury Minimalist Motion & Interactive Logic
 *  1. 4-Step Choreographed Preloader -> Hero Reveal
 *  2. Masked Text Reveals, Parallax Depth, Magnetic Cursor & Magnetic Buttons
 *  3. Sticky Header & Mobile Drawer
 *  4. 4-Row Interactive Services Accordion
 *  5. Live Order Flow & 5-Tab, 22-Module Cafe Management & POS SaaS Builder
 *  6. One-Project-Per-Screen Filter, YouTube Lightbox & Split-Pane Modals
 *  7. Project Inquiry Form & One-Click Email Copy
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initHeaderAndNavigation();
  initImmersiveMotion();
  initServicesAccordion();
  initLivePosFlow();
  initModularPosBuilder();
  initPortfolioFiltering();
  const videoApi = initVideoLightbox();
  initCustomerAndFounderModals(videoApi);
  initContactFormAndClipboard();
  updateFooterYear();
});

/* ==========================================================================
   1. EXPANDING-DOT PRELOADER
   ========================================================================== */

function initPreloader() {
  const preloader = document.getElementById('preloader');
  const heroLogo = document.getElementById('heroLogoImg');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const finishPreload = () => {
    document.body.classList.remove('is-preloading');
    document.body.classList.add('is-logo-revealed', 'is-logo-settled', 'is-loaded', 'is-preloader-done');
    if (preloader) {
      preloader.classList.add('is-leaving', 'is-done');
    }
  };

  if (!preloader || prefersReduced) {
    finishPreload();
    return;
  }

  // Align expanding dot to the exact center of the single Hero logo
  const alignDotToHeroLogo = () => {
    if (!heroLogo) return;
    const rect = heroLogo.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      preloader.style.setProperty('--dot-x', `${rect.left + rect.width / 2}px`);
      preloader.style.setProperty('--dot-y', `${rect.top + rect.height / 2}px`);
    }
  };

  alignDotToHeroLogo();

  // Tightly choreographed 2.2s entrance with zero black-screen dead air
  requestAnimationFrame(() => {
    alignDotToHeroLogo();
    // Step 1 (0.0s - 0.5s): Immediate dot expansion
    preloader.classList.add('phase-expand');

    // Step 2 (0.5s - 1.1s): Immediate crisp logo reveal as dot finishes expanding
    setTimeout(() => {
      preloader.classList.add('phase-morph');
      document.body.classList.add('is-logo-revealed');
    }, 480);

    // Step 3 (1.1s - 1.8s): Logo smoothly enlarges to Hero scale while backdrop fades out
    setTimeout(() => {
      document.body.classList.add('is-logo-settled');
      preloader.classList.add('is-leaving');
    }, 1100);

    // Step 4 (1.6s - 2.2s): Navbar swipes down + tagline & scroll cue fade/rise in
    setTimeout(() => {
      document.body.classList.add('is-loaded');
    }, 1600);

    // Unlock scroll & finalize at 2.2s
    setTimeout(() => {
      document.body.classList.remove('is-preloading');
      document.body.classList.add('is-preloader-done');
      preloader.classList.add('is-done');
    }, 2200);
  });
}

/* ==========================================================================
   2. IMMERSIVE MOTION (Masked Reveals, Parallax, Magnetic Cursor & Buttons)
   ========================================================================== */

function initImmersiveMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Masked text reveals + section element reveals
  const animatedEls = document.querySelectorAll('.mask-reveal, .reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    animatedEls.forEach((el) => observer.observe(el));
  } else {
    animatedEls.forEach((el) => el.classList.add('is-visible'));
  }

  if (prefersReduced) return;

  // Subtle Vertical Parallax on Scroll
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  if (parallaxEls.length) {
    let ticking = false;
    const updateParallax = () => {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.05');
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-48, Math.min(48, centerOffset * speed));
        el.style.setProperty('--parallax-y', `${shift.toFixed(2)}px`);
      });
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  // Custom Magnetic Cursor Follower (Desktop Fine Pointer)
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cursor = document.getElementById('cursorFollower');
  const cursorLabel = document.getElementById('cursorLabel');

  if (finePointer && cursor) {
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!cursor.classList.contains('is-visible')) {
        cursor.classList.add('is-visible');
      }
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
    });

    const renderCursor = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      cursor.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    const interactiveTargets = document.querySelectorAll('a, button');
    interactiveTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (el.dataset.cursor === 'media') {
          cursor.classList.add('is-media');
          cursor.classList.remove('is-hovering');
          if (cursorLabel) cursorLabel.textContent = 'PLAY';
        } else {
          cursor.classList.add('is-hovering');
          cursor.classList.remove('is-media');
        }
      });

      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-hovering', 'is-media');
        if (cursorLabel) cursorLabel.textContent = '';
      });
    });
  }

  // Magnetic Pull on Primary Buttons
  if (finePointer) {
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
}

/* ==========================================================================
   3. STICKY HEADER & MOBILE DRAWER
   ========================================================================== */

function initHeaderAndNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (!menuToggle || !mobileDrawer) return;

  const setDrawerState = (isOpen) => {
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.hidden = !isOpen;
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  };

  setDrawerState(false);

  menuToggle.addEventListener('click', () => {
    const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setDrawerState(!currentlyOpen);
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setDrawerState(false);
    }
  });
}

/* ==========================================================================
   4. SERVICES ACCORDION (Expands Only on Click)
   ========================================================================== */

function initServicesAccordion() {
  const items = Array.from(document.querySelectorAll('#servicesAccordion .accordion-item'));
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Collapse all other rows for clean minimal focus
      items.forEach((other) => {
        const otherBtn = other.querySelector('.accordion-trigger');
        const otherPanel = other.querySelector('.accordion-panel');
        if (otherBtn && otherPanel) {
          otherBtn.setAttribute('aria-expanded', 'false');
          otherPanel.hidden = true;
        }
      });

      if (!isExpanded) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
  });
}

/* ==========================================================================
   5. 5-TAB, 22-MODULE CAFE POS BUILDER
   ========================================================================== */

function initModularPosBuilder() {
  const tabButtons = Array.from(document.querySelectorAll('#posCategoryTabs .pos-cat-tab'));
  const tabPanels = Array.from(document.querySelectorAll('#posTabPanels .pos-tab-panel'));
  const modButtons = Array.from(document.querySelectorAll('#posTabPanels .pos-mod-btn'));
  const presetButtons = Array.from(document.querySelectorAll('.preset-strip .preset-chip'));

  const moduleCounter = document.getElementById('moduleCounter');
  const deployBtn = document.getElementById('requestPosBuildBtn');

  if (!tabButtons.length || !modButtons.length) return;

  const CATEGORIES = ['foh', 'boh', 'crm', 'analytics', 'nextgen'];
  const PRESETS = {
    express: [
      'counter-pos',
      'qr-ordering',
      'multi-payment',
      'digital-ebill',
      'kds',
      'toggle-86',
      'z-reports',
      'rbac-5tier'
    ],
    full: [
      'counter-pos',
      'qr-ordering',
      'floor-plan',
      'visual-seating',
      'multi-payment',
      'digital-ebill',
      'kds',
      'urgency-timers',
      'toggle-86',
      'ingredient-inventory',
      'freq-orders',
      'loyalty',
      'z-reports',
      'peak-hour',
      'aggregator-sync',
      'dayparting',
      'rbac-5tier'
    ]
  };

  tabButtons.forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      const targetCat = tabBtn.dataset.posTab;
      tabButtons.forEach((btn) => {
        const isActive = btn.dataset.posTab === targetCat;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
      tabPanels.forEach((panel) => {
        const isMatch = panel.dataset.posPanel === targetCat;
        panel.classList.toggle('is-active', isMatch);
        panel.hidden = !isMatch;
      });
    });
  });

  const syncCounts = () => {
    const activeCount = modButtons.filter((btn) => btn.classList.contains('is-on')).length;
    if (moduleCounter) {
      moduleCounter.textContent = `${activeCount} / ${modButtons.length} Modules Active`;
    }
    CATEGORIES.forEach((cat) => {
      const catBtns = modButtons.filter((b) => b.dataset.modCat === cat);
      const catOn = catBtns.filter((b) => b.classList.contains('is-on')).length;
      const badge = document.querySelector(`[data-cat-count="${cat}"]`);
      if (badge) badge.textContent = `${catOn}/${catBtns.length}`;
    });
  };

  modButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOn = btn.classList.toggle('is-on');
      btn.setAttribute('aria-pressed', String(isOn));
      presetButtons.forEach((p) => p.classList.remove('is-active'));
      syncCounts();
    });
  });

  presetButtons.forEach((presetBtn) => {
    presetBtn.addEventListener('click', () => {
      const key = presetBtn.dataset.preset;
      presetButtons.forEach((p) => p.classList.remove('is-active'));
      presetBtn.classList.add('is-active');

      modButtons.forEach((btn) => {
        const shouldBeOn =
          key === 'all' ? true : Boolean(PRESETS[key]?.includes(btn.dataset.modId));
        btn.classList.toggle('is-on', shouldBeOn);
        btn.setAttribute('aria-pressed', String(shouldBeOn));
      });
      syncCounts();
    });
  });

  if (deployBtn) {
    deployBtn.addEventListener('click', () => {
      const selectedTitles = modButtons
        .filter((btn) => btn.classList.contains('is-on'))
        .map((btn) => btn.querySelector('.mod-head strong')?.textContent?.trim())
        .filter(Boolean);

      document.querySelectorAll('#inquiryServicePills .service-pill').forEach((pill) => {
        if (pill.dataset.service === 'Cafe POS SaaS') {
          pill.classList.add('is-selected');
          pill.setAttribute('aria-pressed', 'true');
        }
      });

      const briefInput = document.getElementById('projectBrief');
      if (briefInput && selectedTitles.length) {
        briefInput.value = `Cafe POS SaaS (${selectedTitles.length} modules): ${selectedTitles.join(', ')}`;
      }
    });
  }

  syncCounts();
}

/* ==========================================================================
   6. PORTFOLIO FILTERING, YOUTUBE LIGHTBOX & CONTACT FORM
   ========================================================================== */

function initPortfolioFiltering() {
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const projectSections = Array.from(document.querySelectorAll('[data-project-track]'));
  const jumpLinks = document.querySelectorAll('[data-filter-jump]');

  if (!filterTabs.length || !projectSections.length) return;

  const applyFilter = (filterValue) => {
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === filterValue;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    projectSections.forEach((section) => {
      const shouldShow = filterValue === 'all' || section.dataset.projectTrack === filterValue;
      section.hidden = !shouldShow;
    });
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
  });

  jumpLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (link.dataset.filterJump) applyFilter(link.dataset.filterJump);
    });
  });
}

function initLivePosFlow() {
  const nodes = Array.from(document.querySelectorAll('.pos-flow-diagram [data-flow-step]'));
  const statusEl = document.getElementById('posFlowStatus');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!nodes.length || prefersReduced) return;

  const STATUS_LABELS = ['ACTIVE', 'SYNCING', 'DEDUCTING', 'DISPATCHED'];
  let idx = 0;

  setInterval(() => {
    idx = (idx + 1) % nodes.length;
    nodes.forEach((node, i) => node.classList.toggle('is-lit', i === idx));
    if (statusEl) statusEl.textContent = STATUS_LABELS[idx];
  }, 1500);
}

function initVideoLightbox() {
  const modal = document.getElementById('videoModal');
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalCloseBtn');
  const iframe = document.getElementById('youtubeIframe');
  const titleEl = document.getElementById('modalVideoTitle');
  const catEl = document.getElementById('modalVideoCategory');
  const externalEl = document.getElementById('modalYoutubeExternal');

  if (!modal || !iframe) return { openModal: () => {} };

  let lastTrigger = null;

  const openModal = ({ id, title, category, url, trigger }) => {
    if (!id) return;
    lastTrigger = trigger || null;
    if (titleEl) titleEl.textContent = title || 'Kala Studios Film';
    if (catEl) catEl.textContent = category || 'Cinema';
    if (externalEl) externalEl.href = url || `https://youtu.be/${id}`;
    iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    iframe.src = '';
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  };

  document.querySelectorAll('[data-video-id]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openModal({
        id: trigger.dataset.videoId,
        title: trigger.dataset.videoTitle,
        category: trigger.dataset.videoCategory,
        url: trigger.dataset.videoUrl,
        trigger
      });
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  return { openModal };
}

/* ==========================================================================
   7. SPLIT-PANE CUSTOMER & FOUNDER MODALS
   ========================================================================== */

function bindSplitModalLifecycle(modalEl, closeSelector) {
  let lastTrigger = null;

  const open = (trigger) => {
    if (!modalEl) return;
    lastTrigger = trigger || null;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modalEl.classList.add('is-open'));
    const closeBtn = modalEl.querySelector('.split-modal-close');
    if (closeBtn) closeBtn.focus();
  };

  const close = () => {
    if (!modalEl || modalEl.hidden) return;
    modalEl.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modalEl.classList.contains('is-open')) {
        modalEl.hidden = true;
        if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
      }
    }, 320);
  };

  modalEl.querySelectorAll(closeSelector).forEach((el) => {
    el.addEventListener('click', close);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalEl.hidden) close();
  });

  return { open, close };
}

function initCustomerAndFounderModals(videoApi) {
  const CUSTOMERS = {
    'campus-cafe': {
      name: 'Campus Cafe',
      category: 'Specialty Campus Cafe',
      logo: 'assets/logos/campus-cafe.jpg',
      about: 'A student-led startup cafe bringing specialty coffee and hangout culture to campus.',
      work: 'Launch Trailer — Commercial cinematography & startup launch campaign.',
      videos: [
        {
          label: 'Watch Launch Trailer',
          id: 'ZCwaKYhrdEY',
          title: 'Campus Cafe — Startup Launch Trailer',
          category: 'Commercial Cinematography',
          url: 'https://youtu.be/ZCwaKYhrdEY'
        }
      ]
    },
    'bit-for-bytes': {
      name: 'Bit for Bytes',
      category: 'Tech & Creative Launches',
      logo: 'assets/logos/bit-for-bytes.jpg',
      about: 'A tech & creative brand focused on high-energy digital launches and audience engagement.',
      work: 'Official Trailer & Launch Video / Promotion Part 2 — Motion storytelling & retention edits.',
      videos: [
        {
          label: 'Official Trailer',
          id: 'nA3B8FYgkSY',
          title: 'Bit for Bytes — Official Trailer',
          category: 'Brand Promo',
          url: 'https://youtu.be/nA3B8FYgkSY'
        },
        {
          label: 'Promotion Part 2',
          id: 't6-uj5Qql2Q',
          title: 'Bit for Bytes — Promotion Part 2',
          category: 'Retention Edit',
          url: 'https://youtu.be/t6-uj5Qql2Q'
        }
      ]
    },
    'art-and-dine': {
      name: 'Art & Dine',
      category: 'Culinary & Live Experiences',
      logo: 'assets/logos/art-and-dine.jpg',
      about: 'A culinary and dining destination blending atmosphere, food, and live experiences.',
      work: 'Full Event Coverage & Hospitality Marketing Reel — Visual dining & ambiance storytelling.',
      videos: [
        {
          label: 'Watch Hospitality Reel',
          id: '-QjTF4JuC3E',
          title: 'Art and Dine — Hospitality Marketing Reel',
          category: 'Hospitality Reel',
          url: 'https://youtu.be/-QjTF4JuC3E'
        }
      ]
    }
  };

  const FOUNDERS = {
    raghuraj: {
      name: 'Raghuraj Pratap Singh',
      photo: 'assets/raghuraj-avatar.jpg',
      alt: 'Raghuraj Pratap Singh avatar portrait',
      summary:
        'Cinematographer, app developer, and website builder leading software architecture and commercial cinematography at Kala Studios.',
      pills: ['App Development', 'Website Building', 'Cinematography'],
      links: [
        { label: '@raghuraj_singhhh', url: 'https://instagram.com/raghuraj_singhhh', primary: true },
        { label: 'github.com/Raghuraj1', url: 'https://github.com/Raghuraj1', primary: false }
      ]
    },
    nihal: {
      name: 'Nihal Verma',
      photo: 'assets/nihal-avatar.jpg',
      alt: 'Nihal Verma avatar portrait',
      summary:
        'Video editor, carousel and poster designer, and content creator leading reels editing, visual creatives, and content calendars at Kala Studios.',
      pills: ['Reels Editing', 'Carousels & Posters', 'Content Creation'],
      links: [
        { label: '@nihalflims', url: 'https://instagram.com/nihalflims', primary: true }
      ]
    }
  };

  // Customer Split-Pane Modal
  const custModalEl = document.getElementById('customerModal');
  if (custModalEl) {
    const custCtrl = bindSplitModalLifecycle(custModalEl, '[data-modal-close="customer"]');
    const logoEl = document.getElementById('customerModalLogo');
    const catEl = document.getElementById('customerModalCategory');
    const titleEl = document.getElementById('customerModalTitle');
    const aboutEl = document.getElementById('customerModalAbout');
    const workEl = document.getElementById('customerModalWork');
    const actionsEl = document.getElementById('customerModalActions');

    document.querySelectorAll('[data-customer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const data = CUSTOMERS[btn.dataset.customer];
        if (!data) return;

        if (logoEl) {
          logoEl.src = data.logo;
          logoEl.alt = data.name;
        }
        if (catEl) catEl.textContent = data.category;
        if (titleEl) titleEl.textContent = data.name;
        if (aboutEl) aboutEl.textContent = data.about;
        if (workEl) workEl.textContent = data.work;

        if (actionsEl) {
          actionsEl.innerHTML = '';
          data.videos.forEach((vid, index) => {
            const watchBtn = document.createElement('button');
            watchBtn.type = 'button';
            watchBtn.className = index === 0 ? 'btn btn-pill btn-orange' : 'btn btn-pill btn-outline-light';
            watchBtn.textContent = `${vid.label} ▶`;
            watchBtn.addEventListener('click', () => {
              custCtrl.close();
              setTimeout(() => {
                videoApi.openModal({
                  id: vid.id,
                  title: vid.title,
                  category: vid.category,
                  url: vid.url,
                  trigger: btn
                });
              }, 240);
            });
            actionsEl.appendChild(watchBtn);

            const ytLink = document.createElement('a');
            ytLink.href = vid.url;
            ytLink.target = '_blank';
            ytLink.rel = 'noopener noreferrer';
            ytLink.className = 'btn btn-pill btn-outline-light';
            ytLink.textContent = 'YouTube ↗';
            actionsEl.appendChild(ytLink);
          });
        }

        custCtrl.open(btn);
      });
    });
  }

  // Founder Split-Pane Modal
  const founderModalEl = document.getElementById('founderModal');
  if (founderModalEl) {
    const founderCtrl = bindSplitModalLifecycle(founderModalEl, '[data-modal-close="founder"]');
    const photoEl = document.getElementById('founderModalPhoto');
    const nameEl = document.getElementById('founderModalName');
    const summaryEl = document.getElementById('founderModalSummary');
    const pillsEl = document.getElementById('founderModalPills');
    const linksEl = document.getElementById('founderModalLinks');

    document.querySelectorAll('[data-founder]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const data = FOUNDERS[btn.dataset.founder];
        if (!data) return;

        if (photoEl) {
          photoEl.src = data.photo;
          photoEl.alt = data.alt;
        }
        if (nameEl) nameEl.textContent = data.name;
        if (summaryEl) summaryEl.textContent = data.summary;

        if (pillsEl) {
          pillsEl.innerHTML = '';
          data.pills.forEach((pillText) => {
            const span = document.createElement('span');
            span.className = 'split-pill';
            span.textContent = pillText;
            pillsEl.appendChild(span);
          });
        }

        if (linksEl) {
          linksEl.innerHTML = '';
          data.links.forEach((link) => {
            const a = document.createElement('a');
            a.href = link.url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = link.primary ? 'btn btn-pill btn-white' : 'btn btn-pill btn-outline-light';
            a.textContent = `${link.label} ↗`;
            linksEl.appendChild(a);
          });
        }

        founderCtrl.open(btn);
      });
    });
  }
}

function initContactFormAndClipboard() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyLabel = document.getElementById('copyBtnLabel');

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.copyText || 'support.kalastudios@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      copyBtn.classList.add('is-copied');
      copyLabel.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyLabel.textContent = 'Copy';
      }, 2200);
    });
  }

  const servicePills = Array.from(document.querySelectorAll('#inquiryServicePills .service-pill'));
  const servicesError = document.getElementById('servicesError');

  servicePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const selected = pill.classList.toggle('is-selected');
      pill.setAttribute('aria-pressed', String(selected));
      if (servicesError) servicesError.hidden = true;
    });
  });

  const form = document.getElementById('inquiryForm');
  const confirmation = document.getElementById('formConfirmation');
  const confirmName = document.getElementById('confirmName');
  const confirmSummary = document.getElementById('confirmSummary');
  const mailtoLink = document.getElementById('mailtoFallbackLink');
  const resetFormBtn = document.getElementById('resetFormBtn');

  const nameInput = document.getElementById('clientName');
  const businessInput = document.getElementById('businessName');
  const contactInput = document.getElementById('clientContact');
  const briefInput = document.getElementById('projectBrief');

  const nameError = document.getElementById('nameError');
  const contactError = document.getElementById('contactError');
  const briefError = document.getElementById('briefError');

  if (!form || !confirmation) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const selectedServices = servicePills
      .filter((p) => p.classList.contains('is-selected'))
      .map((p) => p.dataset.service);

    const nameVal = nameInput.value.trim();
    const businessVal = businessInput.value.trim();
    const contactVal = contactInput.value.trim();
    const briefVal = briefInput.value.trim();

    let isValid = true;
    if (!selectedServices.length) {
      if (servicesError) servicesError.hidden = false;
      isValid = false;
    } else if (servicesError) servicesError.hidden = true;

    if (!nameVal) {
      if (nameError) nameError.hidden = false;
      isValid = false;
    } else if (nameError) nameError.hidden = true;

    if (!contactVal) {
      if (contactError) contactError.hidden = false;
      isValid = false;
    } else if (contactError) contactError.hidden = true;

    if (!briefVal) {
      if (briefError) briefError.hidden = false;
      isValid = false;
    } else if (briefError) briefError.hidden = true;

    if (!isValid) return;

    const summaryText = [
      `Services: ${selectedServices.join(', ')}`,
      `Name: ${nameVal}`,
      `Business: ${businessVal || 'N/A'}`,
      `Contact: ${contactVal}`,
      `Brief: ${briefVal}`
    ].join('\n');

    if (confirmName) confirmName.textContent = nameVal;
    if (confirmSummary) confirmSummary.textContent = summaryText;
    if (mailtoLink) {
      mailtoLink.href = `mailto:support.kalastudios@gmail.com?subject=${encodeURIComponent(
        `[Kala Studios] ${businessVal || nameVal}`
      )}&body=${encodeURIComponent(summaryText)}`;
    }

    form.hidden = true;
    confirmation.hidden = false;
  });

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      confirmation.hidden = true;
      form.hidden = false;
    });
  }
}

function updateFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}
