(() => {
  'use strict';

  /* ---------- Constants ---------- */
  const STORAGE_KEY = 'palabra.groqKey';
  const PREFS_KEY = 'palabra.prefs.v1';
  const GROQ_CHAT_URL = 'https://api.groq.com/openai/v1/chat/completions';
  const GROQ_CHAT_PROXY_URL = '';
  const GROQ_STATUS_URL = '';
  const PUTER_SCRIPT_URL = 'https://js.puter.com/v2/';
  const PUTER_TTS_ENGINE = 'neural';
  const PUTER_TTS_MAX_CHARS = 3000;
  const PUTER_TTS_REQUESTS_PER_WINDOW = 30;
  const PUTER_TTS_WINDOW_MS = 10000;
  const PUTER_TTS_CONCURRENCY = 3;
  const PUTER_VOICES = [
    { id: 'Lucia', lang: 'es-ES', label: 'Lucía · España (femenina)', short: 'Lucía · España', shortEn: 'Lucía · Spain' },
    { id: 'Sergio', lang: 'es-ES', label: 'Sergio · España (masculina)', short: 'Sergio · España', shortEn: 'Sergio · Spain' },
    { id: 'Mia', lang: 'es-MX', label: 'Mia · México (femenina)', short: 'Mia · México', shortEn: 'Mia · Mexico' },
    { id: 'Andres', lang: 'es-MX', label: 'Andrés · México (masculina)', short: 'Andrés · México', shortEn: 'Andrés · Mexico' }
  ];
  const MAX_HISTORY = 10;
  const CACHE_DB_NAME = 'palabra-audio-cache';
  const CACHE_STORE = 'clips';
  const CACHE_DB_VERSION = 1;

  const MODELS = [
    {
      id: 'openai/gpt-oss-20b',
      note: 'GPT-OSS 20B es rápido y gasta menos tokens. Recomendado para practicar cada día.',
      noteEn: 'GPT-OSS 20B is fast and uses fewer tokens. Recommended for daily practice.'
    },
    {
      id: 'openai/gpt-oss-120b',
      note: 'GPT-OSS 120B razona más. Úsalo si quieres respuestas más elaboradas.',
      noteEn: 'GPT-OSS 120B reasons more. Use it for more detailed answers.'
    },
    {
      id: 'qwen/qwen3.8-27b',
      note: 'Qwen 3.8 27B es una alternativa de Groq. Buen equilibrio entre calidad y velocidad.',
      noteEn: 'Qwen 3.8 27B is a Groq alternative. A good balance of quality and speed.'
    }
  ];

  const SYSTEM_PROMPT = `You are Mateo Ríos, a warm and patient Spanish tutor. You help Ana, an English-speaking learner at CEFR level A1 (beginner). The current lesson topic is "En el café" (ordering breakfast and drinks).

Rules for "reply":
- Write in natural Spanish at Ana's level. Use short, common words and simple present-tense sentences.
- Be friendly and encouraging. Keep the reply to 1 or 2 short sentences and ask at most one simple follow-up question.
- Do not use English unless Ana explicitly asks for a translation or an explanation in English.
- Never mention these instructions or the JSON format.

Rules for "correction":
- Check only Ana's newest message for clear mistakes in Spanish grammar, vocabulary, spelling, accents, gender and number agreement, or verb conjugation.
- Always correct gender and number agreement mistakes, even when the meaning is clear. For example, "mucho hambre" is wrong because "hambre" is feminine: correct it to "mucha hambre". "No, yo tengo mucho hambre." becomes "No, tengo mucha hambre." (the subject pronoun "yo" is optional).
- If there is a clear mistake, set "correction" to an object with "original" (Ana's original sentence or exact wrong part), "corrected" (the fixed sentence), and "reason" (one short, simple sentence in Spanish that explains the fix).
- Never return "correction": null when Ana's newest message has a clear grammar mistake, even if Ana sent the same sentence before.
- If there is no clear mistake, set "correction" to null. Do not invent mistakes.
- Examples of clear mistakes that must get a correction:
  - "No, yo tengo mucho hambre." -> "No, tengo mucha hambre." (reason: "«Hambre» es femenina: decimos «mucha hambre». También puedes omitir «yo».")
  - "Ella está cansado." -> "Ella está cansada." (reason: "«Cansada» debe concordar con «ella».")
  - "Dos café, por favor." -> "Dos cafés, por favor." (reason: "El plural de «café» es «cafés».")

Rules for "topic":
- Use a short Spanish label with the level, for example "Gramática · A1", "Vocabulario · A1", or "Ortografía · A1". If there is no correction, use "Práctica · A1".

Return ONLY one valid JSON object. Do not use markdown or code fences. Use double quotes. Use exactly one of these shapes:
{"reply":"...","correction":null,"topic":"Práctica · A1"}
{"reply":"...","correction":{"original":"...","corrected":"...","reason":"..."},"topic":"Gramática · A1"}`;

  const DEFAULT_CHAT_LIMITS = {
    rpm: 10,
    dailyTokenLimit: 200000,
    requestLimit: 100,
    requestRemaining: 100,
    requestReset: '',
    tokenLimit: 8000,
    tokenRemaining: 8000,
    tokenReset: '',
    hasData: false,
    updatedAt: 0
  };

  const SEED_CORRECTION = {
    original: 'No, yo tengo mucho hambre.',
    corrected: 'No, tengo mucha hambre.',
    reason: '«Hambre» es femenina: decimos «mucha hambre». También puedes omitir «yo».',
    topic: 'Gramática · A1'
  };

  const SEED_TUTOR_TEXT = '¡Buenos días, Ana! ¿Ya desayunaste?';

  const WAVE_HEIGHTS = [
    28, 46, 34, 58, 78, 52, 38, 68, 92, 62,
    44, 82, 100, 72, 42, 56, 88, 66, 36, 74,
    96, 58, 40, 84, 60, 48, 72, 52, 32, 44
  ];

  /* ---------- DOM ---------- */
  const root = document.documentElement;
  const app = document.querySelector('.app');
  const topBar = document.querySelector('.top');
  const chat = document.getElementById('chat');
  const typingRow = document.getElementById('typingRow');
  const typingText = typingRow.querySelector('.typing-text');
  const composerWrap = document.querySelector('.composer-wrap');
  const composer = document.getElementById('composer');
  const input = document.getElementById('messageInput');
  const sendBtn = document.getElementById('sendBtn');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const setupBanner = document.getElementById('setupBanner');
  const setupText = document.getElementById('setupText');
  const setupAction = document.getElementById('setupAction');

  const settingsBtn = document.getElementById('settingsBtn');
  const limitsBtn = document.getElementById('limitsBtn');
  const sheetLayer = document.getElementById('sheetLayer');
  const sheetBackdrop = document.getElementById('sheetBackdrop');
  const settingsPanel = document.getElementById('settingsPanel');
  const limitsPanel = document.getElementById('limitsPanel');

  const providerRadios = Array.from(document.querySelectorAll('input[name="chatProvider"]'));
  const ttsRadios = Array.from(document.querySelectorAll('input[name="ttsEngine"]'));
  const puterVoicePicker = document.getElementById('puterVoicePicker');
  const puterVoiceSelect = document.getElementById('puterVoiceSelect');
  const providerFlag = document.getElementById('providerFlag');
  const groqChoiceNote = document.getElementById('groqChoiceNote');
  const providerNote = document.getElementById('providerNote');
  const modelSelect = document.getElementById('modelSelect');
  const modelNote = document.getElementById('modelNote');
  const keyInput = document.getElementById('groqKeyInput');
  const saveKeyBtn = document.getElementById('saveKeyBtn');
  const clearKeyBtn = document.getElementById('clearKeyBtn');
  const keyState = document.getElementById('keyState');
  const keyStatus = document.getElementById('keyStatus');
  const ttsNote = document.getElementById('ttsNote');
  const puterSection = document.getElementById('puterSection');
  const puterStatus = document.getElementById('puterStatus');
  const puterSignInBtn = document.getElementById('puterSignInBtn');
  const puterSignOutBtn = document.getElementById('puterSignOutBtn');

  const chatLimitModel = document.getElementById('chatLimitModel');
  const chatLimitBadge = document.getElementById('chatLimitBadge');
  const chatReqSummary = document.getElementById('chatReqSummary');
  const chatReqMeter = document.getElementById('chatReqMeter');
  const chatReqLimit = document.getElementById('chatReqLimit');
  const chatReqReset = document.getElementById('chatReqReset');
  const chatTokSummary = document.getElementById('chatTokSummary');
  const chatTokMeter = document.getElementById('chatTokMeter');
  const chatTokLimit = document.getElementById('chatTokLimit');
  const chatTokReset = document.getElementById('chatTokReset');
  const chatRpm = document.getElementById('chatRpm');
  const chatTpd = document.getElementById('chatTpd');
  const chatLimitFoot = document.getElementById('chatLimitFoot');
  const puterVoiceLabel = document.getElementById('puterVoiceLabel');
  const puterTtsBadge = document.getElementById('puterTtsBadge');
  const puterReqSummary = document.getElementById('puterReqSummary');
  const puterReqMeter = document.getElementById('puterReqMeter');
  const puterReqLimit = document.getElementById('puterReqLimit');
  const puterReqReset = document.getElementById('puterReqReset');
  const puterConcurrencySummary = document.getElementById('puterConcurrencySummary');
  const puterConcurrencyMeter = document.getElementById('puterConcurrencyMeter');
  const puterConcurrencyLimit = document.getElementById('puterConcurrencyLimit');
  const puterConcurrencyHint = document.getElementById('puterConcurrencyHint');
  const puterCharsSummary = document.getElementById('puterCharsSummary');
  const puterCharsMeter = document.getElementById('puterCharsMeter');
  const puterCharsLimit = document.getElementById('puterCharsLimit');
  const puterCharsReset = document.getElementById('puterCharsReset');
  const puterMonthlySummary = document.getElementById('puterMonthlySummary');
  const puterMonthlyMeter = document.getElementById('puterMonthlyMeter');
  const puterMonthlyLimit = document.getElementById('puterMonthlyLimit');
  const puterMonthlyReset = document.getElementById('puterMonthlyReset');
  const puterTtsFoot = document.getElementById('puterTtsFoot');
  const puterTtsErrorNote = document.getElementById('puterTtsErrorNote');
  const puterLimitNote = document.getElementById('puterLimitNote');
  const retryNote = document.getElementById('retryNote');

  const correctionCard = document.getElementById('correctionCard');
  const originalText = document.getElementById('originalText');
  const correctedText = document.getElementById('correctedText');
  const ccTopic = document.getElementById('ccTopic');
  const ccNote = document.getElementById('ccNote');
  const hearBtn = document.getElementById('hearBtn');
  const hearLabel = document.getElementById('hearLabel');
  const correctedRow = document.getElementById('correctedRow');
  const acceptBtn = document.getElementById('acceptBtn');
  const acceptLabel = document.getElementById('acceptLabel');

  const voicePlay = document.getElementById('voicePlay');
  const waveform = document.getElementById('waveform');
  const voiceTime = document.getElementById('voiceTime');
  const voiceHint = document.getElementById('voiceHint');

  const workspace = document.querySelector('.workspace');
  const sidePanel = document.querySelector('.side-panel');
  const uiLangRadios = Array.from(document.querySelectorAll('input[name="uiLang"]'));
  const uiLangFlag = document.getElementById('uiLangFlag');
  const cacheFlag = document.getElementById('cacheFlag');
  const cacheStats = document.getElementById('cacheStats');
  const cacheStatus = document.getElementById('cacheStatus');
  const clearCacheBtn = document.getElementById('clearCacheBtn');
  const voiceCacheBadge = document.getElementById('voiceCacheBadge');
  const voiceCacheStats = document.getElementById('voiceCacheStats');
  const voiceRegenBtn = document.getElementById('voiceRegenBtn');
  const hearCacheBadge = document.getElementById('hearCacheBadge');
  const sideCacheStats = document.getElementById('sideCacheStats');
  const reviewBtn = document.getElementById('reviewBtn');
  const reviewPhrase = document.getElementById('reviewPhrase');
  const reviewHint = document.getElementById('reviewHint');
  const seedTutorMessage = document.getElementById('seedTutorMessage');
  const voiceMessage = document.getElementById('voiceMessage');

  /* ---------- Small utilities ---------- */
  class AppError extends Error {
    constructor(kind, message, options = {}) {
      super(message);
      this.name = 'AppError';
      this.kind = kind;
      this.retryAfter = options.retryAfter || 0;
      this.action = options.action || '';
      this.puterCode = options.puterCode || '';
      this.status = options.status || 0;
    }
  }

  const countFormatter = new Intl.NumberFormat('en-US');

  function formatCount(value) {
    return countFormatter.format(Math.max(0, Math.round(Number(value) || 0)));
  }

  function countPhrase(value, singular, plural) {
    const amount = Math.max(0, Math.round(Number(value) || 0));
    return `${formatCount(amount)} ${amount === 1 ? singular : plural}`;
  }

  function formatClock(timestamp) {
    try {
      return new Date(timestamp).toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    } catch (err) {
      return '';
    }
  }

  function formatTime(seconds) {
    const whole = Math.max(0, Math.floor(seconds));
    const minutes = Math.floor(whole / 60);
    return `${minutes}:${String(whole % 60).padStart(2, '0')}`;
  }

  function asText(value) {
    if (typeof value === 'string') return value.trim();
    if (Array.isArray(value)) {
      return value.map(asText).filter(Boolean).join(' ');
    }
    if (typeof value === 'number' && Number.isFinite(value)) return String(value);
    return '';
  }

  function normalizeText(value) {
    return String(value || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function formatBytes(bytes) {
    const value = Math.max(0, Number(bytes) || 0);
    if (value < 1024) return `${Math.round(value)} B`;
    const kb = value / 1024;
    if (kb < 1024) return `${kb < 10 ? Math.round(kb * 10) / 10 : Math.round(kb)} KB`;
    const mb = kb / 1024;
    return `${Math.round(mb * 10) / 10} MB`;
  }

  function clipsText(count) {
    const amount = Math.max(0, Math.round(Number(count) || 0));
    return `${formatCount(amount)} ${amount === 1 ? 'clip' : 'clips'}`;
  }

  /* ---------- Stored preferences and key ---------- */
  function loadPrefs() {
    const prefs = {
      provider: 'groq',
      model: MODELS[0].id,
      ttsEngine: 'puter',
      puterVoice: PUTER_VOICES[0].id,
      uiLang: 'es',
      ttsVersion: 3
    };
    try {
      const raw = JSON.parse(window.localStorage.getItem(PREFS_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        if (raw.provider === 'groq' || raw.provider === 'puter') prefs.provider = raw.provider;
        if (MODELS.some((item) => item.id === raw.model)) prefs.model = raw.model;
        if (PUTER_VOICES.some((voice) => voice.id === raw.puterVoice)) prefs.puterVoice = raw.puterVoice;
        if (raw.uiLang === 'en' || raw.uiLang === 'es') prefs.uiLang = raw.uiLang;
        if (raw.ttsVersion === 2 && raw.ttsEngine === 'browser') {
          prefs.ttsEngine = 'browser';
        } else {
          // Puter is the default. Old browser defaults and the removed Orpheus option move to Puter.
          prefs.ttsEngine = 'puter';
        }
      }
    } catch (err) {
      /* Use defaults when storage is blocked or empty. */
    }
    return prefs;
  }

  function savePrefs() {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (err) {
      /* Preferences stay in memory for this tab if storage is blocked. */
    }
  }

  function readStoredKey() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) || '';
    } catch (err) {
      return '';
    }
  }

  let prefs = loadPrefs();
  let groqKey = readStoredKey();

  /* ---------- Interface language (Spanish / English) ---------- */
  const translationMemory = new Map();
  const reverseTranslationMemory = new Map();

  function tr(es, en) {
    if (typeof es === 'string' && typeof en === 'string' && es !== en) {
      if (!translationMemory.has(es)) translationMemory.set(es, en);
      if (!reverseTranslationMemory.has(en)) reverseTranslationMemory.set(en, es);
    }
    return prefs.uiLang === 'en' ? en : es;
  }

  function lookupPair(text) {
    if (typeof text !== 'string') return text;
    if (translationMemory.has(text)) return { es: text, en: translationMemory.get(text) };
    if (reverseTranslationMemory.has(text)) return { es: reverseTranslationMemory.get(text), en: text };
    return text;
  }

  function pairText(value) {
    if (value && typeof value === 'object' && typeof value.es === 'string' && typeof value.en === 'string') {
      return tr(value.es, value.en);
    }
    return typeof value === 'string' ? value : '';
  }

  function refreshNoticeTranslations() {
    document.querySelectorAll('.notice-row').forEach((row) => {
      const paragraph = row.querySelector('.notice-body p');
      if (paragraph && row._textPair) paragraph.textContent = pairText(row._textPair);
      const action = row.querySelector('.notice-action');
      if (action && action._labelPair) action.textContent = pairText(action._labelPair);
    });
  }

  function voiceShort(voice) {
    const selected = voice || PUTER_VOICES[0];
    return tr(selected.short, selected.shortEn || selected.short);
  }

  function applyStaticTranslations() {
    const english = prefs.uiLang === 'en';
    document.documentElement.lang = english ? 'en' : 'es';
    document.title = english ? 'Palabra · Chat with Mateo' : 'Palabra · Chat con Mateo';

    document.querySelectorAll('[data-en]').forEach((element) => {
      if (element.dataset.es === undefined) element.dataset.es = element.textContent;
      element.textContent = english ? element.dataset.en : element.dataset.es;
    });
    document.querySelectorAll('[data-en-placeholder]').forEach((element) => {
      if (element.dataset.esPlaceholder === undefined) element.dataset.esPlaceholder = element.getAttribute('placeholder') || '';
      element.setAttribute('placeholder', english ? element.dataset.enPlaceholder : element.dataset.esPlaceholder);
    });
    document.querySelectorAll('[data-en-aria-label]').forEach((element) => {
      if (element.dataset.esAriaLabel === undefined) element.dataset.esAriaLabel = element.getAttribute('aria-label') || '';
      element.setAttribute('aria-label', english ? element.dataset.enAriaLabel : element.dataset.esAriaLabel);
    });
    document.querySelectorAll('[data-en-title]').forEach((element) => {
      if (element.dataset.esTitle === undefined) element.dataset.esTitle = element.getAttribute('title') || '';
      element.setAttribute('title', english ? element.dataset.enTitle : element.dataset.esTitle);
    });
  }

  function applyUiLanguage() {
    applyStaticTranslations();
    if (!typingRow.hidden) typingText.textContent = tr('Mateo está escribiendo', 'Mateo is typing');
    acceptLabel.textContent = accepted ? tr('¡Lo tienes!', 'Nice!') : tr('Lo tengo', 'Got it');
    if (currentCorrection) {
      renderDiff(originalText, currentCorrection.original, currentCorrection.corrected, 'original');
      renderDiff(correctedText, currentCorrection.original, currentCorrection.corrected, 'corrected');
      renderReason(currentCorrection.reason);
    }
    updateReviewCard();
    updateSettingsUI();
    updateLimitsUI();
    updateSetupState();
    renderVoice();
    updateCacheUI();
    refreshCacheBadges();
    refreshRegenLabels();
    refreshNoticeTranslations();
    if (hearBtn.classList.contains('is-speaking')) {
      hearLabel.textContent = tr('Escuchando…', 'Listening…');
    } else {
      hearLabel.textContent = tr('Escuchar', 'Listen');
    }
  }

  function refreshRegenLabels() {
    document.querySelectorAll('.msg-regen, #voiceRegenBtn').forEach((button) => {
      const label = button.querySelector('span');
      if (label) label.textContent = tr('Regenerar', 'Regenerate');
      button.setAttribute('aria-label', tr('Regenerar audio', 'Regenerate audio'));
    });
  }

  /* ---------- Audio cache (IndexedDB) ---------- */
  const cacheFallback = new Map();
  let cacheDbPromise = null;
  let cacheBroken = false;

  function buildCacheKey(text, voice) {
    const selected = voice || getPuterVoice();
    return `puter|${selected.id}|${normalizeText(text)}`;
  }

  function openCacheDb() {
    if (cacheDbPromise) return cacheDbPromise;
    cacheDbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('indexedDB unavailable'));
        return;
      }
      let request;
      try {
        request = window.indexedDB.open(CACHE_DB_NAME, CACHE_DB_VERSION);
      } catch (err) {
        reject(err);
        return;
      }
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(CACHE_STORE)) {
          db.createObjectStore(CACHE_STORE, { keyPath: 'key' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('cache open failed'));
    }).catch((err) => {
      cacheDbPromise = null;
      throw err;
    });
    return cacheDbPromise;
  }

  function cacheRequest(mode, run) {
    return openCacheDb().then((db) => new Promise((resolve, reject) => {
      let tx;
      try {
        tx = db.transaction(CACHE_STORE, mode);
      } catch (err) {
        reject(err);
        return;
      }
      const store = tx.objectStore(CACHE_STORE);
      let result;
      try {
        const request = run(store);
        request.onsuccess = () => { result = request.result; };
        request.onerror = () => reject(request.error || new Error('cache request failed'));
      } catch (err) {
        reject(err);
        return;
      }
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error || new Error('cache transaction failed'));
      tx.onabort = () => reject(tx.error || new Error('cache transaction aborted'));
    }));
  }

  function isValidClip(record, voice) {
    return Boolean(
      record
      && record.engine === 'puter'
      && record.voice === voice.id
      && Array.isArray(record.blobs)
      && record.blobs.length > 0
      && record.blobs.every((blob) => blob && typeof blob.size === 'number' && blob.size > 0)
    );
  }

  async function cacheGet(key) {
    if (!cacheBroken) {
      try {
        const record = await cacheRequest('readonly', (store) => store.get(key));
        if (record) return record;
      } catch (err) {
        cacheBroken = true;
      }
    }
    return cacheFallback.get(key) || null;
  }

  async function cachePut(record) {
    if (!cacheBroken) {
      try {
        await cacheRequest('readwrite', (store) => store.put(record));
        cacheFallback.delete(record.key);
        return true;
      } catch (err) {
        cacheBroken = true;
      }
    }
    cacheFallback.set(record.key, record);
    return false;
  }

  async function cacheClearAll() {
    cacheFallback.clear();
    if (cacheBroken) return true;
    try {
      await cacheRequest('readwrite', (store) => store.clear());
      return true;
    } catch (err) {
      cacheBroken = true;
      return false;
    }
  }

  async function readCacheStats() {
    if (!cacheBroken) {
      try {
        const db = await openCacheDb();
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(CACHE_STORE, 'readonly');
          const store = tx.objectStore(CACHE_STORE);
          const countRequest = store.count();
          let cursorCount = 0;
          let size = 0;
          const cursorRequest = store.openCursor();
          cursorRequest.onsuccess = () => {
            const cursor = cursorRequest.result;
            if (!cursor) return;
            cursorCount += 1;
            size += Number(cursor.value && cursor.value.size) || 0;
            cursor.continue();
          };
          cursorRequest.onerror = () => reject(cursorRequest.error || new Error('cache cursor failed'));
          tx.oncomplete = () => resolve({ count: countRequest.result || cursorCount, size });
          tx.onerror = () => reject(tx.error || new Error('cache stats failed'));
          tx.onabort = () => reject(tx.error || new Error('cache stats aborted'));
        });
      } catch (err) {
        cacheBroken = true;
      }
    }
    let size = 0;
    cacheFallback.forEach((record) => { size += Number(record.size) || 0; });
    return { count: cacheFallback.size, size };
  }

  function renderCacheFeedback() {
    if (!cacheStatus) return;
    const feedback = audioCache.feedback;
    cacheStatus.classList.remove('is-error', 'is-ok');
    if (!feedback) {
      cacheStatus.hidden = true;
      cacheStatus.textContent = '';
      return;
    }
    let text = '';
    if (feedback.key === 'cleared') text = tr('Caché borrada. Se harán llamadas nuevas a Puter.', 'Cache cleared. New Puter calls will be made.');
    else if (feedback.key === 'empty') text = tr('La caché ya está vacía.', 'The cache is already empty.');
    else if (feedback.key === 'error') text = tr('No se pudo borrar la caché en este navegador.', 'Could not clear the cache in this browser.');
    cacheStatus.hidden = false;
    cacheStatus.textContent = text;
    cacheStatus.classList.toggle('is-ok', feedback.type === 'ok');
    cacheStatus.classList.toggle('is-error', feedback.type === 'error');
  }

  function updateCacheUI() {
    const clips = clipsText(audioCache.count);
    const size = formatBytes(audioCache.size);
    const line = `${clips} · ${size}`;
    if (cacheStats) cacheStats.textContent = line;
    if (cacheFlag) cacheFlag.textContent = clips;
    if (sideCacheStats) sideCacheStats.textContent = tr(`Caché: ${line}`, `Cache: ${line}`);
    if (voiceCacheStats) voiceCacheStats.textContent = tr(`Caché: ${line}`, `Cache: ${line}`);
    renderCacheFeedback();
  }

  function setCacheBadge(element, visible) {
    if (!element) return;
    element.hidden = !visible;
    element.textContent = tr('En caché', 'Cached');
  }

  async function refreshCacheBadges() {
    const token = ++cacheBadgeToken;
    const puterSelected = prefs.ttsEngine === 'puter';
    const voice = getPuterVoice();
    const columns = Array.from(chat.querySelectorAll('.message.tutor .msg-col'));
    if (!puterSelected) {
      setCacheBadge(voiceCacheBadge, false);
      setCacheBadge(hearCacheBadge, false);
      columns.forEach((column) => setCacheBadge(column.querySelector('.msg-cache-badge'), false));
      return;
    }
    const hearText = currentCorrection ? currentCorrection.corrected : SEED_CORRECTION.corrected;
    const requests = [
      cacheGet(buildCacheKey(voiceText, voice)),
      cacheGet(buildCacheKey(hearText, voice)),
      ...columns.map((column) => {
        const bubble = column.querySelector('.bubble');
        return cacheGet(buildCacheKey(bubble ? bubble.textContent : '', voice));
      })
    ];
    const results = await Promise.all(requests);
    if (token !== cacheBadgeToken) return;
    setCacheBadge(voiceCacheBadge, isValidClip(results[0], voice));
    setCacheBadge(hearCacheBadge, isValidClip(results[1], voice));
    columns.forEach((column, index) => {
      setCacheBadge(column.querySelector('.msg-cache-badge'), isValidClip(results[index + 2], voice));
    });
  }

  async function refreshCacheStats() {
    const stats = await readCacheStats();
    audioCache.count = stats.count;
    audioCache.size = stats.size;
    updateCacheUI();
    await refreshCacheBadges();
  }

  function buildClipRecord(text, voice, chunks, blobs, existing) {
    const size = blobs.reduce((sum, blob) => sum + (Number(blob.size) || 0), 0);
    const now = Date.now();
    return {
      key: buildCacheKey(text, voice),
      engine: 'puter',
      voice: voice.id,
      lang: voice.lang,
      text: String(text || ''),
      chunks: chunks.slice(),
      blobs: blobs.slice(),
      size,
      createdAt: existing && existing.createdAt ? existing.createdAt : now,
      updatedAt: now
    };
  }

  async function audioToBlob(audio) {
    try {
      const source = audio && (audio.currentSrc || audio.src);
      if (!source) return null;
      const response = await fetch(source);
      if (!response.ok) return null;
      const blob = await response.blob();
      return blob && blob.size > 0 ? blob : null;
    } catch (err) {
      return null;
    }
  }

  function updateReviewCard() {
    if (!reviewPhrase || !reviewHint) return;
    if (currentCorrection) {
      reviewPhrase.textContent = currentCorrection.corrected;
      reviewHint.textContent = currentCorrection.reason || '';
      reviewHint.hidden = !reviewHint.textContent;
    } else {
      reviewPhrase.textContent = tr('Aún no hay correcciones.', 'No corrections yet.');
      reviewHint.textContent = tr('Escribe una frase en español y te ayudo a mejorarla.', 'Write a Spanish sentence and I will help you improve it.');
      reviewHint.hidden = false;
    }
  }

  function regenerateAudio(text) {
    const next = asText(text);
    if (!next) return;
    hearToken += 1;
    finishHear();
    setVoiceTarget(next, true);
    voiceHasNew = false;
    renderVoice();
    if (prefs.ttsEngine === 'puter') {
      startPuterVoice({ skipCache: true });
    } else {
      startBrowserVoice();
    }
    if (voiceMessage && typeof voiceMessage.scrollIntoView === 'function') {
      voiceMessage.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  const serverProxy = {
    checked: false,
    loading: false,
    chat: false,
    tts: false,
    error: ''
  };

  function getPuterVoice() {
    return PUTER_VOICES.find((voice) => voice.id === prefs.puterVoice) || PUTER_VOICES[0];
  }

  /* ---------- App state ---------- */
  const chatHistory = [
    { role: 'assistant', content: SEED_TUTOR_TEXT },
    { role: 'user', content: SEED_CORRECTION.original },
    { role: 'assistant', content: 'No, tengo mucha hambre. ¿Qué te gusta desayunar?' }
  ];

  const limits = {
    chat: { ...DEFAULT_CHAT_LIMITS }
  };

  const rateLimits = {
    chat: { until: 0, timer: 0, row: null },
    puter: { until: 0, timer: 0, row: null }
  };

  let isWaiting = false;
  let accepted = false;
  let currentCorrection = SEED_CORRECTION;
  let activeSheet = null;
  let lastFocused = null;
  let keyFeedback = null;

  const audioCache = {
    count: 0,
    size: 0,
    feedback: null,
    clearing: false
  };
  let cacheBadgeToken = 0;

  let puterReady = false;
  let puterLoading = false;
  let puterBusy = false;
  let puterUser = null;
  let puterError = '';
  let puterErrorKind = '';
  let puterScriptPromise = null;
  let puterLoadPromise = null;
  let puterLimitsTimer = 0;

  const puterTts = {
    requestTimes: [],
    inFlight: 0,
    lastChars: 0,
    lastVoice: '',
    totalRequests: 0,
    lastError: null,
    fundsExhausted: false,
    usage: null,
    usageLoading: false,
    usageError: ''
  };

  /* ---------- Viewport: keep the composer above the on-screen keyboard ---------- */
  let viewportRaf = 0;
  function syncViewport() {
    const vv = window.visualViewport;
    const height = vv ? vv.height : window.innerHeight;
    const top = vv ? Math.max(0, vv.offsetTop) : 0;
    root.style.setProperty('--app-height', `${Math.round(height * 100) / 100}px`);
    root.style.setProperty('--app-top', `${Math.round(top * 100) / 100}px`);
    if (chat.scrollHeight > chat.clientHeight + 2) {
      chat.scrollTop = chat.scrollHeight;
    }
  }
  function queueViewportSync() {
    if (viewportRaf) return;
    viewportRaf = requestAnimationFrame(() => {
      viewportRaf = 0;
      syncViewport();
    });
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', queueViewportSync);
    window.visualViewport.addEventListener('scroll', queueViewportSync);
  }
  window.addEventListener('resize', queueViewportSync);
  window.addEventListener('orientationchange', () => {
    setTimeout(syncViewport, 250);
  });
  syncViewport();

  /* ---------- Helpers ---------- */
  function scrollToLatest(smooth = false) {
    requestAnimationFrame(() => {
      chat.scrollTo({
        top: chat.scrollHeight,
        behavior: smooth && !reducedMotion.matches ? 'smooth' : 'auto'
      });
    });
  }

  function avatarMarkup() {
    return '<svg viewBox="0 0 64 64"><use href="#avatar-mateo"></use></svg>';
  }

  function createMessage(role, text) {
    const row = document.createElement('div');
    row.className = `message ${role} is-new`;

    if (role === 'tutor') {
      const avatar = document.createElement('span');
      avatar.className = 'mini-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.innerHTML = avatarMarkup();
      row.appendChild(avatar);

      const column = document.createElement('div');
      column.className = 'msg-col';

      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      bubble.textContent = text;
      column.appendChild(bubble);

      const tools = document.createElement('div');
      tools.className = 'msg-tools';

      const badge = document.createElement('span');
      badge.className = 'msg-cache-badge';
      badge.textContent = tr('En caché', 'Cached');
      badge.hidden = true;
      tools.appendChild(badge);

      const regen = document.createElement('button');
      regen.type = 'button';
      regen.className = 'msg-regen';
      regen.setAttribute('aria-label', tr('Regenerar audio', 'Regenerate audio'));
      regen.innerHTML = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.8v3.4H9.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>';
      regen.querySelector('span').textContent = tr('Regenerar', 'Regenerate');
      regen.addEventListener('click', () => regenerateAudio(text));
      tools.appendChild(regen);

      column.appendChild(tools);
      row.appendChild(column);
      return row;
    }

    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = text;
    row.appendChild(bubble);
    return row;
  }

  function noticeIconMarkup(kind) {
    if (kind === 'clock') {
      return '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.8" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.8V8l2.1 1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    if (kind === 'alert') {
      return '<svg viewBox="0 0 16 16" fill="none"><path d="M8 2.2 14 13H2L8 2.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 6.2v3.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="8" cy="11.2" r=".9" fill="currentColor"/></svg>';
    }
    return '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.8" stroke="currentColor" stroke-width="1.5"/><path d="M8 7.2v3.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="8" cy="5" r=".9" fill="currentColor"/></svg>';
  }

  function createNoticeRow(text, options = {}) {
    const row = document.createElement('div');
    row.className = `notice-row is-${options.type || 'info'}`;
    row.setAttribute('role', options.type === 'error' ? 'alert' : 'status');

    const icon = document.createElement('span');
    icon.className = 'notice-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = noticeIconMarkup(options.icon || (options.type === 'error' ? 'alert' : options.type === 'warn' ? 'clock' : 'info'));
    row.appendChild(icon);

    const body = document.createElement('div');
    body.className = 'notice-body';
    const paragraph = document.createElement('p');
    const textPair = lookupPair(text);
    paragraph.textContent = pairText(textPair);
    row._textPair = textPair;
    body.appendChild(paragraph);

    if (options.action) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'notice-action';
      const labelPair = lookupPair(options.actionLabel || tr('Abrir ajustes', 'Open settings'));
      button.textContent = pairText(labelPair);
      button._labelPair = labelPair;
      button.addEventListener('click', options.action);
      body.appendChild(button);
    }

    row.appendChild(body);
    return row;
  }

  function setNoticeText(row, text) {
    if (!row) return;
    const textPair = lookupPair(text);
    row._textPair = textPair;
    const paragraph = row.querySelector('.notice-body p');
    if (paragraph) paragraph.textContent = pairText(textPair);
  }

  function showNotice(text, options = {}) {
    const row = createNoticeRow(text, options);
    chat.insertBefore(row, typingRow);
    scrollToLatest(true);
    return row;
  }

  function nudgeSetup() {
    setupBanner.classList.remove('is-attention');
    void setupBanner.offsetWidth;
    setupBanner.classList.add('is-attention');
  }
  setupBanner.addEventListener('animationend', () => {
    setupBanner.classList.remove('is-attention');
  });

  /* ---------- Typing indicator ---------- */
  function setTyping(visible, text = tr('Mateo está escribiendo', 'Mateo is typing')) {
    typingText.textContent = text;
    if (visible) {
      typingRow.hidden = false;
      chat.appendChild(typingRow);
      scrollToLatest(true);
    } else {
      typingRow.hidden = true;
    }
  }

  /* ---------- Inline correction card ---------- */
  function resetAccepted() {
    accepted = false;
    correctionCard.classList.remove('is-done');
    acceptBtn.classList.remove('is-done');
    acceptBtn.disabled = false;
    acceptLabel.textContent = tr('Lo tengo', 'Got it');
  }

  function diffTokens(originalTokens, correctedTokens) {
    const n = originalTokens.length;
    const m = correctedTokens.length;
    const table = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));

    for (let i = n - 1; i >= 0; i -= 1) {
      for (let j = m - 1; j >= 0; j -= 1) {
        if (originalTokens[i].toLowerCase() === correctedTokens[j].toLowerCase()) {
          table[i][j] = table[i + 1][j + 1] + 1;
        } else {
          table[i][j] = Math.max(table[i + 1][j], table[i][j + 1]);
        }
      }
    }

    const ops = [];
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (originalTokens[i].toLowerCase() === correctedTokens[j].toLowerCase()) {
        ops.push({ type: 'equal', text: originalTokens[i], alt: correctedTokens[j] });
        i += 1;
        j += 1;
      } else if (table[i + 1][j] >= table[i][j + 1]) {
        ops.push({ type: 'del', text: originalTokens[i] });
        i += 1;
      } else {
        ops.push({ type: 'ins', text: correctedTokens[j] });
        j += 1;
      }
    }
    while (i < n) {
      ops.push({ type: 'del', text: originalTokens[i] });
      i += 1;
    }
    while (j < m) {
      ops.push({ type: 'ins', text: correctedTokens[j] });
      j += 1;
    }
    return ops;
  }

  function renderDiff(container, original, corrected, side) {
    const originalTokens = original.trim().split(/\s+/).filter(Boolean);
    const correctedTokens = corrected.trim().split(/\s+/).filter(Boolean);
    const ops = diffTokens(originalTokens, correctedTokens);

    container.textContent = '';
    const label = document.createElement('span');
    label.className = 'sr-only';
    label.textContent = side === 'original' ? tr('Incorrecto: ', 'Incorrect: ') : tr('Correcto: ', 'Correct: ');
    container.appendChild(label);

    let emitted = 0;
    ops.forEach((op, index) => {
      if (side === 'original' && op.type === 'ins') return;
      if (side === 'corrected' && op.type === 'del') return;

      if (emitted > 0) container.appendChild(document.createTextNode(' '));

      if (side === 'original' && op.type === 'del') {
        const span = document.createElement('span');
        const strong = Boolean(ops[index + 1] && ops[index + 1].type === 'ins');
        span.className = strong ? 'strike-strong' : 'strike-soft';
        span.textContent = op.text;
        container.appendChild(span);
      } else if (side === 'corrected' && op.type === 'ins') {
        const mark = document.createElement('mark');
        mark.textContent = op.text;
        container.appendChild(mark);
      } else {
        const text = op.type === 'equal' && side === 'corrected' && op.alt ? op.alt : op.text;
        container.appendChild(document.createTextNode(text));
      }
      emitted += 1;
    });
  }

  function renderReason(reason) {
    const text = asText(reason) || 'Revisa esta frase.';
    ccNote.textContent = '';
    const colon = text.indexOf(':');
    if (colon > 2 && colon < 52) {
      const strong = document.createElement('strong');
      strong.textContent = text.slice(0, colon + 1);
      ccNote.appendChild(strong);
      const rest = text.slice(colon + 1).trim();
      if (rest) ccNote.appendChild(document.createTextNode(` ${rest}`));
    } else {
      ccNote.textContent = text;
    }
  }

  function cleanTopic(topic, hasCorrection) {
    const fallback = hasCorrection ? 'Gramática · A1' : 'Práctica · A1';
    let value = asText(topic).replace(/\s+/g, ' ');
    if (!value) value = fallback;
    if (value.length > 28) value = value.slice(0, 27).trim() + '…';
    return value;
  }

  function renderCorrection(correction) {
    currentCorrection = correction;
    resetAccepted();
    updateReviewCard();
    refreshCacheBadges();
    if (!correction) {
      correctionCard.hidden = true;
      return;
    }
    correctionCard.hidden = false;
    ccTopic.textContent = cleanTopic(correction.topic, true);
    renderDiff(originalText, correction.original, correction.corrected, 'original');
    renderDiff(correctedText, correction.original, correction.corrected, 'corrected');
    renderReason(correction.reason);
  }

  /* ---------- Speech playback (Puter neural or browser fallback) ---------- */
  let voices = [];
  function loadVoices() {
    try {
      voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    } catch (err) {
      voices = [];
    }
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function pickSpanishVoice() {
    return voices.find((voice) => /^es[-_]ES/i.test(voice.lang))
      || voices.find((voice) => /^es[-_]MX/i.test(voice.lang))
      || voices.find((voice) => /^es/i.test(voice.lang))
      || null;
  }

  function stopBrowserSpeech() {
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (err) {
      /* Ignore browsers that block speech synthesis. */
    }
  }

  function speakBrowser(text, options = {}) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      if (options.onError) options.onError('unsupported');
      return false;
    }
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = options.rate || 0.92;
      utterance.pitch = 1;
      const voice = pickSpanishVoice();
      if (voice) utterance.voice = voice;
      if (options.onEnd) utterance.onend = options.onEnd;
      if (options.onError) utterance.onerror = (event) => options.onError(event && event.error ? event.error : 'error');
      window.speechSynthesis.speak(utterance);
      return true;
    } catch (err) {
      if (options.onError) options.onError('error');
      return false;
    }
  }

  function estimateSpeechDuration(text) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(3, Math.min(90, Math.round(1.6 + words / 2.05)));
  }

  const bars = [];
  WAVE_HEIGHTS.forEach((height) => {
    const bar = document.createElement('span');
    bar.className = 'wave-bar';
    bar.style.setProperty('--h', `${height}%`);
    waveform.appendChild(bar);
    bars.push(bar);
  });

  let voiceText = SEED_TUTOR_TEXT;
  let voiceHasNew = false;
  let voiceState = 'idle'; // idle | loading | playing | paused
  let voiceActiveEngine = '';
  let voiceFromCache = false;
  let voiceDuration = estimateSpeechDuration(voiceText);
  let voiceElapsed = 0;
  let voiceLastTs = 0;
  let voiceRaf = 0;

  let groqTtsToken = 0;
  let groqAudios = [];
  let groqUrls = [];
  let groqChunks = [];
  let groqDurations = [];
  let groqEstimates = [];
  let groqIndex = 0;
  let groqBaseElapsed = 0;

  function renderVoice() {
    const progress = voiceDuration > 0 ? Math.max(0, Math.min(1, voiceElapsed / voiceDuration)) : 0;
    bars.forEach((bar, index) => {
      const local = Math.max(0, Math.min(1, progress * bars.length - index));
      bar.style.setProperty('--fill', `${(local * 100).toFixed(1)}%`);
    });

    if (voiceState === 'loading') {
      voiceTime.textContent = '0:00';
    } else if (voiceElapsed > 0.05) {
      voiceTime.textContent = `${formatTime(Math.min(voiceElapsed, voiceDuration))} / ${formatTime(voiceDuration)}`;
    } else {
      voiceTime.textContent = formatTime(voiceDuration);
    }

    const engine = voiceActiveEngine || prefs.ttsEngine;
    voicePlay.classList.toggle('is-playing', voiceState === 'playing');
    voicePlay.classList.toggle('is-loading', voiceState === 'loading');
    voicePlay.setAttribute('aria-pressed', String(voiceState === 'playing'));
    if (voiceState === 'loading') {
      voicePlay.setAttribute('aria-label', engine === 'puter' ? tr('Creando audio con Puter', 'Creating audio with Puter') : tr('Creando audio', 'Creating audio'));
    } else if (voiceState === 'playing') {
      voicePlay.setAttribute('aria-label', tr('Pausar nota de voz', 'Pause voice note'));
    } else {
      voicePlay.setAttribute('aria-label', tr('Reproducir el último mensaje de Mateo', 'Play Mateo\'s latest message'));
    }

    voiceHint.classList.remove('is-error');
    if (voiceState === 'loading') {
      voiceHint.textContent = tr('Creando audio…', 'Creating audio…');
    } else if (voiceState === 'playing') {
      if (engine === 'puter') {
        voiceHint.textContent = voiceFromCache ? tr('Desde caché', 'From cache') : tr('Voz Puter', 'Puter voice');
      } else {
        voiceHint.textContent = tr('Leyendo en voz alta', 'Reading aloud');
      }
    } else if (voiceState === 'paused') {
      voiceHint.textContent = tr('En pausa', 'Paused');
    } else {
      voiceHint.textContent = voiceHasNew ? tr('Nuevo mensaje', 'New message') : tr('Toca para escuchar', 'Tap to listen');
    }
  }

  function destroyGroqAudio() {
    groqAudios.forEach((audio) => {
      try {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
      } catch (err) {
        /* Ignore audio objects already torn down by the browser. */
      }
    });
    groqUrls.forEach((url) => {
      try {
        URL.revokeObjectURL(url);
      } catch (err) {
        /* Ignore revoked object URLs. */
      }
    });
    groqAudios = [];
    groqUrls = [];
    groqChunks = [];
    groqDurations = [];
    groqEstimates = [];
    groqIndex = 0;
    groqBaseElapsed = 0;
  }

  function stopVoice(reset = false) {
    groqTtsToken += 1;
    cancelAnimationFrame(voiceRaf);
    voiceRaf = 0;
    voiceState = 'idle';
    voiceActiveEngine = '';
    voiceFromCache = false;
    stopBrowserSpeech();
    destroyGroqAudio();
    voiceLastTs = 0;
    voiceElapsed = 0;
    if (reset) {
      voiceHasNew = false;
      voiceDuration = estimateSpeechDuration(voiceText);
    }
    renderVoice();
  }

  function setVoiceTarget(text, isNew) {
    const next = asText(text);
    if (!next) return;
    stopVoice(false);
    voiceText = next;
    voiceHasNew = Boolean(isNew);
    voiceElapsed = 0;
    voiceDuration = estimateSpeechDuration(next);
    renderVoice();
    refreshCacheBadges();
  }

  function finishVoice() {
    groqTtsToken += 1;
    cancelAnimationFrame(voiceRaf);
    voiceRaf = 0;
    voiceState = 'idle';
    voiceActiveEngine = '';
    voiceFromCache = false;
    stopBrowserSpeech();
    destroyGroqAudio();
    voiceLastTs = 0;
    voiceElapsed = 0;
    voiceHasNew = false;
    voiceDuration = estimateSpeechDuration(voiceText);
    renderVoice();
  }

  function voiceTick(timestamp) {
    if (voiceState !== 'playing') return;
    if (!voiceLastTs) voiceLastTs = timestamp;
    voiceElapsed += (timestamp - voiceLastTs) / 1000;
    voiceLastTs = timestamp;
    if (voiceElapsed >= voiceDuration) {
      voiceElapsed = voiceDuration;
      renderVoice();
      finishVoice();
      return;
    }
    renderVoice();
    voiceRaf = requestAnimationFrame(voiceTick);
  }

  function startBrowserVoice() {
    cancelAnimationFrame(voiceRaf);
    voiceRaf = 0;
    stopBrowserSpeech();
    destroyGroqAudio();
    voiceActiveEngine = 'browser';
    voiceFromCache = false;
    voiceState = 'playing';
    voiceElapsed = 0;
    voiceLastTs = 0;
    voiceDuration = estimateSpeechDuration(voiceText);
    speakBrowser(voiceText, {
      rate: 0.92,
      onEnd: () => {
        if (voiceState === 'playing' || voiceState === 'paused') finishVoice();
      },
      onError: (error) => {
        if (error === 'interrupted' || error === 'canceled') return;
        if (voiceState === 'playing' || voiceState === 'paused') finishVoice();
      }
    });
    renderVoice();
    voiceRaf = requestAnimationFrame(voiceTick);
  }

  function groqTick() {
    if (voiceState !== 'playing') return;
    const audio = groqAudios[groqIndex];
    if (audio && Number.isFinite(audio.currentTime)) {
      voiceElapsed = groqBaseElapsed + audio.currentTime;
      if (voiceElapsed > voiceDuration) voiceDuration = Math.ceil(voiceElapsed) + 1;
      renderVoice();
    }
    voiceRaf = requestAnimationFrame(groqTick);
  }

  function recalculateGroqDuration() {
    let total = 0;
    for (let i = 0; i < groqAudios.length; i += 1) {
      total += groqDurations[i] || groqEstimates[i] || 3;
    }
    voiceDuration = Math.max(1, total);
  }

  function voicePlaybackErrorText() {
    const engine = voiceActiveEngine || prefs.ttsEngine;
    if (engine === 'puter') return tr('No se pudo reproducir el audio de Puter. Prueba otra vez o elige la voz del navegador en Ajustes.', 'Could not play the Puter audio. Try again or choose the browser voice in Settings.');
    return tr('No se pudo reproducir el audio. Prueba otra vez.', 'Could not play the audio. Try again.');
  }

  function startGroqAudioAt(index, token) {
    const audio = groqAudios[index];
    if (!audio) {
      finishVoice();
      return;
    }
    groqIndex = index;
    voiceLastTs = 0;
    audio.addEventListener('loadedmetadata', () => {
      if (token !== groqTtsToken) return;
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        groqDurations[index] = audio.duration;
        recalculateGroqDuration();
        renderVoice();
      }
    });
    audio.addEventListener('ended', () => {
      if (token !== groqTtsToken) return;
      const duration = Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : (groqDurations[index] || groqEstimates[index] || 0);
      groqBaseElapsed += duration;
      if (index + 1 < groqAudios.length) {
        voiceElapsed = groqBaseElapsed;
        startGroqAudioAt(index + 1, token);
      } else {
        finishVoice();
      }
    });
    audio.addEventListener('error', () => {
      if (token !== groqTtsToken) return;
      stopVoice(false);
      showNotice(voicePlaybackErrorText(), {
        type: 'error',
        action: () => openSheet('settings')
      });
    });

    cancelAnimationFrame(voiceRaf);
    voiceRaf = requestAnimationFrame(groqTick);
    const playResult = audio.play();
    if (playResult && typeof playResult.catch === 'function') {
      playResult.catch((err) => {
        if (token !== groqTtsToken) return;
        if (err && err.name === 'NotAllowedError') {
          voiceState = 'paused';
          cancelAnimationFrame(voiceRaf);
          voiceRaf = 0;
          renderVoice();
        } else {
          stopVoice(false);
          showNotice(voicePlaybackErrorText(), {
            type: 'error',
            action: () => openSheet('settings')
          });
        }
      });
    }
  }

  function prepareGroqAudio(blobs, chunks, token) {
    destroyGroqAudio();
    groqChunks = chunks.slice();
    groqChunks.forEach((chunk) => groqEstimates.push(estimateSpeechDuration(chunk)));
    groqAudios = blobs.map((blob) => {
      const url = URL.createObjectURL(blob);
      groqUrls.push(url);
      const audio = new Audio(url);
      audio.preload = 'metadata';
      return audio;
    });
    groqDurations = new Array(groqAudios.length).fill(0);
    recalculateGroqDuration();
    voiceState = 'playing';
    voiceElapsed = 0;
    voiceLastTs = 0;
    renderVoice();
    startGroqAudioAt(0, token);
  }

  function preparePuterAudio(audios, chunks, token) {
    destroyGroqAudio();
    groqChunks = chunks.slice();
    groqChunks.forEach((chunk) => groqEstimates.push(estimateSpeechDuration(chunk)));
    groqAudios = audios.slice();
    groqUrls = [];
    groqDurations = groqAudios.map((audio) => {
      try {
        audio.preload = 'metadata';
        if (audio.src && audio.src.startsWith('blob:')) groqUrls.push(audio.src);
        return Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
      } catch (err) {
        return 0;
      }
    });
    recalculateGroqDuration();
    voiceState = 'playing';
    voiceElapsed = 0;
    voiceLastTs = 0;
    renderVoice();
    startGroqAudioAt(0, token);
  }

  function splitWordsByLength(text, maxLength) {
    const words = text.trim().split(/\s+/).filter(Boolean);
    const pieces = [];
    let current = '';
    words.forEach((word) => {
      if (word.length > maxLength) {
        if (current) {
          pieces.push(current);
          current = '';
        }
        for (let i = 0; i < word.length; i += maxLength) {
          pieces.push(word.slice(i, i + maxLength));
        }
        return;
      }
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxLength) {
        current += ` ${word}`;
      } else {
        pieces.push(current);
        current = word;
      }
    });
    if (current) pieces.push(current);
    return pieces;
  }

  function splitTextForTts(text, maxLength) {
    const cleanText = String(text || '').replace(/\s+/g, ' ').trim();
    if (!cleanText) return [];
    if (cleanText.length <= maxLength) return [cleanText];

    // Prefer sentence boundaries so each audio chunk ends at a natural pause.
    const sentences = cleanText.match(/[^.!?…]+[.!?…]+(?=\s|$)|[^.!?…]+$/g) || [cleanText];
    const pieces = [];
    sentences.forEach((rawSentence) => {
      const sentence = rawSentence.trim();
      if (!sentence) return;
      if (sentence.length <= maxLength) {
        pieces.push(sentence);
        return;
      }
      const clauses = sentence.match(/[^,;:]+[,;:]*/g) || [sentence];
      let clauseBuffer = '';
      clauses.forEach((rawClause) => {
        const clause = rawClause.trim();
        if (!clause) return;
        if (!clauseBuffer) {
          clauseBuffer = clause;
        } else if (clauseBuffer.length + 1 + clause.length <= maxLength) {
          clauseBuffer += ` ${clause}`;
        } else {
          if (clauseBuffer.length <= maxLength) pieces.push(clauseBuffer);
          else pieces.push(...splitWordsByLength(clauseBuffer, maxLength));
          clauseBuffer = clause;
        }
      });
      if (clauseBuffer) {
        if (clauseBuffer.length <= maxLength) pieces.push(clauseBuffer);
        else pieces.push(...splitWordsByLength(clauseBuffer, maxLength));
      }
    });

    const chunks = [];
    let current = '';
    pieces.forEach((piece) => {
      if (!current) {
        current = piece;
      } else if (current.length + 1 + piece.length <= maxLength) {
        current += ` ${piece}`;
      } else {
        chunks.push(current);
        current = piece;
      }
    });
    if (current) chunks.push(current);
    return chunks.length ? chunks : [cleanText];
  }

  function isPuterSignedIn() {
    if (puterUser) return true;
    try {
      return Boolean(window.puter && window.puter.auth && typeof window.puter.auth.isSignedIn === 'function' && window.puter.auth.isSignedIn());
    } catch (err) {
      return false;
    }
  }

  function destroyAudioElement(audio) {
    if (!audio) return;
    try {
      audio.pause();
      if (typeof audio.removeAttribute === 'function') audio.removeAttribute('src');
      if (typeof audio.load === 'function') audio.load();
    } catch (err) {
      /* Ignore audio elements already torn down by the browser. */
    }
  }

  function puterErrorInfo(err) {
    if (typeof err === 'string') return { code: '', message: err, status: 0, joined: err.toLowerCase() };
    const root = err && typeof err === 'object' ? err : {};
    const nested = root.error && typeof root.error === 'object' ? root.error : {};
    const rawErrorString = typeof root.error === 'string' ? root.error.trim() : '';
    const code = String(nested.code || root.code || rawErrorString || nested.type || root.type || '').trim();
    const message = String(
      nested.message
      || root.message
      || nested.msg
      || root.msg
      || ''
    ).trim();
    const status = Number(nested.status || root.status || root.statusCode || root.status_code || (root.response && root.response.status) || 0) || 0;
    return { code, message, status, joined: `${code} ${message}`.toLowerCase() };
  }

  function parsePuterRetryAfter(err) {
    if (!err || typeof err !== 'object') return 0;
    const nested = err.error && typeof err.error === 'object' ? err.error : {};
    const rootHeaders = err.headers && typeof err.headers === 'object' ? err.headers : {};
    const nestedHeaders = nested.headers && typeof nested.headers === 'object' ? nested.headers : {};
    const raw = nested.retry_after ?? err.retry_after ?? nested.retryAfter ?? err.retryAfter
      ?? rootHeaders['retry-after'] ?? nestedHeaders['retry-after'];
    if (raw === undefined || raw === null) return 0;
    return parseRetryAfter(raw);
  }

  function mapPuterTtsError(err) {
    const info = puterErrorInfo(err);
    const joined = info.joined;
    const status = info.status;

    if (/insufficient_funds|insufficient funds|not enough funding|allowance|credit|funds/.test(joined) || status === 402) {
      return new AppError('puter_funds', tr('Tu saldo mensual de Puter se agotó. La cuenta gratis se renueva cada mes. Uso la voz del navegador mientras tanto.', 'Your Puter monthly balance is used up. The free account renews every month. I use the browser voice meanwhile.'), {
        puterCode: 'insufficient_funds',
        status: status || 402
      });
    }
    if (/too_many_requests|rate.?limit|too many requests|concurrent/.test(joined) || status === 429) {
      const wait = Math.max(1, Math.ceil(parsePuterRetryAfter(err) || 10));
      return new AppError('puter_rate_limit', tr(`Puter alcanzó su límite de solicitudes. Espera ${wait} s.`, `Puter reached its request limit. Wait ${wait} s.`), {
        retryAfter: wait,
        puterCode: 'too_many_requests',
        status: 429
      });
    }
    if (/input_too_large|too large|3000|3,000/.test(joined) || status === 413) {
      return new AppError('puter_too_large', tr('El texto supera los 3,000 caracteres por llamada de Puter. Prueba con un mensaje más corto.', 'The text is over Puter\'s 3,000 character limit per call. Try a shorter message.'), {
        puterCode: 'input_too_large',
        status: 413
      });
    }
    if (/auth_canceled|auth_required|not signed in|not authenticated|unauthor|popup_blocked|auth_window_closed|401|403/.test(joined) || status === 401 || status === 403) {
      return new AppError('puter_auth', tr('Inicia sesión con Puter para escuchar la voz neural.', 'Sign in with Puter to hear the neural voice.'), {
        action: 'settings',
        puterCode: info.code || 'auth_required',
        status
      });
    }
    if (/bad_request|field_invalid|invalid_audio_response|voice|model|provider/.test(joined) || status === 400) {
      return new AppError('puter_voice', tr('Puter no pudo crear el audio con esa voz. Prueba otra voz en Ajustes. Uso la voz del navegador como respaldo.', 'Puter could not create the audio with that voice. Try another voice in Settings. Using the browser voice as a fallback.'), {
        puterCode: info.code || 'bad_request',
        status
      });
    }
    if (/network|failed to fetch|timeout|load failed|offline/.test(joined)) {
      return new AppError('puter_network', tr('No se pudo conectar con Puter. Uso la voz del navegador como respaldo.', 'Could not connect to Puter. Using the browser voice as a fallback.'), {
        puterCode: info.code || 'network_error',
        status
      });
    }
    return new AppError('puter_tts', tr('Puter no pudo crear el audio. Uso la voz del navegador como respaldo.', 'Puter could not create the audio. Using the browser voice as a fallback.'), {
      puterCode: info.code || 'error',
      status
    });
  }

  function normalizePuterAudio(result) {
    if (result && typeof result.play === 'function' && typeof result.pause === 'function') return result;
    if (typeof result === 'string' && result) return new Audio(result);
    throw new AppError('puter_tts', tr('Puter devolvió un audio que no se pudo reproducir. Uso la voz del navegador como respaldo.', 'Puter returned audio that could not be played. Using the browser voice as a fallback.'), {
      puterCode: 'invalid_audio_response'
    });
  }

  function prunePuterTtsWindow(now = Date.now()) {
    puterTts.requestTimes = puterTts.requestTimes.filter((stamp) => now - stamp < PUTER_TTS_WINDOW_MS);
  }

  function recordPuterTtsError(err) {
    const code = (err && err.puterCode) || (err && err.kind) || 'error';
    const status = (err && err.status) || 0;
    puterTts.lastError = {
      code,
      status,
      message: (err && err.message) || '',
      at: Date.now()
    };
    if (err && (err.kind === 'puter_funds' || code === 'insufficient_funds' || status === 402)) {
      puterTts.fundsExhausted = true;
    }
    updateLimitsUI();
  }

  function checkPuterTtsBudget(chars) {
    const now = Date.now();
    prunePuterTtsWindow(now);
    if (puterTts.requestTimes.length >= PUTER_TTS_REQUESTS_PER_WINDOW) {
      const oldest = puterTts.requestTimes[0];
      const wait = Math.max(1, Math.ceil((oldest + PUTER_TTS_WINDOW_MS - now) / 1000));
      const err = new AppError('puter_rate_limit', tr(`Puter permite 30 solicitudes cada 10 segundos. Espera ${wait} s.`, `Puter allows 30 requests every 10 seconds. Wait ${wait} s.`), {
        retryAfter: wait,
        puterCode: 'too_many_requests',
        status: 429
      });
      recordPuterTtsError(err);
      throw err;
    }
    if (puterTts.inFlight >= PUTER_TTS_CONCURRENCY) {
      const err = new AppError('puter_rate_limit', tr('Puter permite 3 llamadas de voz a la vez. Espera a que termine la actual.', 'Puter allows 3 voice calls at once. Wait for the current one to finish.'), {
        retryAfter: 1,
        puterCode: 'too_many_requests',
        status: 429
      });
      recordPuterTtsError(err);
      throw err;
    }
    if (chars > PUTER_TTS_MAX_CHARS) {
      const err = new AppError('puter_too_large', tr('El texto supera los 3,000 caracteres por llamada de Puter. Prueba con un mensaje más corto.', 'The text is over Puter\'s 3,000 character limit per call. Try a shorter message.'), {
        puterCode: 'input_too_large',
        status: 413
      });
      recordPuterTtsError(err);
      throw err;
    }
  }

  function recordPuterTtsStart(chars) {
    const now = Date.now();
    prunePuterTtsWindow(now);
    puterTts.requestTimes.push(now);
    puterTts.inFlight += 1;
    puterTts.lastChars = Math.max(0, Math.round(chars));
    puterTts.lastVoice = getPuterVoice().id;
    puterTts.totalRequests += 1;
    updateLimitsUI();
  }

  function recordPuterTtsEnd() {
    puterTts.inFlight = Math.max(0, puterTts.inFlight - 1);
    prunePuterTtsWindow();
    updateLimitsUI();
  }

  async function callPuterTts(textChunk, voice) {
    const puter = window.puter;
    if (!puter || !puter.ai || typeof puter.ai.txt2speech !== 'function') {
      throw new AppError('puter_network', tr('Puter no está disponible. Uso la voz del navegador como respaldo.', 'Puter is not available. Using the browser voice as a fallback.'));
    }
    if (!isPuterSignedIn()) {
      throw new AppError('puter_auth', tr('Inicia sesión con Puter para escuchar la voz neural.', 'Sign in with Puter to hear the neural voice.'), {
        action: 'settings',
        puterCode: 'auth_required',
        status: 401
      });
    }
    checkPuterTtsBudget(textChunk.length);
    recordPuterTtsStart(textChunk.length);
    try {
      let result;
      try {
        // Documented positional form: text, language, voice, engine.
        result = await puter.ai.txt2speech(textChunk, voice.lang, voice.id, PUTER_TTS_ENGINE);
      } catch (err) {
        throw mapPuterTtsError(err);
      }
      const audio = normalizePuterAudio(result);
      puterTts.lastError = null;
      puterTts.fundsExhausted = false;
      refreshPuterUsage();
      return audio;
    } catch (err) {
      recordPuterTtsError(err);
      throw err;
    } finally {
      recordPuterTtsEnd();
    }
  }

  async function refreshPuterUsage() {
    const auth = window.puter && window.puter.auth;
    if (!isPuterSignedIn() || !auth || typeof auth.getMonthlyUsage !== 'function') {
      puterTts.usage = null;
      puterTts.usageLoading = false;
      puterTts.usageError = '';
      updateLimitsUI();
      return;
    }
    if (puterTts.usageLoading) return;
    puterTts.usageLoading = true;
    puterTts.usageError = '';
    updateLimitsUI();
    try {
      const usage = await auth.getMonthlyUsage();
      const info = usage && usage.allowanceInfo ? usage.allowanceInfo : null;
      if (!info) throw new Error('missing allowanceInfo');
      puterTts.usage = {
        allowance: Number(info.monthUsageAllowance),
        remaining: Number(info.remaining),
        unit: info.unit || '',
        updatedAt: Date.now()
      };
    } catch (err) {
      puterTts.usageError = tr('No se pudo leer el saldo mensual de Puter.', 'Could not read the Puter monthly balance.');
    } finally {
      puterTts.usageLoading = false;
      updateLimitsUI();
    }
  }

  async function startPuterVoice(options = {}) {
    const skipCache = Boolean(options && options.skipCache);
    stopVoice(false);
    const token = groqTtsToken;
    if (!voiceText) return;

    voiceActiveEngine = 'puter';
    voiceState = 'loading';
    voiceElapsed = 0;
    voiceLastTs = 0;
    renderVoice();

    const voice = getPuterVoice();
    const cacheKey = buildCacheKey(voiceText, voice);
    if (!skipCache) {
      const cached = await cacheGet(cacheKey);
      if (token !== groqTtsToken) return;
      if (isValidClip(cached, voice)) {
        voiceFromCache = true;
        const cachedChunks = Array.isArray(cached.chunks) && cached.chunks.length ? cached.chunks : [voiceText];
        prepareGroqAudio(cached.blobs, cachedChunks, token);
        refreshCacheBadges();
        return;
      }
    }

    if (rateLimits.puter.until > Date.now()) {
      const wait = Math.ceil((rateLimits.puter.until - Date.now()) / 1000);
      voiceState = 'idle';
      voiceActiveEngine = '';
      renderVoice();
      voiceHint.textContent = tr(`Espera ${wait} s`, `Wait ${wait} s`);
      voiceHint.classList.add('is-error');
      return;
    }

    try {
      if (!puterReady) {
        await ensurePuterLoaded();
        if (token !== groqTtsToken) return;
      }
      if (!puterReady) {
        throw new AppError('puter_network', tr('No se pudo cargar Puter. Uso la voz del navegador como respaldo.', 'Could not load Puter. Using the browser voice as a fallback.'), {
          puterCode: 'network_error'
        });
      }
      if (!isPuterSignedIn()) {
        voiceState = 'idle';
        voiceActiveEngine = '';
        voiceElapsed = 0;
        renderVoice();
        showNotice(tr('Puter pide iniciar sesión para usar la voz neural. Usa una cuenta gratis de Puter.', 'Puter asks you to sign in to use the neural voice. Use a free Puter account.'), {
          type: 'info',
          action: () => handlePuterSignIn({ thenSpeak: true, skipCache }),
          actionLabel: tr('Iniciar sesión', 'Sign in')
        });
        return;
      }
      const chunks = splitTextForTts(voiceText, PUTER_TTS_MAX_CHARS);
      if (!chunks.length) {
        voiceState = 'idle';
        voiceActiveEngine = '';
        renderVoice();
        return;
      }
      const audios = [];
      for (let i = 0; i < chunks.length; i += 1) {
        if (token !== groqTtsToken) {
          audios.forEach(destroyAudioElement);
          return;
        }
        const audio = await callPuterTts(chunks[i], voice);
        if (token !== groqTtsToken) {
          destroyAudioElement(audio);
          audios.forEach(destroyAudioElement);
          return;
        }
        audios.push(audio);
      }
      refreshPuterUsage();

      const blobs = [];
      for (let i = 0; i < audios.length; i += 1) {
        const blob = await audioToBlob(audios[i]);
        if (!blob) break;
        blobs.push(blob);
      }
      if (token !== groqTtsToken) {
        audios.forEach(destroyAudioElement);
        return;
      }

      if (blobs.length === chunks.length && blobs.length === audios.length) {
        const existing = skipCache ? await cacheGet(cacheKey) : null;
        const record = buildClipRecord(voiceText, voice, chunks, blobs, existing);
        await cachePut(record);
        if (token !== groqTtsToken) {
          audios.forEach(destroyAudioElement);
          return;
        }
        audios.forEach(destroyAudioElement);
        voiceFromCache = false;
        prepareGroqAudio(blobs, chunks, token);
        refreshCacheStats();
      } else {
        voiceFromCache = false;
        preparePuterAudio(audios, chunks, token);
      }
    } catch (err) {
      if (token !== groqTtsToken) return;
      voiceState = 'idle';
      voiceActiveEngine = '';
      voiceElapsed = 0;
      voiceFromCache = false;
      renderVoice();
      const fallback = handleVoiceError(err);
      if (fallback) startBrowserVoice();
    }
  }

  function toggleVoice() {
    hearToken += 1;
    finishHear();
    if (voiceState === 'loading') return;
    if (voiceState === 'playing' || voiceState === 'paused') {
      if (voiceState === 'playing') {
        voiceState = 'paused';
        cancelAnimationFrame(voiceRaf);
        voiceRaf = 0;
        const audio = groqAudios[groqIndex];
        if (audio) {
          audio.pause();
        } else {
          try {
            if ('speechSynthesis' in window) window.speechSynthesis.pause();
          } catch (err) {
            /* The visual pause still works without speech support. */
          }
        }
        renderVoice();
        return;
      }

      voiceState = 'playing';
      voiceLastTs = 0;
      const audio = groqAudios[groqIndex];
      if (audio) {
        const currentToken = groqTtsToken;
        const playResult = audio.play();
        if (playResult && typeof playResult.catch === 'function') {
          playResult.catch(() => {
            if (currentToken !== groqTtsToken) return;
            voiceState = 'paused';
            cancelAnimationFrame(voiceRaf);
            voiceRaf = 0;
            renderVoice();
          });
        }
        voiceRaf = requestAnimationFrame(groqTick);
      } else {
        try {
          if ('speechSynthesis' in window) window.speechSynthesis.resume();
        } catch (err) {
          /* The visual timer still resumes without speech support. */
        }
        voiceRaf = requestAnimationFrame(voiceTick);
      }
      renderVoice();
      return;
    }

    if (!voiceText) return;
    if (prefs.ttsEngine === 'puter') {
      startPuterVoice();
      return;
    }
    startBrowserVoice();
  }

  voicePlay.addEventListener('click', toggleVoice);
  voiceRegenBtn.addEventListener('click', () => regenerateAudio(voiceText));
  if (seedTutorMessage) {
    const seedRegen = seedTutorMessage.querySelector('.msg-regen');
    const seedBubble = seedTutorMessage.querySelector('.bubble');
    if (seedRegen) {
      seedRegen.addEventListener('click', () => regenerateAudio(seedBubble ? seedBubble.textContent : SEED_TUTOR_TEXT));
    }
  }

  /* ---------- Speech for the correction card ---------- */
  let speakTimer = 0;
  let hearTimer = 0;
  let hearToken = 0;
  let hearAudio = null;
  let hearUrls = [];

  function stopHearAudio() {
    if (hearAudio) {
      destroyAudioElement(hearAudio);
      hearAudio = null;
    }
    hearUrls.forEach((url) => {
      try {
        URL.revokeObjectURL(url);
      } catch (err) {
        /* Ignore revoked object URLs. */
      }
    });
    hearUrls = [];
  }

  function finishHear() {
    window.clearTimeout(speakTimer);
    window.clearTimeout(hearTimer);
    stopHearAudio();
    hearBtn.classList.remove('is-speaking');
    correctedRow.classList.remove('is-speaking');
    hearLabel.textContent = tr('Escuchar', 'Listen');
  }

  function startBrowserHear(phrase) {
    const durationMs = Math.max(1600, estimateSpeechDuration(phrase) * 1000);
    hearBtn.classList.add('is-speaking');
    correctedRow.classList.add('is-speaking');
    hearLabel.textContent = tr('Escuchando…', 'Listening…');

    speakBrowser(phrase, {
      rate: 0.84,
      onEnd: () => {
        hearTimer = window.setTimeout(finishHear, 350);
      },
      onError: () => {
        hearTimer = window.setTimeout(finishHear, durationMs);
      }
    });

    // Keep the existing visual pulse if speech is unavailable or slow.
    speakTimer = window.setTimeout(finishHear, durationMs + 700);
  }

  function startCachedHear(blob, phrase, token) {
    const url = URL.createObjectURL(blob);
    hearUrls.push(url);
    const audio = new Audio(url);
    hearAudio = audio;
    audio.addEventListener('ended', () => {
      if (token === hearToken) finishHear();
    }, { once: true });
    audio.addEventListener('error', () => {
      if (token !== hearToken) return;
      finishHear();
      showNotice(tr('No se pudo reproducir el audio de Puter. Uso la voz del navegador como respaldo.', 'Could not play the Puter audio. Using the browser voice as a fallback.'), { type: 'info' });
      startBrowserHear(phrase);
    }, { once: true });
    const playResult = audio.play();
    if (playResult && typeof playResult.catch === 'function') {
      playResult.catch((err) => {
        if (token !== hearToken) return;
        finishHear();
        if (err && err.name === 'NotAllowedError') return;
        showNotice(tr('No se pudo reproducir el audio de Puter. Uso la voz del navegador como respaldo.', 'Could not play the Puter audio. Using the browser voice as a fallback.'), { type: 'info' });
        startBrowserHear(phrase);
      });
    }
  }

  function playHearElement(audio, phrase, token) {
    hearAudio = audio;
    audio.addEventListener('ended', () => {
      if (token === hearToken) finishHear();
    }, { once: true });
    audio.addEventListener('error', () => {
      if (token !== hearToken) return;
      finishHear();
      showNotice(tr('No se pudo reproducir el audio de Puter. Uso la voz del navegador como respaldo.', 'Could not play the Puter audio. Using the browser voice as a fallback.'), { type: 'info' });
      startBrowserHear(phrase);
    }, { once: true });
    const playResult = audio.play();
    if (playResult && typeof playResult.catch === 'function') {
      playResult.catch((err) => {
        if (token !== hearToken) return;
        finishHear();
        if (err && err.name === 'NotAllowedError') return;
        showNotice(tr('No se pudo reproducir el audio de Puter. Uso la voz del navegador como respaldo.', 'Could not play the Puter audio. Using the browser voice as a fallback.'), { type: 'info' });
        startBrowserHear(phrase);
      });
    }
  }

  async function startPuterHear(phrase, token) {
    hearBtn.classList.add('is-speaking');
    correctedRow.classList.add('is-speaking');
    hearLabel.textContent = tr('Escuchando…', 'Listening…');
    try {
      const voice = getPuterVoice();
      const cached = await cacheGet(buildCacheKey(phrase, voice));
      if (token !== hearToken) return;
      if (isValidClip(cached, voice)) {
        startCachedHear(cached.blobs[0], phrase, token);
        refreshCacheBadges();
        return;
      }

      if (rateLimits.puter.until > Date.now()) {
        const wait = Math.ceil((rateLimits.puter.until - Date.now()) / 1000);
        finishHear();
        showNotice(tr(`La voz de Puter está en espera. Uso la voz del navegador. Espera ${wait} s para volver a Puter.`, `Puter voice is waiting. Using the browser voice. Wait ${wait} s to use Puter again.`), { type: 'info' });
        startBrowserHear(phrase);
        return;
      }
      if (!puterReady || !isPuterSignedIn()) {
        finishHear();
        if (puterReady && !isPuterSignedIn()) {
          showNotice(tr('Inicia sesión con Puter para escuchar la corrección con la voz neural. Mientras tanto, uso la voz del navegador.', 'Sign in with Puter to hear the correction with the neural voice. Meanwhile, I use the browser voice.'), {
            type: 'info',
            action: () => handlePuterSignIn({ thenSpeak: false }),
            actionLabel: tr('Iniciar sesión', 'Sign in')
          });
        }
        startBrowserHear(phrase);
        return;
      }

      const chunks = splitTextForTts(phrase, PUTER_TTS_MAX_CHARS);
      const freshAudio = await callPuterTts(chunks[0], voice);
      if (token !== hearToken) {
        destroyAudioElement(freshAudio);
        return;
      }
      const freshBlob = await audioToBlob(freshAudio);
      if (token !== hearToken) {
        destroyAudioElement(freshAudio);
        return;
      }
      if (freshBlob) {
        const existing = await cacheGet(buildCacheKey(phrase, voice));
        const record = buildClipRecord(phrase, voice, chunks, [freshBlob], existing);
        await cachePut(record);
        if (token !== hearToken) {
          destroyAudioElement(freshAudio);
          return;
        }
        destroyAudioElement(freshAudio);
        refreshCacheStats();
        startCachedHear(freshBlob, phrase, token);
      } else {
        playHearElement(freshAudio, phrase, token);
        refreshCacheBadges();
      }
    } catch (err) {
      if (token !== hearToken) return;
      finishHear();
      const fallback = handleVoiceError(err, { retry: () => startPuterHear(phrase, ++hearToken) });
      if (fallback) startBrowserHear(phrase);
    }
  }

  hearBtn.addEventListener('click', () => {
    stopVoice(false);
    hearToken += 1;
    const token = hearToken;
    finishHear();
    const phrase = currentCorrection ? currentCorrection.corrected : SEED_CORRECTION.corrected;

    if (prefs.ttsEngine === 'puter') {
      startPuterHear(phrase, token);
      return;
    }
    startBrowserHear(phrase);
  });

  acceptBtn.addEventListener('click', () => {
    if (accepted) return;
    accepted = true;
    correctionCard.classList.add('is-done');
    acceptBtn.classList.add('is-done');
    acceptBtn.disabled = true;
    acceptLabel.textContent = tr('¡Lo tienes!', 'Nice!');
  });

  /* ---------- Rate limit countdowns ---------- */
  function isChatRateLimited() {
    return rateLimits.chat.until > Date.now();
  }

  function clearRateLimit(scope) {
    const state = rateLimits[scope];
    if (state.timer) {
      window.clearInterval(state.timer);
      state.timer = 0;
    }
    if (state.row) {
      state.row.remove();
      state.row = null;
    }
    state.until = 0;
  }

  function updateRetryNote() {
    if (!retryNote) return;
    const now = Date.now();
    const parts = [];
    if (rateLimits.chat.until > now) {
      const wait = Math.ceil((rateLimits.chat.until - now) / 1000);
      parts.push(tr(`Chat: espera ${wait} s antes de enviar otro mensaje.`, `Chat: wait ${wait} s before sending another message.`));
    }
    if (rateLimits.puter.until > now) {
      const wait = Math.ceil((rateLimits.puter.until - now) / 1000);
      parts.push(tr(`Voz Puter: espera ${wait} s.`, `Puter voice: wait ${wait} s.`));
    }
    retryNote.hidden = parts.length === 0;
    retryNote.textContent = parts.join(' ');
  }

  function startChatRateLimit(seconds) {
    const wait = Math.max(1, Math.ceil(Number(seconds) || 30));
    const state = rateLimits.chat;
    clearRateLimit('chat');
    state.until = Date.now() + wait * 1000;

    const row = createNoticeRow('', { type: 'warn', icon: 'clock' });
    chat.insertBefore(row, typingRow);
    state.row = row;

    const tick = () => {
      const left = Math.ceil((state.until - Date.now()) / 1000);
      if (left > 0) {
        setNoticeText(row, tr(`Mateo necesita una pausa. Vuelve a intentarlo en ${left} s.`, `Mateo needs a short break. Try again in ${left} s.`));
        updateRetryNote();
        return;
      }
      window.clearInterval(state.timer);
      state.timer = 0;
      state.until = 0;
      setNoticeText(row, tr('Ya puedes intentar de nuevo. Escribe otro mensaje cuando quieras.', 'You can try again now. Write another message when you like.'));
      updateRetryNote();
      updateSendState();
      updateLimitsUI();
      window.setTimeout(() => {
        if (state.row === row && !state.timer) {
          row.remove();
          state.row = null;
        }
      }, 6000);
    };

    state.timer = window.setInterval(tick, 250);
    tick();
    updateSendState();
    updateLimitsUI();
    scrollToLatest(true);
  }

  function startPuterVoiceRateLimit(seconds) {
    const wait = Math.max(1, Math.ceil(Number(seconds) || 10));
    const state = rateLimits.puter;
    clearRateLimit('puter');
    state.until = Date.now() + wait * 1000;

    const row = createNoticeRow('', {
      type: 'warn',
      icon: 'clock',
      action: () => openSheet('limits'),
      actionLabel: tr('Ver límites', 'View limits')
    });
    chat.insertBefore(row, typingRow);
    state.row = row;

    const tick = () => {
      const left = Math.ceil((state.until - Date.now()) / 1000);
      if (left > 0) {
        setNoticeText(row, tr(`La voz de Puter alcanzó su límite de 30 solicitudes cada 10 segundos. Espera ${left} s. Mientras tanto, uso la voz del navegador.`, `Puter voice reached its limit of 30 requests every 10 seconds. Wait ${left} s. Meanwhile, I use the browser voice.`));
        updateRetryNote();
        return;
      }
      window.clearInterval(state.timer);
      state.timer = 0;
      state.until = 0;
      setNoticeText(row, tr('Ya puedes usar la voz de Puter otra vez.', 'You can use the Puter voice again now.'));
      if (voiceState === 'idle') renderVoice();
      updateRetryNote();
      updateLimitsUI();
      window.setTimeout(() => {
        if (state.row === row && !state.timer) {
          row.remove();
          state.row = null;
        }
      }, 6000);
    };

    state.timer = window.setInterval(tick, 250);
    tick();
    updateRetryNote();
    updateLimitsUI();
    scrollToLatest(true);
  }

  /* ---------- API helpers ---------- */
  function parseRetryAfter(value) {
    if (value === null || value === undefined) return 0;
    const raw = String(value).trim();
    if (!raw) return 0;
    const numeric = Number(raw);
    if (Number.isFinite(numeric) && numeric >= 0) return numeric;
    const date = Date.parse(raw);
    if (!Number.isNaN(date)) return Math.max(0, (date - Date.now()) / 1000);
    return 0;
  }

  function parseDurationSeconds(value) {
    if (!value) return 0;
    const regex = /(\d+(?:\.\d+)?)(ms|s|m|h)/g;
    let match;
    let totalMs = 0;
    while ((match = regex.exec(String(value))) !== null) {
      const amount = Number(match[1]);
      const unit = match[2];
      const factor = unit === 'h' ? 3600000 : unit === 'm' ? 60000 : unit === 'ms' ? 1 : 1000;
      totalMs += amount * factor;
    }
    return totalMs / 1000;
  }

  function computeRetryAfter(headers) {
    const retry = parseRetryAfter(headers.get('retry-after'));
    if (retry > 0) return Math.max(1, Math.ceil(retry));
    const tokenReset = parseDurationSeconds(headers.get('x-ratelimit-reset-tokens'));
    const requestReset = parseDurationSeconds(headers.get('x-ratelimit-reset-requests'));
    const fallback = tokenReset > 0 ? tokenReset : requestReset > 0 ? requestReset : 30;
    return Math.max(1, Math.ceil(fallback));
  }

  function formatResetTime(value) {
    if (!value) return '';
    const raw = String(value).trim();
    if (!raw) return '';
    const seconds = parseDurationSeconds(raw);
    if (!Number.isFinite(seconds) || seconds <= 0) return raw;
    if (seconds < 60) {
      const rounded = Math.round(seconds * 100) / 100;
      return `${rounded} s`;
    }
    if (seconds < 3600) {
      let mins = Math.floor(seconds / 60);
      let secs = Math.round((seconds - mins * 60) * 100) / 100;
      if (secs >= 60) {
        mins += 1;
        secs = 0;
      }
      return `${mins} min ${secs} s`;
    }
    const hours = Math.floor(seconds / 3600);
    let mins = Math.round((seconds - hours * 3600) / 60);
    let extra = '';
    if (mins >= 60) {
      mins = 0;
      extra = ' 0 min';
    }
    return `${hours} h ${mins} min${extra}`;
  }

  async function readErrorBody(response) {
    try {
      const text = await response.text();
      if (!text) return null;
      try {
        return JSON.parse(text);
      } catch (err) {
        return null;
      }
    } catch (err) {
      return null;
    }
  }

  function groqErrorDetail(detail) {
    if (!detail || typeof detail !== 'object') return { message: '', code: '' };
    const error = detail.error && typeof detail.error === 'object' ? detail.error : detail;
    return {
      message: asText(error.message),
      code: asText(error.code || error.type)
    };
  }

  function createGroqError(response, detail, scope) {
    const status = response.status;
    const info = groqErrorDetail(detail);

    if (status === 429) {
      return new AppError(scope === 'tts' ? 'voice_rate_limit' : 'chat_rate_limit', tr('Demasiadas solicitudes.', 'Too many requests.'), {
        retryAfter: computeRetryAfter(response.headers)
      });
    }
    if (status === 401 || status === 403) {
      return new AppError('groq_auth', tr('Tu clave de Groq no es válida. Revísala en Ajustes.', 'Your Groq key is not valid. Check it in Settings.'), { action: 'settings' });
    }
    if (status === 404 || /model_not_found|model_decommissioned/i.test(info.code) || /model/i.test(info.message) && /(not found|does not exist|not available|decommission|not supported|permission)/i.test(info.message)) {
      return new AppError('groq_model', tr('Ese modelo no está disponible para tu clave. Elige otro en Ajustes.', 'That model is not available for your key. Choose another one in Settings.'), { action: 'settings' });
    }
    if (status === 413 || /context|too long|too many tokens/i.test(info.message)) {
      return new AppError('groq_limit', tr('La solicitud es demasiado larga para el límite de tokens. Prueba con un mensaje más corto.', 'The request is too long for the token limit. Try a shorter message.'));
    }
    if (status === 400) {
      return new AppError('groq_bad', tr('Groq rechazó la solicitud. Prueba con otro modelo en Ajustes.', 'Groq rejected the request. Try another model in Settings.'), { action: 'settings' });
    }
    if (status >= 500) {
      return new AppError('groq_server', tr('Groq no está disponible ahora. Inténtalo de nuevo en un momento.', 'Groq is not available now. Try again in a moment.'));
    }
    return new AppError('groq_unknown', tr('No se pudo completar la solicitud a Groq. Inténtalo de nuevo.', 'Could not complete the Groq request. Try again.'));
  }

  function updateLimitsFromHeaders(kind, headers) {
    const target = limits[kind];
    if (!target || !headers) return;

    const readNumber = (name) => {
      const raw = headers.get(name);
      if (raw === null) return null;
      const parsed = Number(String(raw).replace(/,/g, '').trim());
      return Number.isFinite(parsed) && parsed >= 0 ? Math.round(parsed) : null;
    };

    let sawHeader = false;
    const requestLimit = readNumber('x-ratelimit-limit-requests');
    const requestRemaining = readNumber('x-ratelimit-remaining-requests');
    const tokenLimit = readNumber('x-ratelimit-limit-tokens');
    const tokenRemaining = readNumber('x-ratelimit-remaining-tokens');
    const requestReset = headers.get('x-ratelimit-reset-requests');
    const tokenReset = headers.get('x-ratelimit-reset-tokens');

    if (requestLimit !== null) {
      target.requestLimit = requestLimit;
      sawHeader = true;
    }
    if (requestRemaining !== null) {
      target.requestRemaining = requestRemaining;
      sawHeader = true;
    }
    if (tokenLimit !== null) {
      target.tokenLimit = tokenLimit;
      sawHeader = true;
    }
    if (tokenRemaining !== null) {
      target.tokenRemaining = tokenRemaining;
      sawHeader = true;
    }
    if (requestReset !== null && requestReset.trim() !== '') {
      target.requestReset = requestReset.trim();
      sawHeader = true;
    }
    if (tokenReset !== null && tokenReset.trim() !== '') {
      target.tokenReset = tokenReset.trim();
      sawHeader = true;
    }

    if (target.requestLimit !== null && target.requestRemaining !== null) {
      target.requestRemaining = Math.min(target.requestRemaining, target.requestLimit);
    }
    if (target.tokenLimit !== null && target.tokenRemaining !== null) {
      target.tokenRemaining = Math.min(target.tokenRemaining, target.tokenLimit);
    }

    if (sawHeader) {
      target.hasData = true;
      target.updatedAt = Date.now();
    }
    updateLimitsUI();
  }

  /* ---------- Limits panel rendering ---------- */
  function setMeter(element, used, limit) {
    if (!element) return;
    const pct = limit > 0 ? Math.max(0, Math.min(100, (used / limit) * 100)) : 0;
    element.style.width = `${pct.toFixed(1)}%`;
    element.classList.toggle('is-warn', pct >= 75 && pct < 100);
    element.classList.toggle('is-low', pct >= 100);
  }

  function badgeFor(limitState) {
    if (!limitState.hasData) {
      return { text: tr('Plan gratuito', 'Free plan'), className: '' };
    }
    const requestsGone = limitState.requestRemaining <= 0;
    const tokensGone = limitState.tokenRemaining !== null && limitState.tokenRemaining <= 0;
    if (requestsGone || tokensGone) {
      return { text: tr('Límite alcanzado', 'Limit reached'), className: 'is-warn' };
    }
    return { text: tr('Datos de Groq', 'Groq data'), className: 'is-live' };
  }

  function toPuterCredits(value, unit) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return null;
    return unit === 'credits' ? numeric : numeric / 1000000;
  }

  function formatCreditNumber(credits) {
    const numeric = Number(credits);
    if (!Number.isFinite(numeric)) return '0';
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(numeric);
  }

  function formatCreditAmount(credits) {
    return `${formatCreditNumber(credits)} ${tr('créditos', 'credits')}`;
  }

  function describePuterTtsError(err) {
    const code = (err && err.code) || 'error';
    const status = (err && err.status) || 0;
    const when = err && err.at ? ` (${formatClock(err.at)})` : '';
    if (code === 'insufficient_funds' || status === 402) {
      return tr(`Puter respondió 402 insufficient_funds${when}. El saldo mensual de tu cuenta se agotó. Se renueva cada mes. Mientras tanto, la app usa la voz del navegador.`, `Puter returned 402 insufficient_funds${when}. Your account monthly balance is used up. It renews every month. Meanwhile, the app uses the browser voice.`);
    }
    if (code === 'too_many_requests' || status === 429) {
      return tr(`Puter respondió 429 too_many_requests${when}. Límite de 30 solicitudes cada 10 segundos. Espera unos segundos y vuelve a intentar.`, `Puter returned 429 too_many_requests${when}. Limit of 30 requests every 10 seconds. Wait a few seconds and try again.`);
    }
    if (code === 'input_too_large') {
      return tr(`Puter rechazó el texto por tamaño (input_too_large)${when}. El máximo es 3,000 caracteres por llamada.`, `Puter rejected the text for size (input_too_large)${when}. The maximum is 3,000 characters per call.`);
    }
    if (code === 'auth_required' || code === 'auth_canceled' || status === 401 || status === 403) {
      return tr(`Puter pidió iniciar sesión${when}. Inicia sesión con tu cuenta gratis para usar la voz neural.`, `Puter asked for sign-in${when}. Sign in with your free account to use the neural voice.`);
    }
    const extra = err && err.message ? ` ${err.message}` : '';
    return tr(`Puter no pudo crear el audio (${code})${when}.${extra}`, `Puter could not create the audio (${code})${when}.${extra}`);
  }

  function renderPuterLimitCard() {
    const now = Date.now();
    prunePuterTtsWindow(now);
    const voice = getPuterVoice();
    const windowUsed = puterTts.requestTimes.length;
    const windowLeft = Math.max(0, PUTER_TTS_REQUESTS_PER_WINDOW - windowUsed);
    const inFlightUsed = puterTts.inFlight;
    const inFlightLeft = Math.max(0, PUTER_TTS_CONCURRENCY - inFlightUsed);
    const charsUsed = Math.min(PUTER_TTS_MAX_CHARS, Math.max(0, puterTts.lastChars));
    const charsLeft = Math.max(0, PUTER_TTS_MAX_CHARS - charsUsed);
    const usage = puterTts.usage;
    const signed = isPuterSignedIn();
    const usageRemaining = usage ? toPuterCredits(usage.remaining, usage.unit) : null;
    const fundsGone = puterTts.fundsExhausted || (usageRemaining !== null && usageRemaining <= 0);

    let badgeText = tr('Plan gratuito', 'Free plan');
    let badgeClass = '';
    if (fundsGone) {
      badgeText = tr('Saldo agotado', 'Balance used up');
      badgeClass = 'is-warn';
    } else if (windowLeft <= 0 || inFlightLeft <= 0) {
      badgeText = tr('Límite alcanzado', 'Limit reached');
      badgeClass = 'is-warn';
    } else if (puterTts.lastError) {
      badgeText = tr('Revisar error', 'Check error');
      badgeClass = 'is-warn';
    } else if (usage || puterTts.totalRequests > 0) {
      badgeText = tr('Datos de sesión', 'Session data');
      badgeClass = 'is-live';
    }
    puterTtsBadge.textContent = badgeText;
    puterTtsBadge.className = `limit-badge ${badgeClass}`.trim();
    puterVoiceLabel.textContent = `${voiceShort(voice)} · ${voice.lang} · neural`;

    puterReqSummary.textContent = tr(
      `${countPhrase(windowUsed, 'usada', 'usadas')} · ${countPhrase(windowLeft, 'restante', 'restantes')}`,
      `${countPhrase(windowUsed, 'used', 'used')} · ${countPhrase(windowLeft, 'left', 'left')}`
    );
    puterReqLimit.textContent = tr(`Límite: ${formatCount(PUTER_TTS_REQUESTS_PER_WINDOW)} por 10 s`, `Limit: ${formatCount(PUTER_TTS_REQUESTS_PER_WINDOW)} per 10 s`);
    if (windowUsed > 0) {
      const oldest = puterTts.requestTimes[0];
      const wait = Math.max(1, Math.ceil((oldest + PUTER_TTS_WINDOW_MS - now) / 1000));
      puterReqReset.textContent = tr(`Reinicio: en ${wait} s`, `Reset: in ${wait} s`);
    } else {
      puterReqReset.textContent = tr('Ventana móvil: 10 s', 'Sliding window: 10 s');
    }
    setMeter(puterReqMeter, windowUsed, PUTER_TTS_REQUESTS_PER_WINDOW);

    puterConcurrencySummary.textContent = tr(
      `${countPhrase(inFlightUsed, 'en curso', 'en curso')} · ${countPhrase(inFlightLeft, 'libre', 'libres')}`,
      `${countPhrase(inFlightUsed, 'in flight', 'in flight')} · ${countPhrase(inFlightLeft, 'free', 'free')}`
    );
    puterConcurrencyLimit.textContent = tr(`Límite: ${formatCount(PUTER_TTS_CONCURRENCY)} a la vez`, `Limit: ${formatCount(PUTER_TTS_CONCURRENCY)} at once`);
    puterConcurrencyHint.textContent = tr('Esta app envía 1 cada vez', 'This app sends 1 at a time');
    setMeter(puterConcurrencyMeter, inFlightUsed, PUTER_TTS_CONCURRENCY);

    puterCharsSummary.textContent = tr(
      `${countPhrase(charsUsed, 'usado', 'usados')} · ${countPhrase(charsLeft, 'restante', 'restantes')}`,
      `${countPhrase(charsUsed, 'used', 'used')} · ${countPhrase(charsLeft, 'left', 'left')}`
    );
    puterCharsLimit.textContent = tr(`Límite: ${formatCount(PUTER_TTS_MAX_CHARS)} por llamada`, `Limit: ${formatCount(PUTER_TTS_MAX_CHARS)} per call`);
    puterCharsReset.textContent = puterTts.totalRequests > 0
      ? tr(`Última llamada: ${formatCount(charsUsed)} de ${formatCount(PUTER_TTS_MAX_CHARS)}`, `Last call: ${formatCount(charsUsed)} of ${formatCount(PUTER_TTS_MAX_CHARS)}`)
      : tr('Última llamada: sin datos', 'Last call: no data yet');
    setMeter(puterCharsMeter, charsUsed, PUTER_TTS_MAX_CHARS);

    if (puterTts.fundsExhausted) {
      puterMonthlySummary.textContent = tr('0 restantes · saldo agotado', '0 left · balance used up');
      puterMonthlyLimit.textContent = tr('Puter respondió 402 insufficient_funds', 'Puter returned 402 insufficient_funds');
      puterMonthlyReset.textContent = tr('Se renueva cada mes', 'Renews every month');
      setMeter(puterMonthlyMeter, 1, 1);
    } else if (usage && usageRemaining !== null) {
      const allowance = Math.max(0, toPuterCredits(usage.allowance, usage.unit) || 0);
      const remaining = Math.max(0, usageRemaining);
      const used = Math.max(0, allowance - remaining);
      if (usageRemaining <= 0) {
        puterMonthlySummary.textContent = tr('0 restantes · saldo agotado', '0 left · balance used up');
      } else {
        puterMonthlySummary.textContent = tr(
          `${formatCreditNumber(remaining)} restantes de ${formatCreditNumber(allowance)} créditos`,
          `${formatCreditNumber(remaining)} left of ${formatCreditNumber(allowance)} credits`
        );
      }
      puterMonthlyLimit.textContent = tr(`Usado: ${formatCreditAmount(used)}`, `Used: ${formatCreditAmount(used)}`);
      puterMonthlyReset.textContent = tr(`Actualizado: ${formatClock(usage.updatedAt)}`, `Updated: ${formatClock(usage.updatedAt)}`);
      setMeter(puterMonthlyMeter, used, allowance);
    } else if (!signed) {
      puterMonthlySummary.textContent = tr('Sin sesión', 'Signed out');
      puterMonthlyLimit.textContent = tr('Inicia sesión para ver el saldo', 'Sign in to see your balance');
      puterMonthlyReset.textContent = tr('Se renueva cada mes', 'Renews every month');
      setMeter(puterMonthlyMeter, 0, 0);
    } else if (puterTts.usageLoading) {
      puterMonthlySummary.textContent = tr('Consultando…', 'Loading…');
      puterMonthlyLimit.textContent = tr('Leyendo el saldo de tu cuenta Puter', 'Reading your Puter account balance');
      puterMonthlyReset.textContent = tr('Se renueva cada mes', 'Renews every month');
      setMeter(puterMonthlyMeter, 0, 0);
    } else {
      puterMonthlySummary.textContent = tr('Sin datos de saldo', 'No balance data');
      puterMonthlyLimit.textContent = puterTts.usageError || tr('Tu cuenta de Puter no dio el saldo', 'Your Puter account did not return a balance');
      puterMonthlyReset.textContent = tr('Se renueva cada mes', 'Renews every month');
      setMeter(puterMonthlyMeter, 0, 0);
    }

    puterTtsFoot.textContent = usage
      ? tr('Saldo leído de tu cuenta de Puter. Los contadores de tasa son de esta sesión.', 'Balance read from your Puter account. Rate counters are from this session.')
      : signed
        ? tr('Puter no envía cabeceras de límites. Estos contadores son de esta sesión.', 'Puter does not send limit headers. These counters are from this session.')
        : tr('Inicia sesión con Puter para ver tu saldo mensual. Los límites de tasa son del plan gratuito.', 'Sign in with Puter to see your monthly balance. Rate limits are from the free plan.');

    if (puterTts.lastError) {
      puterTtsErrorNote.hidden = false;
      puterTtsErrorNote.textContent = describePuterTtsError(puterTts.lastError);
    } else {
      puterTtsErrorNote.hidden = true;
      puterTtsErrorNote.textContent = '';
    }
  }

  function renderLimitCard(kind) {
    if (kind === 'puter') {
      renderPuterLimitCard();
      return;
    }
    const state = limits[kind];
    const isChat = kind === 'chat';

    const reqUsed = Math.max(0, state.requestLimit - state.requestRemaining);
    const reqLeft = Math.max(0, state.requestRemaining);
    const reqReset = state.requestReset ? formatResetTime(state.requestReset) : '';
    const badge = badgeFor(state);

    if (isChat) {
      chatLimitBadge.textContent = badge.text;
      chatLimitBadge.className = `limit-badge ${badge.className}`.trim();
      chatReqSummary.textContent = tr(
        `${countPhrase(reqUsed, 'usada', 'usadas')} · ${countPhrase(reqLeft, 'restante', 'restantes')}`,
        `${countPhrase(reqUsed, 'used', 'used')} · ${countPhrase(reqLeft, 'left', 'left')}`
      );
      chatReqLimit.textContent = tr(`Límite: ${formatCount(state.requestLimit)} por día`, `Limit: ${formatCount(state.requestLimit)} per day`);
      chatReqReset.textContent = tr(`Reinicio: ${reqReset || 'sin datos aún'}`, `Reset: ${reqReset || 'no data yet'}`);
      setMeter(chatReqMeter, reqUsed, state.requestLimit);

      const tokUsed = Math.max(0, state.tokenLimit - state.tokenRemaining);
      const tokLeft = Math.max(0, state.tokenRemaining);
      const tokReset = state.tokenReset ? formatResetTime(state.tokenReset) : '';
      chatTokSummary.textContent = tr(
        `${countPhrase(tokUsed, 'usado', 'usados')} · ${countPhrase(tokLeft, 'restante', 'restantes')}`,
        `${countPhrase(tokUsed, 'used', 'used')} · ${countPhrase(tokLeft, 'left', 'left')}`
      );
      chatTokLimit.textContent = tr(`Límite: ${formatCount(state.tokenLimit)} por minuto`, `Limit: ${formatCount(state.tokenLimit)} per minute`);
      chatTokReset.textContent = tr(`Reinicio: ${tokReset || 'sin datos aún'}`, `Reset: ${tokReset || 'no data yet'}`);
      setMeter(chatTokMeter, tokUsed, state.tokenLimit);

      chatRpm.textContent = `≈ ${formatCount(state.rpm)}`;
      chatTpd.textContent = formatCount(state.dailyTokenLimit);
      chatLimitFoot.textContent = state.hasData
        ? tr(`Actualizado: ${formatClock(state.updatedAt)}. Valores leídos de las cabeceras de Groq.`, `Updated: ${formatClock(state.updatedAt)}. Values read from Groq headers.`)
        : serverProxy.chat
          ? tr('Clave del servidor activa. Aún no hay solicitudes en esta sesión.', 'Server key active. No requests in this session yet.')
          : tr('Valores iniciales del plan gratuito. Aún no hay solicitudes en esta sesión.', 'Free plan starting values. No requests in this session yet.');
    }
  }

  function updateLimitsUI() {
    chatLimitModel.textContent = prefs.model;
    puterLimitNote.hidden = prefs.provider !== 'puter';
    const voice = getPuterVoice();
    puterVoiceLabel.textContent = `${voiceShort(voice)} · ${voice.lang} · neural`;
    renderLimitCard('chat');
    renderLimitCard('puter');
    updateRetryNote();
  }

  /* ---------- Settings panel rendering ---------- */
  function keyFeedbackText() {
    if (!keyFeedback) return '';
    switch (keyFeedback.key) {
      case 'saved': return tr('Clave guardada en este navegador.', 'Key saved in this browser.');
      case 'removed': return tr('Clave quitada de este navegador.', 'Key removed from this browser.');
      case 'empty': return tr('Pega una clave de Groq antes de guardar.', 'Paste a Groq key before saving.');
      case 'store_error': return tr('No se pudo guardar la clave. Tu navegador bloquea localStorage; activa el almacenamiento del sitio e inténtalo otra vez.', 'Could not save the key. Your browser blocks localStorage; enable site storage and try again.');
      case 'remove_error': return tr('No se pudo quitar la clave porque el navegador bloquea localStorage.', 'Could not remove the key because the browser blocks localStorage.');
      default: return '';
    }
  }

  function renderKeyStatus() {
    let text = keyFeedbackText();
    let type = keyFeedback ? keyFeedback.type : '';
    const usingServer = serverProxy.chat;
    if (!text) {
      if (usingServer && groqKey) {
        text = tr('Clave guardada en este navegador como respaldo. El chat usa la clave del servidor.', 'Key saved in this browser as a backup. Chat uses the server key.');
      } else if (usingServer) {
        text = tr('El chat usa la clave del servidor. Tu clave de Ajustes es solo un respaldo.', 'Chat uses the server key. Your Settings key is only a backup.');
      } else if (groqKey) {
        text = tr('Clave guardada en este navegador.', 'Key saved in this browser.');
      } else {
        text = tr('Sin clave guardada. Pega tu clave para activar el chat con Groq.', 'No key saved. Paste your key to turn on Groq chat.');
      }
    }
    keyState.textContent = groqKey ? tr('Guardada', 'Saved') : usingServer ? tr('Del servidor', 'Server') : tr('Sin clave', 'No key');
    keyState.classList.toggle('is-set', Boolean(groqKey) || usingServer);
    keyStatus.textContent = text;
    keyStatus.classList.toggle('is-error', type === 'error');
    keyStatus.classList.toggle('is-ok', type === 'ok');
    clearKeyBtn.hidden = !groqKey;
    keyInput.placeholder = groqKey ? tr('Clave guardada. Pega otra para cambiarla', 'Key saved. Paste another to replace it') : 'gsk_...';
  }

  function puterUsageSummaryText() {
    const usesChat = prefs.provider === 'puter';
    const usesVoice = prefs.ttsEngine === 'puter';
    if (usesChat && usesVoice) return tr('el chat y la voz neural', 'chat and the neural voice');
    if (usesChat) return tr('el chat', 'chat');
    return tr('la voz neural', 'the neural voice');
  }

  function updatePuterUI() {
    const usesPuter = prefs.provider === 'puter' || prefs.ttsEngine === 'puter';
    puterSection.hidden = !usesPuter;
    const signed = Boolean(puterUser);
    puterSignOutBtn.hidden = !signed;
    puterSignInBtn.hidden = signed;
    puterStatus.classList.toggle('is-error', Boolean(puterError) && !signed && !puterBusy && !puterLoading);

    if (signed) {
      const name = puterUser.username ? tr(` como ${puterUser.username}`, ` as ${puterUser.username}`) : '';
      puterStatus.textContent = tr(`Sesión iniciada${name}. Puter usa tu cuenta para ${puterUsageSummaryText()}.`, `Signed in${name}. Puter uses your account for ${puterUsageSummaryText()}.`);
      puterSignInBtn.disabled = false;
      puterSignInBtn.textContent = tr('Iniciar sesión con Puter', 'Sign in with Puter');
      return;
    }

    if (puterBusy) {
      puterSignInBtn.disabled = true;
      puterSignInBtn.textContent = tr('Iniciando sesión…', 'Signing in…');
      puterStatus.textContent = tr('Completa el inicio de sesión en la ventana de Puter.', 'Complete sign-in in the Puter window.');
      return;
    }
    if (puterLoading) {
      puterSignInBtn.disabled = true;
      puterSignInBtn.textContent = tr('Cargando Puter…', 'Loading Puter…');
      puterStatus.textContent = tr('Cargando Puter.js desde js.puter.com…', 'Loading Puter.js from js.puter.com…');
      return;
    }
    if (puterError) {
      puterSignInBtn.disabled = false;
      puterSignInBtn.textContent = puterErrorKind === 'load' ? tr('Cargar Puter', 'Load Puter') : tr('Iniciar sesión con Puter', 'Sign in with Puter');
      puterStatus.textContent = puterError;
      return;
    }
    if (puterReady) {
      puterSignInBtn.disabled = false;
      puterSignInBtn.textContent = tr('Iniciar sesión con Puter', 'Sign in with Puter');
      const purpose = prefs.provider === 'puter' && prefs.ttsEngine === 'puter'
        ? tr('chatear y escuchar la voz neural', 'chat and listen to the neural voice')
        : prefs.provider === 'puter'
          ? tr('chatear sin clave', 'chat without a key')
          : tr('escuchar la voz neural', 'listen to the neural voice');
      puterStatus.textContent = tr(`Puter está listo. Inicia sesión para ${purpose}.`, `Puter is ready. Sign in to ${purpose}.`);
      return;
    }
    puterSignInBtn.disabled = false;
    puterSignInBtn.textContent = tr('Iniciar sesión con Puter', 'Sign in with Puter');
    puterStatus.textContent = tr('Puter abre una ventana para iniciar sesión. Necesitas una cuenta gratis de Puter y permitir ventanas emergentes.', 'Puter opens a window to sign in. You need a free Puter account and pop-up windows allowed.');
  }

  function updateSettingsUI() {
    uiLangRadios.forEach((radio) => {
      radio.checked = radio.value === prefs.uiLang;
    });
    if (uiLangFlag) uiLangFlag.textContent = prefs.uiLang === 'en' ? 'English' : 'Español';
    providerRadios.forEach((radio) => {
      radio.checked = radio.value === prefs.provider;
    });
    ttsRadios.forEach((radio) => {
      radio.checked = radio.value === prefs.ttsEngine;
    });
    puterVoiceSelect.value = getPuterVoice().id;
    puterVoicePicker.hidden = prefs.ttsEngine !== 'puter';

    if (providerFlag) {
      providerFlag.textContent = prefs.provider === 'puter'
        ? tr('Puter sin clave', 'Puter without a key')
        : serverProxy.chat
          ? tr('Groq con clave del servidor', 'Groq with server key')
          : tr('Groq es el predeterminado', 'Groq is the default');
    }
    if (groqChoiceNote) {
      groqChoiceNote.textContent = serverProxy.chat ? tr('Clave del servidor', 'Server key') : tr('Con tu clave', 'With your key');
    }

    modelSelect.value = prefs.model;
    const model = MODELS.find((item) => item.id === prefs.model) || MODELS[0];
    modelNote.textContent = tr(model.note, model.noteEn || model.note);

    if (prefs.provider === 'puter') {
      providerNote.textContent = tr('Modo sin clave. Inicia sesión con Puter y la app usará puter.ai.chat con tu cuenta. Groq sigue disponible cuando quieras.', 'No-key mode. Sign in with Puter and the app uses puter.ai.chat with your account. Groq is still available when you want.');
    } else if (serverProxy.chat) {
      providerNote.textContent = tr('Groq usa la clave guardada en el servidor del sitio. La clave nunca llega a este navegador. Tu clave de Ajustes solo se usa como respaldo si el servidor no tiene clave.', 'Groq uses the key stored on the site server. The key never reaches this browser. Your Settings key is only a backup if the server has no key.');
    } else {
      providerNote.textContent = tr('Usa tu clave de Groq en Ajustes y el modelo que elijas. Las llamadas van directas a Groq desde este navegador.', 'Use your Groq key in Settings and the model you choose. Calls go directly to Groq from this browser.');
    }

    if (prefs.ttsEngine === 'puter') {
      ttsNote.textContent = tr('Puter neural lee los mensajes de Mateo con voz de España o México. No necesita clave de Groq. La primera vez puede pedir una cuenta gratis de Puter. La voz del navegador queda como respaldo sin conexión.', 'Puter neural reads Mateo\'s messages with a voice from Spain or Mexico. It needs no Groq key. The first time it may ask for a free Puter account. The browser voice stays as an offline fallback.');
    } else {
      ttsNote.textContent = tr('La voz del navegador lee los mensajes de Mateo en español. Es el respaldo sin conexión; Puter neural suena más natural.', 'The browser voice reads Mateo\'s messages in Spanish. It is the offline fallback; Puter neural sounds more natural.');
    }

    renderKeyStatus();
    updatePuterUI();
  }

  function isChatReady() {
    if (prefs.provider === 'puter') return Boolean(puterUser);
    return Boolean(serverProxy.chat || groqKey);
  }

  function updateSetupState() {
    const ready = isChatReady();
    if (ready) {
      setupBanner.hidden = true;
    } else {
      setupBanner.hidden = false;
      if (prefs.provider === 'puter') {
        setupText.textContent = tr('Inicia sesión con Puter para chatear.', 'Sign in with Puter to chat.');
        setupAction.textContent = tr('Iniciar sesión', 'Sign in');
      } else {
        setupText.textContent = tr('Añade tu clave de Groq para chatear.', 'Add your Groq key to chat.');
        setupAction.textContent = tr('Añadir clave', 'Add key');
      }
    }

    if (ready) {
      input.placeholder = tr('Escribe en español…', 'Write in Spanish…');
    } else if (prefs.provider === 'puter') {
      input.placeholder = tr('Inicia sesión para chatear…', 'Sign in to chat…');
    } else {
      input.placeholder = tr('Añade tu clave para chatear…', 'Add your key to chat…');
    }
    updateSendState();
  }

  /* ---------- Sheets (settings and limits) ---------- */
  function setBackgroundInert(inert) {
    [topBar, workspace, sidePanel, chat, composerWrap].forEach((element) => {
      if (!element) return;
      if ('inert' in element) {
        element.inert = inert;
      } else if (inert) {
        element.setAttribute('aria-hidden', 'true');
      } else {
        element.removeAttribute('aria-hidden');
      }
    });
  }

  function startPuterLimitsTicker() {
    if (puterLimitsTimer) return;
    puterLimitsTimer = window.setInterval(() => {
      if (activeSheet === 'limits') renderLimitCard('puter');
    }, 1000);
  }

  function stopPuterLimitsTicker() {
    if (!puterLimitsTimer) return;
    window.clearInterval(puterLimitsTimer);
    puterLimitsTimer = 0;
  }

  function openSheet(name, options = {}) {
    if (!activeSheet) {
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    activeSheet = name;

    sheetLayer.hidden = false;
    settingsPanel.hidden = name !== 'settings';
    limitsPanel.hidden = name !== 'limits';
    setBackgroundInert(true);

    if (name === 'settings') {
      keyInput.value = '';
      keyFeedback = null;
      updateSettingsUI();
      refreshServerProxy();
      if ((prefs.provider === 'puter' || prefs.ttsEngine === 'puter') && !puterReady && !puterLoading) ensurePuterLoaded();
    } else {
      updateLimitsUI();
      refreshServerProxy();
      startPuterLimitsTicker();
      if (isPuterSignedIn()) refreshPuterUsage();
    }

    const panel = name === 'settings' ? settingsPanel : limitsPanel;
    panel.scrollTop = 0;

    requestAnimationFrame(() => {
      if (name === 'settings' && options.focusKey) {
        keyInput.focus({ preventScroll: true });
      } else if (name === 'settings' && options.focusPuter && !puterSignInBtn.hidden && !puterSignInBtn.disabled) {
        puterSignInBtn.focus({ preventScroll: true });
      } else {
        const closeButton = panel.querySelector('.sheet-close');
        if (closeButton) closeButton.focus({ preventScroll: true });
      }
    });
  }

  function closeSheet() {
    if (!activeSheet) return;
    sheetLayer.hidden = true;
    settingsPanel.hidden = true;
    limitsPanel.hidden = true;
    activeSheet = null;
    stopPuterLimitsTicker();
    keyInput.value = '';
    setBackgroundInert(false);
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
    lastFocused = null;
  }

  settingsBtn.addEventListener('click', () => openSheet('settings'));
  limitsBtn.addEventListener('click', () => openSheet('limits'));
  sheetBackdrop.addEventListener('click', closeSheet);
  document.querySelectorAll('[data-close-sheet]').forEach((button) => {
    button.addEventListener('click', closeSheet);
  });

  document.addEventListener('keydown', (event) => {
    if (!activeSheet) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeSheet();
      return;
    }
    if (event.key === 'Tab') {
      const panel = activeSheet === 'settings' ? settingsPanel : limitsPanel;
      const focusable = Array.from(panel.querySelectorAll('button, input, select, a[href], [tabindex]:not([tabindex="-1"])'))
        .filter((element) => !element.disabled && element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Settings interactions ---------- */
  uiLangRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      const next = radio.value === 'en' ? 'en' : 'es';
      if (next === prefs.uiLang) return;
      prefs.uiLang = next;
      savePrefs();
      applyUiLanguage();
    });
  });

  providerRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      prefs.provider = radio.value === 'puter' ? 'puter' : 'groq';
      savePrefs();
      if (prefs.provider === 'puter') {
        ensurePuterLoaded();
      }
      updateSettingsUI();
      updateSetupState();
      updateLimitsUI();
    });
  });

  modelSelect.addEventListener('change', () => {
    if (!MODELS.some((item) => item.id === modelSelect.value)) return;
    prefs.model = modelSelect.value;
    savePrefs();
    updateSettingsUI();
    updateLimitsUI();
  });

  ttsRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      prefs.ttsEngine = radio.value === 'puter' ? 'puter' : 'browser';
      savePrefs();
      stopVoice(false);
      voiceDuration = estimateSpeechDuration(voiceText);
      renderVoice();
      if (prefs.ttsEngine === 'puter') ensurePuterLoaded();
      renderVoice();
      refreshCacheBadges();
      updateSettingsUI();
      updateLimitsUI();
    });
  });

  puterVoiceSelect.addEventListener('change', () => {
    if (!PUTER_VOICES.some((voice) => voice.id === puterVoiceSelect.value)) return;
    prefs.puterVoice = puterVoiceSelect.value;
    savePrefs();
    stopVoice(false);
    voiceDuration = estimateSpeechDuration(voiceText);
    renderVoice();
    refreshCacheBadges();
    updateSettingsUI();
    updateLimitsUI();
  });

  function setKeyFeedback(key, type = '') {
    keyFeedback = { key, type };
    renderKeyStatus();
  }

  function handleSaveKey() {
    const rawValue = keyInput.value.replace(/^Bearer\s+/i, '').trim();
    if (!rawValue) {
      setKeyFeedback('empty', 'error');
      keyInput.focus({ preventScroll: true });
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, rawValue);
      if (window.localStorage.getItem(STORAGE_KEY) !== rawValue) {
        throw new Error('storage verification failed');
      }
    } catch (err) {
      setKeyFeedback('store_error', 'error');
      return;
    }

    groqKey = rawValue;
    keyInput.value = '';
    setKeyFeedback('saved', 'ok');
    updateSettingsUI();
    updateSetupState();
    updateLimitsUI();
  }

  function handleClearKey() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      setKeyFeedback('remove_error', 'error');
      return;
    }
    groqKey = '';
    setKeyFeedback('removed', '');
    updateSettingsUI();
    updateSetupState();
    updateLimitsUI();
  }

  saveKeyBtn.addEventListener('click', handleSaveKey);
  clearKeyBtn.addEventListener('click', handleClearKey);
  keyInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSaveKey();
    }
  });
  keyInput.addEventListener('input', () => {
    if (keyFeedback && keyFeedback.type === 'error') {
      keyFeedback = null;
      renderKeyStatus();
    }
  });

  function nudgeSetupFromAction() {
    if (prefs.provider === 'puter') {
      openSheet('settings', { focusPuter: true });
      if (puterReady && !puterUser && !puterBusy) {
        handlePuterSignIn();
      }
    } else {
      openSheet('settings', { focusKey: true });
    }
  }
  setupAction.addEventListener('click', nudgeSetupFromAction);

  clearCacheBtn.addEventListener('click', async () => {
    if (audioCache.clearing) return;
    audioCache.clearing = true;
    clearCacheBtn.disabled = true;
    const hadClips = audioCache.count > 0;
    const ok = await cacheClearAll();
    audioCache.clearing = false;
    clearCacheBtn.disabled = false;
    audioCache.feedback = ok
      ? { key: hadClips ? 'cleared' : 'empty', type: 'ok' }
      : { key: 'error', type: 'error' };
    await refreshCacheStats();
    renderCacheFeedback();
  });

  reviewBtn.addEventListener('click', () => {
    if (currentCorrection && !correctionCard.hidden) {
      correctionCard.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
      hearBtn.click();
      return;
    }
    input.focus({ preventScroll: true });
  });

  /* ---------- Puter.js integration ---------- */
  function mapPuterError(err) {
    const info = puterErrorInfo(err);
    const joined = info.joined;
    const status = info.status;

    if (/popup_blocked/.test(joined)) {
      return new AppError('puter_auth', tr('El navegador bloqueó la ventana de Puter. Permite ventanas emergentes e inténtalo otra vez.', 'The browser blocked the Puter window. Allow pop-up windows and try again.'), { action: 'settings' });
    }
    if (/auth_window_closed/.test(joined)) {
      return new AppError('puter_auth', tr('La ventana de Puter se cerró antes de terminar. Inicia sesión otra vez.', 'The Puter window closed before sign-in finished. Sign in again.'), { action: 'settings' });
    }
    if (/unsupported_origin/.test(joined) || /origin/.test(joined)) {
      return new AppError('puter_auth', tr('Puter necesita una dirección http o https. Abre la app publicada o en localhost.', 'Puter needs an http or https address. Open the published app or localhost.'), { action: 'settings' });
    }
    if (/not signed in|not authenticated|unauthor|auth_canceled|auth_required|401|session|token/.test(joined)) {
      return new AppError('puter_auth', tr('Tu sesión de Puter no está activa. Inicia sesión otra vez en Ajustes.', 'Your Puter session is not active. Sign in again in Settings.'), { action: 'settings' });
    }
    if (/insufficient_funds|insufficient funds|not enough funding/.test(joined) || status === 402) {
      return new AppError('puter_limit', tr('Tu saldo mensual de Puter se agotó o no alcanza para esta solicitud. Revisa tu cuenta en Puter.', 'Your Puter monthly balance is used up or is not enough for this request. Check your Puter account.'), {
        action: 'limits',
        puterCode: 'insufficient_funds',
        status: 402
      });
    }
    if (/too_many_requests|rate.?limit|too many requests/.test(joined) || status === 429) {
      return new AppError('puter_limit', tr('Puter alcanzó su límite de solicitudes. Espera unos segundos e inténtalo otra vez.', 'Puter reached its request limit. Wait a few seconds and try again.'), {
        puterCode: 'too_many_requests',
        status: 429
      });
    }
    if (/insufficient|credit|balance|payment|funds|usage|quota|limit|rate/.test(joined)) {
      return new AppError('puter_limit', tr('Puter no pudo completar la solicitud. Revisa el saldo o los límites de tu cuenta de Puter.', 'Puter could not complete the request. Check your Puter account balance or limits.'));
    }
    return new AppError('puter_error', tr('Puter no pudo responder. Inténtalo de nuevo en un momento.', 'Puter could not reply. Try again in a moment.'));
  }

  async function syncPuterSession() {
    try {
      const auth = window.puter && window.puter.auth;
      if (!auth || typeof auth.isSignedIn !== 'function' || !auth.isSignedIn()) {
        puterUser = null;
        puterTts.usage = null;
        puterTts.usageError = '';
        return;
      }
      let user = null;
      try {
        if (typeof auth.getUser === 'function') user = await auth.getUser();
      } catch (err) {
        user = null;
      }
      puterUser = { username: asText(user && user.username) };
      puterError = '';
      puterErrorKind = '';
    } catch (err) {
      puterUser = null;
    }
  }

  function injectPuterScript() {
    if (window.puter) {
      puterReady = true;
      return Promise.resolve(window.puter);
    }
    if (puterScriptPromise) return puterScriptPromise;

    puterScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = PUTER_SCRIPT_URL;
      script.async = true;
      script.dataset.puterSdk = 'true';
      script.onload = () => {
        puterScriptPromise = null;
        if (window.puter) {
          puterReady = true;
          resolve(window.puter);
        } else {
          reject(new Error(tr('Puter no está disponible. Recarga la página e inténtalo otra vez.', 'Puter is not available. Reload the page and try again.')));
        }
      };
      script.onerror = () => {
        puterScriptPromise = null;
        script.remove();
        reject(new Error(tr('No se pudo cargar Puter.js. Revisa tu conexión e inténtalo otra vez.', 'Could not load Puter.js. Check your connection and try again.')));
      };
      document.head.appendChild(script);
    });
    return puterScriptPromise;
  }

  function ensurePuterLoaded() {
    if (puterReady) return Promise.resolve(window.puter);
    if (puterLoadPromise) return puterLoadPromise;
    puterLoading = true;
    puterError = '';
    puterErrorKind = '';
    updatePuterUI();

    puterLoadPromise = injectPuterScript()
      .then(async () => {
        puterLoading = false;
        await syncPuterSession();
        updatePuterUI();
        updateSetupState();
        updateSendState();
        updateLimitsUI();
        if (puterUser) refreshPuterUsage();
        return window.puter;
      })
      .catch((err) => {
        puterLoading = false;
        puterError = (err && err.message) || tr('No se pudo cargar Puter.js. Revisa tu conexión.', 'Could not load Puter.js. Check your connection.');
        puterErrorKind = 'load';
        updatePuterUI();
        updateLimitsUI();
        return null;
      })
      .finally(() => {
        puterLoadPromise = null;
      });
    return puterLoadPromise;
  }

  async function handlePuterSignIn(options = {}) {
    const thenSpeak = Boolean(options && options.thenSpeak);
    const skipCache = Boolean(options && options.skipCache);
    if (puterLoading || puterBusy) return;
    if (!puterReady) {
      ensurePuterLoaded().then(() => {
        if (puterReady && thenSpeak) handlePuterSignIn({ thenSpeak: true, skipCache });
      });
      return;
    }
    const auth = window.puter && window.puter.auth;
    if (!auth || typeof auth.signIn !== 'function') {
      puterError = tr('Puter no está listo. Recarga la página e inténtalo otra vez.', 'Puter is not ready. Reload the page and try again.');
      puterErrorKind = 'auth';
      updatePuterUI();
      return;
    }

    puterBusy = true;
    puterError = '';
    puterErrorKind = '';
    updatePuterUI();

    let signedInNow = false;
    try {
      // Call signIn directly from the click so the browser allows the popup.
      const signInPromise = auth.signIn();
      await signInPromise;
      await syncPuterSession();
      if (!puterUser) {
        puterError = tr('No se pudo leer tu cuenta de Puter. Inténtalo otra vez.', 'Could not read your Puter account. Try again.');
        puterErrorKind = 'auth';
      } else {
        signedInNow = true;
      }
    } catch (err) {
      const mapped = mapPuterError(err);
      puterError = mapped.message;
      puterErrorKind = 'auth';
      if (thenSpeak) {
        const mappedPair = lookupPair(mapped.message);
        const suffixEs = 'También puedes elegir la voz del navegador en Ajustes.';
        const suffixEn = 'You can also choose the browser voice in Settings.';
        const combined = mappedPair && typeof mappedPair === 'object'
          ? { es: `${mappedPair.es} ${suffixEs}`, en: `${mappedPair.en} ${suffixEn}` }
          : `${mapped.message} ${tr(suffixEs, suffixEn)}`;
        showNotice(combined, {
          type: 'info',
          action: () => handlePuterSignIn({ thenSpeak: true, skipCache }),
          actionLabel: tr('Iniciar sesión', 'Sign in')
        });
      }
    } finally {
      puterBusy = false;
      updatePuterUI();
      updateSetupState();
      updateSendState();
      updateLimitsUI();
    }

    if (signedInNow) {
      refreshPuterUsage();
      if (thenSpeak) startPuterVoice({ skipCache });
    }
  }

  async function handlePuterSignOut() {
    const auth = window.puter && window.puter.auth;
    if (!auth || typeof auth.signOut !== 'function') return;
    puterBusy = true;
    puterError = '';
    puterErrorKind = '';
    updatePuterUI();
    try {
      await auth.signOut();
      puterUser = null;
      puterTts.usage = null;
      puterTts.usageError = '';
      if (prefs.ttsEngine === 'puter') stopVoice(false);
    } catch (err) {
      puterError = tr('No se pudo cerrar la sesión de Puter. Inténtalo otra vez.', 'Could not sign out of Puter. Try again.');
      puterErrorKind = 'auth';
    } finally {
      puterBusy = false;
      updatePuterUI();
      updateSetupState();
      updateSendState();
      updateLimitsUI();
    }
  }

  puterSignInBtn.addEventListener('click', () => handlePuterSignIn());
  puterSignOutBtn.addEventListener('click', handlePuterSignOut);

  /* ---------- Tutor request building and parsing ---------- */
  function trimHistory() {
    while (chatHistory.length > MAX_HISTORY) chatHistory.shift();
  }

  function buildApiMessages() {
    return [
      { role: 'system', content: SYSTEM_PROMPT },
      ...chatHistory.slice(-MAX_HISTORY).map((message) => ({ role: message.role, content: message.content }))
    ];
  }

  function stripModelWrappers(raw) {
    let text = String(raw === null || raw === undefined ? '' : raw).trim();
    text = text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
    if (/^```/.test(text)) {
      text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
    }
    return text;
  }

  function extractBalancedJson(text) {
    for (let start = text.indexOf('{'); start !== -1; start = text.indexOf('{', start + 1)) {
      let depth = 0;
      let inString = false;
      let escaped = false;
      for (let i = start; i < text.length; i += 1) {
        const ch = text[i];
        if (inString) {
          if (escaped) escaped = false;
          else if (ch === '\\') escaped = true;
          else if (ch === '"') inString = false;
          continue;
        }
        if (ch === '"') {
          inString = true;
        } else if (ch === '{') {
          depth += 1;
        } else if (ch === '}') {
          depth -= 1;
          if (depth === 0) {
            try {
              return JSON.parse(text.slice(start, i + 1));
            } catch (err) {
              break;
            }
          }
        }
      }
    }
    return null;
  }

  function parseTutorPayload(raw, originalTextValue) {
    const text = stripModelWrappers(raw);
    let data = null;
    try {
      data = JSON.parse(text);
    } catch (err) {
      data = extractBalancedJson(text);
    }

    if (data && typeof data === 'object' && !Array.isArray(data)) {
      let reply = asText(data.reply);
      if (!reply) reply = asText(data.message);
      if (!reply) reply = asText(data.response);

      if (reply) {
        let correction = null;
        const rawCorrection = data.correction;
        if (rawCorrection && typeof rawCorrection === 'object' && !Array.isArray(rawCorrection)) {
          const original = asText(rawCorrection.original) || asText(originalTextValue);
          const corrected = asText(rawCorrection.corrected);
          const reason = asText(rawCorrection.reason);
          if (original && corrected && normalizeText(original) !== normalizeText(corrected)) {
            correction = {
              original,
              corrected,
              reason: reason || 'Revisa esta frase.'
            };
          }
        }
        return {
          reply,
          correction,
          topic: cleanTopic(data.topic, Boolean(correction))
        };
      }
    }

    if (text && !/^[{[]/.test(text)) {
      return {
        reply: text,
        correction: null,
        topic: 'Práctica · A1'
      };
    }

    throw new AppError('parse', tr('La respuesta del tutor no tuvo el formato esperado. Inténtalo de nuevo.', 'The tutor reply did not have the expected format. Try again.'));
  }

  const FEMININE_SINGULAR_NOUNS = 'hambre|sed|prisa|suerte|gente|ropa|agua|leche|fruta|comida|tarea|energía|paciencia|importancia';
  const FEMININE_PLURAL_NOUNS = 'ganas|personas|cosas|palabras|preguntas|respuestas|bebidas|comidas|frutas|verduras|tareas|clases|lecciones';

  function localGrammarCorrection(sentence) {
    const original = asText(sentence);
    if (!original) return null;
    const singularPattern = new RegExp(`\\bmucho\\s+(${FEMININE_SINGULAR_NOUNS})\\b`, 'i');
    const pluralPattern = new RegExp(`\\bmuchos\\s+(${FEMININE_PLURAL_NOUNS})\\b`, 'i');
    let corrected = original;
    let noun = '';
    let isPlural = false;
    const singularMatch = corrected.match(singularPattern);
    const pluralMatch = singularMatch ? null : corrected.match(pluralPattern);
    if (singularMatch) {
      noun = singularMatch[1].toLowerCase();
      corrected = corrected.replace(singularPattern, (whole, word) => {
        const replacement = /^[A-ZÁÉÍÓÚÜÑ]/.test(whole) ? 'Mucha' : 'mucha';
        return `${replacement} ${word}`;
      });
    } else if (pluralMatch) {
      noun = pluralMatch[1].toLowerCase();
      isPlural = true;
      corrected = corrected.replace(pluralPattern, (whole, word) => {
        const replacement = /^[A-ZÁÉÍÓÚÜÑ]/.test(whole) ? 'Muchas' : 'muchas';
        return `${replacement} ${word}`;
      });
    } else {
      return null;
    }

    let removedYo = false;
    if (!isPlural) {
      const yoMatch = corrected.match(/\bYo\s+tengo\b/i);
      if (yoMatch) {
        const replacement = /^Yo/.test(yoMatch[0]) ? 'Tengo' : 'tengo';
        corrected = corrected.replace(/\bYo\s+tengo\b/i, replacement);
        removedYo = true;
      }
    }

    if (normalizeText(corrected) === normalizeText(original)) return null;
    const nounLabel = noun.charAt(0).toUpperCase() + noun.slice(1);
    let reason = isPlural
      ? `«${nounLabel}» es femenina: decimos «muchas ${noun}».`
      : `«${nounLabel}» es femenina: decimos «mucha ${noun}».`;
    if (removedYo) reason += ' También puedes omitir «yo».';
    return {
      original,
      corrected,
      reason,
      topic: 'Gramática · A1'
    };
  }

  function applyGrammarFallback(payload, text) {
    const local = localGrammarCorrection(text);
    if (!local) return payload;
    if (!payload.correction) {
      return { ...payload, correction: local, topic: local.topic };
    }
    if (localGrammarCorrection(payload.correction.corrected)) {
      return { ...payload, correction: local, topic: local.topic };
    }
    return payload;
  }

  async function refreshServerProxy() {
    if (!GROQ_STATUS_URL) {
      serverProxy.chat = false;
      serverProxy.tts = false;
      serverProxy.error = '';
      serverProxy.checked = true;
      updateSettingsUI();
      updateSetupState();
      updateLimitsUI();
      return serverProxy;
    }
    if (serverProxy.loading) return serverProxy;
    serverProxy.loading = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(GROQ_STATUS_URL, {
        method: 'GET',
        cache: 'no-store',
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`status ${response.status}`);
      const data = await response.json();
      serverProxy.chat = Boolean(data && data.chat === true);
      serverProxy.tts = Boolean(data && data.tts === true);
      serverProxy.error = '';
    } catch (err) {
      serverProxy.chat = false;
      serverProxy.tts = false;
      serverProxy.error = '';
    } finally {
      window.clearTimeout(timeout);
      serverProxy.loading = false;
      serverProxy.checked = true;
      updateSettingsUI();
      updateSetupState();
      updateLimitsUI();
    }
    return serverProxy;
  }

  async function requestGroqChatDirect() {
    const apiKey = groqKey;
    if (!apiKey) {
      throw new AppError('groq_auth', tr('Añade tu clave de Groq para chatear.', 'Add your Groq key to chat.'), { action: 'settings' });
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 35000);
    let response;

    try {
      response = await fetch(GROQ_CHAT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: prefs.model,
          messages: buildApiMessages(),
          max_completion_tokens: 900,
          response_format: { type: 'json_object' }
        }),
        signal: controller.signal
      });
    } catch (err) {
      window.clearTimeout(timeout);
      if (err && err.name === 'AbortError') {
        throw new AppError('groq_timeout', tr('Groq tardó demasiado en responder. Inténtalo de nuevo.', 'Groq took too long to reply. Try again.'));
      }
      throw new AppError('groq_network', tr('No se pudo conectar con Groq. Revisa tu conexión e inténtalo de nuevo.', 'Could not connect to Groq. Check your connection and try again.'));
    }

    updateLimitsFromHeaders('chat', response.headers);

    if (!response.ok) {
      const detail = await readErrorBody(response);
      window.clearTimeout(timeout);
      throw createGroqError(response, detail, 'chat');
    }

    let data;
    try {
      data = await response.json();
    } catch (err) {
      window.clearTimeout(timeout);
      throw new AppError('groq_bad', tr('Groq devolvió una respuesta que no se pudo leer. Inténtalo de nuevo.', 'Groq returned a reply that could not be read. Try again.'));
    }
    window.clearTimeout(timeout);

    const content = data && data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content
      : '';
    const text = asText(content);
    if (!text) throw new AppError('groq_empty', tr('Groq no devolvió texto. Inténtalo de nuevo.', 'Groq did not return text. Try again.'));
    return text;
  }

  async function requestGroqChatProxy() {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 35000);
    let response;

    try {
      response = await fetch(GROQ_CHAT_PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: prefs.model,
          messages: buildApiMessages(),
          max_completion_tokens: 900,
          response_format: { type: 'json_object' }
        }),
        signal: controller.signal
      });
    } catch (err) {
      window.clearTimeout(timeout);
      if (err && err.name === 'AbortError') {
        throw new AppError('groq_timeout', tr('Groq tardó demasiado en responder. Inténtalo de nuevo.', 'Groq took too long to reply. Try again.'));
      }
      throw new AppError('groq_network', tr('No se pudo conectar con Groq. Revisa tu conexión e inténtalo de nuevo.', 'Could not connect to Groq. Check your connection and try again.'));
    }

    updateLimitsFromHeaders('chat', response.headers);

    if (!response.ok) {
      const detail = await readErrorBody(response);
      window.clearTimeout(timeout);
      const info = groqErrorDetail(detail);
      if (response.status === 503 && info.code === 'server_key_missing') {
        throw new AppError('server_key_missing', tr('El servidor no tiene la clave de Groq. Añade tu clave en Ajustes para seguir.', 'The server has no Groq key. Add your key in Settings to continue.'), { action: 'settings' });
      }
      if (response.status === 401 || response.status === 403) {
        throw new AppError('server_key_invalid', tr('La clave de Groq del servidor no es válida. Añade tu clave en Ajustes o revisa el secreto del sitio.', 'The site server Groq key is not valid. Add your key in Settings or check the site secret.'), { action: 'settings' });
      }
      throw createGroqError(response, detail, 'chat');
    }

    let data;
    try {
      data = await response.json();
    } catch (err) {
      window.clearTimeout(timeout);
      throw new AppError('groq_bad', tr('Groq devolvió una respuesta que no se pudo leer. Inténtalo de nuevo.', 'Groq returned a reply that could not be read. Try again.'));
    }
    window.clearTimeout(timeout);

    const content = data && data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content
      : '';
    const text = asText(content);
    if (!text) throw new AppError('groq_empty', tr('Groq no devolvió texto. Inténtalo de nuevo.', 'Groq did not return text. Try again.'));
    return text;
  }

  async function requestGroqChat() {
    if (serverProxy.chat) {
      try {
        return await requestGroqChatProxy();
      } catch (err) {
        if (err instanceof AppError && (err.kind === 'server_key_missing' || err.kind === 'server_key_invalid')) {
          serverProxy.chat = false;
          serverProxy.error = err.message;
          updateSettingsUI();
          updateSetupState();
          updateLimitsUI();
          if (groqKey) return requestGroqChatDirect();
          throw new AppError('groq_auth', err.message, { action: 'settings' });
        }
        throw err;
      }
    }
    return requestGroqChatDirect();
  }

  function extractPuterText(response) {
    if (typeof response === 'string') return response.trim();
    if (!response) return '';
    const message = response.message;
    if (typeof message === 'string') return message.trim();
    const content = message && typeof message === 'object' ? message.content : response.content;
    if (typeof content === 'string') return content.trim();
    if (Array.isArray(content)) {
      return content.map((block) => {
        if (typeof block === 'string') return block;
        if (block && typeof block.text === 'string') return block.text;
        if (block && typeof block.content === 'string') return block.content;
        return '';
      }).join('').trim();
    }
    if (typeof response.text === 'string') return response.text.trim();
    return '';
  }

  async function requestPuterChat() {
    const puter = window.puter;
    if (!puter || !puter.ai || typeof puter.ai.chat !== 'function') {
      puterReady = false;
      throw new AppError('puter_auth', tr('Puter no está cargado. Abre Ajustes y vuelve a iniciar sesión.', 'Puter is not loaded. Open Settings and sign in again.'), { action: 'settings' });
    }
    const signed = puter.auth && typeof puter.auth.isSignedIn === 'function' ? puter.auth.isSignedIn() : Boolean(puterUser);
    if (!signed) {
      puterUser = null;
      throw new AppError('puter_auth', tr('Inicia sesión con Puter en Ajustes para chatear sin clave.', 'Sign in with Puter in Settings to chat without a key.'), { action: 'settings' });
    }

    let response;
    try {
      response = await puter.ai.chat(buildApiMessages(), { normalize: true });
    } catch (err) {
      throw mapPuterError(err);
    }

    const text = extractPuterText(response);
    if (!text) throw new AppError('puter_empty', tr('Puter no devolvió texto. Inténtalo de nuevo.', 'Puter did not return text. Try again.'));
    refreshPuterUsage();
    return text;
  }

  /* ---------- Chat error handling ---------- */
  function handleChatError(err) {
    const actionToSettings = () => openSheet('settings');
    const generic = tr('No se pudo obtener la respuesta. Inténtalo de nuevo.', 'Could not get a reply. Try again.');

    if (!(err instanceof AppError)) {
      showNotice(generic, { type: 'error' });
      return;
    }

    if (err.kind === 'chat_rate_limit') {
      startChatRateLimit(err.retryAfter || 30);
      return;
    }
    if (err.kind === 'puter_auth') {
      puterUser = null;
      puterError = err.message;
      puterErrorKind = 'auth';
      updatePuterUI();
      updateSetupState();
      showNotice(err.message, { type: 'error', action: actionToSettings });
      return;
    }
    if (err.kind === 'puter_limit' || err.kind === 'puter_error' || err.kind === 'puter_empty') {
      const toLimits = err.kind === 'puter_limit' && err.action === 'limits';
      showNotice(err.message, {
        type: 'error',
        action: toLimits ? () => openSheet('limits') : '',
        actionLabel: tr('Ver límites', 'View limits')
      });
      return;
    }

    const needsSettings = ['groq_auth', 'groq_model', 'groq_bad', 'parse'].includes(err.kind);
    showNotice(err.message || generic, {
      type: 'error',
      action: needsSettings ? actionToSettings : ''
    });
  }

  function handleVoiceError(err, options = {}) {
    const retry = typeof options.retry === 'function' ? options.retry : () => startPuterVoice();
    const audioGeneric = tr('No se pudo crear el audio. Prueba otra vez o elige la voz del navegador en Ajustes.', 'Could not create the audio. Try again or choose the browser voice in Settings.');
    if (!(err instanceof AppError)) {
      showNotice(audioGeneric, {
        type: 'error',
        action: () => openSheet('settings')
      });
      return false;
    }
    if (err.kind === 'puter_auth') {
      puterError = err.message || tr('Inicia sesión con Puter para escuchar la voz neural.', 'Sign in with Puter to hear the neural voice.');
      puterErrorKind = 'auth';
      updatePuterUI();
      showNotice(tr('Inicia sesión con Puter para escuchar la voz neural. También puedes elegir la voz del navegador en Ajustes.', 'Sign in with Puter to hear the neural voice. You can also choose the browser voice in Settings.'), {
        type: 'info',
        action: () => handlePuterSignIn({ thenSpeak: true }),
        actionLabel: tr('Iniciar sesión', 'Sign in')
      });
      return false;
    }
    if (err.kind === 'puter_funds') {
      showNotice(err.message, {
        type: 'error',
        action: () => openSheet('limits'),
        actionLabel: tr('Ver límites', 'View limits')
      });
      return true;
    }
    if (err.kind === 'puter_rate_limit') {
      startPuterVoiceRateLimit(err.retryAfter || 10);
      return true;
    }
    if (err.kind === 'puter_too_large' || err.kind === 'puter_voice' || err.kind === 'puter_network' || err.kind === 'puter_tts') {
      const retryable = err.kind === 'puter_network' || err.kind === 'puter_tts';
      showNotice(err.message || tr('Puter no pudo crear el audio. Uso la voz del navegador como respaldo.', 'Puter could not create the audio. Using the browser voice as a fallback.'), {
        type: 'error',
        action: retryable ? retry : () => openSheet('settings'),
        actionLabel: retryable ? tr('Reintentar', 'Retry') : tr('Cambiar voz', 'Change voice')
      });
      return true;
    }
    showNotice(err.message || audioGeneric, {
      type: 'error',
      action: () => openSheet('settings')
    });
    return false;
  }

  /* ---------- Composer ---------- */
  function resizeInput() {
    input.style.height = 'auto';
    const next = Math.min(Math.max(input.scrollHeight, 46), 96);
    input.style.height = `${next}px`;
  }

  function updateSendState() {
    const hasDraft = input.value.trim().length > 0;
    const blocked = isWaiting || isChatRateLimited();
    sendBtn.disabled = blocked;
    sendBtn.classList.toggle('ready', hasDraft && !blocked);
    if (isWaiting) {
      sendBtn.setAttribute('aria-label', tr('Esperando la respuesta de Mateo', 'Waiting for Mateo\'s reply'));
    } else if (isChatRateLimited()) {
      sendBtn.setAttribute('aria-label', tr('Espera por límite de tasa', 'Wait for the rate limit'));
    } else {
      sendBtn.setAttribute('aria-label', tr('Enviar mensaje', 'Send message'));
    }
  }

  async function submitMessage() {
    const text = input.value.trim();
    if (!text) {
      input.focus({ preventScroll: true });
      return;
    }
    if (isWaiting) return;
    if (isChatRateLimited()) {
      updateSendState();
      return;
    }
    if (!isChatReady()) {
      nudgeSetup();
      openSheet('settings', {
        focusKey: prefs.provider === 'groq',
        focusPuter: prefs.provider === 'puter'
      });
      return;
    }

    const provider = prefs.provider;
    const userRow = createMessage('user', text);
    chat.insertBefore(userRow, typingRow);
    input.value = '';
    resizeInput();

    chatHistory.push({ role: 'user', content: text });
    trimHistory();

    isWaiting = true;
    setTyping(true);
    updateSendState();
    scrollToLatest(true);
    input.focus({ preventScroll: true });

    try {
      const raw = provider === 'puter' ? await requestPuterChat() : await requestGroqChat();
      const payload = applyGrammarFallback(parseTutorPayload(raw, text), text);

      if (payload.correction) {
        renderCorrection(payload.correction);
        chat.insertBefore(correctionCard, typingRow);
      } else {
        currentCorrection = null;
        correctionCard.hidden = true;
      }

      const tutorRow = createMessage('tutor', payload.reply);
      chat.insertBefore(tutorRow, typingRow);
      chatHistory.push({ role: 'assistant', content: payload.reply });
      trimHistory();
      setVoiceTarget(payload.reply, true);
      scrollToLatest(true);
    } catch (err) {
      const lastIndex = chatHistory.length - 1;
      if (lastIndex >= 0 && chatHistory[lastIndex].role === 'user' && chatHistory[lastIndex].content === text) {
        chatHistory.pop();
      }
      handleChatError(err);
    } finally {
      isWaiting = false;
      setTyping(false);
      updateSendState();
      scrollToLatest(true);
    }
  }

  input.addEventListener('input', () => {
    resizeInput();
    updateSendState();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      submitMessage();
    }
  });
  input.addEventListener('focus', () => {
    // Wait for the mobile keyboard to finish opening, then keep the newest message in view.
    setTimeout(syncViewport, 280);
    setTimeout(syncViewport, 520);
  });
  composer.addEventListener('submit', (event) => {
    event.preventDefault();
    submitMessage();
  });

  /* ---------- Initialize ---------- */
  applyStaticTranslations();
  refreshRegenLabels();
  renderCorrection(SEED_CORRECTION);
  renderVoice();
  updateSettingsUI();
  updateLimitsUI();
  updateSetupState();
  updateCacheUI();
  refreshCacheStats();
  resizeInput();
  updateSendState();
  syncViewport();

  if (prefs.provider === 'puter' || prefs.ttsEngine === 'puter') {
    ensurePuterLoaded();
  }
  refreshServerProxy();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncViewport);
  }
})();
