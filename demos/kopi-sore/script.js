(() => {
  'use strict';

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const setText = (element, text) => {
    if (element && element.textContent !== text) element.textContent = text;
  };

  /* ------------------------------------------------------------------
     Header, mobile menu & scroll spy
     ------------------------------------------------------------------ */

  const header = $('#siteHeader');
  const navToggle = $('#navToggle');
  const mobileMenu = $('#mobileMenu');

  const updateHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const setMenu = (open) => {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    if (header) header.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
  };

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      setMenu(!mobileMenu.classList.contains('is-open'));
    });

    $$('a', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenu(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980 && mobileMenu.classList.contains('is-open')) setMenu(false);
    });
  }

  const navLinks = $$('[data-nav-link]');
  const navSections = navLinks
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const isActive = id !== null && link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window && navSections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    navSections.forEach((section) => spyObserver.observe(section));

    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY < window.innerHeight * 0.35) setActiveNav(null);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------ */

  const revealItems = $$('.reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------
     Menu highlights - category filters
     ------------------------------------------------------------------ */

  const filterButtons = $$('.filter');
  const menuItems = $$('.menu-item');
  const menuCount = $('#menuCount');

  const applyFilter = (filter) => {
    let shown = 0;

    menuItems.forEach((item) => {
      const isVisible = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('is-hidden', !isVisible);

      if (!isVisible) return;

      shown += 1;
      item.classList.add('is-visible');

      if (!prefersReducedMotion.matches && typeof item.animate === 'function') {
        item.animate(
          [
            { opacity: 0, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 380, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)' }
        );
      }
    });

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    setText(menuCount, `Showing ${shown} of ${menuItems.length}`);
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter || 'all'));
  });

  /* ------------------------------------------------------------------
     Jakarta opening hours, live clock & next roast day
     ------------------------------------------------------------------ */

  const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DAY_LOOKUP = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const ROAST_DAYS = [2, 5]; // Tuesday & Friday
  const ROAST_END = 16 * 60; // 16:00 WIB

  const SCHEDULE = [
    { days: [1, 2, 3, 4], open: 7 * 60 + 30, close: 22 * 60 },
    { days: [5, 6], open: 7 * 60 + 30, close: 23 * 60 + 30 },
    { days: [0], open: 8 * 60, close: 22 * 60 },
  ];

  const formatMinutes = (total) => {
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  };

  const getJakartaNow = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      weekday: 'short',
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date());

    const values = {};
    parts.forEach((part) => {
      values[part.type] = part.value;
    });

    const hour = Number(values.hour) % 24;
    const minute = Number(values.minute);

    return {
      day: DAY_LOOKUP[values.weekday],
      date: Number(values.day),
      month: Number(values.month),
      year: Number(values.year),
      hour,
      minute,
      minutes: hour * 60 + minute,
    };
  };

  const scheduleFor = (day) => SCHEDULE.find((entry) => entry.days.includes(day));

  const getOpenState = (now) => {
    const today = scheduleFor(now.day);

    if (today && now.minutes >= today.open && now.minutes < today.close) {
      const text = `Open now · until ${formatMinutes(today.close)}`;
      return { open: true, shortText: text, text };
    }

    if (today && now.minutes < today.open) {
      return {
        open: false,
        shortText: 'Closed now',
        text: `Closed · opens today at ${formatMinutes(today.open)}`,
      };
    }

    for (let offset = 1; offset <= 7; offset += 1) {
      const nextDay = (now.day + offset) % 7;
      const next = scheduleFor(nextDay);
      if (next) {
        const when = offset === 1 ? 'tomorrow' : DAY_NAMES[nextDay];
        return {
          open: false,
          shortText: 'Closed now',
          text: `Closed · opens ${when} at ${formatMinutes(next.open)}`,
        };
      }
    }

    return { open: false, shortText: 'Closed now', text: 'Closed today' };
  };

  const getNextRoastLabel = (now) => {
    for (let offset = 0; offset <= 7; offset += 1) {
      const day = (now.day + offset) % 7;
      if (!ROAST_DAYS.includes(day)) continue;
      if (offset === 0 && now.minutes >= ROAST_END) continue;

      if (offset === 0) return 'Today';

      const candidate = new Date(Date.UTC(now.year, now.month - 1, now.date + offset, 12));
      return `${DAY_NAMES[day]}, ${candidate.getUTCDate()} ${MONTH_SHORT[candidate.getUTCMonth()]}`;
    }
    return 'Tuesday';
  };

  const heroStatus = $('#heroStatus');
  const heroStatusText = $('#heroStatusText');
  const hoursStatus = $('#hoursStatus');
  const hoursStatusText = $('#hoursStatusText');
  const hoursRows = $$('#hoursList li');
  const nextRoast = $('#nextRoast');
  const jakartaClock = $('#jakartaClock');
  const year = $('#year');

  const updateTimeBasedContent = () => {
    const now = getJakartaNow();
    const state = getOpenState(now);

    if (heroStatus) {
      heroStatus.classList.toggle('is-open', state.open);
      heroStatus.classList.toggle('is-closed', !state.open);
    }
    setText(heroStatusText, state.text);

    if (hoursStatus) {
      hoursStatus.classList.toggle('is-open', state.open);
      hoursStatus.classList.toggle('is-closed', !state.open);
    }
    setText(hoursStatusText, state.shortText);

    hoursRows.forEach((row) => {
      const days = (row.dataset.days || '').split(',').map(Number);
      const isToday = days.includes(now.day);
      row.classList.toggle('is-today', isToday);
      const flag = $('.today-flag', row);
      if (flag) flag.hidden = !isToday;
    });

    setText(nextRoast, getNextRoastLabel(now));
    setText(jakartaClock, `${formatMinutes(now.minutes)} WIB`);
    setText(year, String(now.year));
  };

  updateTimeBasedContent();
  window.setInterval(updateTimeBasedContent, 30000);
})();
