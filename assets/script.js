/* ============================================
   HARVEST & HEARTH — Animations & Interactions
   ============================================ */

'use strict';

/* ============================================
   1. NAVBAR — scroll + hamburger
   ============================================ */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const hamburger = document.getElementById('navHamburger');
  const navLinks  = document.getElementById('navLinks');

  function handleScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', function (e) {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();


/* ============================================
   2. HERO PARALLAX — image drifts on scroll
   ============================================ */
(function initHeroParallax() {
  const heroBg = document.querySelector('.hero-bg-img');
  if (!heroBg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight * 1.5) {
          heroBg.style.transform = 'translateY(' + (scrolled * 0.35) + 'px) scale(1.08)';
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();


/* ============================================
   3. SCROLL-TRIGGERED ENTRANCE ANIMATIONS
      – fade-up, fade-left, fade-right, zoom-in
   ============================================ */
(function initScrollAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* Define what animation each selector gets */
  var rules = [
    /* fade-up: generic headings and text */
    { sel: '.section-heading',        anim: 'fade-up',    delay: 0   },
    { sel: '.section-subheading',     anim: 'fade-up',    delay: 80  },
    { sel: '.section-eyebrow',        anim: 'fade-up',    delay: 0   },
    { sel: '.philosophy-body',        anim: 'fade-up',    delay: 120 },
    { sel: '.divider-leaf',           anim: 'fade-up',    delay: 60  },
    { sel: '.dish-item',              anim: 'fade-up',    delay: 0   },
    { sel: '.menu-footer',            anim: 'fade-up',    delay: 80  },
    { sel: '.events-desc',            anim: 'fade-up',    delay: 100 },
    { sel: '.events-detail-card',     anim: 'fade-up',    delay: 140 },
    { sel: '.events-features li',     anim: 'fade-up',    delay: 0   },
    { sel: '.chef-bio',               anim: 'fade-up',    delay: 80  },
    { sel: '.chef-quote',             anim: 'fade-up',    delay: 160 },
    { sel: '.chef-badges',            anim: 'fade-up',    delay: 200 },
    { sel: '.location-address',       anim: 'fade-up',    delay: 60  },
    { sel: '.hours-block',            anim: 'fade-up',    delay: 120 },
    { sel: '.contact-list',           anim: 'fade-up',    delay: 180 },
    { sel: '.testimonials-carousel',  anim: 'fade-up',    delay: 60  },
    { sel: '.testimonial-dots',       anim: 'fade-up',    delay: 160 },
    { sel: '.newsletter-text',        anim: 'fade-left',  delay: 0   },
    { sel: '.newsletter-form',        anim: 'fade-right', delay: 60  },
    { sel: '.form-submit',            anim: 'fade-up',    delay: 120 },

    /* fade-left / fade-right: two-column layouts */
    { sel: '.chef-photo-col',         anim: 'fade-left',  delay: 0   },
    { sel: '.chef-text-col',          anim: 'fade-right', delay: 60  },
    { sel: '.events-half--farm .events-content',  anim: 'fade-left',  delay: 0  },
    { sel: '.events-half--private .events-content', anim: 'fade-right', delay: 60 },
    { sel: '.location-map-col',       anim: 'fade-left',  delay: 0   },
    { sel: '.location-info-col',      anim: 'fade-right', delay: 60  },

    /* zoom-in: image-heavy elements */
    { sel: '.farm-card',              anim: 'zoom-in',    delay: 0   },
    { sel: '.gallery-item',           anim: 'zoom-in',    delay: 0   },
    { sel: '.map-container',          anim: 'zoom-in',    delay: 40  },
  ];

  /* Build a flat list of {el, anim, delay} */
  var items = [];
  rules.forEach(function (rule) {
    document.querySelectorAll(rule.sel).forEach(function (el, i) {
      /* stagger siblings inside the same parent */
      var extraDelay = rule.delay + (i * 70);
      items.push({ el: el, anim: rule.anim, delay: extraDelay });
    });
  });

  /* Apply initial hidden state */
  items.forEach(function (item) {
    item.el.classList.add('anim-hidden', 'anim-' + item.anim);
    item.el.style.transitionDelay = item.delay + 'ms';
  });

  /* IntersectionObserver fires entrance */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('anim-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

  items.forEach(function (item) { observer.observe(item.el); });
})();


/* ============================================
   4. SCROLL-TRIGGERED IMAGE ZOOM
      – images scale from 1.12 → 1 as they enter
   ============================================ */
(function initImageZoom() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* All images that should do the zoom-reveal */
  var imgs = document.querySelectorAll(
    '.farm-card-image img, .chef-photo-img, .gallery-img, .hero-bg-img'
  );

  imgs.forEach(function (img) {
    img.classList.add('img-zoom-init');
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('img-zoom-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

  imgs.forEach(function (img) { observer.observe(img); });
})();


/* ============================================
   5. FLOATING PARTICLES on hero section
   ============================================ */
(function initHeroParticles() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hero = document.querySelector('.hero');
  if (!hero) return;

  var canvas = document.createElement('canvas');
  canvas.className = 'hero-particles';
  canvas.setAttribute('aria-hidden', 'true');
  hero.insertBefore(canvas, hero.firstChild.nextSibling); /* after bg img */

  var ctx = canvas.getContext('2d');
  var particles = [];
  var W, H;

  function resize() {
    W = canvas.width  = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  /* Create particles */
  for (var i = 0; i < 38; i++) {
    particles.push({
      x: Math.random() * 100,   /* % */
      y: Math.random() * 100,
      r: 0.8 + Math.random() * 2.2,
      speed: 0.012 + Math.random() * 0.022,
      opacity: 0.18 + Math.random() * 0.35,
      drift: (Math.random() - 0.5) * 0.008,
      phase: Math.random() * Math.PI * 2,
    });
  }

  var frame = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    frame += 0.4;
    particles.forEach(function (p) {
      p.y -= p.speed;
      p.x += p.drift + Math.sin((frame + p.phase) * 0.015) * 0.04;
      if (p.y < -2) { p.y = 102; p.x = Math.random() * 100; }
      if (p.x < -2) p.x = 102;
      if (p.x > 102) p.x = -2;
      ctx.beginPath();
      ctx.arc(p.x / 100 * W, p.y / 100 * H, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + p.opacity + ')';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();


/* ============================================
   6. COUNTER ANIMATION (stat numbers)
      – used for "90%" in philosophy text
   ============================================ */
(function initCounters() {
  var counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el  = entry.target;
      var end = parseFloat(el.dataset.count);
      var dur = 1400;
      var start = performance.now();
      var suffix = el.dataset.suffix || '';

      function step(now) {
        var t = Math.min((now - start) / dur, 1);
        /* ease-out cubic */
        var v = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(v * end) + suffix;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(function (c) { observer.observe(c); });
})();


/* ============================================
   7. MENU TABS with ripple effect
   ============================================ */
(function initMenuTabs() {
  var tabs    = document.querySelectorAll('.menu-tab');
  var panels  = document.querySelectorAll('.menu-panel');
  var dropdown = document.getElementById('menuDropdown');

  function showTab(tabId) {
    tabs.forEach(function (tab) {
      var isActive = tab.dataset.tab === tabId;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
    panels.forEach(function (panel) {
      var isActive = panel.id === 'tab-' + tabId;
      panel.classList.toggle('active', isActive);
      if (isActive) {
        panel.removeAttribute('hidden');
        panel.style.animation = 'none';
        void panel.offsetWidth; /* reflow */
        panel.style.animation = 'panelFadeIn 0.35s cubic-bezier(0.22,1,0.36,1)';
      } else {
        panel.setAttribute('hidden', '');
        panel.style.animation = '';
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function (e) {
      /* Ripple */
      var ripple = document.createElement('span');
      ripple.className = 'tab-ripple';
      var rect = tab.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top  = (e.clientY - rect.top)  + 'px';
      tab.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 600);

      showTab(this.dataset.tab);
      if (dropdown) dropdown.value = this.dataset.tab;
    });
    tab.addEventListener('keydown', function (e) {
      var tabList = Array.from(tabs);
      var idx = tabList.indexOf(this);
      if (e.key === 'ArrowRight') { tabList[(idx + 1) % tabList.length].focus(); tabList[(idx + 1) % tabList.length].click(); }
      if (e.key === 'ArrowLeft')  { tabList[(idx - 1 + tabList.length) % tabList.length].focus(); tabList[(idx - 1 + tabList.length) % tabList.length].click(); }
    });
  });

  if (dropdown) {
    dropdown.addEventListener('change', function () { showTab(this.value); });
  }

  /* inject keyframe */
  var s = document.createElement('style');
  s.textContent =
    '@keyframes panelFadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}' +
    '.tab-ripple{position:absolute;width:6px;height:6px;background:rgba(107,140,66,0.35);border-radius:50%;transform:translate(-50%,-50%) scale(0);animation:tabRipple 0.6s ease forwards;pointer-events:none;}' +
    '@keyframes tabRipple{to{transform:translate(-50%,-50%) scale(28);opacity:0;}}' +
    '.menu-tab{position:relative;overflow:hidden;}';
  document.head.appendChild(s);
})();


/* ============================================
   8. GALLERY LIGHTBOX with zoom-open animation
   ============================================ */
(function initGallery() {
  var galleryItems = document.querySelectorAll('.gallery-item');
  var lightbox     = document.getElementById('lightbox');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev  = document.getElementById('lightboxPrev');
  var lightboxNext  = document.getElementById('lightboxNext');

  var galleryData = [
    { src: 'images/gallery1.jpg', alt: 'Plated dish with edible flowers' },
    { src: 'images/gallery2.jpg', alt: 'Rustic dining room with candlelight' },
    { src: 'images/gallery3.jpg', alt: "Chef's hands plating a dish" },
    { src: 'images/gallery4.jpg', alt: 'Outdoor patio with string lights at dusk' },
    { src: 'images/gallery5.jpg', alt: 'Fresh produce basket from farm delivery' },
    { src: 'images/gallery6.jpg', alt: 'Wine being poured at table setting' },
  ];

  var currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.removeAttribute('hidden');
    lightbox.classList.remove('lightbox--closing');
    lightbox.classList.add('lightbox--open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.add('lightbox--closing');
    lightbox.classList.remove('lightbox--open');
    setTimeout(function () {
      lightbox.setAttribute('hidden', '');
      lightbox.classList.remove('lightbox--closing');
      document.body.style.overflow = '';
      if (galleryItems[currentIndex]) galleryItems[currentIndex].focus();
    }, 280);
  }

  function updateLightbox() {
    var img = document.getElementById('lightboxImage');
    var data = galleryData[currentIndex];
    /* fade the image swap */
    img.style.opacity = '0';
    img.style.transform = 'scale(0.95)';
    setTimeout(function () {
      img.src = data.src;
      img.alt = data.alt;
      img.onload = function () {
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
      };
      if (img.complete) { img.style.opacity = '1'; img.style.transform = 'scale(1)'; }
    }, 120);
    lightbox.setAttribute('aria-label', 'Lightbox: ' + data.alt);
  }

  function showNext() { currentIndex = (currentIndex + 1) % galleryData.length; updateLightbox(); }
  function showPrev() { currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length; updateLightbox(); }

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () { openLightbox(parseInt(this.dataset.index)); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(parseInt(this.dataset.index)); }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext)  lightboxNext.addEventListener('click',  showNext);
  if (lightboxPrev)  lightboxPrev.addEventListener('click',  showPrev);

  document.addEventListener('keydown', function (e) {
    if (!lightbox || lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft')  showPrev();
  });

  lightbox && lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  /* swipe on lightbox */
  var lbTouchX = 0;
  lightbox && lightbox.addEventListener('touchstart', function (e) { lbTouchX = e.changedTouches[0].screenX; }, { passive: true });
  lightbox && lightbox.addEventListener('touchend', function (e) {
    var diff = lbTouchX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) { if (diff > 0) showNext(); else showPrev(); }
  }, { passive: true });
})();


/* ============================================
   9. TESTIMONIALS CAROUSEL + swipe
   ============================================ */
(function initTestimonials() {
  var slides = document.querySelectorAll('.testimonial-slide');
  var dots   = document.querySelectorAll('.dot');
  var current = 0;
  var autoTimer = null;

  function goToSlide(index) {
    var prev = current;
    current = (index + slides.length) % slides.length;
    if (prev === current) return;

    slides[prev].classList.add('slide-exit');
    setTimeout(function () {
      slides[prev].setAttribute('hidden', '');
      slides[prev].classList.remove('active', 'slide-exit');
      dots[prev].classList.remove('active');
      dots[prev].setAttribute('aria-selected', 'false');
    }, 320);

    slides[current].removeAttribute('hidden');
    slides[current].classList.add('active', 'slide-enter');
    dots[current].classList.add('active');
    dots[current].setAttribute('aria-selected', 'true');
    setTimeout(function () { slides[current].classList.remove('slide-enter'); }, 400);
  }

  function next() { goToSlide(current + 1); }
  function prev() { goToSlide(current - 1); }
  function startAuto() { autoTimer = setInterval(next, 6000); }
  function stopAuto()  { clearInterval(autoTimer); }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { stopAuto(); goToSlide(i); startAuto(); });
  });

  var carousel = document.getElementById('testimonialsCarousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);

    var tx = 0;
    carousel.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].screenX; }, { passive: true });
    carousel.addEventListener('touchend',   function (e) {
      var diff = tx - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) { stopAuto(); if (diff > 0) next(); else prev(); startAuto(); }
    }, { passive: true });
  }

  startAuto();
})();


/* ============================================
   10. FARM CARD TILT on mouse move
   ============================================ */
(function initCardTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if ('ontouchstart' in window) return; /* skip on touch */

  document.querySelectorAll('.farm-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width  - 0.5;
      var y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = 'translateY(-6px) rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 6) + 'deg) scale(1.02)';
      card.style.transition = 'transform 0.1s ease, box-shadow 0.1s ease';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
    });
  });
})();


