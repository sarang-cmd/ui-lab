(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{id:`clear-day`,name:`Clear day`,category:`Sky`,body:`
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M18.36 5.64l-1.41 1.41M7.05 16.95l-1.41 1.41"/>
    `},{id:`clear-night`,name:`Clear night`,category:`Sky`,body:`
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>
      <path d="M17.75 3.9l.65 1.2 1.2.65-1.2.65-.65 1.2-.65-1.2-1.2-.65 1.2-.65.65-1.2Z"/>
    `},{id:`sunrise`,name:`Sunrise`,category:`Sky`,body:`
      <path d="M3 20h18"/>
      <path d="M7.5 20a4.5 4.5 0 0 1 9 0"/>
      <path d="M12 9.75V3.5M9.5 6 12 3.5 14.5 6"/>
      <path d="M5.88 17.15 4.53 16.51M18.12 17.15l1.35-.64"/>
    `},{id:`sunset`,name:`Sunset`,category:`Sky`,body:`
      <path d="M3 20h18"/>
      <path d="M7.5 20a4.5 4.5 0 0 1 9 0"/>
      <path d="M12 3.5v6.25M9.5 7.25 12 9.75l2.5-2.5"/>
      <path d="M5.88 17.15 4.53 16.51M18.12 17.15l1.35-.64"/>
    `},{id:`partly-cloudy`,name:`Partly cloudy`,category:`Clouds`,body:`
      <circle cx="9" cy="9" r="2.5"/>
      <path d="M9 3v1.25M13.24 4.76l-.88.88M15 9h-1.25M4.76 4.76l.88.88M3 9h1.25M4.76 13.24l.88-.88"/>
      <path d="M17.5 20H13.75a3.5 3.5 0 1 1 1.8-6.5h1.95a3.25 3.25 0 1 1 0 6.5Z"/>
    `},{id:`night-clouds`,name:`Night clouds`,category:`Clouds`,body:`
      <path d="M15.65 9.9A6.3 6.3 0 1 1 8.8 3.05 4.9 4.9 0 0 0 15.65 9.9Z"/>
      <path d="M17.75 20H14.25a3.5 3.5 0 1 1 1.8-6.5h1.7a3.25 3.25 0 1 1 0 6.5Z"/>
    `},{id:`cloudy`,name:`Cloudy`,category:`Clouds`,body:`
      <path d="M16.5 16.75H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
    `},{id:`overcast`,name:`Overcast`,category:`Clouds`,body:`
      <path d="M7.82 13A4.25 4.25 0 1 1 12.49 6.25h3.01a3.5 3.5 0 0 1 3.27 4.74"/>
      <path d="M17.5 17.75H11.75a4 4 0 1 1 2.65-7h3.1a3.5 3.5 0 1 1 0 7Z"/>
    `},{id:`drizzle`,name:`Drizzle`,category:`Rain`,body:`
      <path d="M16.5 13H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
      <path d="M9 17h.01M13 17h.01M17 17h.01M7 20h.01M11 20h.01M15 20h.01"/>
    `},{id:`light-rain`,name:`Light rain`,category:`Rain`,body:`
      <path d="M16.5 13H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
      <path d="M9.5 16.5l-1 3.75M15.5 16.5l-1 3.75"/>
    `},{id:`rain`,name:`Rain`,category:`Rain`,body:`
      <path d="M16.5 13H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
      <path d="M7.5 16.5l-1 3.75M12.5 16.5l-1 3.75M17.5 16.5l-1 3.75"/>
    `},{id:`heavy-rain`,name:`Heavy rain`,category:`Rain`,body:`
      <path d="M16.5 13H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
      <path d="M6.5 16.5l-1 3.75M10.5 16.5l-1 3.75M14.5 16.5l-1 3.75M18.5 16.5l-1 3.75"/>
    `},{id:`thunderstorm`,name:`Thunderstorm`,category:`Rain`,body:`
      <path d="M16.5 13H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
      <path d="M13.75 16 10 18.5h4l-3.75 2.5"/>
    `},{id:`snow`,name:`Snow`,category:`Winter`,body:`
      <path d="M16.5 13H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
      <path d="M8 16.65v4.2M6.18 17.7l3.64 2.1M6.18 19.8l3.64-2.1M16 16.65v4.2M14.18 17.7l3.64 2.1M14.18 19.8l3.64-2.1"/>
    `},{id:`sleet`,name:`Sleet`,category:`Winter`,body:`
      <path d="M16.5 13H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
      <path d="M7.5 16.5l-1 3.75M12 16.7v3.6M10.44 17.6l3.12 1.8M10.44 19.4l3.12-1.8M17.5 16.5l-1 3.75"/>
    `},{id:`hail`,name:`Hail`,category:`Winter`,body:`
      <path d="M16.5 13H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
      <circle cx="7.75" cy="17.5" r="1.5"/>
      <circle cx="12" cy="19.25" r="1.5"/>
      <circle cx="16.25" cy="17.5" r="1.5"/>
    `},{id:`freezing-rain`,name:`Freezing rain`,category:`Winter`,body:`
      <path d="M16.5 13H8.5a4.75 4.75 0 1 1 3.46-8h4.54a4 4 0 1 1 0 8Z"/>
      <path d="M7.75 16.5 6.9 20M16.25 16.5 15.4 20M12 16.85l1.65 1.8L12 20.45l-1.65-1.8L12 16.85Z"/>
    `},{id:`fog`,name:`Fog`,category:`Atmosphere`,body:`
      <path d="M4.5 5.5h14M3.25 10h17.5M5 14.5h14.5M6 19h11.5"/>
    `},{id:`haze`,name:`Haze`,category:`Atmosphere`,body:`
      <circle cx="12" cy="9.25" r="2.75"/>
      <path d="M12 3.25v1M16.24 5.01l-.7.7M18 9.25h-1M16.24 13.49l-.7-.7M7.76 5.01l.7.7M6 9.25h1M7.76 13.49l.7-.7"/>
      <path d="M3.25 16.5h17.5M5.5 20.5h13"/>
    `},{id:`wind`,name:`Wind`,category:`Atmosphere`,body:`
      <path d="M3.25 8h11a2.5 2.5 0 1 0-2.5-2.5M3.25 12h17M3.25 16h12.5a2.5 2.5 0 1 1-2.5 2.5"/>
    `},{id:`rain-chance`,name:`Rain chance`,category:`Readings`,body:`
      <path d="M3.25 12.25a8.75 8.75 0 0 1 17.5 0 3.5 3.5 0 0 1-5.83 0 3.5 3.5 0 0 1-5.84 0 3.5 3.5 0 0 1-5.83 0Z"/>
      <path d="M12 13.82v4.43a2.25 2.25 0 0 0 4.5 0"/>
    `},{id:`temperature`,name:`Temperature`,category:`Readings`,body:`
      <path d="M8.5 5.5a2 2 0 0 1 4 0v9.13a3.5 3.5 0 1 1-4 0V5.5Z"/>
      <path d="M10.5 11.75v6.5"/>
      <path d="M15.25 8.25h2.25M15.25 11.5h2.25M15.25 14.75h2.25"/>
    `},{id:`humidity`,name:`Humidity`,category:`Readings`,body:`
      <path d="M12 3.25C10.75 6.25 6 11 6 15a6 6 0 0 0 12 0c0-4-4.75-8.75-6-11.75Z"/>
    `},{id:`uv-index`,name:`UV index`,category:`Readings`,body:`
      <path d="M12 3.25 19.5 5.85V11.5c0 4.4-3 7.7-7.5 9.25-4.5-1.55-7.5-4.85-7.5-9.25V5.85L12 3.25Z"/>
      <circle cx="12" cy="10.5" r="1.75"/>
      <path d="M12 5.5v1M15.54 6.96l-.71.71M17 10.5h-1M15.54 14.04l-.71-.71M12 15.5v-1M8.46 14.04l.71-.71M7 10.5h1M8.46 6.96l.71.71"/>
    `}],t=new Map(e.map(e=>[e.id,e]));function n(e,n=``){let r=t.get(e);if(!r)throw Error(`Unknown icon: ${e}`);return`<svg class="icon${n?` ${n}`:``}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${r.body}</svg>`}var r=[{key:`grid`,label:`Grid fit`},{key:`stroke`,label:`Stroke language`},{key:`weight`,label:`Optical weight`},{key:`geometry`,label:`Shape vocabulary`},{key:`clarity`,label:`1× clarity`}],i=[{id:`uv-index`,rank:`01`,theme:`Detail density`,scores:{grid:4.5,stroke:3.5,weight:1.5,geometry:2.5,clarity:3},verdict:`The heaviest glyph in the set: 121.2u² of ink, 35% above the 89.7u² median. A shield, a 3.5px sun core and eight short rays pack ten strokes into a 16.6px-wide badge. It is the only enclosed crest in the family, and at 24px the rays crowd the core.`,signal:`10 subpaths · +35% ink vs median · unique shield`,correction:`Drop the shield and build UV as the shared sun above two index bars, or remove the eight rays and let the core breathe. Reuse the 4-unit core radius from Clear day to stay in the sun family.`},{id:`overcast`,rank:`02`,theme:`Double contour`,scores:{grid:2.5,stroke:3.5,weight:4,geometry:2.5,clarity:4},verdict:`Overcast is the only icon whose contours stop against another stroke. The rear cloud ends at two intersections that fall off the grid, and the whole group sits 1.0px right and 0.75px high: its live bounds center on 13.0 × 11.25, with margins from 2.2px to 5.5px.`,signal:`Center offset 1.25px · margins 4.2 / 4.0 / 2.2 / 5.5`,correction:`Recenter the pair on 12 × 12, then keep one complete cloud outline and one short rear contour. Leave a clear 3px gap between the two sweeps so the overlap reads cleanly at 1×.`},{id:`hail`,rank:`03`,theme:`Ring weight`,scores:{grid:4.5,stroke:4,weight:2.9,geometry:3.5,clarity:3},verdict:`Three hollow stones add 28.3 units of stroke and push Hail to 108.3u², 21% above the median and second only to UV index. Each ring’s hole closes to 1.5px at 1×, so the stones lose their hollow read and look like heavy dots.`,signal:`Ink +21% vs median · hole 1.5px at 1× · 3 rings`,correction:`Use two stones at r = 1.75, staggered under the cloud. Each hole widens to 2px and the tile drops about 9u² of ink without changing the shared cloud.`}],a=new Set(i.map(e=>e.id));function o(e){return String(e).padStart(2,`0`)}(function(){let e=document.querySelector(`#specimen-icon`);e&&(e.innerHTML=n(`partly-cloudy`,`icon--specimen`))})(),function(){let t=document.querySelector(`#icon-grid`);t&&(t.innerHTML=e.map((e,t)=>{let r=a.has(e.id);return`
        <article class="icon-card${r?` icon-card--flagged`:``}" data-icon="${e.id}">
          <header class="icon-card__top">
            <div class="icon-card__id">
              <span class="icon-index">${o(t+1)}</span>
              ${r?`<span class="audit-pin">Audit</span>`:``}
            </div>
            <span class="icon-category">${e.category}</span>
          </header>

          <div class="icon-stage">
            <div class="blueprint blueprint--tile">
              <span class="plate-tag" aria-hidden="true">3× <span>/ 72px</span></span>
              ${n(e.id,`icon--master`)}
            </div>
          </div>

          <div class="icon-meta">
            <h3 class="icon-name">${e.name}</h3>
            <div class="native-row">
              <span class="native-chip">${n(e.id,`icon--native`)}</span>
              <span class="native-text"><strong>1×</strong> native <span aria-hidden="true">·</span> 24 px</span>
            </div>
          </div>
        </article>
      `}).join(``))}(),function(){let e=document.querySelector(`#audit-list`),a=document.querySelector(`#audit-checks`);e&&a&&(a.innerHTML=r.map((e,t)=>`
        <span class="check-chip">
          <span class="check-num">${o(t+1)}</span>${e.label}
        </span>
      `).join(``),e.innerHTML=i.map(e=>{let i=t.get(e.id);if(!i)return``;let a=r.map(t=>e.scores[t.key]),o=a.reduce((e,t)=>e+t,0)/a.length,s=r.map(t=>{let n=e.scores[t.key];return`
            <div class="metric${n<=3.5?` metric--low`:``}">
              <div class="metric-top">
                <span>${t.label}</span>
                <b>${n.toFixed(1)}</b>
              </div>
              <div class="metric-track" aria-hidden="true">
                <span style="width: ${n/5*100}%"></span>
              </div>
            </div>
          `}).join(``);return`
        <article class="audit-card" data-audit-icon="${e.id}">
          <div class="audit-visual">
            <div class="blueprint blueprint--audit">
              <span class="plate-tag plate-tag--dark" aria-hidden="true">3× <span>/ 72px</span></span>
              ${n(e.id,`icon--master`)}
            </div>
            <div class="native-row native-row--dark">
              <span class="native-chip native-chip--dark">${n(e.id,`icon--native`)}</span>
              <span class="native-text"><strong>1×</strong> native <span aria-hidden="true">·</span> 24 px</span>
            </div>
          </div>

          <div class="audit-body">
            <header class="audit-head">
              <div>
                <p class="audit-kicker">Flagged ${e.rank} <span aria-hidden="true">/</span> ${e.theme}</p>
                <h3>${i.name}</h3>
              </div>
              <div class="audit-score" aria-label="Consistency score: ${o.toFixed(1)} out of 5">
                <span class="score-value">${o.toFixed(1)}</span>
                <span class="score-max">/ 5</span>
                <span class="score-cap">Consistency</span>
              </div>
            </header>

            <p class="audit-verdict">${e.verdict}</p>

            <dl class="audit-notes">
              <div>
                <dt>Signal</dt>
                <dd>${e.signal}</dd>
              </div>
              <div>
                <dt>Next pass</dt>
                <dd>${e.correction}</dd>
              </div>
            </dl>

            <div class="audit-metrics" aria-label="Criterion scores out of 5">
              ${s}
            </div>
          </div>
        </article>
      `}).join(``))}();