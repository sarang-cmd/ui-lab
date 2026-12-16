(function () {
  'use strict';

  const D = window.MarlowData;
  if (!D) {
    console.error('Marlow dashboard data did not load.');
    return;
  }

  const state = {
    period: 'week',
    shop: 'all',
    metric: 'sales',
    pinnedHeat: null
  };

  const els = {
    periodTabs: document.getElementById('periodTabs'),
    shopPills: document.getElementById('shopPills'),
    dateRange: document.getElementById('dateRange'),
    greeting: document.getElementById('greeting'),
    todayLabel: document.getElementById('todayLabel'),
    summaryCard: document.querySelector('.summary-card'),
    summaryPillText: document.getElementById('summaryPillText'),
    summaryHeadline: document.getElementById('summaryHeadline'),
    summaryBody: document.getElementById('summaryBody'),
    summaryChips: document.getElementById('summaryChips'),
    kpiGrid: document.getElementById('kpiGrid'),
    chartTitle: document.getElementById('chartTitle'),
    chartSub: document.getElementById('chartSub'),
    legendCurrent: document.getElementById('legendCurrent'),
    legendPrevious: document.getElementById('legendPrevious'),
    metricToggle: document.getElementById('metricToggle'),
    chartWrap: document.getElementById('chartWrap'),
    shopsList: document.getElementById('shopsList'),
    shopsNote: document.getElementById('shopsNote'),
    donutWrap: document.getElementById('donutWrap'),
    mixLegend: document.getElementById('mixLegend'),
    mixNote: document.getElementById('mixNote'),
    heatmap: document.getElementById('heatmap'),
    heatNote: document.getElementById('heatNote'),
    sellersSub: document.getElementById('sellersSub'),
    sellersList: document.getElementById('sellersList'),
    sellersNote: document.getElementById('sellersNote'),
    tooltip: document.getElementById('tooltip')
  };

  const currency0 = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });
  const currency2 = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const number0 = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0
  });

  let currentData = null;
  let lastChartWidth = 0;
  let mixData = null;

  const ICONS = {
    sales: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 3.5h12v13l-3-2-3 2-3-2-3 2v-13Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><path d="M7.5 7.5h5M7.5 10.5h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>',
    orders: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 6h9v5.5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V6Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><path d="M13 7.5h1.5a2.5 2.5 0 0 1 0 5H13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path><path d="M6 3.5c0 1 1 1 1 2M9 3c0 1 1 1 1 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>',
    avg: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3.5 10.5 10.5 3.5H16v5.5l-7 7-5.5-5.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><circle cx="12.8" cy="6.8" r="1" fill="currentColor"></circle></svg>',
    repeat: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M15.5 8A5.5 5.5 0 0 0 5 6.5L3.5 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path><path d="M3.5 4.5V8H7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4.5 12A5.5 5.5 0 0 0 15 13.5l1.5-1.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16.5 15.5V12H13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    sparkle: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 2.5l1.25 4.25L15.5 8l-4.25 1.25L10 13.5 8.75 9.25 4.5 8l4.25-1.25L10 2.5Z" fill="currentColor"></path></svg>',
    shop: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 8.5 4.5 4h11L17 8.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4 8.5V16h12V8.5M8 16v-4h4v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
  };

  function money(value, cents) {
    return cents ? currency2.format(value) : currency0.format(value);
  }

  function number(value) {
    return number0.format(Math.round(value));
  }

  function percent(value, digits) {
    return `${(value * 100).toFixed(digits === undefined ? 0 : digits)}%`;
  }

  function moneyCompact(value) {
    const absolute = Math.abs(value);
    if (absolute >= 1000000) {
      return `$${(value / 1000000).toFixed(1).replace(/\.0$/, '')}m`;
    }
    if (absolute >= 1000) {
      return `$${(value / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    }
    return `$${Math.round(value)}`;
  }

  function formatAxis(value, metric) {
    if (metric === 'orders') return number(value);
    if (value === 0) return '$0';
    if (Math.abs(value) >= 1000) {
      const thousands = value / 1000;
      return `$${Number.isInteger(thousands) ? thousands.toFixed(0) : thousands.toFixed(1)}k`;
    }
    return `$${Math.round(value)}`;
  }

  function formatMetric(value, metric) {
    return metric === 'sales' ? money(value) : number(value);
  }

  function formatMetricDelta(value, metric) {
    const sign = value > 0 ? '+' : value < 0 ? '-' : '';
    return metric === 'sales' ? `${sign}${money(Math.abs(value))}` : `${sign}${number(Math.abs(value))}`;
  }

  function deltaIcon(className) {
    if (className === 'up') {
      return '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 9.5 9.5 2.5M4.2 2.5h5.3v5.3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    }
    if (className === 'down') {
      return '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 2.5 9.5 9.5M4.2 9.5h5.3V4.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    }
    return '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 6h7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>';
  }

  function deltaInfo(value, type) {
    if (type === 'points') {
      if (Math.abs(value) < 0.05) {
        return { text: 'Steady', className: 'flat', aria: 'holding steady' };
      }
      return {
        text: `${value > 0 ? '+' : ''}${value.toFixed(1)} pts`,
        className: value > 0 ? 'up' : 'down',
        aria: `${value > 0 ? 'up' : 'down'} ${Math.abs(value).toFixed(1)} percentage points`
      };
    }

    if (Math.abs(value) < 0.0005) {
      return { text: 'Steady', className: 'flat', aria: 'holding steady' };
    }

    const pct = value * 100;
    return {
      text: `${pct > 0 ? '+' : ''}${pct.toFixed(1)}%`,
      className: pct > 0 ? 'up' : 'down',
      aria: `${pct > 0 ? 'up' : 'down'} ${Math.abs(pct).toFixed(1)} percent`
    };
  }

  function deltaChip(value, type) {
    const info = deltaInfo(value, type);
    return `<span class="delta ${info.className}" title="${info.aria}">${deltaIcon(info.className)}${info.text}</span>`;
  }

  function sparkline(values, color, key) {
    const width = 92;
    const height = 38;
    const pad = 3;
    const safeValues = values.length ? values : [0, 0];
    const min = Math.min(...safeValues);
    const max = Math.max(...safeValues);
    const flat = max === min;
    const points = safeValues.map((value, index) => {
      const x = pad + (index * (width - pad * 2)) / Math.max(1, safeValues.length - 1);
      const y = flat ? height / 2 : height - pad - ((value - min) / (max - min)) * (height - pad * 2);
      return [x, y];
    });
    const line = points.map((point, index) => `${index ? 'L' : 'M'}${point[0].toFixed(1)} ${point[1].toFixed(1)}`).join(' ');
    const last = points[points.length - 1];
    const area = `${line} L${last[0].toFixed(1)} ${height - pad} L${points[0][0].toFixed(1)} ${height - pad} Z`;
    const gradientId = `spark-${key}`;

    return `<svg class="sparkline" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity="0.22"></stop><stop offset="100%" stop-color="${color}" stop-opacity="0"></stop></linearGradient></defs><path d="${area}" fill="url(#${gradientId})"></path><path d="${line}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path><circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2.4" fill="${color}" stroke="#FFFCF7" stroke-width="1.5" vector-effect="non-scaling-stroke"></circle></svg>`;
  }

  const KPI_DEFS = [
    {
      key: 'sales',
      label: 'Sales',
      accent: '#C95A34',
      soft: '#F7E7DF',
      icon: ICONS.sales,
      value: (data) => money(data.current.sales),
      delta: (data) => data.previous.sales ? (data.current.sales - data.previous.sales) / data.previous.sales : 0,
      type: 'percent',
      spark: (data) => data.currentBuckets.map((bucket) => bucket.sales)
    },
    {
      key: 'orders',
      label: 'Orders',
      accent: '#5F7F69',
      soft: '#E9F0E7',
      icon: ICONS.orders,
      value: (data) => number(data.current.orders),
      delta: (data) => data.previous.orders ? (data.current.orders - data.previous.orders) / data.previous.orders : 0,
      type: 'percent',
      spark: (data) => data.currentBuckets.map((bucket) => bucket.orders)
    },
    {
      key: 'avg',
      label: 'Avg. per order',
      accent: '#A87924',
      soft: '#F8F0DC',
      icon: ICONS.avg,
      value: (data) => money(data.current.avgTicket, true),
      delta: (data) => data.previous.avgTicket ? (data.current.avgTicket - data.previous.avgTicket) / data.previous.avgTicket : 0,
      type: 'percent',
      spark: (data) => data.currentBuckets.map((bucket) => bucket.avgTicket)
    },
    {
      key: 'repeat',
      label: 'Repeat customers',
      accent: '#5E7F92',
      soft: '#E8EFF3',
      icon: ICONS.repeat,
      value: (data) => percent(data.current.repeatRate, 1),
      delta: (data) => (data.current.repeatRate - data.previous.repeatRate) * 100,
      type: 'points',
      spark: (data) => data.currentBuckets.map((bucket) => bucket.repeatRate)
    }
  ];

  function setGreeting() {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    els.greeting.innerHTML = `${greeting}, <em>Maya</em>.`;
    els.todayLabel.textContent = `${D.WEEKDAYS[D.ANCHOR.getUTCDay()]}, ${D.ANCHOR.getUTCDate()} ${D.MONTHS[D.ANCHOR.getUTCMonth()]}`;
  }

  function buildShopPills() {
    const items = [{ id: 'all', name: 'All shops' }].concat(D.SHOPS.map((shop) => ({
      id: shop.id,
      name: shop.name,
      color: shop.color
    })));

    els.shopPills.innerHTML = items.map((item) => {
      const dot = item.id === 'all'
        ? '<span class="shop-dot shop-dot--all" aria-hidden="true"></span>'
        : '<span class="shop-dot" aria-hidden="true"></span>';
      return `<button type="button" class="shop-pill" data-shop="${item.id}" aria-pressed="${item.id === state.shop}" style="--shop-color:${item.color || '#1E2A24'}">${dot}${item.name}</button>`;
    }).join('');
  }

  function statusText(delta, period) {
    const word = period.statusWord;
    if (delta >= 0.06) return `Strong ${word}`;
    if (delta >= 0.015) return `Good ${word}`;
    if (delta > -0.015) return `Steady ${word}`;
    if (delta > -0.06) return `Softer ${word}`;
    return `Tough ${word}`;
  }

  function headlineHtml(delta) {
    if (Math.abs(delta) < 0.005) return 'Sales are holding steady.';
    return `Sales are ${delta > 0 ? 'up' : 'down'} <em>${Math.abs(delta * 100).toFixed(1)}%</em>.`;
  }

  function summaryBodyHtml(data, delta) {
    const subject = data.selectedShop ? `${data.selectedShop.name} brought in` : 'Your shops brought in';
    const difference = Math.abs(data.current.sales - data.previous.sales);
    let comparison;

    if (Math.abs(delta) < 0.005) {
      comparison = `about the same as ${data.period.prevPhrase}`;
    } else {
      comparison = `${money(difference)} ${delta > 0 ? 'more' : 'less'} than ${data.period.prevPhrase}`;
    }

    return `${subject} <strong>${money(data.current.sales)}</strong> ${data.period.timePhrase} - ${comparison}.`;
  }

  function summaryChipsHtml(data) {
    const best = data.currentBuckets.reduce((winner, bucket) => bucket.sales > winner.sales ? bucket : winner, data.currentBuckets[0]);
    let bestText;

    if (data.period.groupSize === 1) {
      const day = D.WEEKDAYS[best.startDate.getUTCDay()];
      bestText = `${day} was ${data.selectedShop ? 'its' : 'your'} best day`;
    } else {
      bestText = `Week of ${D.MONTHS_SHORT[best.startDate.getUTCMonth()]} ${best.startDate.getUTCDate()} was strongest`;
    }

    const topShop = [...data.shops].sort((a, b) => b.current.sales - a.current.sales)[0];
    const topProduct = D.PRODUCTS
      .map((product) => ({ ...product, sales: data.current.products[product.id].sales }))
      .sort((a, b) => b.sales - a.sales)[0];

    const secondText = data.selectedShop
      ? `${topProduct.name} was the top seller`
      : `${topShop.shop.name} led the shops`;
    const secondIcon = data.selectedShop ? ICONS.orders : ICONS.shop;

    return `<span class="summary-chip">${ICONS.sparkle}${bestText}</span><span class="summary-chip">${secondIcon}${secondText}</span>`;
  }

  function renderToolbar(data) {
    els.dateRange.textContent = D.formatRangeLabel(data.period);
    els.periodTabs.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.period === state.period));
    });
    els.shopPills.querySelectorAll('.shop-pill').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.shop === state.shop));
    });
    els.metricToggle.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.metric === state.metric));
    });
    els.chartTitle.textContent = chartTitleFor(data);
    els.chartSub.textContent = data.period.chartSub;
    els.legendCurrent.textContent = data.period.currentLegend;
    els.legendPrevious.textContent = data.period.prevLegend;
  }

  function renderHero(data) {
    const delta = data.previous.sales ? (data.current.sales - data.previous.sales) / data.previous.sales : 0;
    const tone = delta >= 0.015 ? 'up' : delta <= -0.015 ? 'down' : 'steady';

    els.summaryCard.dataset.tone = tone;
    els.summaryPillText.textContent = statusText(delta, data.period);
    els.summaryHeadline.innerHTML = headlineHtml(delta);
    els.summaryBody.innerHTML = summaryBodyHtml(data, delta);
    els.summaryChips.innerHTML = summaryChipsHtml(data);
  }

  function renderKpis(data) {
    els.kpiGrid.innerHTML = KPI_DEFS.map((definition) => {
      const delta = definition.delta(data);
      const info = deltaInfo(delta, definition.type);
      return `<article class="kpi-card" style="--accent:${definition.accent};--accent-soft:${definition.soft}">
        <div class="kpi-head"><span class="kpi-label">${definition.label}</span><span class="kpi-icon">${definition.icon}</span></div>
        <div class="kpi-main"><span class="kpi-value">${definition.value(data)}</span><div class="kpi-spark">${sparkline(definition.spark(data), definition.accent, definition.key)}</div></div>
        <div class="kpi-foot"><span class="delta ${info.className}" title="${info.aria}">${deltaIcon(info.className)}${info.text}</span><span class="kpi-compare">${data.period.compareLabel}</span></div>
      </article>`;
    }).join('');
  }

  function chartTitleFor(data) {
    const metricWord = state.metric === 'sales' ? 'Sales' : 'Orders';
    if (data.period.id === 'month') return `${metricWord} over 4 weeks`;
    if (data.period.id === 'lastWeek') return `${metricWord} through last week`;
    return `${metricWord} through the week`;
  }

  function buildScale(maxValue, metric) {
    const padded = maxValue * 1.1;
    let step;

    if (metric === 'sales') {
      if (padded > 40000) step = 10000;
      else if (padded > 20000) step = 5000;
      else if (padded > 5000) step = 2000;
      else step = 1000;
    } else {
      step = padded > 2000 ? 500 : padded > 1000 ? 200 : 100;
    }

    const top = Math.max(step, Math.ceil(padded / step) * step);
    return {
      top,
      ticks: [0, top / 4, top / 2, (top * 3) / 4, top]
    };
  }

  function roundedTopRect(x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height);
    return `M${x} ${y + height} L${x} ${y + r} Q${x} ${y} ${x + r} ${y} L${x + width - r} ${y} Q${x + width} ${y} ${x + width} ${y + r} L${x + width} ${y + height} Z`;
  }

  function chartAria(data) {
    return `${chartTitleFor(data)}. ${data.period.currentLegend} compared with ${data.period.prevLegend}. Use Tab to inspect each point.`;
  }

  function renderChart(data) {
    const width = Math.max(300, Math.round(els.chartWrap.clientWidth || 760));
    const height = width < 560 ? 280 : 330;
    const pad = {
      top: width < 560 ? 36 : 44,
      right: width < 560 ? 8 : 18,
      bottom: width < 560 ? 36 : 44,
      left: width < 560 ? 44 : 58
    };
    const plotWidth = width - pad.left - pad.right;
    const plotHeight = height - pad.top - pad.bottom;
    const metric = state.metric;
    const values = data.currentBuckets.map((bucket) => bucket[metric]);
    const previousValues = data.previousBuckets.map((bucket) => bucket[metric]);
    const scale = buildScale(Math.max(...values, ...previousValues, 1), metric);
    const step = plotWidth / values.length;
    const barWidth = Math.min(values.length > 4 ? 46 : 64, step * (values.length > 4 ? 0.5 : 0.44));
    const x = (index) => pad.left + step * index + step / 2;
    const y = (value) => pad.top + plotHeight - (value / scale.top) * plotHeight;
    const bestIndex = values.indexOf(Math.max(...values));

    let svg = `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${chartAria(data)}">`;
    svg += '<defs><linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C95A34"></stop><stop offset="100%" stop-color="#E7A17D"></stop></linearGradient></defs>';

    scale.ticks.forEach((tick) => {
      const tickY = y(tick);
      svg += `<line class="chart-grid-line" x1="${pad.left}" y1="${tickY.toFixed(1)}" x2="${width - pad.right}" y2="${tickY.toFixed(1)}"></line>`;
      svg += `<text class="chart-axis-label" x="${pad.left - 10}" y="${(tickY + 3.5).toFixed(1)}" text-anchor="end">${formatAxis(tick, metric)}</text>`;
    });

    data.currentBuckets.forEach((bucket, index) => {
      const value = bucket[metric];
      const barHeight = Math.max(2, (value / scale.top) * plotHeight);
      const barX = x(index) - barWidth / 2;
      const barY = pad.top + plotHeight - barHeight;
      const path = roundedTopRect(barX, barY, barWidth, barHeight, Math.min(8, barWidth / 2));
      const aria = `${bucket.label}: ${formatMetric(value, metric)}. ${data.period.tooltipPrev}: ${formatMetric(previousValues[index] || 0, metric)}.`;

      svg += `<g class="chart-bar-group" tabindex="0" role="img" aria-label="${aria}" data-index="${index}">`;
      svg += `<rect class="chart-hover-bg" x="${(x(index) - step / 2 + 4).toFixed(1)}" y="${pad.top}" width="${(step - 8).toFixed(1)}" height="${plotHeight}" rx="10"></rect>`;
      svg += `<path class="chart-bar" d="${path}" fill="url(#barGradient)"></path>`;
      svg += `<rect class="chart-hit" x="${(x(index) - step / 2).toFixed(1)}" y="${pad.top}" width="${step.toFixed(1)}" height="${plotHeight}" rx="10"></rect>`;
      svg += '</g>';
    });

    const previousPoints = data.previousBuckets.map((bucket, index) => [x(index), y(bucket[metric])]);
    if (previousPoints.length > 1) {
      const line = previousPoints.map((point, index) => `${index ? 'L' : 'M'}${point[0].toFixed(1)} ${point[1].toFixed(1)}`).join(' ');
      svg += `<path class="chart-prev-line" d="${line}"></path>`;
    }
    previousPoints.forEach((point) => {
      svg += `<circle class="chart-prev-dot" cx="${point[0].toFixed(1)}" cy="${point[1].toFixed(1)}" r="3.2"></circle>`;
    });

    const annotation = `Best ${data.period.bucketNoun}`;
    const annotationWidth = annotation.length * 6.2 + 18;
    const annotationX = Math.min(
      width - pad.right - annotationWidth / 2,
      Math.max(pad.left + annotationWidth / 2, x(bestIndex))
    );
    const annotationY = Math.max(6, y(values[bestIndex]) - 30);
    svg += `<g aria-hidden="true"><rect class="chart-annotation-bg" x="${(annotationX - annotationWidth / 2).toFixed(1)}" y="${annotationY.toFixed(1)}" width="${annotationWidth.toFixed(1)}" height="20" rx="10"></rect><text class="chart-annotation" x="${annotationX.toFixed(1)}" y="${(annotationY + 13).toFixed(1)}" text-anchor="middle">${annotation}</text></g>`;

    data.currentBuckets.forEach((bucket, index) => {
      svg += `<text class="chart-x-label" x="${x(index).toFixed(1)}" y="${height - 14}" text-anchor="middle">${bucket.shortLabel}</text>`;
    });

    svg += '</svg>';
    els.chartWrap.innerHTML = svg;
    lastChartWidth = width;
    bindChartInteractions(data);
  }

  function chartTooltipHtml(data, index) {
    const bucket = data.currentBuckets[index];
    const previous = data.previousBuckets[index];
    const metric = state.metric;
    const currentValue = bucket[metric];
    const previousValue = previous ? previous[metric] : 0;
    const difference = currentValue - previousValue;
    const delta = previousValue ? difference / previousValue : 0;
    const deltaClass = Math.abs(delta) < 0.0005 ? 'flat' : delta > 0 ? '' : 'down';
    const deltaText = previousValue
      ? `${formatMetricDelta(difference, metric)} (${delta >= 0 ? '+' : ''}${(delta * 100).toFixed(1)}%) vs ${data.period.tooltipPrev.toLowerCase()}`
      : 'No comparison';

    return `<div class="tooltip-title">${bucket.label}</div>
      <div class="tooltip-row"><span><i class="tooltip-dot current"></i>${data.period.tooltipCurrent}</span><strong>${formatMetric(currentValue, metric)}</strong></div>
      <div class="tooltip-row"><span><i class="tooltip-dot previous"></i>${data.period.tooltipPrev}</span><strong>${formatMetric(previousValue, metric)}</strong></div>
      <div class="tooltip-delta ${deltaClass}">${deltaText}</div>`;
  }

  function bindChartInteractions(data) {
    els.chartWrap.querySelectorAll('.chart-bar-group').forEach((group) => {
      const index = Number(group.dataset.index);
      const show = () => showTooltip(chartTooltipHtml(data, index), group.getBoundingClientRect(), 'top');
      group.addEventListener('pointerenter', show);
      group.addEventListener('focus', show);
      group.addEventListener('pointerleave', hideTooltip);
      group.addEventListener('blur', hideTooltip);
    });
  }

  function renderShops(data) {
    const total = data.shops.reduce((sum, item) => sum + item.current.sales, 0);
    const max = Math.max(...data.shops.map((item) => item.current.sales), 1);
    const sorted = [...data.shops].sort((a, b) => b.current.sales - a.current.sales);

    els.shopsList.innerHTML = data.shops.map((item) => {
      const active = state.shop === item.shop.id;
      const share = total ? item.current.sales / total : 0;
      const info = deltaInfo(item.delta);
      return `<button type="button" class="shop-row" data-shop="${item.shop.id}" aria-pressed="${active}" style="--shop-color:${item.shop.color};--shop-tint:${item.shop.tint}" aria-label="${item.shop.name}: ${money(item.current.sales)}, ${info.aria} ${data.period.compareLabel}.${active ? ' Currently focused.' : ''}">
        <span class="shop-row-top"><span class="shop-name"><span class="shop-dot" aria-hidden="true"></span>${item.shop.name}</span>${deltaChip(item.delta)}</span>
        <span class="shop-row-mid"><span class="shop-sales">${money(item.current.sales)}</span><span class="shop-share">${percent(share)} of sales</span></span>
        <span class="shop-bar" aria-hidden="true"><span style="width:${Math.max(4, (item.current.sales / max) * 100).toFixed(1)}%"></span></span>
      </button>`;
    }).join('');

    if (data.selectedShop) {
      const share = total ? data.current.sales / total : 0;
      els.shopsNote.innerHTML = `<strong>${data.selectedShop.name}</strong> makes up ${percent(share)} of all shop sales. Tap it again to see all shops.`;
    } else {
      els.shopsNote.innerHTML = `<strong>${sorted[0].shop.name}</strong> leads the way ${data.period.timePhrase}.`;
    }
  }

  function renderMix(data) {
    const categories = D.CATEGORIES.map((category) => ({
      ...category,
      value: data.current.categories[category.id]
    })).sort((a, b) => b.value - a.value);
    const total = categories.reduce((sum, category) => sum + category.value, 0) || 1;
    const radius = 68;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const segments = categories.map((category) => {
      const share = category.value / total;
      const length = share * circumference;
      const visibleLength = Math.max(0.5, length - 2.5);
      const dashOffset = -offset;
      offset += length;
      return `<circle class="donut-segment" data-category="${category.id}" cx="95" cy="95" r="${radius}" stroke="${category.color}" stroke-dasharray="${visibleLength.toFixed(2)} ${(circumference - visibleLength).toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}" transform="rotate(-90 95 95)" tabindex="0" focusable="true" role="img" aria-label="${category.name}: ${percent(share, 1)} of sales, ${money(category.value)}"></circle>`;
    }).join('');

    els.donutWrap.innerHTML = `<svg class="donut-svg" viewBox="0 0 190 190" role="group" aria-label="Sales by category"><circle class="donut-track" cx="95" cy="95" r="${radius}"></circle>${segments}</svg>
      <div class="donut-center"><span class="donut-center-label" id="donutLabel">Total sales</span><strong class="donut-center-value" id="donutValue">${moneyCompact(total)}</strong><span class="donut-center-sub" id="donutSub">${data.period.summaryPeriod}</span></div>`;

    els.mixLegend.innerHTML = categories.map((category) => {
      const share = category.value / total;
      return `<div class="mix-row" data-category="${category.id}" tabindex="0" style="--category-color:${category.color}" aria-label="${category.name}: ${percent(share, 1)} of sales, ${money(category.value)}"><span class="mix-row-dot" aria-hidden="true"></span><span class="mix-row-name">${category.name}</span><span class="mix-row-value"><strong>${percent(share)}</strong>${moneyCompact(category.value)}</span></div>`;
    }).join('');

    mixData = { categories, total, period: data.period };
    bindMixInteractions();

    const top = categories[0];
    els.mixNote.innerHTML = `<strong>${top.name}</strong> is your biggest category - ${percent(top.value / total)} of sales.`;
  }

  function bindMixInteractions() {
    const segments = Array.from(els.donutWrap.querySelectorAll('.donut-segment'));
    const rows = Array.from(els.mixLegend.querySelectorAll('.mix-row'));
    const label = els.donutWrap.querySelector('#donutLabel');
    const value = els.donutWrap.querySelector('#donutValue');
    const sub = els.donutWrap.querySelector('#donutSub');

    function highlight(categoryId) {
      if (!mixData) return;
      const category = mixData.categories.find((item) => item.id === categoryId);
      if (!category) return;
      const share = category.value / mixData.total;

      segments.forEach((segment) => {
        const active = segment.dataset.category === categoryId;
        segment.classList.toggle('is-active', active);
        segment.classList.toggle('is-dim', !active);
      });
      rows.forEach((row) => {
        row.classList.toggle('is-active', row.dataset.category === categoryId);
      });

      label.textContent = category.name;
      value.textContent = moneyCompact(category.value);
      sub.textContent = `${percent(share, 1)} of sales`;
    }

    function reset() {
      if (!mixData) return;
      segments.forEach((segment) => segment.classList.remove('is-active', 'is-dim'));
      rows.forEach((row) => row.classList.remove('is-active'));
      label.textContent = 'Total sales';
      value.textContent = moneyCompact(mixData.total);
      sub.textContent = mixData.period.summaryPeriod;
    }

    segments.concat(rows).forEach((element) => {
      element.addEventListener('pointerenter', () => highlight(element.dataset.category));
      element.addEventListener('pointerleave', reset);
      element.addEventListener('focus', () => highlight(element.dataset.category));
      element.addEventListener('blur', reset);
    });
  }

  function hexToRgb(hex) {
    const value = hex.replace('#', '');
    return [
      parseInt(value.slice(0, 2), 16),
      parseInt(value.slice(2, 4), 16),
      parseInt(value.slice(4, 6), 16)
    ];
  }

  function mixColor(from, to, amount) {
    const start = hexToRgb(from);
    const end = hexToRgb(to);
    const mixed = start.map((channel, index) => Math.round(channel + (end[index] - channel) * amount));
    return `rgb(${mixed[0]}, ${mixed[1]}, ${mixed[2]})`;
  }

  function renderHeatmap(data) {
    const dayOrder = [1, 2, 3, 4, 5, 6, 0];
    const heat = Array.from({ length: 7 }, () => D.BLOCKS.map(() => 0));

    data.currentRecords.forEach((record) => {
      record.blocks.forEach((value, index) => {
        heat[record.weekday][index] += value;
      });
    });

    const values = dayOrder.flatMap((day) => heat[day]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    let peak = { weekday: dayOrder[0], block: 0, value: -1 };

    dayOrder.forEach((day) => {
      heat[day].forEach((value, block) => {
        if (value > peak.value) peak = { weekday: day, block, value };
      });
    });

    let html = '<div class="heat-day" aria-hidden="true"></div>';
    dayOrder.forEach((day) => {
      html += `<div class="heat-day">${D.WEEKDAYS_SHORT[day]}</div>`;
    });

    D.BLOCKS.forEach((block, blockIndex) => {
      html += `<div class="heat-time">${block.label}</div>`;
      dayOrder.forEach((day) => {
        const value = heat[day][blockIndex];
        const normalized = max === min ? 0.55 : Math.pow((value - min) / (max - min), 0.65);
        const color = mixColor('#F6EEE3', '#C95A34', 0.08 + normalized * 0.9);
        const isPeak = peak.weekday === day && peak.block === blockIndex;
        const isPinned = state.pinnedHeat && state.pinnedHeat.weekday === day && state.pinnedHeat.block === blockIndex;
        html += `<button type="button" class="heat-cell${isPeak ? ' is-peak' : ''}${isPinned ? ' is-pinned' : ''}" data-weekday="${day}" data-block="${blockIndex}" style="--cell-color:${color}" aria-pressed="${Boolean(isPinned)}" aria-label="${D.WEEKDAYS[day]}, ${block.label}: ${money(value)} in sales${isPeak ? ', busiest stretch' : ''}"></button>`;
      });
    });

    els.heatmap.innerHTML = html;
    bindHeatInteractions(data, heat, peak);

    const prefix = data.selectedShop ? `At ${data.selectedShop.name}, ` : '';
    els.heatNote.innerHTML = `<strong>${prefix}${D.WEEKDAYS[peak.weekday]}, ${D.BLOCKS[peak.block].label}</strong> is your busiest stretch. Plan extra hands for the rush.`;
  }

  function isPinned(weekday, block) {
    return Boolean(state.pinnedHeat && state.pinnedHeat.weekday === weekday && state.pinnedHeat.block === block);
  }

  function heatTooltipHtml(data, weekday, block, heat, peak) {
    const value = heat[weekday][block];
    const isPeak = peak.weekday === weekday && peak.block === block;
    const label = data.period.groupSize === 7 ? 'Sales over 4 weeks' : 'Sales';
    return `<div class="tooltip-title">${D.WEEKDAYS[weekday]}, ${D.BLOCKS[block].label}</div>
      <div class="tooltip-row"><span>${label}</span><strong>${money(value)}</strong></div>
      ${isPeak ? '<div class="tooltip-delta">Your busiest stretch</div>' : ''}`;
  }

  function bindHeatInteractions(data, heat, peak) {
    els.heatmap.querySelectorAll('.heat-cell').forEach((cell) => {
      const weekday = Number(cell.dataset.weekday);
      const block = Number(cell.dataset.block);
      const show = () => showTooltip(heatTooltipHtml(data, weekday, block, heat, peak), cell.getBoundingClientRect(), 'top');

      cell.addEventListener('pointerenter', show);
      cell.addEventListener('focus', show);
      cell.addEventListener('pointerleave', () => {
        if (!isPinned(weekday, block)) hideTooltip();
      });
      cell.addEventListener('blur', () => {
        if (!isPinned(weekday, block)) hideTooltip();
      });
      cell.addEventListener('click', () => {
        const same = isPinned(weekday, block);
        state.pinnedHeat = same ? null : { weekday, block };
        els.heatmap.querySelectorAll('.heat-cell').forEach((item) => {
          const pinned = isPinned(Number(item.dataset.weekday), Number(item.dataset.block));
          item.classList.toggle('is-pinned', pinned);
          item.setAttribute('aria-pressed', String(pinned));
        });
        if (same) hideTooltip();
        else show();
      });
    });
  }

  function renderSellers(data) {
    const products = D.PRODUCTS.map((product) => {
      const category = D.CATEGORIES.find((item) => item.id === product.category);
      return {
        ...product,
        category,
        units: data.current.products[product.id].units,
        sales: data.current.products[product.id].sales
      };
    }).sort((a, b) => b.sales - a.sales);
    const top = products.slice(0, 5);
    const max = top[0] ? top[0].sales : 1;

    els.sellersSub.textContent = `By sales · ${data.period.summaryPeriod}`;
    els.sellersList.innerHTML = top.map((product, index) => {
      return `<li class="seller-row" style="--category-color:${product.category.color}">
        <span class="seller-rank">${index + 1}</span>
        <div class="seller-main">
          <div class="seller-line"><span class="seller-name">${product.name}</span><span class="seller-value">${money(product.sales)}</span></div>
          <div class="seller-meta"><span class="seller-cat-dot" aria-hidden="true"></span>${product.category.name}<span class="seller-units">· ${number(product.units)} sold</span></div>
          <div class="seller-bar" aria-hidden="true"><span style="width:${Math.max(6, (product.sales / max) * 100).toFixed(1)}%"></span></div>
        </div>
      </li>`;
    }).join('');

    const previousTop = data.previous.products[top[0].id];
    if (!previousTop || !previousTop.sales) {
      els.sellersNote.innerHTML = `<strong>${top[0].name}</strong> is your top earner.`;
      return;
    }

    const delta = (top[0].sales - previousTop.sales) / previousTop.sales;
    if (Math.abs(delta) < 0.005) {
      els.sellersNote.innerHTML = `<strong>${top[0].name}</strong> is your top earner - about the same as ${data.period.prevPhrase}.`;
    } else {
      els.sellersNote.innerHTML = `<strong>${top[0].name}</strong> is your top earner - ${Math.abs(delta * 100).toFixed(0)}% ${delta > 0 ? 'more' : 'less'} than ${data.period.prevPhrase}.`;
    }
  }

  function showTooltip(html, rect, placement) {
    els.tooltip.innerHTML = html;
    els.tooltip.classList.add('is-visible');
    els.tooltip.setAttribute('aria-hidden', 'false');

    const tooltipWidth = els.tooltip.offsetWidth;
    const tooltipHeight = els.tooltip.offsetHeight;
    const half = tooltipWidth / 2;
    let left = rect.left + rect.width / 2;
    left = Math.max(12 + half, Math.min(window.innerWidth - 12 - half, left));

    let top = rect.top - 10;
    let below = false;
    if (top - tooltipHeight < 8) {
      below = true;
      top = rect.bottom + 10;
    }

    els.tooltip.classList.toggle('is-below', below);
    els.tooltip.style.left = `${left}px`;
    els.tooltip.style.top = `${top}px`;
  }

  function hideTooltip() {
    els.tooltip.classList.remove('is-visible', 'is-below');
    els.tooltip.setAttribute('aria-hidden', 'true');
  }

  function render() {
    state.pinnedHeat = null;
    const data = D.getPeriodData(state.period, state.shop);
    currentData = data;

    renderToolbar(data);
    renderHero(data);
    renderKpis(data);
    renderChart(data);
    renderShops(data);
    renderMix(data);
    renderHeatmap(data);
    renderSellers(data);
  }

  function setupChartResize() {
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver((entries) => {
        if (!currentData) return;
        const width = Math.round(entries[0].contentRect.width);
        if (Math.abs(width - lastChartWidth) > 4) renderChart(currentData);
      });
      observer.observe(els.chartWrap);
    }

    window.addEventListener('resize', () => {
      if (!currentData) return;
      const width = Math.round(els.chartWrap.clientWidth);
      if (Math.abs(width - lastChartWidth) > 4) renderChart(currentData);
    });
  }

  function init() {
    setGreeting();
    buildShopPills();

    els.periodTabs.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-period]');
      if (!button) return;
      state.period = button.dataset.period;
      render();
    });

    els.shopPills.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-shop]');
      if (!button) return;
      state.shop = button.dataset.shop;
      render();
    });

    els.metricToggle.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-metric]');
      if (!button) return;
      state.metric = button.dataset.metric;
      render();
    });

    els.shopsList.addEventListener('click', (event) => {
      const row = event.target.closest('.shop-row');
      if (!row) return;
      state.shop = state.shop === row.dataset.shop ? 'all' : row.dataset.shop;
      render();
    });

    document.addEventListener('click', (event) => {
      if (event.target.closest('.heat-cell') || !state.pinnedHeat) return;
      state.pinnedHeat = null;
      els.heatmap.querySelectorAll('.heat-cell').forEach((cell) => {
        cell.classList.remove('is-pinned');
        cell.setAttribute('aria-pressed', 'false');
      });
      hideTooltip();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') hideTooltip();
    });

    window.addEventListener('scroll', hideTooltip, { passive: true });
    window.addEventListener('resize', hideTooltip);

    render();
    setupChartResize();
  }

  init();
})();
