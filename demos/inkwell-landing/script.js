/* ==========================================================================
   Inkwell — landing page interactions
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- Header: soft background after scroll ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 14);
  }
  if (header) {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  function setMenu(open) {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
  }
  if (toggle && mobileMenu && header) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', function (event) {
      if (toggle.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 940) setMenu(false);
    });
  }

  /* ---------- Scroll reveal ---------- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-ready');
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('[data-reveal]'), function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Hero: a page being written, then read ---------- */
  var hero = document.querySelector('.hero');
  var heroMock = document.querySelector('.hero-mock');

  function wrapWords(root, spans) {
    Array.prototype.slice.call(root.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        var frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var span = document.createElement('span');
            span.className = 'w';
            span.textContent = part;
            spans.push(span);
            frag.appendChild(span);
          }
        });
        root.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        wrapWords(node, spans);
      }
    });
  }

  if (hero && heroMock) {
    if (reduceMotion) {
      hero.classList.add('is-live');
    } else {
      var clock = 360;
      var groups = [];
      Array.prototype.forEach.call(heroMock.querySelectorAll('[data-words]'), function (p) {
        var spans = [];
        wrapWords(p, spans);
        groups.push(spans);
      });
      groups.forEach(function (spans, groupIndex) {
        if (groupIndex > 0) clock += 380;
        spans.forEach(function (span) {
          span.style.setProperty('--d', String(clock));
          clock += 26;
        });
      });

      var live = false;
      var goLive = function () {
        if (live) return;
        live = true;
        hero.classList.add('is-live');
      };
      if ('IntersectionObserver' in window) {
        var heroObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              goLive();
              heroObserver.disconnect();
            }
          });
        }, { threshold: 0.15 });
        heroObserver.observe(heroMock);
        window.setTimeout(goLive, 2200);
      } else {
        goLive();
      }
    }
  }

  /* ---------- Pricing: monthly / yearly ---------- */
  var billingButtons = Array.prototype.slice.call(document.querySelectorAll('.billing-opt'));
  function setBilling(period) {
    billingButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-billing') === period;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-monthly][data-yearly]'), function (el) {
      el.textContent = period === 'yearly' ? el.getAttribute('data-yearly') : el.getAttribute('data-monthly');
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-bill-note]'), function (el) {
      el.textContent = period === 'yearly' ? el.getAttribute('data-bill-yearly') : el.getAttribute('data-bill-monthly');
    });
  }
  billingButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setBilling(btn.getAttribute('data-billing'));
    });
  });

  /* ---------- FAQ: keep one answer open ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ---------- Try the margin: a small, offline reading demo ---------- */
  var SAMPLES = [
    'I keep saying yes to meetings I don’t need. I think it’s because I’m afraid of seeming unhelpful, but every yes is a no to the work that matters. Maybe I should block Tuesday mornings for writing, like I did in October.',
    'Dear M, I’m sorry I didn’t call when I heard. I told myself I was busy, and maybe that was true. But the truth is I didn’t know what to say. I should write to you properly this week, before the month ends.',
    'The idea keeps coming back: a small paper notebook that helps you think, not just store things. Every time I try to explain it, people ask if it’s just another notes app. I don’t know how to say that the point isn’t the notes. The point is the thinking.'
  ];

  var STOP = new Set((
    'about after again all also always and another any are because been before being but can could did does doing don ' +
    'for from had has have her here hers him his how into isn it its just like maybe more most much must not now off ' +
    'one only other our out over own same should some something such than that the their theirs them then there these ' +
    'they thing things think this those through too under until very want was were what when where which while who ' +
    'whom why will with won would you your yours'
  ).split(' '));

  function cap(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  /* Reads the shape of a page — hedges, turns, feelings, repeats, loose ends.
     Rule-based and local: nothing leaves the browser. */
  function readPage(raw) {
    var text = raw.replace(/\s+/g, ' ').trim();
    if (text.length < 50) {
      return [{ kind: 'Inkwell', body: 'Keep going. A few more honest sentences, and the page will start to show you something.' }];
    }
    var lower = text.toLowerCase();
    var found = {};

    // Pattern: hedges, rules and turns
    var hedge = lower.match(/\b(maybe|perhaps|probably|kind of|sort of|i guess|i suppose)\b/);
    var should = lower.match(/\b(should|must|have to|need to|ought to|supposed to)\b/);
    var turn = lower.match(/\b(but|however|although|though|yet)\b/);
    if (hedge && should) {
      found.pattern = { kind: 'Pattern', body: '“' + cap(hedge[1]) + '” and “' + should[1] + '” both appear here. One is a question, the other is a rule. Which do you mean?' };
    } else if (hedge) {
      found.pattern = { kind: 'Pattern', body: 'You hedge with “' + hedge[1] + '”. Try one plain sentence: what do you actually want?' };
    } else if (should) {
      found.pattern = { kind: 'Pattern', body: 'Count the “' + should[1] + '”s. What would you choose if no one were watching?' };
    } else if (turn) {
      found.pattern = { kind: 'Pattern', body: 'You turn a corner at “' + turn[1].toLowerCase() + '”. Read the sentence after it on its own. It may be the real point.' };
    }

    // Question: softened claims and named feelings
    var think = text.match(/\bI (think|feel|guess|suppose|believe)\b/i);
    var feel = text.match(/\b(afraid|scared|worried|anxious|nervous|guilty|sorry|ashamed|embarrassed)\b/i);
    if (think && feel) {
      found.question = { kind: 'Question', body: 'You wrote “' + think[0] + '…”, then “' + feel[1].toLowerCase() + '”. What would you say if you didn’t need to soften it?' };
    } else if (feel) {
      var feeling = feel[1].toLowerCase();
      found.question = { kind: 'Question', body: 'You named “' + feeling + '”. Finish this line: “I feel ' + feeling + ' because…” Then ask whether that’s the whole story.' };
    } else if (think) {
      found.question = { kind: 'Question', body: 'You wrote “' + think[0] + '…”. Say the same thing without softening it. What changes?' };
    } else if (/\?/.test(text)) {
      found.question = { kind: 'Question', body: 'You end on a question. Leave it open for tonight, then answer it in one line tomorrow.' };
    }

    // Thread: the word you keep returning to, or a loop you named
    var words = lower.match(/[a-z'’]{4,}/g) || [];
    var counts = {};
    var topWord = null;
    var topCount = 0;
    words.forEach(function (w) {
      if (/['’]/.test(w) || STOP.has(w)) return;
      counts[w] = (counts[w] || 0) + 1;
      if (counts[w] > topCount || (counts[w] === topCount && topWord && w.length > topWord.length)) {
        topCount = counts[w];
        topWord = w;
      }
    });
    var back = text.match(/\b(again|still|every time|lately|recently|keeps?|kept|comes back|came back|used to)\b/i);
    if (topCount >= 2) {
      found.thread = { kind: 'Thread', body: 'You come back to “' + topWord + '” ' + (topCount === 2 ? 'twice' : topCount + ' times') + '. That may be the real subject of this page.' };
    } else if (back) {
      found.thread = { kind: 'Thread', body: '“' + back[0].toLowerCase() + '” — there’s a loop here. Find an earlier page on this and see what you already knew.' };
    }

    // Next step: a time already on the page, or a question left open
    var when = text.match(/\b(tomorrow|tonight|today|this week|this month|next week|next month|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i);
    if (when) {
      found.next = { kind: 'Next step', body: '“' + cap(when[0]) + '” is already on the page. Give it an hour and a place, and it becomes a decision.' };
    } else if (/\bI (don['’]?t|do not) know\b/i.test(text)) {
      found.next = { kind: 'Next step', body: '“I don’t know” is a good place to write from. List three possible answers — even bad ones.' };
    }

    var order = ['question', 'pattern', 'next', 'thread'];
    var picked = order.map(function (key) { return found[key]; }).filter(Boolean).slice(0, 3);

    var fallbacks = [
      { kind: 'Inkwell', body: 'Read it back once and underline the sentence that surprises you. That is where the thinking is.' },
      { kind: 'Question', body: 'What are you not saying yet? Write one sentence you would only tell someone you trust.' },
      { kind: 'Inkwell', body: 'Nothing here is finished, and it does not need to be. A page is allowed to wonder.' }
    ];
    for (var i = 0; i < fallbacks.length && picked.length < 3; i++) {
      var skip = picked.some(function (p) { return p.kind === fallbacks[i].kind || p.body === fallbacks[i].body; });
      if (!skip) picked.push(fallbacks[i]);
    }
    return picked;
  }

  var demo = document.getElementById('demo');
  if (demo) {
    var demoText = document.getElementById('demo-text');
    var demoCount = document.getElementById('demo-count');
    var demoNotes = document.getElementById('demo-notes');
    var demoStatus = document.getElementById('demo-status');
    var demoRun = document.getElementById('demo-run');
    var demoRunLabel = demoRun ? demoRun.querySelector('.btn-label') : null;
    var chips = Array.prototype.slice.call(demo.querySelectorAll('.chip[data-sample]'));
    var readingTimer = null;

    var updateCount = function () {
      var t = demoText.value.trim();
      var n = t ? t.split(/\s+/).length : 0;
      demoCount.textContent = n + (n === 1 ? ' word' : ' words');
    };

    var renderNotes = function (notes, animate) {
      demoNotes.innerHTML = '';
      notes.forEach(function (note, index) {
        var item = document.createElement('div');
        item.className = 'dnote' + (animate ? ' is-new' : '');
        item.style.setProperty('--n', String(index));
        var kind = document.createElement('p');
        kind.className = 'dnote-kind';
        kind.textContent = note.kind;
        var body = document.createElement('p');
        body.className = 'dnote-text';
        body.textContent = note.body;
        item.appendChild(kind);
        item.appendChild(body);
        demoNotes.appendChild(item);
      });
      demoStatus.textContent = notes.length + (notes.length === 1 ? ' note' : ' notes');
    };

    var endReading = function () {
      demo.classList.remove('is-reading');
      if (demoRun) demoRun.disabled = false;
      if (demoRunLabel) demoRunLabel.textContent = 'Read my page';
    };

    var read = function (delay) {
      if (readingTimer) window.clearTimeout(readingTimer);
      var notes = readPage(demoText.value);
      if (!delay || reduceMotion) {
        endReading();
        renderNotes(notes, false);
        return;
      }
      demo.classList.add('is-reading');
      demoStatus.textContent = 'Reading…';
      if (demoRun) demoRun.disabled = true;
      if (demoRunLabel) demoRunLabel.textContent = 'Reading…';
      readingTimer = window.setTimeout(function () {
        endReading();
        renderNotes(notes, true);
      }, delay);
    };

    var syncChips = function () {
      var value = demoText.value.trim();
      chips.forEach(function (chip) {
        var index = Number(chip.getAttribute('data-sample'));
        var isMatch = SAMPLES[index] && SAMPLES[index].trim() === value;
        chip.classList.toggle('is-active', !!isMatch);
      });
    };

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var index = Number(chip.getAttribute('data-sample'));
        if (!SAMPLES[index]) return;
        demoText.value = SAMPLES[index];
        syncChips();
        updateCount();
        read(650);
      });
    });
    demoText.addEventListener('input', function () {
      syncChips();
      updateCount();
    });
    demoText.addEventListener('keydown', function (event) {
      if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
        event.preventDefault();
        read(650);
      }
    });
    if (demoRun) {
      demoRun.addEventListener('click', function () { read(650); });
    }

    // Start from the first sample so the margin is never empty on arrival.
    demoText.value = SAMPLES[0];
    syncChips();
    updateCount();
    renderNotes(readPage(demoText.value), false);
  }

  /* ---------- Invite form: validate and confirm on the page ---------- */
  var inviteForm = document.getElementById('invite-form');
  if (inviteForm) {
    var inviteEmail = document.getElementById('invite-email');
    var inviteNote = document.getElementById('invite-note');
    var inviteBtn = inviteForm.querySelector('button[type="submit"]');
    var inviteLabel = inviteBtn ? inviteBtn.querySelector('.btn-label') : null;
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    inviteForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (inviteForm.classList.contains('is-done')) return;
      var value = inviteEmail.value.trim();
      if (!EMAIL_RE.test(value)) {
        inviteForm.classList.add('is-error');
        inviteEmail.setAttribute('aria-invalid', 'true');
        inviteNote.textContent = 'That email doesn’t look right. Mind checking it?';
        inviteEmail.focus();
        return;
      }
      inviteForm.classList.remove('is-error');
      inviteForm.classList.add('is-done');
      inviteEmail.removeAttribute('aria-invalid');
      inviteEmail.disabled = true;
      if (inviteBtn) inviteBtn.disabled = true;
      if (inviteLabel) inviteLabel.textContent = 'You’re on the list';
      inviteNote.textContent = 'Thank you. We’ll write to you when your invitation is ready.';
    });

    inviteEmail.addEventListener('input', function () {
      if (inviteForm.classList.contains('is-error')) {
        inviteForm.classList.remove('is-error');
        inviteEmail.removeAttribute('aria-invalid');
        inviteNote.textContent = 'No spam. One letter when your invitation is ready.';
      }
    });
  }
})();
