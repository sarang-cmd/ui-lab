(() => {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const gsap = window.gsap;

  /* ------------------------------------------------------------------
     Split the headline into words, letter masks and letters.
     The text stays visible without JavaScript; GSAP only hides it
     once it is ready to animate.
  ------------------------------------------------------------------ */
  $$("[data-split]").forEach((source) => {
    const text = (source.textContent || "").trim();
    const fragment = document.createDocumentFragment();

    text.split(/\s+/).forEach((word, wordIndex) => {
      if (wordIndex > 0) fragment.appendChild(document.createTextNode(" "));

      const wordEl = document.createElement("span");
      wordEl.className = "word";

      Array.from(word).forEach((letter) => {
        const mask = document.createElement("span");
        mask.className = "char-mask";

        const char = document.createElement("span");
        char.className = "char";
        char.textContent = letter;

        mask.appendChild(char);
        wordEl.appendChild(mask);
      });

      fragment.appendChild(wordEl);
    });

    source.replaceWith(fragment);
  });

  /* ------------------------------------------------------------------
     Reservation buttons - lightweight feedback until checkout exists.
  ------------------------------------------------------------------ */
  const toast = $("#toast");
  let toastTimer;

  $$(".js-reserve").forEach((button) => {
    button.addEventListener("click", () => {
      if (!toast) return;
      toast.textContent = "Reservations open soon. Morrow One ships in spring.";
      toast.classList.add("is-visible");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.classList.remove("is-visible");
      }, 3800);
    });
  });

  /* If the CDN fails, stop here. All content is already visible. */
  if (!gsap) return;

  const ScrollTrigger = window.ScrollTrigger;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ------------------------------------------------------------------
     Scroll-linked backdrop and footer indicator.
     The sticky hero hides three gradient layers; layers 2 and 3 fade in
     as the page scrolls, so phones only animate opacity and transform.
  ------------------------------------------------------------------ */
  const footFill = $("#footFill");
  const toneIndex = $("#toneIndex");
  const toneName = $("#toneName");
  const tones = [
    { index: "01", name: "Warm" },
    { index: "02", name: "Dusk" },
    { index: "03", name: "Cool" }
  ];
  let currentTone = 0;

  function updateFoot(progress) {
    const p = gsap.utils.clamp(0, 1, progress);
    if (footFill) footFill.style.transform = `scaleX(${p.toFixed(4)})`;

    const nextTone = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
    if (nextTone !== currentTone) {
      currentTone = nextTone;
      if (toneIndex) toneIndex.textContent = tones[nextTone].index;
      if (toneName) toneName.textContent = tones[nextTone].name;
    }
  }

  if (ScrollTrigger) {
    ScrollTrigger.config({ ignoreMobileResize: true });

    gsap.set(".bg__layer--1", { yPercent: -2.4 });
    gsap.set(".bg__layer--2", { yPercent: 2.8 });
    gsap.set(".bg__layer--3", { yPercent: -2.8 });

    const backdropTimeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: ".hero-scroll",
        start: "top top",
        end: "bottom bottom",
        scrub: reduceMotion.matches ? true : 0.55,
        invalidateOnRefresh: true,
        onUpdate(self) {
          updateFoot(self.progress);
        }
      }
    });

    backdropTimeline
      .to(".bg__layer--2", { opacity: 1, duration: 1 }, 0)
      .to(".bg__layer--3", { opacity: 1, duration: 1 }, 1)
      .to(".bg__layer--1", { yPercent: 2.8, duration: 2 }, 0)
      .to(".bg__layer--2", { yPercent: -2.8, duration: 2 }, 0)
      .to(".bg__layer--3", { yPercent: 2.4, duration: 2 }, 0);
  }

  /* ------------------------------------------------------------------
     Entrance: headline reveals letter by letter, then the supporting
     copy and card settle in. Everything is transform/opacity only.
  ------------------------------------------------------------------ */
  const chars = $$(".headline .char");
  let entranceStarted = false;

  function startAmbient() {
    if (reduceMotion.matches) return;

    gsap.to(".product-float", {
      y: -8,
      duration: 4.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });

    gsap.to(".chip--battery .chip__inner", {
      y: -6,
      duration: 3.3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });

    gsap.to(".chip--quiet .chip__inner", {
      y: 6,
      duration: 3.7,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 0.25
    });
  }

  function runEntrance() {
    if (entranceStarted) return;
    entranceStarted = true;

    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete() {
        gsap.set(chars, { clearProps: "willChange" });
        startAmbient();
      }
    });

    timeline
      .to(".topbar > *", { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07 }, 0.04)
      .to(".orbit", { autoAlpha: 1, duration: 1.2, ease: "power2.out" }, 0.1)
      .to(chars, { yPercent: 0, duration: 1.0, ease: "power3.out", stagger: 0.04 }, 0.24)
      .to(".eyebrow", { autoAlpha: 1, y: 0, duration: 0.6 }, 0.24)
      .to(
        ".product-float",
        { autoAlpha: 1, y: 0, scale: 1, rotationY: 0, duration: 1.25, ease: "expo.out" },
        0.34
      )
      .to(".lede", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.82)
      .to(".actions", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.94)
      .to(".proof", { autoAlpha: 1, y: 0, duration: 0.7 }, 1.04)
      .to(".chip", { autoAlpha: 1, duration: 0.35, ease: "power2.out", stagger: 0.12 }, 1.0)
      .to(
        ".chip__inner",
        { y: 0, scale: 1, duration: 0.65, ease: "back.out(1.8)", stagger: 0.12 },
        1.0
      )
      .to(
        ".seal__body",
        { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.7)" },
        1.16
      );
  }

  if (!reduceMotion.matches) {
    /* Hide the pieces before first paint, then animate when fonts settle. */
    gsap.set(chars, { yPercent: 125, willChange: "transform" });
    gsap.set(".topbar > *", { autoAlpha: 0, y: -10 });
    gsap.set([".eyebrow", ".lede", ".actions", ".proof"], { autoAlpha: 0, y: 16 });
    gsap.set(".orbit", { autoAlpha: 0 });
    gsap.set(".product-float", {
      autoAlpha: 0,
      y: 58,
      scale: 0.93,
      rotationY: -12,
      transformOrigin: "50% 60%"
    });
    gsap.set(".chip", { autoAlpha: 0 });
    gsap.set(".chip__inner", { y: 14, scale: 0.86 });
    gsap.set(".seal__body", { autoAlpha: 0, scale: 0.6, rotation: -35 });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runEntrance);
      window.setTimeout(runEntrance, 420);
    } else {
      runEntrance();
    }
  }

  /* ------------------------------------------------------------------
     Pointer tilt: the card's edge nearest the cursor lifts toward it,
     while a soft highlight follows the pointer. Fine pointers only.
  ------------------------------------------------------------------ */
  const hero = $(".hero");
  const tilt = $("#tilt");
  const glare = $("#cardGlare");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (hero && tilt && glare && finePointer.matches && !reduceMotion.matches) {
    const rotX = gsap.quickTo(tilt, "rotationX", { duration: 0.6, ease: "power3.out" });
    const rotY = gsap.quickTo(tilt, "rotationY", { duration: 0.6, ease: "power3.out" });
    const shiftX = gsap.quickTo(tilt, "x", { duration: 0.6, ease: "power3.out" });
    const shiftY = gsap.quickTo(tilt, "y", { duration: 0.6, ease: "power3.out" });
    const glareX = gsap.quickTo(glare, "x", { duration: 0.5, ease: "power2.out" });
    const glareY = gsap.quickTo(glare, "y", { duration: 0.5, ease: "power2.out" });
    const glareAlpha = gsap.quickTo(glare, "opacity", { duration: 0.35, ease: "power2.out" });
    const clampUnit = gsap.utils.clamp(0, 1);

    let cardWidth = tilt.offsetWidth;
    let cardHeight = tilt.offsetHeight;

    function measure() {
      cardWidth = tilt.offsetWidth;
      cardHeight = tilt.offsetHeight;
    }

    function onPointerMove(event) {
      if (event.pointerType === "touch") return;

      const rect = hero.getBoundingClientRect();
      const nx = clampUnit((event.clientX - rect.left) / rect.width) - 0.5;
      const ny = clampUnit((event.clientY - rect.top) / rect.height) - 0.5;

      /* Right / bottom edges come forward: the card turns toward the cursor. */
      rotY(nx * -18);
      rotX(ny * 14);
      shiftX(nx * 10);
      shiftY(ny * 10);

      /* The nearest edge of the card catches the highlight. */
      const localX = (nx + 0.5) * cardWidth;
      const localY = (ny + 0.5) * cardHeight;
      glareX(localX - cardWidth / 2);
      glareY(localY - cardHeight / 2);
      glareAlpha(0.85);
    }

    function resetTilt() {
      rotX(0);
      rotY(0);
      shiftX(0);
      shiftY(0);
      glareAlpha(0);
    }

    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", resetTilt, { passive: true });
    hero.addEventListener("pointercancel", resetTilt, { passive: true });
    window.addEventListener("blur", resetTilt);
    window.addEventListener("resize", measure, { passive: true });
  }

  /* Keep the dynamic viewport tidy when orientation changes. */
  if (ScrollTrigger) {
    window.addEventListener("orientationchange", () => {
      window.setTimeout(() => ScrollTrigger.refresh(), 180);
    });
  }
})();
