/* UI Lab - loads demos/index.json, then each demo's meta.json, and renders the dashboard. */
(function () {
  "use strict";

  var state = { demos: [], query: "", category: "All" };

  var els = {
    grid: document.getElementById("grid"),
    empty: document.getElementById("empty"),
    loading: document.getElementById("loading"),
    chips: document.getElementById("chips"),
    search: document.getElementById("search"),
    count: document.getElementById("count"),
    main: document.getElementById("main"),
    detail: document.getElementById("detail"),
    dTitle: document.getElementById("d-title"),
    dBlurb: document.getElementById("d-blurb"),
    dCat: document.getElementById("d-cat"),
    dRank: document.getElementById("d-rank"),
    topBack: document.getElementById("top-back"),
    dFrame: document.getElementById("d-frame"),
    dPrompt: document.getElementById("d-prompt"),
    dProcess: document.getElementById("d-process"),
    dBuilt: document.getElementById("d-built"),
    dTags: document.getElementById("d-tags"),
    dOpen: document.getElementById("d-open"),
    copy: document.getElementById("copy")
  };

  /* ---- config ---- */
  if (typeof CONFIG !== "undefined") {
    if (CONFIG.referralUrl) {
      var links = document.querySelectorAll("[data-referral]");
      for (var i = 0; i < links.length; i++) links[i].setAttribute("href", CONFIG.referralUrl);
    }
    if (CONFIG.owner) {
      var owner = document.getElementById("owner");
      if (owner) owner.textContent = CONFIG.owner;
    }
    if (CONFIG.siteTitle) document.title = CONFIG.siteTitle + " - small UI experiments";
  }

  /* ---- helpers ---- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function fetchJSON(url) {
    return fetch(url, { cache: "no-cache" }).then(function (res) {
      if (!res.ok) throw new Error(url + " -> " + res.status);
      return res.json();
    });
  }

  function safeSlug(slug) {
    return typeof slug === "string" && /^[a-z0-9][a-z0-9-]*$/i.test(slug);
  }

  /* ---- data ---- */
  function loadDemos() {
    return fetchJSON("demos/index.json")
      .catch(function () { return []; })
      .then(function (list) {
        if (!Array.isArray(list)) list = [];
        var slugs = list.filter(safeSlug);
        return Promise.all(
          slugs.map(function (slug) {
            return fetchJSON("demos/" + slug + "/meta.json")
              .then(function (meta) {
                meta = meta || {};
                meta.slug = slug;
                meta.title = meta.title || slug;
                meta.category = meta.category || "Demo";
                meta.tags = Array.isArray(meta.tags) ? meta.tags : [];
                meta.process = Array.isArray(meta.process) ? meta.process : [];
                meta.rank = typeof meta.rank === "number" && isFinite(meta.rank) ? meta.rank : 999;
                return meta;
              })
              .catch(function () { return null; });
          })
        ).then(function (all) {
          return all.filter(Boolean).map(function (demo, index) {
            demo._order = index;
            return demo;
          }).sort(function (a, b) {
            return (a.rank - b.rank) || (a._order - b._order);
          });
        });
      });
  }

  /* ---- list ---- */
  function renderChips() {
    var cats = ["All"];
    state.demos.forEach(function (demo) {
      if (cats.indexOf(demo.category) === -1) cats.push(demo.category);
    });
    els.chips.innerHTML = "";
    cats.forEach(function (cat) {
      var chip = el("button", "chip", cat);
      chip.type = "button";
      chip.setAttribute("aria-pressed", String(cat === state.category));
      chip.addEventListener("click", function () {
        state.category = cat;
        renderChips();
        renderGrid();
      });
      els.chips.appendChild(chip);
    });
  }

  function matches(demo) {
    if (state.category !== "All" && demo.category !== state.category) return false;
    if (!state.query) return true;
    var hay = [demo.title, demo.blurb, demo.category, demo.builtWith, demo.prompt]
      .concat(demo.tags)
      .join(" ")
      .toLowerCase();
    return hay.indexOf(state.query) !== -1;
  }

  function card(demo) {
    var article = el("article", "card");
    var link = el("a", "card-link");
    link.href = "#/demo/" + demo.slug;
    link.setAttribute("aria-label", demo.title);

    var thumb = el("div", "thumb");
    var hasThumb = typeof demo.thumb === "string" && demo.thumb !== "";
    if (hasThumb) {
      var img = document.createElement("img");
      img.src = "demos/" + demo.slug + "/" + demo.thumb;
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = "";
      thumb.classList.add("has-thumb");
      img.addEventListener("load", function () { thumb.classList.add("is-loaded"); });
      thumb.appendChild(img);
    }
    thumb.appendChild(el("span", "thumb-fallback", demo.title));
    if (demo.rank && demo.rank !== 999) thumb.appendChild(el("span", "rank-badge", "No. " + demo.rank));
    if (!hasThumb) {
      var frame = document.createElement("iframe");
      frame.src = "demos/" + demo.slug + "/index.html";
      frame.loading = "lazy";
      frame.setAttribute("scrolling", "no");
      frame.setAttribute("tabindex", "-1");
      frame.setAttribute("aria-hidden", "true");
      frame.setAttribute("title", "");
      frame.addEventListener("load", function () { thumb.classList.add("is-loaded"); });
      thumb.appendChild(frame);
    }

    var body = el("div", "card-body");
    body.appendChild(el("h2", null, demo.title));
    if (demo.blurb) body.appendChild(el("p", null, demo.blurb));

    var meta = el("div", "card-meta");
    meta.appendChild(el("span", "pill", demo.category));
    var tags = el("div", "tags");
    demo.tags.slice(0, 2).forEach(function (tag) { tags.appendChild(el("span", "tag", tag)); });
    meta.appendChild(tags);
    body.appendChild(meta);

    link.appendChild(thumb);
    link.appendChild(body);
    article.appendChild(link);
    return article;
  }

  function renderGrid() {
    var visible = state.demos.filter(matches);
    els.grid.innerHTML = "";
    visible.forEach(function (demo) { els.grid.appendChild(card(demo)); });

    els.loading.hidden = true;
    if (!state.demos.length) {
      els.empty.hidden = false;
      els.empty.textContent = "Demos are coming soon.";
    } else if (!visible.length) {
      els.empty.hidden = false;
      els.empty.textContent = "Nothing matches that search yet.";
    } else {
      els.empty.hidden = true;
    }
  }

  /* ---- detail ---- */
  function renderDetail(demo) {
    els.dTitle.textContent = demo.title;
    els.dBlurb.textContent = demo.blurb || "";
    els.dCat.textContent = demo.category;
    if (demo.rank && demo.rank !== 999) { els.dRank.hidden = false; els.dRank.textContent = "Rank " + demo.rank; }
    else { els.dRank.hidden = true; }
    els.dFrame.src = demo.slug ? "demos/" + demo.slug + "/index.html" : "about:blank";
    els.dPrompt.textContent = demo.prompt || "This demo has no saved prompt yet.";
    els.dProcess.innerHTML = "";
    (demo.process.length ? demo.process : ["No process notes yet."]).forEach(function (step) {
      els.dProcess.appendChild(el("li", null, step));
    });
    els.dBuilt.textContent = demo.builtWith || "";
    els.dTags.innerHTML = "";
    demo.tags.forEach(function (tag) { els.dTags.appendChild(el("span", "tag", tag)); });
    els.dOpen.href = "demos/" + demo.slug + "/index.html";
    els.copy.dataset.prompt = demo.prompt || "";
    els.copy.textContent = "Copy prompt";

    els.main.hidden = true;
    document.querySelector(".site-foot").hidden = true;
    els.detail.hidden = false;
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function renderList() {
    els.detail.hidden = true;
    els.main.hidden = false;
    document.querySelector(".site-foot").hidden = false;
    els.dFrame.src = "about:blank";
    window.scrollTo(0, 0);
  }

  function route() {
    var hash = window.location.hash || "";
    var match = hash.match(/^#\/demo\/([a-z0-9-]+)$/i);
    if (!match) { renderList(); return; }
    var demo = state.demos.filter(function (d) { return d.slug === match[1]; })[0];
    if (!demo) { renderList(); return; }
    renderDetail(demo);
  }

  /* ---- events ---- */
  els.search.addEventListener("input", function () {
    state.query = els.search.value.trim().toLowerCase();
    renderGrid();
  });

  document.getElementById("copy").addEventListener("click", function () {
    var text = els.copy.dataset.prompt || "";
    function done() {
      els.copy.textContent = "Copied";
      setTimeout(function () { els.copy.textContent = "Copy prompt"; }, 1600);
    }
    function fallback() {
      var area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); done(); } catch (e) { els.copy.textContent = "Press Ctrl+C"; }
      document.body.removeChild(area);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  });

  if (els.topBack) {
    els.topBack.addEventListener("click", function (e) {
      if (window.history.length > 1 && document.referrer) {
        e.preventDefault();
        window.history.back();
      }
    });
  }

  window.addEventListener("hashchange", route);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !els.detail.hidden) window.location.hash = "#/";
  });

  /* ---- start ---- */
  loadDemos().then(function (demos) {
    state.demos = demos;
    els.count.textContent = String(demos.length);
    renderChips();
    renderGrid();
    route();
  });
})();
