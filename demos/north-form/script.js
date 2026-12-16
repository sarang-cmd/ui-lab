/* North Form - homepage interactions (vanilla JS, no dependencies) */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     Header: add a solid background after scrolling
     ------------------------------------------------------------------------ */
  const header = $('.site-header');
  const syncHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 14);
  };
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  const menuToggle = $('.menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const toggleLabel = $('.menu-toggle-label');
  const inertTargets = [$('#main'), $('.site-footer')].filter(Boolean);
  const isMenuOpen = () => !!menuToggle && menuToggle.getAttribute('aria-expanded') === 'true';

  function setMenu(open, returnFocus = true) {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.setAttribute('aria-expanded', String(open));
    if (toggleLabel) toggleLabel.textContent = open ? 'Close' : 'Menu';

    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.inert = !open;

    document.body.classList.toggle('menu-open', open);
    inertTargets.forEach((el) => { el.inert = open; });

    if (open) {
      window.setTimeout(() => {
        const firstLink = mobileMenu.querySelector('a');
        if (firstLink) firstLink.focus();
      }, 60);
    } else if (returnFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && mobileMenu) {
    mobileMenu.inert = true;
    menuToggle.addEventListener('click', () => setMenu(!isMenuOpen()));
    $$('a', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => setMenu(false, false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isMenuOpen()) setMenu(false);
    });

    const desktopQuery = window.matchMedia('(min-width: 901px)');
    const closeOnDesktop = (event) => {
      if (event.matches && isMenuOpen()) setMenu(false, false);
    };
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', closeOnDesktop);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(closeOnDesktop);
    }
  }

  /* ------------------------------------------------------------------------
     Reveal sections and cards as they scroll into view
     ------------------------------------------------------------------------ */
  const revealElements = $$('[data-reveal]');

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Desktop navigation: highlight the section in view
     ------------------------------------------------------------------------ */
  const navLinks = $$('.nav-links a');
  const spyTargets = navLinks
    .map((link) => $(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && spyTargets.length) {
    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === '#' + id;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    spyTargets.forEach((target) => spyObserver.observe(target));

    // The hero and contact sections have no nav links: clear the highlight
    // when either one is the section in view.
    [$('#hero'), $('#contact')].filter(Boolean).forEach((target) => spyObserver.observe(target));
  }

  /* ------------------------------------------------------------------------
     Testimonial switcher (tabs + previous / next buttons)
     ------------------------------------------------------------------------ */
  const quoteRoot = $('[data-quote-root]');

  if (quoteRoot) {
    const slides = $$('[data-slide]', quoteRoot);
    const tabs = $$('[data-tab]', quoteRoot);
    const currentLabel = $('[data-quote-current]', quoteRoot);
    const totalLabel = $('[data-quote-total]', quoteRoot);
    const statusLabel = $('[data-quote-status]', quoteRoot);
    const prevButton = $('[data-quote-prev]', quoteRoot);
    const nextButton = $('[data-quote-next]', quoteRoot);
    let index = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));

    if (totalLabel) totalLabel.textContent = String(slides.length).padStart(2, '0');

    function selectQuote(nextIndex, moveFocus = false) {
      index = (nextIndex + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        slide.tabIndex = active ? 0 : -1;
      });

      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });

      if (currentLabel) currentLabel.textContent = String(index + 1).padStart(2, '0');
      if (statusLabel) statusLabel.textContent = `Testimonial ${index + 1} of ${slides.length}`;
      if (moveFocus && tabs[index]) tabs[index].focus();
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => selectQuote(i));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = index + 1;
        else if (event.key === 'ArrowLeft') nextIndex = index - 1;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          selectQuote(nextIndex, true);
        }
      });
    });

    if (prevButton) prevButton.addEventListener('click', () => selectQuote(index - 1));
    if (nextButton) nextButton.addEventListener('click', () => selectQuote(index + 1));

    selectQuote(index);
  }

  /* ------------------------------------------------------------------------
     Copy the studio email address
     ------------------------------------------------------------------------ */
  const copyButton = $('[data-copy-email]');

  if (copyButton) {
    const email = copyButton.getAttribute('data-email') || '';
    const label = $('[data-copy-label]', copyButton);
    const status = $('[data-copy-status]');
    const originalLabel = label ? label.textContent : 'Copy email';
    let resetTimer = null;

    function fallbackCopy(text) {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.top = '0';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch (error) {
        copied = false;
      }
      field.remove();
      return copied;
    }

    function showCopyResult(copied) {
      if (!copied) {
        if (status) status.textContent = 'Could not copy the email address. Please select it instead.';
        return;
      }

      copyButton.classList.add('is-copied');
      if (label) label.textContent = 'Email copied';
      if (status) status.textContent = email + ' copied to clipboard.';

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyButton.classList.remove('is-copied');
        if (label) label.textContent = originalLabel;
        if (status) status.textContent = '';
      }, 2600);
    }

    copyButton.addEventListener('click', async () => {
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (error) {
          copied = false;
        }
      }

      if (!copied) copied = fallbackCopy(email);
      showCopyResult(copied);
    });
  }

  /* ------------------------------------------------------------------------
     Footer: live Lisbon time and current year
     ------------------------------------------------------------------------ */
  const timeLabel = $('[data-local-time]');

  if (timeLabel) {
    let formatter = null;
    try {
      formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Lisbon',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (error) {
      formatter = null;
    }

    const paintTime = () => {
      if (!formatter) {
        timeLabel.textContent = '-';
        return;
      }
      try {
        timeLabel.textContent = formatter.format(new Date());
      } catch (error) {
        timeLabel.textContent = '-';
      }
    };

    paintTime();
    window.setInterval(paintTime, 30000);
  }

  const year = String(new Date().getFullYear());
  $$('[data-year]').forEach((el) => { el.textContent = year; });
})();