/* ============================================
   11. HERO BG SCROLL ZOOM (separate from parallax)
       – zooms in slightly as you scroll down
   ============================================ */
(function initHeroZoom() {
  var heroBg = document.querySelector('.hero-bg-img');
  if (!heroBg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* initial state already has scale(1.08) set by CSS */
  /* parallax + zoom combined in the parallax function above */
})();


/* ============================================
   12. ACTIVE NAV LINK highlight on scroll
   ============================================ */
(function initActiveNav() {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (a) {
          a.classList.toggle(
            'nav-active',
            a.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(function (s) { observer.observe(s); });
})();


/* ============================================
   13. SMOOTH SCROLL with offset
   ============================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var navHeight = (document.getElementById('navbar') || {}).offsetHeight || 72;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navHeight, behavior: 'smooth' });
    });
  });
})();


/* ============================================
   14. RESERVATION FORM — validation + success
   ============================================ */
(function initReservationForm() {
  var form      = document.getElementById('reservationForm');
  var dateInput = document.getElementById('resDate');

  if (dateInput) {
    var now = new Date();
    dateInput.min = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0');
  }

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (validateForm(form)) showFormSuccess(form);
  });

  function validateForm(frm) {
    var ok = true;
    frm.querySelectorAll('[required]').forEach(function (field) {
      clearError(field);
      if (!field.value.trim()) { showError(field, 'This field is required.'); ok = false; }
      else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        showError(field, 'Please enter a valid email.'); ok = false;
      }
    });
    return ok;
  }

  function showError(field, msg) {
    field.style.borderColor = '#C0392B';
    field.setAttribute('aria-invalid', 'true');
    var err = field.parentNode.querySelector('.field-error');
    if (!err) {
      err = document.createElement('span');
      err.className = 'field-error';
      err.style.cssText = 'color:#C0392B;font-size:0.78rem;margin-top:4px;display:block;animation:fieldErrIn 0.25s ease';
      field.parentNode.appendChild(err);
    }
    err.textContent = msg;
  }

  function clearError(field) {
    field.style.borderColor = '';
    field.removeAttribute('aria-invalid');
    var err = field.parentNode.querySelector('.field-error');
    if (err) err.remove();
  }

  function showFormSuccess(frm) {
    frm.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(function () {
      frm.innerHTML =
        '<div class="form-success">' +
        '<div class="form-success-icon">🌿</div>' +
        '<h3>Reservation Request Sent!</h3>' +
        '<p>Thank you! We\'ll confirm your table at <strong>Harvest &amp; Hearth</strong> within a few hours.</p>' +
        '</div>';
      frm.style.animation = 'fadeIn 0.4s ease forwards';
    }, 300);
  }

  document.getElementById('resEmail') && document.getElementById('resEmail').addEventListener('blur', function () {
    if (this.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value)) showError(this, 'Please enter a valid email.');
    else clearError(this);
  });
})();


/* ============================================
   15. NEWSLETTER FORM
   ============================================ */
(function initNewsletter() {
  var form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var inp = document.getElementById('nlEmail');
    if (!inp || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) {
      if (inp) { inp.style.borderColor = '#C0392B'; inp.setAttribute('aria-invalid', 'true'); }
      return;
    }
    inp.style.borderColor = '';
    inp.removeAttribute('aria-invalid');
    form.innerHTML = '<p class="nl-success">🌱 You\'re subscribed! See you in your inbox.</p>';
  });
})();


/* ============================================
   16. MOBILE STICKY CTA — hide near reservation
   ============================================ */
(function initMobileCta() {
  var cta = document.getElementById('mobileCta');
  var res = document.getElementById('reservation');
  if (!cta || !res) return;
  new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      cta.style.opacity       = entry.isIntersecting ? '0' : '';
      cta.style.pointerEvents = entry.isIntersecting ? 'none' : '';
    });
  }, { threshold: 0.1 }).observe(res);
})();
