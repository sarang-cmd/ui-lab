(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const mod = (value, length) => ((value % length) + length) % length;

  /* ------------------------------------------------------------------------
     Sample shows and their CC0 instrumental tracks
     ------------------------------------------------------------------------ */
  const tracks = [
    {
      id: 'velvet',
      show: 'The Velvet Hour',
      host: 'Mara Voss',
      timeLong: '10 PM to 1 AM',
      title: 'Sax and Piano',
      file: 'assets/audio/sax-and-piano.mp3',
      fallbackDuration: 94.2,
      durationLabel: '1:34 sample',
      art: 'velvet',
    },
    {
      id: 'lines',
      show: 'Night Lines',
      host: 'Dex Calloway',
      timeLong: '1 AM to 4 AM',
      title: 'A Simple Theme',
      file: 'assets/audio/a-simple-theme.mp3',
      fallbackDuration: 97.24,
      durationLabel: '1:37 sample',
      art: 'lines',
    },
    {
      id: 'bloom',
      show: 'The Slow Bloom',
      host: 'Juno Park',
      timeLong: '4 AM to 6 AM',
      title: 'Whispers of the Glen',
      file: 'assets/audio/whispers-of-the-glen.mp3',
      fallbackDuration: 161.52,
      durationLabel: '2:41 sample',
      art: 'bloom',
    },
  ];

  const state = {
    index: 0,
    playing: false,
    op: 0,
    volume: 0.8,
    muted: false,
  };

  /* ------------------------------------------------------------------------
     DOM references
     ------------------------------------------------------------------------ */
  const audio = $('#audio');
  const playBtn = $('#play-btn');
  const prevBtn = $('#prev-btn');
  const nextBtn = $('#next-btn');
  const seek = $('#seek');
  const curTime = $('#cur-time');
  const durTime = $('#dur-time');
  const muteBtn = $('#mute-btn');
  const volumeSlider = $('#volume');
  const player = $('#player');
  const playerArt = $('#player-art');
  const playerStatus = $('#player-status');
  const playerTitle = $('#player-title');
  const playerSub = $('#player-sub');
  const radioStatus = $('#radio-status');
  const radioTrack = $('#radio-track');
  const heroCta = $('#hero-cta');
  const heroCtaLabel = $('#hero-cta-label');
  const heroToggle = $('#hero-toggle');
  const heroToggleLabel = $('#hero-toggle-label');
  const showCards = $$('.show-card');
  const toast = $('#toast');

  playerTitle.setAttribute('aria-live', 'polite');

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */
  function setUse(useEl, href) {
    if (useEl) useEl.setAttribute('href', href);
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const whole = Math.floor(seconds);
    const mins = Math.floor(whole / 60);
    const secs = whole % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
  }

  function getDuration() {
    if (Number.isFinite(audio.duration) && audio.duration > 0) return audio.duration;
    return tracks[state.index].fallbackDuration;
  }

  function paintSeek(percent) {
    const safe = clamp(percent, 0, 100);
    seek.value = String(safe);
    seek.style.setProperty('--seek', `${safe}%`);
  }

  function paintTimeline(current, duration) {
    const pct = duration > 0 ? (current / duration) * 100 : 0;
    paintSeek(pct);
    curTime.textContent = formatTime(current);
    durTime.textContent = formatTime(duration);
  }

  let toastTimer = 0;
  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3800);
  }

  /* ------------------------------------------------------------------------
     Player UI
     ------------------------------------------------------------------------ */
  function syncShowCards() {
    showCards.forEach((card) => {
      const index = Number(card.dataset.show);
      const track = tracks[index];
      const selected = index === state.index;
      const active = selected && state.playing;
      card.classList.toggle('is-selected', selected);
      card.classList.toggle('is-playing', active);
      card.setAttribute('aria-pressed', String(selected));

      const status = $('[data-status]', card);
      const cueText = $('[data-cue]', card);
      const cueIcon = $('.show-card__cue use', card);

      status.textContent = selected ? (state.playing ? 'On air' : 'Cued up') : 'Tonight';
      cueText.textContent = selected && state.playing ? 'Pause this hour' : 'Play this hour';
      setUse(cueIcon, selected && state.playing ? '#icon-pause' : '#icon-play');

      const action = active ? 'Pause this show.' : 'Play this show.';
      card.setAttribute('aria-label', `${track.show}, ${track.timeLong}, with ${track.host}. ${action}`);
    });
  }

  function syncPlaybackUI() {
    const track = tracks[state.index];
    document.body.classList.toggle('is-playing', state.playing);

    playBtn.setAttribute('aria-label', state.playing ? `Pause ${track.show} sample` : `Play ${track.show} sample`);
    playBtn.title = state.playing ? 'Pause' : 'Play';
    setUse($('use', playBtn), state.playing ? '#icon-pause' : '#icon-play');

    playerStatus.textContent = state.playing ? 'ON AIR' : 'STANDBY';
    radioStatus.textContent = state.playing ? 'ON AIR' : 'STANDBY';

    heroCtaLabel.textContent = state.playing ? 'Pause the radio' : 'Tune in live';
    heroCta.setAttribute('aria-label', state.playing ? 'Pause Night Shift 94.7 FM' : 'Tune in live');
    setUse($('use', heroCta), state.playing ? '#icon-pause' : '#icon-play');

    heroToggleLabel.textContent = state.playing ? 'On air' : 'Tune in';
    heroToggle.setAttribute('aria-pressed', String(state.playing));
    heroToggle.setAttribute('aria-label', state.playing ? 'Pause Night Shift 94.7 FM' : 'Tune in to Night Shift 94.7 FM');
    setUse($('use', heroToggle), state.playing ? '#icon-pause' : '#icon-play');

    syncShowCards();
  }

  function syncTrackUI() {
    const track = tracks[state.index];
    playerTitle.textContent = track.title;
    playerSub.textContent = `${track.show} · with ${track.host}`;
    playerArt.dataset.theme = track.art;
    radioTrack.textContent = track.title;
    paintTimeline(0, track.fallbackDuration);
  }

  function syncVolumeUI() {
    const muted = audio.muted || audio.volume === 0;
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.setAttribute('aria-label', muted ? 'Unmute volume' : 'Mute volume');
    muteBtn.title = muted ? 'Unmute' : 'Mute';
    setUse($('use', muteBtn), muted ? '#icon-mute' : '#icon-volume');
    volumeSlider.value = String(muted ? 0 : audio.volume);
  }

  /* ------------------------------------------------------------------------
     Playback engine
     ------------------------------------------------------------------------ */
  async function startPlayback(token) {
    const myToken = token === undefined ? ++state.op : token;
    try {
      await audio.play();
      if (myToken !== state.op) return;
      state.playing = true;
      syncPlaybackUI();
    } catch (error) {
      if (myToken !== state.op) return;
      state.playing = false;
      syncPlaybackUI();
      showToast('The radio did not start. Press play once more.');
    }
  }

  function pausePlayback() {
    state.op += 1;
    audio.pause();
    state.playing = false;
    syncPlaybackUI();
  }

  function togglePlayback() {
    if (state.playing) {
      pausePlayback();
    } else {
      startPlayback();
    }
  }

  function cue(index, autoplay) {
    const token = ++state.op;
    state.index = mod(index, tracks.length);
    state.playing = false;

    audio.src = tracks[state.index].file;
    audio.load();

    syncTrackUI();
    syncPlaybackUI();

    if (autoplay) startPlayback(token);
  }

  function playShow(index, toggleIfCurrent) {
    const track = tracks[index];
    if (index === state.index) {
      if (toggleIfCurrent) {
        const wasPlaying = state.playing;
        togglePlayback();
        if (!wasPlaying) showToast(`Tuned in to ${track.show} with ${track.host}.`);
      } else if (!state.playing) {
        startPlayback();
        showToast(`Tuned in to ${track.show} with ${track.host}.`);
      } else {
        showToast(`${track.show} is already on the air.`);
      }
      return;
    }
    cue(index, true);
    showToast(`Tuned in to ${track.show} with ${track.host}.`);
  }

  playBtn.addEventListener('click', togglePlayback);
  heroCta.addEventListener('click', togglePlayback);
  heroToggle.addEventListener('click', togglePlayback);

  prevBtn.addEventListener('click', () => {
    const shouldPlay = state.playing || !audio.paused;
    cue(state.index - 1, shouldPlay);
  });
  nextBtn.addEventListener('click', () => {
    const shouldPlay = state.playing || !audio.paused;
    cue(state.index + 1, shouldPlay);
  });

  audio.addEventListener('loadedmetadata', () => {
    durTime.textContent = formatTime(getDuration());
    if (!state.playing) paintTimeline(audio.currentTime || 0, getDuration());
  });
  audio.addEventListener('durationchange', () => {
    durTime.textContent = formatTime(getDuration());
  });
  audio.addEventListener('timeupdate', () => {
    paintTimeline(audio.currentTime, getDuration());
  });
  audio.addEventListener('ended', () => {
    const finished = tracks[state.index];
    cue(state.index + 1, true);
    showToast(`${finished.title} wrapped up. Next up: ${tracks[state.index].show}.`);
  });
  audio.addEventListener('pause', () => {
    // Keeps the UI honest if something outside the page pauses the audio.
    if (state.playing && !audio.ended) {
      state.playing = false;
      syncPlaybackUI();
    }
  });
  audio.addEventListener('error', () => {
    if (!audio.currentSrc) return;
    state.playing = false;
    syncPlaybackUI();
    showToast('That sample could not load. Try another show.');
  });

  seek.addEventListener('input', () => {
    const duration = getDuration();
    const pct = Number(seek.value);
    const target = (pct / 100) * duration;
    paintSeek(pct);
    curTime.textContent = formatTime(target);
    try {
      audio.currentTime = target;
    } catch (error) {
      /* The next timeupdate will put the thumb back where it belongs. */
    }
  });

  muteBtn.addEventListener('click', () => {
    const muted = audio.muted || audio.volume === 0;
    if (muted) {
      audio.muted = false;
      audio.volume = state.volume > 0 ? state.volume : 0.8;
    } else {
      state.volume = audio.volume;
      audio.muted = true;
    }
    syncVolumeUI();
  });
  volumeSlider.addEventListener('input', () => {
    const value = clamp(Number(volumeSlider.value), 0, 1);
    audio.volume = value;
    audio.muted = value === 0;
    if (value > 0) state.volume = value;
    syncVolumeUI();
  });

  showCards.forEach((card) => {
    card.addEventListener('click', () => playShow(Number(card.dataset.show), true));
  });
  $$('[data-play-show]').forEach((button) => {
    button.addEventListener('click', () => playShow(Number(button.dataset.playShow), false));
  });

  /* ------------------------------------------------------------------------
     Host cards: flip for off-air facts
     ------------------------------------------------------------------------ */
  $$('.host-card').forEach((card) => {
    const front = $('.host-front', card);
    const back = $('.host-back', card);
    const openButton = $('[data-flip="open"]', front);
    const closeButton = $('[data-flip="close"]', back);
    const media = $('[data-flip-trigger]', front);

    function setFlipped(flipped, moveFocus) {
      front.hidden = flipped;
      back.hidden = !flipped;
      card.classList.toggle('is-flipped', flipped);
      openButton.setAttribute('aria-expanded', String(flipped));
      if (moveFocus) {
        const target = flipped ? closeButton : openButton;
        if (target) target.focus({ preventScroll: true });
      }
    }

    openButton.addEventListener('click', () => setFlipped(true, true));
    if (media) media.addEventListener('click', () => setFlipped(true, true));
    closeButton.addEventListener('click', () => setFlipped(false, true));
    back.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setFlipped(false, true);
    });
  });

  /* ------------------------------------------------------------------------
     Dedication wall
     ------------------------------------------------------------------------ */
  const form = $('#dedication-form');
  const nameInput = $('#ded-name');
  const textInput = $('#ded-text');
  const counter = $('#ded-counter');
  const errorEl = $('#ded-error');
  const notesBoard = $('#notes-board');
  const notesCount = $('#notes-count');

  const STORAGE_KEY = 'nightshift-dedications-v1';
  const MAX_TEXT = 110;
  const MAX_NAME = 28;
  const STORED_LIMIT = 24;
  const NOTE_COLORS = ['cream', 'mustard', 'pink', 'teal'];
  const MOOD_LABELS = {
    'Missing someone': 'Missing someone',
    'Long drive': 'Long drive',
    "Can't sleep": 'Can’t sleep',
    'Just because': 'Just because',
  };

  function updateNotesCount() {
    if (!notesCount || !notesBoard) return;
    const count = notesBoard.querySelectorAll('.note').length;
    notesCount.textContent = `${count} ${count === 1 ? 'note' : 'notes'}`;
  }

  function loadSavedNotes() {
    try {
      const raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw
        .filter((note) => (
          note &&
          typeof note.text === 'string' &&
          note.text.trim().length > 0 &&
          typeof note.name === 'string' &&
          Object.prototype.hasOwnProperty.call(MOOD_LABELS, note.mood) &&
          NOTE_COLORS.includes(note.color)
        ))
        .slice(-STORED_LIMIT)
        .map((note) => ({
          text: note.text.trim().slice(0, MAX_TEXT),
          name: note.name.trim().slice(0, MAX_NAME) || 'A night owl',
          mood: note.mood,
          color: note.color,
        }));
    } catch (error) {
      return [];
    }
  }

  const savedNotes = loadSavedNotes();
  let noteAdds = savedNotes.length;

  function makeNoteElement(note, isNew) {
    const article = document.createElement('article');
    article.className = `note note--${note.color} is-custom${isNew ? ' is-new' : ''}`;

    const text = document.createElement('p');
    text.className = 'note__text';
    text.textContent = `“${note.text}”`;

    const meta = document.createElement('footer');
    meta.className = 'note__meta';

    const mood = document.createElement('span');
    mood.className = 'note__mood';
    mood.textContent = MOOD_LABELS[note.mood] || note.mood;

    const from = document.createElement('span');
    from.className = 'note__from';
    from.textContent = `- ${note.name}`;

    meta.append(mood, from);
    article.append(text, meta);
    return article;
  }

  function persistNotes() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedNotes.slice(-STORED_LIMIT)));
    } catch (error) {
      /* Private browsing or blocked storage: the notes still work for this visit. */
    }
  }

  if (form && notesBoard) {
    savedNotes.forEach((note) => notesBoard.append(makeNoteElement(note, false)));
    updateNotesCount();

    const updateCounter = () => {
      if (counter) counter.textContent = `${textInput.value.length} / ${MAX_TEXT}`;
    };
    updateCounter();

    const clearError = () => {
      if (errorEl) errorEl.hidden = true;
      textInput.removeAttribute('aria-invalid');
    };

    textInput.addEventListener('input', () => {
      updateCounter();
      if (textInput.value.trim()) clearError();
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const cleanText = textInput.value
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/^[“”"'‘’]+|[“”"'‘’]+$/g, '')
        .trim();

      if (!cleanText) {
        if (errorEl) errorEl.hidden = false;
        textInput.setAttribute('aria-invalid', 'true');
        textInput.focus();
        return;
      }

      const cleanName = nameInput.value.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME) || 'A night owl';
      const selectedMood = form.querySelector('input[name="mood"]:checked');
      const mood = selectedMood ? selectedMood.value : "Can't sleep";
      const color = NOTE_COLORS[noteAdds % NOTE_COLORS.length];
      noteAdds += 1;

      const note = { text: cleanText.slice(0, MAX_TEXT), name: cleanName, mood, color };
      savedNotes.push(note);
      if (savedNotes.length > STORED_LIMIT) savedNotes.shift();

      const element = makeNoteElement(note, true);
      notesBoard.append(element);
      while (notesBoard.querySelectorAll('.note.is-custom').length > STORED_LIMIT) {
        const oldest = notesBoard.querySelector('.note.is-custom');
        if (oldest) oldest.remove();
      }

      persistNotes();
      updateNotesCount();

      form.reset();
      updateCounter();
      clearError();

      showToast('Pinned to the studio board. Keep an ear out after 1 a.m.!');
      const scrollBehavior = reduceMotion ? 'auto' : 'smooth';
      window.requestAnimationFrame(() => element.scrollIntoView({ behavior: scrollBehavior, block: 'nearest' }));
    });
  }

  /* ------------------------------------------------------------------------
     Small page details
     ------------------------------------------------------------------------ */
  const dateEl = $('#tonight-date');
  if (dateEl) {
    try {
      const today = new Date();
      const label = today.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      dateEl.textContent = `Tonight · ${label} · local time`;
    } catch (error) {
      dateEl.textContent = 'Tonight · all times local';
    }
  }

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function syncDockSpace() {
    if (!player) return;
    const height = Math.ceil(player.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--dock-space', `${height + 18}px`);
  }
  if (player && 'ResizeObserver' in window) {
    new ResizeObserver(syncDockSpace).observe(player);
  }
  window.addEventListener('resize', syncDockSpace);
  syncDockSpace();

  /* ------------------------------------------------------------------------
     Boot the dock in standby on the first show
     ------------------------------------------------------------------------ */
  audio.volume = state.volume;
  syncVolumeUI();
  cue(0, false);
})();
