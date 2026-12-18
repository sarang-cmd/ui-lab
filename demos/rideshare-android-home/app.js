(() => {
  'use strict';

  /* ───────────── Constants & data ───────────── */

  const SCREEN_W = 412;
  const SCREEN_H = 915;
  // The sheet is 823 px tall and sits at y = 92 when expanded (see styles.css).
  // Translating it 478 px down puts its top at y = 570 in the collapsed state.
  const COLLAPSED_LOCAL_Y = 478;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const PLACES = {
    home: {
      name: 'Home',
      inputLabel: 'Home - 42 Alder Lane',
      keywords: 'home 42 alder lane house',
      icon: 'home',
      x: 296,
      y: 152,
    },
    work: {
      name: 'Work',
      inputLabel: 'Work - 88 Market St',
      keywords: 'work 88 market st office',
      icon: 'work',
      x: 52,
      y: 286,
    },
    gym: {
      name: 'Gym',
      inputLabel: 'Gym - Mint Studio',
      keywords: 'gym mint studio fitness 16th',
      icon: 'fitness_center',
      x: 214,
      y: 103,
    },
  };

  const PICKUPS = {
    valencia: {
      name: '24th & Valencia',
      sub: 'Outside Ritual Coffee',
      walk: '2 min walk',
      dialogIcon: 'local_cafe',
      x: 178,
      y: 366,
      car: { x: 112, y: 292 },
      eta: '2 min',
    },
    dolores: {
      name: '24th & Dolores',
      sub: 'By the flower stand',
      walk: '1 min walk',
      dialogIcon: 'local_florist',
      x: 142,
      y: 365,
      car: { x: 137, y: 326 },
      eta: '3 min',
    },
    guerrero: {
      name: '24th & Guerrero',
      sub: 'Alder Market corner',
      walk: '5 min walk',
      dialogIcon: 'storefront',
      x: 291,
      y: 378,
      car: { x: 297, y: 330 },
      eta: '1 min',
    },
  };
  const PICKUP_ORDER = ['valencia', 'dolores', 'guerrero'];

  const WALK_POINTS = {
    valencia: [[128, 392], [141, 384], [157, 376], [178, 366]],
    dolores: [[128, 392], [131, 383], [136, 372], [142, 365]],
    guerrero: [[128, 392], [144, 380], [172, 371], [218, 374], [258, 380], [291, 378]],
  };

  const DRIVER_POINTS = {
    valencia: [[112, 292], [146, 288], [182, 290], [200, 302], [204, 324], [194, 346], [178, 366]],
    dolores: [[137, 326], [136, 342], [139, 355], [142, 365]],
    guerrero: [[297, 330], [295, 346], [292, 362], [291, 378]],
  };

  const ROUTE_POINTS = {
    home: {
      valencia: [[178, 366], [218, 371], [258, 377], [291, 378], [295, 350], [293, 312], [296, 270], [292, 216], [289, 180], [292, 160], [296, 152]],
      dolores: [[142, 365], [178, 366], [218, 371], [258, 377], [291, 378], [295, 350], [293, 312], [296, 270], [292, 216], [289, 180], [292, 160], [296, 152]],
      guerrero: [[291, 378], [293, 354], [296, 326], [294, 288], [294, 252], [292, 216], [289, 180], [292, 160], [296, 152]],
    },
    work: {
      valencia: [[178, 366], [144, 363], [106, 368], [74, 373], [56, 371], [51, 354], [50, 332], [53, 310], [52, 286]],
      dolores: [[142, 365], [118, 366], [94, 370], [72, 374], [55, 371], [51, 354], [50, 332], [53, 310], [52, 286]],
      guerrero: [[291, 378], [252, 377], [214, 372], [178, 366], [144, 363], [106, 368], [74, 373], [56, 371], [51, 354], [50, 332], [53, 310], [52, 286]],
    },
    gym: {
      valencia: [[178, 366], [186, 340], [196, 312], [206, 280], [216, 246], [224, 206], [229, 170], [232, 138], [231, 116], [220, 107], [214, 103]],
      dolores: [[142, 365], [164, 366], [180, 352], [196, 322], [204, 288], [215, 246], [224, 206], [229, 170], [232, 138], [231, 116], [220, 107], [214, 103]],
      guerrero: [[291, 378], [256, 378], [222, 373], [188, 366], [192, 342], [202, 308], [212, 270], [221, 232], [228, 192], [231, 162], [233, 132], [228, 112], [214, 103]],
    },
  };

  const RIDES = {
    go: { name: 'Glide Go', price: '$12.80', eta: '4 min' },
    comfort: { name: 'Glide Comfort', price: '$18.40', eta: '3 min' },
    green: { name: 'Glide Green', price: '$15.60', eta: '5 min' },
  };
  const RIDE_ORDER = ['go', 'comfort', 'green'];

  /* ───────────── DOM references ───────────── */

  const $ = (id) => document.getElementById(id);

  const screenEl = $('screen');
  const mapViewport = $('mapViewport');
  const mapCanvas = $('mapCanvas');
  const routeCase = $('routeCase');
  const routeLine = $('routeLine');
  const walkPath = $('walkPath');
  const driverPath = $('driverPath');
  const driverCar = $('driverCar');
  const driverEta = $('driverEta');
  const pickupPin = $('pickupPin');
  const destPin = $('destPin');
  const destPinIcon = $('destPinIcon');

  const pickupCard = $('pickupCard');
  const pickupEyebrow = $('pickupEyebrow');
  const pickupTitle = $('pickupTitle');
  const pickupSub = $('pickupSub');
  const pickupEdit = $('pickupEdit');

  const locateBtn = $('locateBtn');
  const layersBtn = $('layersBtn');
  const profileBtn = $('profileBtn');
  const bellBtn = $('bellBtn');

  const sheet = $('sheet');
  const sheetGrab = $('sheetGrab');
  const dragHandle = $('dragHandle');
  const collapseBtn = $('collapseBtn');
  const sheetBody = $('sheetBody');
  const sheetExtras = $('sheetExtras');
  const sheetFooter = $('sheetFooter');

  const destinationInput = $('destinationInput');
  const clearInput = $('clearInput');
  const savedHint = $('savedHint');
  const placesGrid = $('placesGrid');
  const placesEmpty = $('placesEmpty');
  const placeCards = Array.from(document.querySelectorAll('.place-card'));

  const rideOptions = Array.from(document.querySelectorAll('.ride-option'));
  const ctaBtn = $('ctaBtn');
  const ctaLabel = $('ctaLabel');
  const ctaPrice = $('ctaPrice');

  const pickupLayer = $('pickupLayer');
  const pickupScrim = $('pickupScrim');
  const pickupOptionsEl = $('pickupOptions');
  const pickupCancel = $('pickupCancel');
  const pickupSave = $('pickupSave');

  const snackbar = $('snackbar');
  const liveRegion = $('liveRegion');

  /* ───────────── State ───────────── */

  const state = {
    placeId: null,
    pickupId: 'valencia',
    rideId: 'go',
    localY: COLLAPSED_LOCAL_Y,
    expanded: false,
    labelsVisible: true,
    isDragging: false,
    animating: false,
    releaseVelocity: 0,
  };

  let animFrame = null;
  let snackTimer = null;
  let dialogOpen = false;
  let tempPickup = 'valencia';
  let lastDialogFocus = null;
  let dialogCloseTimer = null;
  let nudgeTimer = null;

  /* ───────────── Helpers ───────────── */

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function smoothPath(points) {
    if (!points || points.length < 2) return '';
    let d = `M ${points[0][0]} ${points[0][1]}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i - 1] || points[i];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0]} ${p2[1]}`;
    }
    return d;
  }

  function normalize(text) {
    return (text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function announce(message) {
    liveRegion.textContent = '';
    window.setTimeout(() => {
      liveRegion.textContent = message;
    }, 30);
  }

  function fitDevice() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const compact = vw <= 480;
    document.body.classList.toggle('compact', compact);
    const margin = compact ? 0 : 24;
    const availW = Math.max(160, vw - margin * 2);
    const availH = Math.max(240, vh - margin * 2);
    const scale = Math.min(1, availW / SCREEN_W, availH / SCREEN_H);
    document.documentElement.style.setProperty('--fit', scale.toFixed(4));
    window.__phoneScale = scale;
  }

  /* ───────────── Snackbar ───────────── */

  function isRaisedContext() {
    return state.localY < COLLAPSED_LOCAL_Y * 0.5;
  }

  function showSnackbar(message, duration = 2600) {
    window.clearTimeout(snackTimer);
    snackbar.textContent = message;
    snackbar.classList.toggle('is-raised', isRaisedContext());
    // Force a reflow if the snackbar was already visible so the transition replays cleanly.
    snackbar.classList.add('is-visible');
    snackTimer = window.setTimeout(() => {
      snackbar.classList.remove('is-visible');
    }, duration);
  }

  /* ───────────── Map rendering ───────────── */

  function updateMapA11y() {
    const pk = PICKUPS[state.pickupId];
    if (state.placeId) {
      mapViewport.setAttribute('aria-label', `Map of the Mission District showing a route from ${pk.name} to ${PLACES[state.placeId].name}`);
    } else {
      mapViewport.setAttribute('aria-label', `Map of the Mission District with pickup at ${pk.name} and a driver ${pk.eta} away`);
    }
  }

  function redrawRoute() {
    if (!state.placeId) return;
    const d = smoothPath(ROUTE_POINTS[state.placeId][state.pickupId]);
    const place = PLACES[state.placeId];
    const wasActive = mapCanvas.classList.contains('has-trip');

    routeLine.style.transition = 'none';
    routeCase.style.transition = 'none';

    if (wasActive) routeLine.style.strokeDashoffset = '1';

    routeLine.setAttribute('d', d);
    routeCase.setAttribute('d', d);
    destPin.style.left = `${place.x}px`;
    destPin.style.top = `${place.y}px`;
    destPinIcon.textContent = place.icon;

    // Flush styles so the new path draws in cleanly from its start.
    void routeLine.getBoundingClientRect();
    routeLine.style.transition = '';
    routeCase.style.transition = '';
    routeLine.style.strokeDashoffset = '';

    if (!wasActive) mapCanvas.classList.add('has-trip');
  }

  function hideRoute() {
    mapCanvas.classList.remove('has-trip');
    void routeLine.getBoundingClientRect();
  }

  function renderPickup() {
    const pk = PICKUPS[state.pickupId];

    pickupEyebrow.textContent = `Pickup · ${pk.walk}`;
    pickupTitle.textContent = pk.name;
    pickupSub.textContent = pk.sub;

    pickupPin.style.left = `${pk.x}px`;
    pickupPin.style.top = `${pk.y}px`;

    driverCar.style.left = `${pk.car.x}px`;
    driverCar.style.top = `${pk.car.y}px`;
    driverEta.textContent = pk.eta;

    walkPath.setAttribute('d', smoothPath(WALK_POINTS[state.pickupId]));
    driverPath.setAttribute('d', smoothPath(DRIVER_POINTS[state.pickupId]));

    if (state.placeId) redrawRoute();
    updateMapA11y();
  }

  function setMapNudge() {
    window.clearTimeout(nudgeTimer);
    mapViewport.classList.remove('is-nudging');
    void mapViewport.offsetWidth;
    mapViewport.classList.add('is-nudging');
    nudgeTimer = window.setTimeout(() => mapViewport.classList.remove('is-nudging'), 780);
  }

  /* ───────────── Destination / saved places ───────────── */

  function visiblePlaceCards() {
    return placeCards.filter((card) => !card.hidden);
  }

  function syncPlaceCards() {
    placeCards.forEach((card) => {
      const selected = card.dataset.place === state.placeId;
      card.classList.toggle('is-selected', selected);
      card.setAttribute('aria-pressed', String(selected));
    });
  }

  function filterPlaces(rawQuery) {
    const q = normalize(rawQuery);
    let visible = 0;

    placeCards.forEach((card) => {
      const place = PLACES[card.dataset.place];
      const match = !q || normalize(`${place.name} ${place.inputLabel} ${place.keywords}`).includes(q);
      card.hidden = !match;
      if (match) visible += 1;
    });

    if (visible === 0) {
      placesEmpty.textContent = `No saved place matches “${rawQuery.trim()}”. Try Home, Work, or Gym.`;
      placesEmpty.hidden = false;
    } else {
      placesEmpty.hidden = true;
    }

    savedHint.textContent = q ? 'Filtering saved places' : 'Tap to set destination';
    return visible;
  }

  function selectPlace(placeId, options = {}) {
    const { expand = false } = options;
    const place = placeId ? PLACES[placeId] : null;

    state.placeId = place ? placeId : null;

    // Reset the grid filter so all three saved places stay available.
    placeCards.forEach((card) => { card.hidden = false; });
    placesEmpty.hidden = true;
    savedHint.textContent = 'Tap to set destination';

    if (place) {
      destinationInput.value = place.inputLabel;
      clearInput.hidden = false;
      syncPlaceCards();
      redrawRoute();
      updateCTA();
      announce(`Destination set to ${place.name}. ${state.rideId ? RIDES[state.rideId].name : ''} selected.`);
      if (expand && !state.expanded) expandSheet();
    } else {
      destinationInput.value = '';
      clearInput.hidden = true;
      syncPlaceCards();
      hideRoute();
      updateCTA();
    }

    updateMapA11y();
  }

  function clearDestination({ keepInputFocus = true } = {}) {
    destinationInput.value = '';
    clearInput.hidden = true;
    selectPlace(null);
    if (keepInputFocus) destinationInput.focus({ preventScroll: true });
  }

  placeCards.forEach((card) => {
    card.addEventListener('click', () => {
      selectPlace(card.dataset.place, { expand: true });
    });
  });

  destinationInput.addEventListener('focus', () => {
    if (!state.expanded && !dialogOpen) expandSheet();
  });

  destinationInput.addEventListener('input', () => {
    const value = destinationInput.value;
    clearInput.hidden = value.length === 0;

    if (state.placeId) {
      state.placeId = null;
      syncPlaceCards();
      hideRoute();
      updateCTA();
      updateMapA11y();
    }

    filterPlaces(value);
  });

  destinationInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!destinationInput.value.trim()) return;
      const first = visiblePlaceCards()[0];
      if (first) {
        selectPlace(first.dataset.place, { expand: true });
      } else {
        announce('No saved place matches your search.');
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (destinationInput.value) {
        clearDestination();
      } else {
        destinationInput.blur();
        collapseSheet({ restoreFocus: true });
      }
    }
  });

  clearInput.addEventListener('click', () => {
    clearDestination();
  });

  /* ───────────── Ride options / CTA ───────────── */

  function updateCTA() {
    const ride = RIDES[state.rideId];
    const place = PLACES[state.placeId];

    ctaPrice.textContent = ride.price;

    if (place) {
      ctaBtn.disabled = false;
      ctaLabel.textContent = `Request ${ride.name}`;
      ctaBtn.setAttribute('aria-label', `Request ${ride.name} to ${place.name} for ${ride.price}`);
    } else {
      ctaBtn.disabled = true;
      ctaLabel.textContent = 'Choose a destination';
      ctaBtn.setAttribute('aria-label', 'Choose a destination');
    }
  }

  function selectRide(rideId, options = {}) {
    const { focus = false, announceChange = false } = options;
    if (!RIDES[rideId]) return;
    state.rideId = rideId;

    rideOptions.forEach((btn) => {
      const selected = btn.dataset.ride === rideId;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-checked', String(selected));
      btn.tabIndex = selected ? 0 : -1;
      if (selected && focus) btn.focus({ preventScroll: true });
    });

    updateCTA();
    if (announceChange) {
      const ride = RIDES[rideId];
      announce(`${ride.name} selected, ${ride.price}.`);
    }
  }

  rideOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectRide(btn.dataset.ride, { announceChange: true });
    });

    btn.addEventListener('keydown', (e) => {
      const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      const current = RIDE_ORDER.indexOf(state.rideId);
      const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
      const next = RIDE_ORDER[(current + dir + RIDE_ORDER.length) % RIDE_ORDER.length];
      selectRide(next, { focus: true, announceChange: true });
    });
  });

  ctaBtn.addEventListener('click', () => {
    if (ctaBtn.disabled || !state.placeId) return;
    const ride = RIDES[state.rideId];
    const place = PLACES[state.placeId];
    showSnackbar(`${ride.name} requested to ${place.name} · arriving in ${ride.eta}`, 2800);
    announce(`${ride.name} requested to ${place.name}. Arriving in ${ride.eta}.`);
  });

  /* ───────────── Bottom sheet: drag & snap ───────────── */

  function applyLocalY(y) {
    state.localY = y;
    const p = clamp(1 - y / COLLAPSED_LOCAL_Y, 0, 1);
    sheet.style.transform = `translate3d(0, ${y}px, 0)`;
    screenEl.style.setProperty('--p', p.toFixed(4));
    collapseBtn.classList.toggle('is-visible', p > 0.52);
    if (snackbar.classList.contains('is-visible')) {
      snackbar.classList.toggle('is-raised', p > 0.5);
    }
  }

  function finishSheet(target) {
    const expanded = target < 1;
    state.expanded = expanded;
    state.animating = false;
    state.releaseVelocity = 0;

    applyLocalY(target);

    dragHandle.setAttribute('aria-expanded', String(expanded));
    dragHandle.setAttribute('aria-label', expanded ? 'Collapse ride options' : 'Expand ride options');
    collapseBtn.tabIndex = expanded ? 0 : -1;
    collapseBtn.setAttribute('aria-hidden', String(!expanded));
    collapseBtn.classList.toggle('is-visible', expanded);
    sheetBody.style.overflowY = expanded ? 'auto' : 'hidden';
    sheetExtras.inert = !expanded;
    sheetFooter.inert = !expanded;
    screenEl.classList.toggle('is-expanded', expanded);

    if (!expanded) {
      sheetBody.scrollTop = 0;
      // Never leave keyboard focus on a control that just became hidden or inert.
      const active = document.activeElement;
      if (
        active === collapseBtn ||
        active === destinationInput ||
        (active && (sheetExtras.contains(active) || sheetFooter.contains(active)))
      ) {
        dragHandle.focus({ preventScroll: true });
      }
    }
  }

  function settleSheet(target, releaseVelocity = 0) {
    window.cancelAnimationFrame(animFrame);

    const from = state.localY;
    const distance = target - from;

    // Make offscreen / hidden controls unreachable while the sheet is moving.
    sheetBody.style.overflowY = 'hidden';
    sheetExtras.inert = true;
    sheetFooter.inert = true;
    collapseBtn.tabIndex = -1;

    if (target === COLLAPSED_LOCAL_Y) sheetBody.scrollTop = 0;

    if (reduceMotion.matches || Math.abs(distance) < 0.5) {
      finishSheet(target);
      return;
    }

    state.animating = true;
    const start = performance.now();
    const speedBoost = Math.min(Math.abs(releaseVelocity) * 42, 110);
    const duration = clamp(250 + Math.abs(distance) * 0.46 - speedBoost, 200, 520);

    const step = (now) => {
      const t = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      applyLocalY(from + distance * eased);
      if (t < 1) {
        animFrame = window.requestAnimationFrame(step);
      } else {
        finishSheet(target);
      }
    };

    animFrame = window.requestAnimationFrame(step);
  }

  function expandSheet() {
    if (state.localY === 0 && !state.animating && state.expanded) return;
    settleSheet(0);
  }

  function collapseSheet(options = {}) {
    const { restoreFocus = false } = options;
    if (state.localY === COLLAPSED_LOCAL_Y && !state.animating && !state.expanded) return;
    if (document.activeElement === destinationInput) destinationInput.blur();
    settleSheet(COLLAPSED_LOCAL_Y, 0);
    if (restoreFocus) {
      window.setTimeout(() => dragHandle.focus({ preventScroll: true }), reduceMotion.matches ? 0 : 460);
    }
  }

  function toggleSheet() {
    if (state.expanded) collapseSheet({ restoreFocus: true });
    else expandSheet();
  }

  // Pointer drag
  const drag = {
    pointerId: null,
    startClientY: 0,
    startLocalY: 0,
    lastClientY: 0,
    lastTime: 0,
    scale: 1,
    moved: false,
    velocity: 0,
    wasExpanded: false,
  };

  function onDragStart(e) {
    if (state.isDragging) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest && e.target.closest('#collapseBtn')) return;

    // Stop any running snap animation at its current visual position.
    window.cancelAnimationFrame(animFrame);
    state.animating = false;

    const rect = screenEl.getBoundingClientRect();
    const scale = rect.width / SCREEN_W || 1;

    state.isDragging = true;
    drag.pointerId = e.pointerId;
    drag.startClientY = e.clientY;
    drag.startLocalY = state.localY;
    drag.lastClientY = e.clientY;
    drag.lastTime = performance.now();
    drag.scale = scale;
    drag.moved = false;
    drag.velocity = 0;
    drag.wasExpanded = state.expanded;

    sheetBody.style.overflowY = 'hidden';
    sheetExtras.inert = true;
    sheetFooter.inert = true;
    screenEl.classList.add('is-dragging');

    try {
      sheetGrab.setPointerCapture(e.pointerId);
    } catch (err) {
      /* pointer capture can fail if the pointer is already gone */
    }

    e.preventDefault();
  }

  function onDragMove(e) {
    if (!state.isDragging || e.pointerId !== drag.pointerId) return;

    const dy = (e.clientY - drag.startClientY) / drag.scale;
    if (!drag.moved && Math.abs(dy) > 3) drag.moved = true;

    let next = drag.startLocalY + dy;

    // Mild rubber-band resistance beyond the two snap points.
    if (next < 0) next *= 0.22;
    if (next > COLLAPSED_LOCAL_Y) next = COLLAPSED_LOCAL_Y + (next - COLLAPSED_LOCAL_Y) * 0.2;

    const now = performance.now();
    const dt = now - drag.lastTime;
    if (dt > 0) {
      const instant = (e.clientY - drag.lastClientY) / drag.scale / dt;
      drag.velocity = drag.velocity * 0.6 + instant * 0.4;
    }
    drag.lastClientY = e.clientY;
    drag.lastTime = now;

    applyLocalY(clamp(next, -16, COLLAPSED_LOCAL_Y + 18));
  }

  function endDrag(e, cancelled = false) {
    if (!state.isDragging || (e.pointerId !== undefined && e.pointerId !== drag.pointerId)) return;

    state.isDragging = false;
    screenEl.classList.remove('is-dragging');

    try {
      sheetGrab.releasePointerCapture(drag.pointerId);
    } catch (err) {
      /* noop */
    }

    const wasMoved = drag.moved;
    drag.pointerId = null;

    if (!wasMoved && !cancelled) {
      // A tap or click on the header / handle toggles between the two heights.
      toggleSheet();
      return;
    }

    const v = cancelled ? 0 : drag.velocity;
    const max = COLLAPSED_LOCAL_Y;
    let target;

    if (v < -0.42) target = 0;
    else if (v > 0.42) target = max;
    else target = state.localY < max / 2 ? 0 : max;

    settleSheet(target, v);
  }

  sheetGrab.addEventListener('pointerdown', onDragStart);
  sheetGrab.addEventListener('pointermove', onDragMove);
  sheetGrab.addEventListener('pointerup', (e) => endDrag(e, false));
  sheetGrab.addEventListener('pointercancel', (e) => endDrag(e, true));
  sheetGrab.addEventListener('lostpointercapture', (e) => {
    // If capture is lost unexpectedly, settle instead of staying mid-air.
    if (state.isDragging && e.pointerId === drag.pointerId) endDrag(e, true);
  });

  // Keyboard + click support for the handle and collapse button.
  dragHandle.addEventListener('click', (e) => {
    // Pointer clicks are already handled in endDrag; detail === 0 means keyboard / assistive tech.
    if (e.detail === 0) toggleSheet();
  });

  collapseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    collapseSheet({ restoreFocus: e.detail === 0 });
  });

  // Prevent native drag selection inside the header text.
  sheetGrab.addEventListener('dragstart', (e) => e.preventDefault());

  // Escape key: close dialog first, otherwise collapse the sheet.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dialogOpen) {
        e.preventDefault();
        closePickupDialog(false);
      } else if (state.expanded && !state.isDragging) {
        e.preventDefault();
        collapseSheet({ restoreFocus: true });
      }
    }
  });

  // If the component ever resizes / fonts load late, keep the sheet layout consistent.
  window.addEventListener('resize', () => {
    fitDevice();
    if (!state.isDragging && !state.animating) applyLocalY(state.localY);
  });

  /* ───────────── Pickup dialog ───────────── */

  function renderPickupOptions() {
    pickupOptionsEl.innerHTML = '';
    PICKUP_ORDER.forEach((id) => {
      const pk = PICKUPS[id];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pickup-option';
      btn.dataset.pickup = id;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      btn.innerHTML = `
        <span class="pickup-option-icon" aria-hidden="true"><span class="msr">${pk.dialogIcon}</span></span>
        <span class="pickup-option-info">
          <span class="pickup-option-name">${pk.name}</span>
          <span class="pickup-option-sub">${pk.sub} · ${pk.walk}</span>
        </span>
        <span class="radio-dot" aria-hidden="true"><span class="msr">check</span></span>
      `;
      pickupOptionsEl.appendChild(btn);
    });
    syncPickupOptionUI(null);
  }

  function syncPickupOptionUI(focusId) {
    pickupOptionsEl.querySelectorAll('.pickup-option').forEach((btn) => {
      const selected = btn.dataset.pickup === tempPickup;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-checked', String(selected));
      btn.tabIndex = selected ? 0 : -1;
      if (selected && focusId) btn.focus({ preventScroll: true });
    });
  }

  function openPickupDialog() {
    if (dialogOpen) return;
    window.clearTimeout(dialogCloseTimer);
    dialogOpen = true;
    tempPickup = state.pickupId;
    lastDialogFocus = document.activeElement;

    renderPickupOptions();
    pickupLayer.hidden = false;
    // Double rAF gives the browser a chance to paint the initial state before transitioning in.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        pickupLayer.classList.add('is-open');
      });
    });

    window.setTimeout(() => {
      const selected = pickupOptionsEl.querySelector('.pickup-option.is-selected');
      if (selected && dialogOpen) selected.focus({ preventScroll: true });
    }, 80);
  }

  function closePickupDialog(apply) {
    if (!dialogOpen) return;
    if (apply) {
      const changed = tempPickup !== state.pickupId;
      state.pickupId = tempPickup;
      renderPickup();
      if (changed) {
        showSnackbar(`Pickup set to ${PICKUPS[state.pickupId].name}`);
        announce(`Pickup point set to ${PICKUPS[state.pickupId].name}.`);
      }
    }

    dialogOpen = false;
    pickupLayer.classList.remove('is-open');
    window.clearTimeout(dialogCloseTimer);
    dialogCloseTimer = window.setTimeout(() => {
      if (!dialogOpen) pickupLayer.hidden = true;
    }, reduceMotion.matches ? 0 : 260);

    if (lastDialogFocus && typeof lastDialogFocus.focus === 'function') {
      lastDialogFocus.focus({ preventScroll: true });
    } else {
      pickupEdit.focus({ preventScroll: true });
    }
    lastDialogFocus = null;
  }

  pickupEdit.addEventListener('click', openPickupDialog);
  pickupScrim.addEventListener('click', () => closePickupDialog(false));
  pickupCancel.addEventListener('click', () => closePickupDialog(false));
  pickupSave.addEventListener('click', () => closePickupDialog(true));

  pickupOptionsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.pickup-option');
    if (!btn) return;
    tempPickup = btn.dataset.pickup;
    syncPickupOptionUI(null);
  });

  pickupOptionsEl.addEventListener('keydown', (e) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const idx = PICKUP_ORDER.indexOf(tempPickup);
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    tempPickup = PICKUP_ORDER[(idx + dir + PICKUP_ORDER.length) % PICKUP_ORDER.length];
    syncPickupOptionUI(tempPickup);
  });

  // Keep keyboard focus inside the open dialog.
  pickupLayer.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !dialogOpen) return;
    const focusable = Array.from(pickupLayer.querySelectorAll('button:not([disabled]), [href], input, [tabindex]:not([tabindex="-1"])'))
      .filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (e.shiftKey && (active === first || !pickupLayer.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !pickupLayer.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ───────────── Map controls & top bar ───────────── */

  locateBtn.addEventListener('click', () => {
    setMapNudge();
    const pk = PICKUPS[state.pickupId];
    showSnackbar(`You're near ${pk.name}`);
  });

  layersBtn.addEventListener('click', () => {
    state.labelsVisible = !state.labelsVisible;
    mapCanvas.classList.toggle('minimal', !state.labelsVisible);
    layersBtn.classList.toggle('is-active', !state.labelsVisible);
    layersBtn.setAttribute('aria-pressed', String(!state.labelsVisible));
    layersBtn.setAttribute('aria-label', state.labelsVisible ? 'Hide map labels' : 'Show map labels');
    showSnackbar(state.labelsVisible ? 'Map labels shown' : 'Map labels hidden');
  });

  profileBtn.addEventListener('click', () => {
    showSnackbar('Signed in as Maya Chen');
  });

  bellBtn.addEventListener('click', () => {
    showSnackbar("You're all caught up - no new alerts");
  });

  /* ───────────── Initialise ───────────── */

  function init() {
    fitDevice();

    mapViewport.setAttribute('role', 'img');
    routeLine.setAttribute('pathLength', '1');
    routeCase.setAttribute('pathLength', '1');

    renderPickup();
    renderPickupOptions();
    selectRide('go');
    selectPlace(null);

    // Start collapsed, with the expanded-only region inert.
    applyLocalY(COLLAPSED_LOCAL_Y);
    finishSheet(COLLAPSED_LOCAL_Y);
  }

  init();
})();
