/* Marlow Coffee - deterministic sample data for the owner dashboard. */
(function () {
  'use strict';

  const DAY_MS = 86400000;
  const ANCHOR = new Date(Date.UTC(2026, 11, 15));
  const START = new Date(ANCHOR.getTime() - 55 * DAY_MS);
  const WINTER_START = new Date(Date.UTC(2026, 10, 15));
  const DAYS = Array.from({ length: 56 }, (_, i) => new Date(START.getTime() + i * DAY_MS));

  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const SHOPS = [
    {
      id: 'riverside',
      name: 'Riverside',
      address: '12 River Lane',
      color: '#D5663F',
      tint: '#FBEDE7',
      baseOrders: 218,
      repeatBase: 0.58,
      orderFactor: [1.14, 0.95, 0.98, 1.00, 1.02, 1.08, 1.23],
      weekdayBlocks: [0.30, 0.34, 0.24, 0.12],
      weekendBlocks: [0.20, 0.44, 0.28, 0.08],
      weeklyLift: [0.99, 1.02, 0.98, 1.01, 1.00, 1.04, 0.98, 1.07]
    },
    {
      id: 'oldtown',
      name: 'Old Town',
      address: '48 Market Square',
      color: '#5F7F69',
      tint: '#EAF0E7',
      baseOrders: 176,
      repeatBase: 0.64,
      orderFactor: [1.22, 0.92, 0.95, 0.98, 1.02, 1.10, 1.28],
      weekdayBlocks: [0.24, 0.35, 0.27, 0.14],
      weekendBlocks: [0.16, 0.42, 0.33, 0.09],
      weeklyLift: [1.00, 0.99, 0.97, 1.03, 0.99, 1.01, 0.99, 1.05]
    },
    {
      id: 'station',
      name: 'Station',
      address: '3 Platform Walk',
      color: '#C19335',
      tint: '#F8F0DC',
      baseOrders: 214,
      repeatBase: 0.49,
      orderFactor: [0.80, 1.08, 1.09, 1.07, 1.08, 1.05, 0.86],
      weekdayBlocks: [0.42, 0.34, 0.18, 0.06],
      weekendBlocks: [0.26, 0.40, 0.27, 0.07],
      weeklyLift: [0.98, 1.01, 0.99, 1.00, 1.01, 1.02, 0.96, 1.08]
    }
  ];

  const CATEGORIES = [
    { id: 'espresso', name: 'Espresso & lattes', shortName: 'Espresso', color: '#C95A34' },
    { id: 'food', name: 'Food & pastries', shortName: 'Food', color: '#E0A83E' },
    { id: 'cold', name: 'Cold drinks', shortName: 'Cold drinks', color: '#6E93A8' },
    { id: 'tea', name: 'Tea & brewed', shortName: 'Tea & brewed', color: '#8A9E7C' },
    { id: 'merch', name: 'Beans & merch', shortName: 'Beans & merch', color: '#A47786' }
  ];

  const PRODUCTS = [
    { id: 'oat-latte', name: 'Oat Milk Latte', category: 'espresso', price: 6.25, rates: { riverside: 19, oldtown: 16, station: 21 }, trend: 0.12 },
    { id: 'latte', name: 'Classic Latte', category: 'espresso', price: 5.75, rates: { riverside: 18, oldtown: 19, station: 16 }, trend: 0.02 },
    { id: 'flat-white', name: 'Flat White', category: 'espresso', price: 5.50, rates: { riverside: 8, oldtown: 11, station: 6 }, trend: 0.00 },
    { id: 'cappuccino', name: 'Cappuccino', category: 'espresso', price: 5.25, rates: { riverside: 10, oldtown: 12, station: 8 }, trend: -0.02 },
    { id: 'mocha', name: 'Mocha', category: 'espresso', price: 6.50, rates: { riverside: 6, oldtown: 5, station: 5 }, trend: 0.03 },
    { id: 'brown-sugar-cold-brew', name: 'Brown Sugar Cold Brew', category: 'cold', price: 5.75, rates: { riverside: 11, oldtown: 7, station: 13 }, trend: -0.03, seasonal: 'cold' },
    { id: 'cold-brew', name: 'Classic Cold Brew', category: 'cold', price: 5.00, rates: { riverside: 8, oldtown: 6, station: 9 }, trend: -0.02, seasonal: 'cold' },
    { id: 'iced-latte', name: 'Iced Latte', category: 'cold', price: 5.50, rates: { riverside: 5, oldtown: 4, station: 6 }, trend: -0.06, seasonal: 'cold' },
    { id: 'orange-juice', name: 'Fresh Orange Juice', category: 'cold', price: 4.50, rates: { riverside: 3.5, oldtown: 3, station: 4 }, trend: 0.00, seasonal: 'cold' },
    { id: 'filter', name: 'Filter Coffee', category: 'tea', price: 3.75, rates: { riverside: 9, oldtown: 14, station: 12 }, trend: -0.01 },
    { id: 'chai', name: 'Chai Latte', category: 'tea', price: 5.50, rates: { riverside: 7, oldtown: 8, station: 6 }, trend: 0.05 },
    { id: 'matcha', name: 'Matcha Latte', category: 'tea', price: 5.95, rates: { riverside: 5.5, oldtown: 4, station: 5.5 }, trend: 0.09 },
    { id: 'hot-chocolate', name: 'Hot Chocolate', category: 'tea', price: 4.75, rates: { riverside: 4, oldtown: 5, station: 3.5 }, trend: 0.04, seasonal: 'hot' },
    { id: 'croissant', name: 'Butter Croissant', category: 'food', price: 4.25, rates: { riverside: 13, oldtown: 12, station: 11 }, trend: 0.00 },
    { id: 'burrito', name: 'Breakfast Burrito', category: 'food', price: 10.50, rates: { riverside: 5, oldtown: 4, station: 7 }, trend: 0.02 },
    { id: 'avocado-toast', name: 'Avocado Toast', category: 'food', price: 11.50, rates: { riverside: 6, oldtown: 5, station: 2.5 }, trend: 0.04 },
    { id: 'morning-bun', name: 'Morning Bun', category: 'food', price: 4.75, rates: { riverside: 6, oldtown: 7, station: 5 }, trend: 0.03 },
    { id: 'sandwich', name: 'Turkey Pesto Sandwich', category: 'food', price: 12.50, rates: { riverside: 4.5, oldtown: 5, station: 4 }, trend: 0.00 },
    { id: 'house-beans', name: 'House Blend Beans', category: 'merch', price: 17.00, rates: { riverside: 2.0, oldtown: 2.2, station: 1.5 }, trend: 0.06, seasonal: 'gift' },
    { id: 'single-origin', name: 'Single Origin Beans', category: 'merch', price: 21.00, rates: { riverside: 1.0, oldtown: 1.2, station: 0.8 }, trend: 0.04, seasonal: 'gift' },
    { id: 'mug', name: 'Marlow Ceramic Mug', category: 'merch', price: 16.00, rates: { riverside: 0.6, oldtown: 0.6, station: 0.5 }, trend: 0.05, seasonal: 'gift' }
  ];

  const BLOCKS = [
    { id: 'morning', label: '6-10 am', shortLabel: '6-10 am' },
    { id: 'midday', label: '10 am-2 pm', shortLabel: '10-2' },
    { id: 'afternoon', label: '2-6 pm', shortLabel: '2-6' },
    { id: 'evening', label: '6-9 pm', shortLabel: '6-9' }
  ];

  const EVENTS = {
    '2026-12-12': { riverside: 1.12 },
    '2026-12-13': { oldtown: 1.10 }
  };

  const PERIODS = {
    week: {
      id: 'week',
      label: 'This week',
      range: [49, 55],
      prevRange: [42, 48],
      timePhrase: 'this week',
      prevPhrase: 'last week',
      compareLabel: 'vs last week',
      currentLegend: 'This week',
      prevLegend: 'Last week',
      tooltipCurrent: 'This week',
      tooltipPrev: 'Last week',
      chartTitle: 'Sales through the week',
      chartSub: 'Each bar is one day. The dashed line is last week. Hover or tap a bar for details.',
      bucketNoun: 'day',
      statusWord: 'week',
      summaryPeriod: 'This week',
      groupSize: 1
    },
    lastWeek: {
      id: 'lastWeek',
      label: 'Last week',
      range: [42, 48],
      prevRange: [35, 41],
      timePhrase: 'last week',
      prevPhrase: 'the week before',
      compareLabel: 'vs week before',
      currentLegend: 'Last week',
      prevLegend: 'Week before',
      tooltipCurrent: 'Last week',
      tooltipPrev: 'Week before',
      chartTitle: 'Sales through last week',
      chartSub: 'Each bar is one day. The dashed line is the week before. Hover or tap a bar for details.',
      bucketNoun: 'day',
      statusWord: 'week',
      summaryPeriod: 'Last week',
      groupSize: 1
    },
    month: {
      id: 'month',
      label: 'Last 4 weeks',
      range: [28, 55],
      prevRange: [0, 27],
      timePhrase: 'over the last 4 weeks',
      prevPhrase: 'the 4 weeks before',
      compareLabel: 'vs prior 4 weeks',
      currentLegend: 'Selected weeks',
      prevLegend: '4 weeks before',
      tooltipCurrent: 'Selected week',
      tooltipPrev: '4 weeks earlier',
      chartTitle: 'Sales over 4 weeks',
      chartSub: 'Each bar is one week. The dashed line is the 4 weeks before. Hover or tap a bar for details.',
      bucketNoun: 'week',
      statusWord: 'stretch',
      summaryPeriod: 'Last 4 weeks',
      groupSize: 7
    }
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i += 1) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    let value = seed;
    return function random() {
      value |= 0;
      value = (value + 0x6D2B79F5) | 0;
      let t = Math.imul(value ^ (value >>> 15), 1 | value);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function isoDate(date) {
    return date.toISOString().slice(0, 10);
  }

  function seasonalFactor(product, winterProgress) {
    if (product.seasonal === 'cold') return 1 - 0.18 * winterProgress;
    if (product.seasonal === 'hot') return 1 + 0.22 * winterProgress;
    if (product.seasonal === 'gift') return 1 + 0.20 * winterProgress;
    return 1;
  }

  function buildRecords() {
    const records = [];

    DAYS.forEach((date, dayIndex) => {
      const dateStr = isoDate(date);
      const weekday = date.getUTCDay();
      const winterProgress = clamp((date.getTime() - WINTER_START.getTime()) / (ANCHOR.getTime() - WINTER_START.getTime()), 0, 1);
      const weekIndex = Math.floor(dayIndex / 7);

      SHOPS.forEach((shop) => {
        const random = mulberry32(hashString(`${shop.id}|${dateStr}`));
        const eventLift = (EVENTS[dateStr] && EVENTS[dateStr][shop.id]) || 1;
        const weeklyLift = shop.weeklyLift[weekIndex] || 1;
        const holidayLift = 1 + 0.05 * winterProgress;
        const orders = Math.max(
          30,
          Math.round(
            shop.baseOrders *
            shop.orderFactor[weekday] *
            weeklyLift *
            holidayLift *
            (0.955 + random() * 0.09) *
            eventLift
          )
        );

        const repeatRate = clamp(shop.repeatBase + (random() - 0.5) * 0.035 + 0.015 * winterProgress, 0.4, 0.75);
        const repeatOrders = Math.round(orders * repeatRate);
        const productData = {};
        const categoryCents = Object.fromEntries(CATEGORIES.map((category) => [category.id, 0]));
        let totalCents = 0;

        PRODUCTS.forEach((product) => {
          const noise = 0.94 + random() * 0.12;
          const trend = 1 + product.trend * (dayIndex / (DAYS.length - 1) - 0.5);
          const seasonal = seasonalFactor(product, winterProgress);
          const units = orders * (product.rates[shop.id] / 100) * trend * seasonal * noise;
          const cents = Math.round(units * product.price * 100);
          productData[product.id] = { units, sales: cents / 100 };
          categoryCents[product.category] += cents;
          totalCents += cents;
        });

        const shares = weekday === 0 || weekday === 6 ? shop.weekendBlocks : shop.weekdayBlocks;
        const rawShares = shares.map((share) => share * (0.94 + random() * 0.12));
        const rawTotal = rawShares.reduce((sum, share) => sum + share, 0);
        const blockCents = rawShares.map((share) => Math.round(totalCents * (share / rawTotal)));
        const blockTotal = blockCents.reduce((sum, cents) => sum + cents, 0);
        blockCents[blockCents.length - 1] += totalCents - blockTotal;

        records.push({
          date,
          dateStr,
          dayIndex,
          weekday,
          shopId: shop.id,
          orders,
          repeatOrders,
          sales: totalCents / 100,
          categories: Object.fromEntries(Object.entries(categoryCents).map(([id, cents]) => [id, cents / 100])),
          products: productData,
          blocks: blockCents.map((cents) => cents / 100)
        });
      });
    });

    return records;
  }

  const RECORDS = buildRecords();

  function aggregate(records) {
    const result = {
      sales: 0,
      orders: 0,
      repeatOrders: 0,
      categories: Object.fromEntries(CATEGORIES.map((category) => [category.id, 0])),
      products: Object.fromEntries(PRODUCTS.map((product) => [product.id, { units: 0, sales: 0 }])),
      blocks: BLOCKS.map(() => 0),
      records: records.length
    };

    records.forEach((record) => {
      result.sales += record.sales;
      result.orders += record.orders;
      result.repeatOrders += record.repeatOrders;
      CATEGORIES.forEach((category) => {
        result.categories[category.id] += record.categories[category.id];
      });
      PRODUCTS.forEach((product) => {
        result.products[product.id].units += record.products[product.id].units;
        result.products[product.id].sales += record.products[product.id].sales;
      });
      record.blocks.forEach((value, index) => {
        result.blocks[index] += value;
      });
    });

    result.sales = Math.round(result.sales * 100) / 100;
    result.avgTicket = result.orders ? result.sales / result.orders : 0;
    result.repeatRate = result.orders ? result.repeatOrders / result.orders : 0;
    Object.keys(result.categories).forEach((id) => {
      result.categories[id] = Math.round(result.categories[id] * 100) / 100;
    });
    Object.keys(result.products).forEach((id) => {
      result.products[id].sales = Math.round(result.products[id].sales * 100) / 100;
    });
    result.blocks = result.blocks.map((value) => Math.round(value * 100) / 100);

    return result;
  }

  function recordsInRange(range, shopId) {
    return RECORDS.filter((record) => {
      return record.dayIndex >= range[0] && record.dayIndex <= range[1] && (shopId === 'all' || record.shopId === shopId);
    });
  }

  function formatDayTitle(date) {
    return `${WEEKDAYS[date.getUTCDay()]}, ${MONTHS_SHORT[date.getUTCMonth()]} ${date.getUTCDate()}`;
  }

  function formatWeekRange(startDate, endDate) {
    const startLabel = `${MONTHS_SHORT[startDate.getUTCMonth()]} ${startDate.getUTCDate()}`;
    const endLabel = startDate.getUTCMonth() === endDate.getUTCMonth()
      ? `${endDate.getUTCDate()}`
      : `${MONTHS_SHORT[endDate.getUTCMonth()]} ${endDate.getUTCDate()}`;
    return `${startLabel}-${endLabel}`;
  }

  function formatWeekTitle(startDate, endDate) {
    return `Week of ${formatWeekRange(startDate, endDate)}`;
  }

  function groupBuckets(records, period, range) {
    const rangeStart = range[0];
    const bucketCount = Math.ceil((range[1] - range[0] + 1) / period.groupSize);
    const buckets = [];

    for (let index = 0; index < bucketCount; index += 1) {
      const startIndex = rangeStart + index * period.groupSize;
      const endIndex = Math.min(startIndex + period.groupSize - 1, range[1]);
      const bucketRecords = records.filter((record) => record.dayIndex >= startIndex && record.dayIndex <= endIndex);
      const startDate = DAYS[startIndex];
      const endDate = DAYS[endIndex];
      const totals = aggregate(bucketRecords);

      buckets.push({
        ...totals,
        index,
        startDate,
        endDate,
        label: period.groupSize === 1 ? formatDayTitle(startDate) : formatWeekTitle(startDate, endDate),
        shortLabel: period.groupSize === 1
          ? `${WEEKDAYS_SHORT[startDate.getUTCDay()]} ${startDate.getUTCDate()}`
          : `${MONTHS_SHORT[startDate.getUTCMonth()]} ${startDate.getUTCDate()}`,
        dateLabel: period.groupSize === 1
          ? `${MONTHS_SHORT[startDate.getUTCMonth()]} ${startDate.getUTCDate()}`
          : formatWeekRange(startDate, endDate)
      });
    }

    return buckets;
  }

  function getPeriodData(periodId, shopId) {
    const period = PERIODS[periodId] || PERIODS.week;
    const currentRecords = recordsInRange(period.range, shopId);
    const previousRecords = recordsInRange(period.prevRange, shopId);
    const allCurrentRecords = recordsInRange(period.range, 'all');
    const allPreviousRecords = recordsInRange(period.prevRange, 'all');
    const current = aggregate(currentRecords);
    const previous = aggregate(previousRecords);
    const currentBuckets = groupBuckets(currentRecords, period, period.range);
    const previousBuckets = groupBuckets(previousRecords, period, period.prevRange);

    const shops = SHOPS.map((shop) => {
      const shopCurrent = aggregate(allCurrentRecords.filter((record) => record.shopId === shop.id));
      const shopPrevious = aggregate(allPreviousRecords.filter((record) => record.shopId === shop.id));
      return {
        shop,
        current: shopCurrent,
        previous: shopPrevious,
        delta: shopPrevious.sales ? (shopCurrent.sales - shopPrevious.sales) / shopPrevious.sales : 0
      };
    });

    return {
      period,
      current,
      previous,
      currentRecords,
      previousRecords,
      currentBuckets,
      previousBuckets,
      shops,
      selectedShop: shopId === 'all' ? null : SHOPS.find((shop) => shop.id === shopId) || null
    };
  }

  function formatRangeLabel(period) {
    const start = DAYS[period.range[0]];
    const end = DAYS[period.range[1]];
    if (period.groupSize === 1) {
      return `${WEEKDAYS_SHORT[start.getUTCDay()]}, ${MONTHS_SHORT[start.getUTCMonth()]} ${start.getUTCDate()} - ${WEEKDAYS_SHORT[end.getUTCDay()]}, ${MONTHS_SHORT[end.getUTCMonth()]} ${end.getUTCDate()}`;
    }
    return `${MONTHS_SHORT[start.getUTCMonth()]} ${start.getUTCDate()} - ${MONTHS_SHORT[end.getUTCMonth()]} ${end.getUTCDate()}, ${end.getUTCFullYear()}`;
  }

  window.MarlowData = {
    ANCHOR,
    START,
    DAYS,
    WEEKDAYS,
    WEEKDAYS_SHORT,
    MONTHS,
    MONTHS_SHORT,
    SHOPS,
    CATEGORIES,
    PRODUCTS,
    BLOCKS,
    PERIODS,
    RECORDS,
    aggregate,
    getPeriodData,
    formatRangeLabel
  };
})();
