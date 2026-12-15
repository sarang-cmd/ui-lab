(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector("[data-header]");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  /* ---------- Sticky header shadow ---------- */
  if (header) {
    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  if (header && navToggle && navMenu) {
    const setMenu = (open) => {
      navMenu.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      header.classList.toggle("menu-open", open);
    };

    const isMenuOpen = () => navToggle.getAttribute("aria-expanded") === "true";

    navToggle.addEventListener("click", () => {
      setMenu(!isMenuOpen());
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (isMenuOpen() && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980 && isMenuOpen()) {
        setMenu(false);
      }
    });
  }

  /* ---------- Pricing billing toggle ---------- */
  const billingButtons = Array.from(document.querySelectorAll(".billing-option"));
  const priceAmounts = Array.from(document.querySelectorAll(".plan .amount"));
  const billingNotes = Array.from(document.querySelectorAll("[data-plan-billing]"));
  const billingStatus = document.getElementById("billing-status");

  if (billingButtons.length) {
    const setBilling = (period, animate) => {
      if (period !== "annual" && period !== "monthly") return;

      billingButtons.forEach((button) => {
        const active = button.dataset.billing === period;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      priceAmounts.forEach((amount) => {
        const nextValue = amount.dataset[period];
        if (!nextValue || amount.textContent === nextValue) return;

        amount.textContent = nextValue;
        if (animate && !reduceMotion.matches) {
          amount.classList.remove("is-changing");
          void amount.offsetWidth;
          amount.classList.add("is-changing");
        }
      });

      billingNotes.forEach((note) => {
        note.textContent = note.dataset[period] || "";
      });

      if (billingStatus) {
        billingStatus.textContent =
          period === "annual"
            ? "Showing yearly prices. Save 20 percent."
            : "Showing monthly prices.";
      }
    };

    billingButtons.forEach((button) => {
      button.addEventListener("click", () => setBilling(button.dataset.billing, true));
    });

    setBilling("annual", false);
  }

  /* ---------- FAQ accordion ---------- */
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));

  const setFaqItem = (item, open) => {
    const button = item.querySelector(".faq-question");
    const panel = item.querySelector(".faq-answer");
    if (!button || !panel) return;

    item.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    panel.toggleAttribute("inert", !open);
    panel.setAttribute("aria-hidden", String(!open));
  };

  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");
    if (!button) return;

    setFaqItem(item, item.classList.contains("is-open"));

    button.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");

      faqItems.forEach((otherItem) => {
        if (otherItem !== item) setFaqItem(otherItem, false);
      });
      setFaqItem(item, willOpen);
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealElements = Array.from(document.querySelectorAll("[data-reveal]"));

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  /* ---------- Active navigation link ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-menu > a[href^="#"]'));
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length) {
    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
      });
    };

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );

    trackedSections.forEach((section) => spyObserver.observe(section));
  }
})();
