/* Elsewhere - a slow travel journal
   A tiny, dependency-free single-page site with:
   - a 2-second intro (replayable from the footer)
   - shared-element page transitions with the View Transitions API
   - an instant, animation-free path when reduced motion is requested
*/
(() => {
  'use strict';

  const HOME = 'home';
  const ORDER = ['kyoto', 'amalfi', 'lofoten'];
  const INTRO_MS = 2000;
  const MOTION_KEY = 'elsewhere-motion';

  const DESTINATIONS = {
    kyoto: {
      slug: 'kyoto',
      index: '01',
      name: 'Kyoto',
      country: 'Japan',
      meta: '01 / 03 - Japan',
      cardText: 'Temple mornings, moss gardens, and lantern lanes that ask you to walk slower.',
      cardAlt: 'Two women in kimono walking down a stone lane toward the Yasaka Pagoda in Kyoto.',
      heroAlt: 'A pagoda above Kyoto at dusk, with the city and hills fading into a soft evening sky.',
      detailAlt: 'Warm lantern light along a narrow stone alley at night.',
      subtitle: 'Temples & lantern lanes',
      tagline: 'A city that rewards the early start.',
      place: 'Kansai, Japan · 35.0116° N, 135.7681° E',
      story: [
        'Kyoto is best met before breakfast. At six, the stone lanes of Higashiyama are still wet with mist, the temple bells carry across the rooftops, and the only sound is your own footsteps on the hill.',
        'By midday the city fills. That is the moment to step sideways - into a moss-dark garden, a wooden tea house, a narrow shop that sells only one thing. Kyoto does not ask you to see everything. It asks you to notice what is in front of you.'
      ],
      detailTitle: 'The city is quietest before breakfast.',
      facts: [
        { label: 'Best time', value: 'Late March - May, November' },
        { label: 'Give it', value: 'Five slow days' },
        { label: 'Base', value: 'Higashiyama' }
      ],
      pull: '“Do less. Stay longer. Let the city set the pace.”',
      pullBy: 'Field note - Kyoto',
      next: 'amalfi'
    },
    amalfi: {
      slug: 'amalfi',
      index: '02',
      name: 'Amalfi',
      country: 'Italy',
      meta: '02 / 03 - Italy',
      cardText: 'Lemon groves, pastel houses stacked on the cliff, and long blue afternoons.',
      cardAlt: 'Pastel houses stacked on a green cliff above the blue sea in Amalfi.',
      heroAlt: 'Pastel houses on the cliffside above the beach and blue water of Positano on the Amalfi Coast.',
      detailAlt: 'The pastel cliffside houses of Positano above a deep blue bay dotted with boats.',
      subtitle: 'Lemon groves & sea air',
      tagline: 'A coastline that asks you to stay for lunch.',
      place: 'Campania, Italy · 40.6340° N, 14.6027° E',
      story: [
        'The Amalfi Coast is a place of vertical surprises. Villages cling to the cliffs in layers of ochre and rose, lemon trees grow on terraces that seem to defy gravity, and every bend in the road opens onto a sea so blue it looks painted on.',
        'The trick is not to rush between towns. Pick one. Learn the walk to the bakery, the swim spot below the church, the café where the waiter remembers your order by the second morning. The coast gives most to those who stop moving.'
      ],
      detailTitle: 'Lunch is not a break here. It is the plan.',
      facts: [
        { label: 'Best time', value: 'May - June, September' },
        { label: 'Give it', value: 'Four unhurried days' },
        { label: 'Base', value: 'Positano or Amalfi' }
      ],
      pull: '“The sea keeps time here. Nothing else needs to.”',
      pullBy: 'Field note - Amalfi Coast',
      next: 'lofoten'
    },
    lofoten: {
      slug: 'lofoten',
      index: '03',
      name: 'Lofoten',
      country: 'Norway',
      meta: '03 / 03 - Norway',
      cardText: 'Red cabins at the water’s edge, sharp peaks, and summer light that lingers.',
      cardAlt: 'Red wooden cabins on a rocky shore beneath a steep mountain in Lofoten, Norway.',
      heroAlt: 'Red rorbuer cabins on a rocky shore beneath steep mountains in Lofoten, Norway.',
      detailAlt: 'Red cabins along the harbour in Reine, Lofoten, below a steep mountain and a grey sky.',
      subtitle: 'Midnight light & sea cabins',
      tagline: 'An archipelago that keeps the light on.',
      place: 'Nordland, Norway · 68.2080° N, 13.6100° E',
      story: [
        'Lofoten rises from the Norwegian Sea like something imagined: granite peaks sharpened by ice, turquoise water in hidden coves, and red fishing cabins on stilts above the tide. In summer the sun barely sets. In winter the sky becomes a theatre.',
        'Distances look short on the map, but the road curls around fjords and through tunnels, and every view deserves a stop. Give yourself to the weather. Fog lifts, light shifts, and the islands show a different face every hour.'
      ],
      detailTitle: 'The weather writes the itinerary. Let it.',
      facts: [
        { label: 'Best time', value: 'June - August, February - March' },
        { label: 'Give it', value: 'One full week' },
        { label: 'Base', value: 'Reine or Henningsvær' }
      ],
      pull: '“Here, the weather writes the itinerary. Let it.”',
      pullBy: 'Field note - Lofoten',
      next: 'kyoto'
    }
  };

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const $ = (id) => document.getElementById(id);
  const intro = $('intro');
  const introCount = $('intro-count');
  const masthead = $('masthead');
  const main = $('main');
  const footer = document.querySelector('.site-footer');
  const skipLink = document.querySelector('.skip');
  const announcer = $('announcer');
  const replayBtn = $('replay-intro');
  const motionToggle = $('motion-toggle');

  let currentSlug = HOME;
  let introActive = false;
  let introTimer = null;
  let introCountTimers = [];
  let activeVT = null;
  let userReduce = readMotionPref();

  /* ---------------------------------------------------------------- */
  /* Small helpers                                                     */
  /* ---------------------------------------------------------------- */
  function readMotionPref() {
    try { return localStorage.getItem(MOTION_KEY) === 'reduce'; } catch { return false; }
  }
  function saveMotionPref(value) {
    try { localStorage.setItem(MOTION_KEY, value ? 'reduce' : 'full'); } catch { /* private mode */ }
  }
  function shouldReduceMotion() {
    return reduceQuery.matches || userReduce;
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  const arrowRight = () => '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function routeUrl(slug) {
    return slug === HOME ? '#/' : '#/' + slug;
  }
  function parseRoute() {
    const slug = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
    return DESTINATIONS[slug] ? slug : HOME;
  }

  /* ---------------------------------------------------------------- */
  /* Templates                                                         */
  /* ---------------------------------------------------------------- */
  function cardTemplate(d, { next = false } = {}) {
    const heading = next ? 'h3' : 'h2';
    // View-transition names are added only to the one card that takes part
    // in a trip. Other cards stay in the normal page snapshot.
    return `
      <li class="page-card${next ? ' page-card--next' : ''}" data-destination="${d.slug}">
        <a class="card__link" href="#/${d.slug}" data-link="destination" data-destination="${d.slug}" aria-label="${next ? `Next journey: ${esc(d.name)}, ${esc(d.country)}` : `Explore ${esc(d.name)}, ${esc(d.country)}`}">
          <figure class="card__media">
            <img src="assets/images/${d.slug}-card.jpg" alt="${esc(d.cardAlt)}" width="900" height="1200" loading="${next ? 'lazy' : 'eager'}" decoding="async"${next ? '' : ' fetchpriority="high"'}>
            <figcaption class="card__meta">${esc(d.meta)}</figcaption>
          </figure>
          <div class="card__body">
            <div>
              <${heading} class="card__title">${esc(d.name)}</${heading}>
              <p class="card__text">${esc(d.cardText)}</p>
            </div>
            <span class="card__go" aria-hidden="true">${next ? 'Continue' : 'Explore'} ${arrowRight()}</span>
          </div>
        </a>
      </li>`;
  }

  function homeTemplate() {
    return `
      <section class="home" aria-labelledby="home-title">
        <div class="home-hero wrap">
          <div>
            <p class="eyebrow"><span class="eyebrow__num">Issue 04</span> Slow travel</p>
            <h1 class="home-hero__title" id="home-title">Take the <em>long way</em> somewhere.</h1>
            <p class="home-hero__lede">Three places worth slowing down for - temple mornings in Kyoto, lemon groves on the Amalfi Coast, and midnight light in Lofoten.</p>
          </div>
          <p class="home-hero__now"><i aria-hidden="true"></i>Three journeys · one pace</p>
        </div>
        <ul class="cards wrap" role="list">
          ${ORDER.map((slug) => cardTemplate(DESTINATIONS[slug])).join('')}
        </ul>
      </section>`;
  }

  function destinationTemplate(slug) {
    const d = DESTINATIONS[slug];
    const next = DESTINATIONS[d.next];
    return `
      <article class="destination">
        <section class="page-hero wrap" data-vt="${slug}" aria-labelledby="page-title">
          <figure class="detail-hero__media">
            <img src="assets/images/${slug}-hero.jpg" alt="${esc(d.heroAlt)}" width="2000" height="1125" fetchpriority="high" decoding="async">
            <figcaption class="hero__meta">${esc(d.meta)}</figcaption>
          </figure>
          <div class="page-head">
            <h1 class="page-title" id="page-title">
              <span class="page-title__main">${esc(d.name)}</span>
              <em class="page-title__sub">${esc(d.subtitle)}</em>
            </h1>
            <div class="page-head__side">
              <p class="page-head__tagline">${esc(d.tagline)}</p>
              <p class="page-head__place">${esc(d.place)}</p>
            </div>
          </div>
        </section>

        <div class="wrap">
          <section class="page-story" aria-labelledby="story-label">
            <div class="page-story__label">
              <h2 class="eyebrow" id="story-label"><span class="eyebrow__num">01</span> The feeling</h2>
            </div>
            <div class="page-story__body">
              ${d.story.map((p) => `<p>${esc(p)}</p>`).join('')}
            </div>
          </section>

          <section class="detail" aria-labelledby="detail-heading">
            <figure class="detail__figure">
              <img src="assets/images/${slug}-detail.jpg" alt="${esc(d.detailAlt)}" width="1200" height="1000" loading="lazy" decoding="async">
            </figure>
            <div class="detail__aside">
              <div class="detail__text">
                <p class="eyebrow"><span class="eyebrow__num">02</span> A closer look</p>
                <h2 class="detail__title" id="detail-heading">${esc(d.detailTitle)}</h2>
              </div>
              <dl class="detail__list">
                ${d.facts.map((f) => `<div class="detail__row"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}
              </dl>
              <blockquote class="pull">
                <p>${esc(d.pull)}</p>
                <footer>${esc(d.pullBy)}</footer>
              </blockquote>
            </div>
          </section>

          <section class="next" aria-labelledby="next-title">
            <div class="next__head">
              <div>
                <p class="eyebrow"><span class="eyebrow__num">03</span> Keep going</p>
                <h2 id="next-title">Next journey</h2>
              </div>
              <p class="next__note">One more place, then back to the start.</p>
            </div>
            <ul class="cards" role="list">
              ${cardTemplate(next, { next: true })}
            </ul>
          </section>
        </div>
      </article>`;
  }

  /* ---------------------------------------------------------------- */
  /* Render + chrome                                                   */
  /* ---------------------------------------------------------------- */
  function renderPage(slug) {
    currentSlug = slug;
    main.innerHTML = slug === HOME ? homeTemplate() : destinationTemplate(slug);
    updateChrome(slug);
  }

  function updateChrome(slug) {
    document.body.dataset.slug = slug;
    document.body.dataset.page = slug === HOME ? 'home' : 'destination';
    document.title = slug === HOME
      ? 'Elsewhere - Three places worth the long way'
      : `${DESTINATIONS[slug].name}, ${DESTINATIONS[slug].country} - Elsewhere`;

    document.querySelectorAll('.masthead__nav a[data-nav]').forEach((link) => {
      if (link.dataset.nav === slug) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function updateHeaderScroll() {
    masthead.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  function announcePage(slug) {
    const message = slug === HOME
      ? 'All journeys page loaded.'
      : `${DESTINATIONS[slug].name}, ${DESTINATIONS[slug].country} page loaded.`;
    announcer.textContent = '';
    window.setTimeout(() => { announcer.textContent = message; }, 80);
  }

  function scrollHomeTop() {
    window.scrollTo({ top: 0, left: 0, behavior: shouldReduceMotion() ? 'auto' : 'smooth' });
  }

  /* ---------------------------------------------------------------- */
  /* Navigation + shared-element page transitions                      */
  /* ---------------------------------------------------------------- */
  function prepareOldNames(targetSlug, trigger, isPop) {
    // Leaving home: name only the card that starts the trip.
    if (currentSlug === HOME) {
      main.querySelectorAll('.page-card[data-vt]').forEach((card) => delete card.dataset.vt);
      if (targetSlug === HOME) return;
      const link = trigger && trigger.closest ? trigger.closest('a[data-link="destination"]') : null;
      let card = link ? link.closest('.page-card') : null;
      if (!card) card = main.querySelector(`.page-card[data-destination="${targetSlug}"]`);
      if (card) card.dataset.vt = targetSlug;
      return;
    }

    // Leaving a destination for home: the hero keeps its names. The home
    // card for this destination receives the same names in update().
    if (targetSlug === HOME) return;

    const nextSlug = DESTINATIONS[currentSlug].next;
    const nextCard = main.querySelector('.page-card--next');
    const hero = main.querySelector('.page-hero');
    const fromNextCard = !!(trigger && trigger.closest && trigger.closest('.page-card--next'));

    // A next-journey card is the shared element. The old hero stays out of
    // the transition so it fades away with the rest of the old page.
    if (fromNextCard || (isPop && targetSlug === nextSlug)) {
      if (hero) delete hero.dataset.vt;
      if (nextCard) nextCard.dataset.vt = targetSlug;
      return;
    }

    // Header links have no big card to start from. Reuse the current hero as
    // the shared element, so the two hero frames morph into each other.
    if (hero) hero.dataset.vt = targetSlug;
  }

  function navigateTo(targetSlug, { trigger = null, push = true, isPop = false } = {}) {
    if (targetSlug === currentSlug) {
      if (targetSlug === HOME) scrollHomeTop();
      return;
    }
    if (introActive) finishIntro({ skipped: true });

    const reduce = shouldReduceMotion();
    const canMorph = !reduce && typeof document.startViewTransition === 'function';
    const oldSlug = currentSlug;

    const update = () => {
      if (push) {
        try { history.pushState({ slug: targetSlug }, '', routeUrl(targetSlug)); } catch { /* ignore */ }
      }
      renderPage(targetSlug);

      // Returning home: give the destination's card the names the outgoing
      // hero used, so the hero shrinks back into that card.
      if (targetSlug === HOME && oldSlug !== HOME) {
        const card = main.querySelector(`.page-card[data-destination="${oldSlug}"]`);
        if (card) card.dataset.vt = oldSlug;
      }

      window.scrollTo(0, 0);
      updateHeaderScroll();
      main.focus({ preventScroll: true });
      announcePage(targetSlug);
    };

    if (!canMorph) {
      update();
      return;
    }

    prepareOldNames(targetSlug, trigger, isPop);

    try {
      const vt = document.startViewTransition(update);
      activeVT = vt;
      vt.finished.finally(() => {
        if (activeVT === vt) activeVT = null;
      }).catch(() => {});
    } catch {
      activeVT = null;
      if (currentSlug !== targetSlug) update();
    }
  }

  function handleLinkClick(event) {
    const link = event.target.closest('a[data-link]');
    if (!link) return;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (introActive) return;

    const type = link.dataset.link;
    if (type === 'home') {
      navigateTo(HOME, { trigger: link });
    } else if (type === 'destination' && DESTINATIONS[link.dataset.destination]) {
      navigateTo(link.dataset.destination, { trigger: link });
    }
  }

  /* ---------------------------------------------------------------- */
  /* Intro                                                             */
  /* ---------------------------------------------------------------- */
  function setInert(on) {
    [skipLink, masthead, main, footer].forEach((el) => {
      if (el) el.inert = on;
    });
  }

  function clearIntroTimers() {
    if (introTimer) clearTimeout(introTimer);
    introTimer = null;
    introCountTimers.forEach(clearTimeout);
    introCountTimers = [];
  }

  function startIntro({ replay = false } = {}) {
    if (shouldReduceMotion()) {
      intro.hidden = true;
      intro.classList.remove('is-playing');
      return;
    }

    clearIntroTimers();
    intro.classList.remove('is-playing');

    if (replay) {
      intro.hidden = true;
      void intro.offsetWidth;
    }
    intro.hidden = false;
    void intro.offsetWidth;

    introActive = true;
    intro.classList.add('is-playing');
    document.body.classList.add('intro-active');
    setInert(true);

    introCount.textContent = '02s';
    introCountTimers.push(window.setTimeout(() => { introCount.textContent = '01s'; }, 1000));
    introCountTimers.push(window.setTimeout(() => { introCount.textContent = '00s'; }, 1900));

    introTimer = window.setTimeout(() => finishIntro({ skipped: false }), INTRO_MS);
  }

  function finishIntro({ skipped = false } = {}) {
    if (!introActive) {
      intro.hidden = true;
      return;
    }
    introActive = false;
    clearIntroTimers();
    intro.hidden = true;
    intro.classList.remove('is-playing');
    document.body.classList.remove('intro-active');
    setInert(false);
    if (!skipped) announcer.textContent = '';
  }

  function replayIntro() {
    if (shouldReduceMotion()) return;
    window.scrollTo(0, 0);
    updateHeaderScroll();
    startIntro({ replay: true });
  }

  /* ---------------------------------------------------------------- */
  /* Motion preference                                                 */
  /* ---------------------------------------------------------------- */
  function syncMotionUI() {
    const reduce = shouldReduceMotion();
    document.documentElement.classList.toggle('reduce-motion', reduce);

    motionToggle.setAttribute('aria-checked', String(reduce));
    motionToggle.disabled = reduceQuery.matches;
    if (reduceQuery.matches) {
      motionToggle.title = 'Your device requests reduced motion.';
    } else {
      motionToggle.removeAttribute('title');
    }

    replayBtn.hidden = reduce;
  }

  function applyMotionState() {
    syncMotionUI();

    if (shouldReduceMotion()) {
      if (introActive) finishIntro({ skipped: true });
      if (activeVT) {
        try { activeVT.skipTransition(); } catch { /* already finished */ }
        activeVT = null;
      }
    }
  }

  /* ---------------------------------------------------------------- */
  /* Init                                                              */
  /* ---------------------------------------------------------------- */
  function preloadImages() {
    const urls = new Set();
    ORDER.forEach((slug) => {
      urls.add(`assets/images/${slug}-hero.jpg`);
      urls.add(`assets/images/${slug}-card.jpg`);
    });
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }

  function wireEvents() {
    document.addEventListener('click', handleLinkClick);

    window.addEventListener('popstate', () => {
      const target = parseRoute();
      if (target !== currentSlug) navigateTo(target, { trigger: null, push: false, isPop: true });
    });

    window.addEventListener('scroll', updateHeaderScroll, { passive: true });

    intro.addEventListener('click', () => {
      if (introActive) finishIntro({ skipped: true });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && introActive) finishIntro({ skipped: true });
    });

    replayBtn.addEventListener('click', replayIntro);

    motionToggle.addEventListener('click', () => {
      if (reduceQuery.matches) return;
      userReduce = !userReduce;
      saveMotionPref(userReduce);
      applyMotionState();
    });

    const handleSystemChange = () => applyMotionState();
    if (typeof reduceQuery.addEventListener === 'function') {
      reduceQuery.addEventListener('change', handleSystemChange);
    } else if (typeof reduceQuery.addListener === 'function') {
      reduceQuery.addListener(handleSystemChange);
    }
  }

  function init() {
    const initial = parseRoute();
    renderPage(initial);
    try { history.replaceState({ slug: initial }, '', routeUrl(initial)); } catch { /* ignore */ }

    wireEvents();
    syncMotionUI();
    updateHeaderScroll();
    preloadImages();

    if (shouldReduceMotion()) {
      intro.hidden = true;
      intro.classList.remove('is-playing');
    } else {
      startIntro();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
