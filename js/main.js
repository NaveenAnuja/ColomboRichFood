/**
 * The Colombo Rich Food — site interactions (vanilla JS, no dependencies)
 *
 *  - Preloader (home, first visit per session)
 *  - Header: transparent over hero, solid on scroll, hides on scroll-down
 *  - Full-screen mobile drawer with focus trap & scroll lock
 *  - Scroll reveals, staggered groups, parallax, counters
 *  - Signature dish slider (drag / buttons / progress)
 *  - Full menu: category chips, search, deep-links (?cat=)
 *  - Lightbox for dishes & gallery photos (keyboard + swipe)
 *  - Live "Open now" status in Asia/Karachi time
 */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* =======================================================================
     MENU DATA
  ======================================================================= */
  const CATEGORIES = {
    'rice-curry': 'Rice & Curry',
    'kottu-hoppers': 'Kottu, Hoppers & Roti',
    seafood: 'Seafood',
    'starters-soups': 'Short Eats & Soups',
    'beverages-desserts': 'Desserts & Drinks',
  };

  const dishImg = (slug) => ({
    img: `assets/dishes/${slug}.jpg`,
    thumb: `assets/dishes/thumbs/${slug}.webp`,
  });

  const MENU = [
    { id: 'colombo-crab-curry', name: 'Colombo Crab Curry', category: 'seafood', price: 4950, spice: 3, spiceLabel: 'Fiery', tag: 'House Crown', featured: true, img: 'assets/img/hero-feast-lg.webp', thumb: 'assets/img/hero-feast-sm.webp', desc: 'Fresh mud crab simmered in roasted curry leaves, fenugreek and drumstick-infused coconut gravy with crushed black pepper. Served with roast paan or samba rice.' },
    { id: 'kalu-pol-curry', name: 'Kalu Pol Beef or Mutton Curry', category: 'rice-curry', price: 3450, spice: 2, spiceLabel: 'Warm', tag: '100% Halal', featured: true, ...dishImg('kalu-pol-curry'), desc: 'Slow-braised Halal beef or tender mutton in deeply toasted coconut, dark-roasted Ceylon spices, tamarind and a goraka reduction.' },
    { id: 'sri-lankan-lamprais', name: 'Sri Lankan Lamprais', category: 'rice-curry', price: 3250, spice: 2, spiceLabel: 'Balanced', tag: 'Royal Parcel', featured: true, img: 'assets/img/plating-lamprais-lg.webp', thumb: 'assets/img/plating-lamprais-sm.webp', desc: 'A Dutch-Burgher heirloom baked in banana leaf: ghee stock rice, spiced mutton curry, brinjal moju, ash plantain, seeni sambol and golden egg.' },
    { id: 'chicken-kottu-roti', name: 'Chicken Kottu Roti', category: 'kottu-hoppers', price: 2450, spice: 2, spiceLabel: 'Warm', tag: 'Street Icon', featured: true, ...dishImg('chicken-kottu'), desc: 'Hand-stretched godamba roti chopped on a searing griddle with roasted chicken curry, farm egg, leeks and aromatic Ceylon gravy.' },
    { id: 'egg-milk-hoppers', name: 'Egg & Milk Hoppers', category: 'kottu-hoppers', price: 1950, spice: 2, spiceLabel: 'Sambol side', tag: 'Artisan Appa', featured: true, ...dishImg('hoppers-bowl'), desc: 'Lacy, crisp-edged fermented rice and coconut hoppers with a spiced stir-fry, stone-ground lunu miris and rich sambol.' },
    { id: 'devilled-prawns', name: 'Devilled Ceylon Prawns', category: 'seafood', price: 3850, spice: 3, spiceLabel: 'Fiery', tag: 'Signature Wok', featured: true, ...dishImg('devilled-prawns'), desc: 'Jumbo prawns flash-seared in a sweet-fiery chilli glaze with caramelised red onion, capsicum, tomato and crisp curry leaves.' },
    { id: 'string-hoppers-chicken', name: 'String Hoppers & Chicken Curry', category: 'kottu-hoppers', price: 1850, spice: 2, spiceLabel: 'Warm', tag: 'Heritage', featured: true, ...dishImg('string-hoppers'), desc: 'Delicate steamed rice-vermicelli nests with slow-simmered chicken curry, creamy kiri hodi and fiery pol sambol.' },
    { id: 'watalappan', name: 'Watalappan', category: 'beverages-desserts', price: 1350, spice: 0, spiceLabel: 'Sweet', tag: 'Royal Finale', featured: true, ...dishImg('watalappan'), desc: 'Silky steamed coconut custard sweetened with kithul palm jaggery, scented with cardamom and nutmeg, finished with toasted cashews.' },
    { id: 'ceylon-ginger-tea', name: 'Ceylon Ginger Tea', category: 'beverages-desserts', price: 750, spice: 0, spiceLabel: 'Soothing', tag: 'Highland Leaf', ...dishImg('ceylon-ginger-tea'), desc: 'Nuwara Eliya highland black tea steeped with crushed ginger root, kithul treacle and a whisper of cardamom.' },
    { id: 'yellow-rice-platter', name: 'Yellow Rice & Chicken Platter', category: 'rice-curry', price: 1500, spice: 2, spiceLabel: 'Balanced', tag: 'Chef Special', ...dishImg('yellow-rice-platter'), desc: 'Turmeric and pandan rice on banana leaf with roasted spiced chicken, boiled egg, fish cutlet and caramelised seeni sambol.' },
    { id: 'pittu-kiri-hodi', name: 'Red & White Pittu with Kiri Hodi', category: 'kottu-hoppers', price: 550, spice: 1, spiceLabel: 'Gentle', tag: 'Traditional', ...dishImg('pittu-kiri-hodi'), desc: 'Bamboo-steamed red rice and coconut cylinders with velvety turmeric coconut-milk gravy and lunu miris.' },
    { id: 'ginger-passion-cooler', name: 'Ginger Passion Cooler', category: 'beverages-desserts', price: 750, spice: 0, spiceLabel: 'Chilled', tag: 'House Craft', ...dishImg('ginger-passion'), desc: 'Fresh-pressed ginger shaken with tart passionfruit, bruised mint and sparkling crushed ice.' },
    { id: 'hoppers-spread', name: 'Royal Hoppers Spread', category: 'kottu-hoppers', price: 2650, spice: 2, spiceLabel: 'Balanced', tag: 'To Share', ...dishImg('ceylon-breakfast-platter'), desc: 'Plain and egg hoppers, string hoppers, spiced chicken curry, dhal, kiri hodi and traditional sambols for the table.' },
    { id: 'seafood-kottu', name: 'Seafood Prawn Kottu', category: 'kottu-hoppers', price: 2950, spice: 3, spiceLabel: 'Fiery', tag: 'Coastal Griddle', ...dishImg('seafood-kottu'), desc: 'Chopped godamba roti tossed with prawns, squid, farm egg, curry leaves and roasted Ceylon chilli paste.' },
    { id: 'godamba-roti-curry', name: 'Godamba Roti & Curries', category: 'kottu-hoppers', price: 1450, spice: 2, spiceLabel: 'Warm', tag: '', ...dishImg('godamba-roti-curry'), desc: 'Flaky pan-griddled Sri Lankan flatbread, folded fresh and served with slow-simmered meat curry and tempered dhal.' },
    { id: 'stuffed-beef-roti', name: 'Stuffed Beef Roti', category: 'kottu-hoppers', price: 1250, spice: 2, spiceLabel: 'Warm', tag: 'Savoury Fold', ...dishImg('beef-roti'), desc: 'Crisp triangular roti parcels filled with pepper-spiced Halal beef mince, onion and curry leaves, with house dips.' },
    { id: 'stuffed-veg-roti', name: 'Stuffed Vegetable Roti', category: 'kottu-hoppers', price: 950, spice: 1, spiceLabel: 'Gentle', tag: 'Vegetarian', ...dishImg('veg-roti'), desc: 'Griddle-toasted godamba roti folded around curried potato, leeks, carrot and toasted mustard-seed masala.' },
    { id: 'prawn-noodles', name: 'Colombo Prawn Noodles', category: 'kottu-hoppers', price: 2450, spice: 2, spiceLabel: 'Balanced', tag: '', ...dishImg('prawn-noodles'), desc: 'Wok-charred noodles with plump prawns, julienned vegetables, soy-chilli reduction and fried shallots.' },
    { id: 'chicken-noodles', name: 'Spiced Chicken Noodles', category: 'kottu-hoppers', price: 2150, spice: 2, spiceLabel: 'Balanced', tag: '', ...dishImg('chicken-noodles'), desc: 'Wok-tossed noodles with spiced chicken strips, scrambled egg, leeks, carrot and crushed black pepper.' },
    { id: 'pepper-beef-bistek', name: 'Pepper Beef Bistek', category: 'rice-curry', price: 2850, spice: 3, spiceLabel: 'Peppery', tag: 'Chef Cut', ...dishImg('pepper-beef-bistek'), desc: 'Halal beef medallions seared with cracked Ceylon pepper, caramelised onion and a vinegar glaze, with steamed rice.' },
    { id: 'beef-stew', name: 'Ceylon Spiced Beef Stew', category: 'rice-curry', price: 2650, spice: 1, spiceLabel: 'Gentle', tag: 'Slow Braised', ...dishImg('beef-stew'), desc: 'Heirloom beef stew simmered with Ceylon cinnamon, cloves, baby carrots, potato and rich bone-broth gravy.' },
    { id: 'ceylon-chicken-fry', name: 'Red-Spiced Chicken Fry', category: 'rice-curry', price: 2150, spice: 3, spiceLabel: 'Fiery', tag: '', ...dishImg('ceylon-chicken-fry'), desc: 'Crisp chicken marinated in Jaffna chilli paste, garlic and ginger, tossed with toasted curry leaves.' },
    { id: 'assorted-veg-curry', name: 'Vegetable Rice & Curry', category: 'rice-curry', price: 1850, spice: 1, spiceLabel: 'Gentle', tag: 'Vegetarian', ...dishImg('assorted-veg-curry'), desc: 'A traditional spread of tempered brinjal, parippu dhal, green beans and crisp papadam with steamed rice.' },
    { id: 'seafood-fried-rice', name: 'Ceylon Prawn Fried Rice', category: 'rice-curry', price: 2550, spice: 2, spiceLabel: 'Balanced', tag: '', ...dishImg('seafood-fried-rice'), desc: 'Basmati wok-fried with prawns, spring onion, bell pepper and aromatic Ceylon spice oil.' },
    { id: 'beef-fried-rice', name: 'Spiced Beef Fried Rice', category: 'rice-curry', price: 2250, spice: 2, spiceLabel: 'Balanced', tag: '', ...dishImg('beef-fried-rice'), desc: 'Wok-seared Halal beef with fragrant rice, cabbage, carrot, leeks and roasted garlic.' },
    { id: 'veg-fried-rice', name: 'Garden Vegetable Fried Rice', category: 'rice-curry', price: 1650, spice: 1, spiceLabel: 'Gentle', tag: 'Vegetarian', ...dishImg('veg-fried-rice'), desc: 'Basmati tossed with seasonal vegetables, sweet corn, purple cabbage and light soy-ginger seasoning.' },
    { id: 'prawn-stew', name: 'Colombo Prawn Stew', category: 'seafood', price: 3650, spice: 1, spiceLabel: 'Gentle', tag: '', ...dishImg('prawn-stew'), desc: 'Tiger prawns poached in a spiced coconut and pepper broth with sweet onion, carrot and celery.' },
    { id: 'fish-stew', name: 'Sri Lankan Fish Stew', category: 'seafood', price: 3150, spice: 1, spiceLabel: 'Gentle', tag: '', ...dishImg('fish-stew'), desc: 'Flaky white fish braised with whole peppercorns, sweet peppers, leeks and a silky coconut herb sauce.' },
    { id: 'garlic-curry-prawns', name: 'Curry-Leaf Garlic Prawns', category: 'seafood', price: 3750, spice: 2, spiceLabel: 'Warm', tag: 'Coastal Roast', ...dishImg('garlic-curry-prawns'), desc: 'Pan-roasted king prawns with crisp curry leaves, charred garlic and a zesty coriander-mint green sambol.' },
    { id: 'garlic-prawns-platter', name: 'Charred King Prawns & Frites', category: 'seafood', price: 4100, spice: 2, spiceLabel: 'Warm', tag: 'Grill Plate', ...dishImg('garlic-prawns-platter'), desc: 'Flame-grilled king prawns brushed with chilli-herb butter, with crisp frites and garden greens.' },
    { id: 'grilled-sea-bream', name: 'Herb-Grilled Sea Bream', category: 'seafood', price: 4450, spice: 1, spiceLabel: 'Herby', tag: 'Daily Catch', ...dishImg('grilled-sea-bream'), desc: 'Whole sea bream char-grilled with lemon and crushed pepper, with olive-oil mash and roasted vegetables.' },
    { id: 'crispy-calamari', name: 'Pepper Crispy Calamari', category: 'seafood', price: 2850, spice: 2, spiceLabel: 'Warm', tag: '', ...dishImg('crispy-calamari'), desc: 'Tender squid in a spiced rice-flour crust with red chilli, scallion, lemon and golden frites.' },
    { id: 'fish-cutlets', name: 'Sri Lankan Fish Cutlets', category: 'starters-soups', price: 1250, spice: 2, spiceLabel: 'Warm', tag: 'Tea-Time Classic', ...dishImg('fish-cutlets'), desc: 'Crumbed mackerel and spiced potato croquettes seasoned with Ceylon curry powder, with chilli and garlic dips.' },
    { id: 'mutton-rolls', name: 'Mutton & Fish Rolls', category: 'starters-soups', price: 1150, spice: 2, spiceLabel: 'Warm', tag: 'Short Eats', ...dishImg('mutton-rolls'), desc: 'Hand-rolled crepes filled with slow-cooked spiced mutton and potato, crumbed and fried crisp.' },
    { id: 'spiced-cashews', name: 'Devilled Roasted Cashews', category: 'starters-soups', price: 1450, spice: 2, spiceLabel: 'Warm', tag: 'Bar Bite', ...dishImg('spiced-cashews'), desc: 'Whole cashews roasted in ghee with crisp curry leaves, sea salt and crushed Ceylon red chilli.' },
    { id: 'beef-soup', name: 'Spiced Beef Soup', category: 'starters-soups', price: 950, spice: 1, spiceLabel: 'Gentle', tag: '', ...dishImg('beef-soup'), desc: 'Slow-simmered Halal beef and root-vegetable broth infused with black pepper, cinnamon bark and herbs.' },
    { id: 'veg-soup', name: 'Ceylon Vegetable Broth', category: 'starters-soups', price: 300, spice: 1, spiceLabel: 'Light', tag: 'Light Starter', ...dishImg('veg-soup'), desc: 'A delicate clear broth of carrot, leeks and mushroom with cracked white pepper.' },
    { id: 'curd-treacle', name: 'Curd & Kithul Treacle', category: 'beverages-desserts', price: 1150, spice: 0, spiceLabel: 'Sweet', tag: 'Island Classic', ...dishImg('curd-treacle'), desc: 'Thick clay-pot buffalo-style curd drizzled with pure golden kithul palm treacle.' },
    { id: 'wood-apple-nectar', name: 'Wood Apple Nectar', category: 'beverages-desserts', price: 750, spice: 0, spiceLabel: 'Cooling', tag: 'Ceylon Exotic', ...dishImg('wood-apple-nectar'), desc: 'Sri Lankan wood apple (divul) blended smooth with kithul jaggery and chilled water.' },
    { id: 'pineapple-gold', name: 'Golden Pineapple Juice', category: 'beverages-desserts', price: 750, spice: 0, spiceLabel: 'Fresh', tag: '', ...dishImg('pineapple-gold'), desc: 'Sun-ripened golden pineapple pressed to order with a pinch of sea salt.' },
    { id: 'avocado-juice', name: 'Fresh Avocado Juice', category: 'beverages-desserts', price: 750, spice: 0, spiceLabel: 'Creamy', tag: '', ...dishImg('avocado-juice'), desc: 'Ripe avocado whipped with chilled milk, honey and a touch of lime — a Colombo favourite.' },
    { id: 'passion-mojito', name: 'Passionfruit Mojito', category: 'beverages-desserts', price: 750, spice: 0, spiceLabel: 'Zero-proof', tag: 'Signature Cooler', ...dishImg('passion-mojito'), desc: 'Muddled mint and lime topped with passionfruit pulp and sparkling soda.' },
    { id: 'strawberry-mojito', name: 'Strawberry Mojito', category: 'beverages-desserts', price: 750, spice: 0, spiceLabel: 'Zero-proof', tag: '', ...dishImg('strawberry-mojito'), desc: 'Crushed strawberries layered with cooling mint, pressed lime and sparkling water.' },
    { id: 'lime-quencher', name: 'Ceylon Lime Quencher', category: 'beverages-desserts', price: 750, spice: 0, spiceLabel: 'Zero-proof', tag: '', ...dishImg('lime-quencher'), desc: 'A crushed-ice lime cooler with fresh mint and a little palm-sugar syrup.' },
  ];

  const ICONS = {
    zoom: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  };

  const formatPKR = (n) => `Rs ${n.toLocaleString('en-PK')}`;

  const escapeHTML = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const spiceHTML = (level, label) => {
    if (!level) {
      return `<span class="spice" title="${escapeHTML(label)}"><span class="spice__pips spice__pips--sweet" aria-hidden="true"><i></i></span>${escapeHTML(label)}</span>`;
    }
    const pips = [1, 2, 3].map((n) => `<i class="${n <= level ? 'is-on' : ''}"></i>`).join('');
    return `<span class="spice"><span class="spice__pips" aria-hidden="true">${pips}</span><span>${escapeHTML(label)}<span class="sr-only"> spice, ${level} of 3</span></span></span>`;
  };

  const dishCard = (dish, index = 0) => {
    const el = document.createElement('article');
    el.className = 'dish-card';
    el.style.setProperty('--i', String(Math.min(index, 12)));
    el.innerHTML = `
      <button type="button" class="dish-card__media" data-dish="${dish.id}" aria-label="View ${escapeHTML(dish.name)}">
        <img src="${dish.thumb}" alt="${escapeHTML(dish.name)}" loading="lazy" decoding="async" width="640" height="580" />
        ${dish.tag ? `<span class="dish-card__tag">${escapeHTML(dish.tag)}</span>` : ''}
        <span class="dish-card__zoom" aria-hidden="true">${ICONS.zoom}</span>
      </button>
      <div class="dish-card__body">
        <div class="dish-card__head">
          <h3 class="dish-card__name">${escapeHTML(dish.name)}</h3>
          <span class="dish-card__price">${formatPKR(dish.price)}</span>
        </div>
        <p class="dish-card__desc">${escapeHTML(dish.desc)}</p>
        <div class="dish-card__meta">
          <span>${escapeHTML(CATEGORIES[dish.category] || '')}</span>
          ${spiceHTML(dish.spice, dish.spiceLabel)}
        </div>
      </div>`;
    return el;
  };

  /* =======================================================================
     PRELOADER & HERO INTRO
  ======================================================================= */
  const playIntro = () => {
    const hero = $('.hero, .page-hero');
    if (!hero) return;
    $$('[data-hero], .line > span', hero).forEach((el, i) => {
      if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', `${120 + i * 110}ms`);
    });
    requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-in')));
  };

  const initPreloader = () => {
    const pre = $('#preloader');
    if (!pre) return playIntro();

    let seen = false;
    try { seen = sessionStorage.getItem('crf_seen') === '1'; } catch (_) { /* storage blocked */ }

    if (seen || reduceMotion) {
      pre.remove();
      document.body.classList.remove('is-preloading');
      return playIntro();
    }

    const done = () => {
      if (pre.classList.contains('is-done')) return;
      pre.classList.add('is-done');
      document.body.classList.remove('is-preloading', 'is-locked');
      try { sessionStorage.setItem('crf_seen', '1'); } catch (_) { /* ignore */ }
      setTimeout(playIntro, 280);
      setTimeout(() => pre.remove(), 1200);
    };

    document.body.classList.add('is-locked');
    const minTime = new Promise((r) => setTimeout(r, 1400));
    const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true })));
    Promise.all([minTime, loaded]).then(done);
    setTimeout(done, 3200); // safety net on slow connections
  };

  /* =======================================================================
     HEADER, SCROLL PROGRESS, BACK-TO-TOP
  ======================================================================= */
  const initScrollUI = () => {
    const header = $('#site-header');
    const progress = $('.scroll-progress');
    const toTop = $('.to-top');
    const ring = toTop && $('.ring-fg', toTop);
    const ringLen = ring ? 2 * Math.PI * Number(ring.getAttribute('r')) : 0;
    if (ring) {
      ring.style.strokeDasharray = String(ringLen);
      ring.style.strokeDashoffset = String(ringLen);
    }

    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(y / max, 1) : 0;

      if (header) {
        header.classList.toggle('is-scrolled', y > 40);
        const menuOpen = document.body.classList.contains('menu-open');
        const hide = !menuOpen && y > 420 && y > lastY + 2;
        const show = y < lastY - 2 || y <= 420;
        if (hide) header.classList.add('is-hidden');
        else if (show) header.classList.remove('is-hidden');
        document.body.classList.toggle('header-visible', !header.classList.contains('is-hidden'));
      }
      if (progress) progress.style.transform = `scaleX(${pct})`;
      if (toTop) {
        toTop.classList.toggle('is-visible', y > 600);
        if (ring) ring.style.strokeDashoffset = String(ringLen * (1 - pct));
      }
      lastY = y;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    if (toTop) {
      toTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }
  };

  /* =======================================================================
     MOBILE DRAWER
  ======================================================================= */
  const initDrawer = () => {
    const btn = $('#menu-toggle');
    const drawer = $('#drawer');
    if (!btn || !drawer) return;
    const panel = $('.drawer__panel', drawer);

    $$('.drawer__item', drawer).forEach((li, i) => li.style.setProperty('--i', String(i)));

    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      drawer.inert = !open;
      document.body.classList.toggle('menu-open', open);
      document.body.classList.toggle('is-locked', open);
      if (open) {
        setTimeout(() => {
          const target = $('.drawer__link[aria-current="page"]', drawer) || $('.drawer__link', drawer);
          if (target) target.focus({ preventScroll: true });
        }, 300);
      } else {
        btn.focus({ preventScroll: true });
      }
    };

    drawer.inert = true;
    btn.addEventListener('click', () => setOpen(true));
    $$('[data-drawer-close]', drawer).forEach((el) => el.addEventListener('click', () => setOpen(false)));
    $$('a', drawer).forEach((a) => a.addEventListener('click', () => setOpen(false)));

    // Swipe right to close
    let sx = null;
    panel.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    panel.addEventListener('touchend', (e) => {
      if (sx !== null && e.changedTouches[0].clientX - sx > 70) setOpen(false);
      sx = null;
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        setOpen(false);
      } else if (e.key === 'Tab') {
        const items = $$('a[href], button:not([disabled])', panel);
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.matchMedia('(min-width: 1080px)').addEventListener('change', (mq) => {
      if (mq.matches && drawer.classList.contains('is-open')) setOpen(false);
    });
  };

  /* =======================================================================
     FOOTER: cursor-following glow + back-to-top link
  ======================================================================= */
  const initFooter = () => {
    $$('[data-to-top]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }));

    const foot = $('.footer');
    const glow = foot && $('.footer__glow', foot);
    if (!glow || !finePointer || reduceMotion) return;
    let raf = 0;
    foot.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = foot.getBoundingClientRect();
        glow.style.setProperty('--mx', `${e.clientX - r.left}px`);
        glow.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  };

  /* =======================================================================
     SCROLL REVEALS, COUNTERS, PARALLAX
  ======================================================================= */
  const initReveals = () => {
    $$('[data-stagger]').forEach((group) => {
      const step = Number(group.dataset.stagger) || 110;
      $$('[data-reveal]', group).forEach((el, i) => el.style.setProperty('--d', `${i * step}ms`));
    });

    const els = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    // A fully clipped element never "intersects", so clip reveals watch their parent instead.
    const clipIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$(':scope > [data-reveal="clip"]', entry.target).forEach((el) => el.classList.add('is-in'));
        clipIO.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });

    els.forEach((el) => {
      if (el.dataset.reveal === 'clip' && el.parentElement) clipIO.observe(el.parentElement);
      else io.observe(el);
    });
  };

  const initCounters = () => {
    const nums = $$('[data-count]');
    if (!nums.length) return;
    const run = (el) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      if (reduceMotion) {
        el.textContent = target + suffix;
        return;
      }
      const dur = 1600;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = Math.round(target * eased) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) return nums.forEach(run);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          run(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.6 });
    nums.forEach((n) => io.observe(n));
  };

  const initParallax = () => {
    const els = $$('[data-parallax]');
    if (!els.length || reduceMotion) return;
    const mq = window.matchMedia('(min-width: 768px)');
    let ticking = false;

    const update = () => {
      ticking = false;
      if (!mq.matches) {
        els.forEach((el) => { el.style.transform = ''; });
        return;
      }
      const vh = window.innerHeight;
      els.forEach((el) => {
        const host = el.parentElement;
        const rect = host.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const speed = Number(el.dataset.parallax) || 0.12;
        const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  };

  /* =======================================================================
     LIGHTBOX (dishes + photo gallery)
  ======================================================================= */
  const Lightbox = (() => {
    const box = $('#lightbox');
    if (!box) return { openDish() {}, openPhotos() {} };

    const img = $('.lightbox__media img', box);
    const title = $('.lightbox__title', box);
    const eyebrow = $('[data-lb-eyebrow]', box);
    const price = $('.lightbox__price', box);
    const desc = $('.lightbox__desc', box);
    const spice = $('[data-lb-spice]', box);
    const prevBtn = $('.lightbox__nav--prev', box);
    const nextBtn = $('.lightbox__nav--next', box);
    const closeBtn = $('.lightbox__close', box);

    let photos = [];
    let index = 0;
    let returnFocus = null;

    const show = () => {
      returnFocus = document.activeElement;
      box.classList.add('is-open');
      box.setAttribute('aria-hidden', 'false');
      box.inert = false;
      document.body.classList.add('is-locked');
      setTimeout(() => closeBtn.focus({ preventScroll: true }), 50);
    };

    const close = () => {
      box.classList.remove('is-open');
      box.setAttribute('aria-hidden', 'true');
      box.inert = true;
      if (!document.body.classList.contains('menu-open')) document.body.classList.remove('is-locked');
      if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
    };

    const setContent = (o) => {
      img.src = o.src;
      img.alt = o.alt || o.title || '';
      title.textContent = o.title || '';
      eyebrow.textContent = o.eyebrow || '';
      eyebrow.hidden = !o.eyebrow;
      price.textContent = o.price || '';
      price.hidden = !o.price;
      desc.textContent = o.desc || '';
      desc.hidden = !o.desc;
      spice.innerHTML = o.spice || '';
      spice.hidden = !o.spice;
    };

    const renderPhoto = () => {
      const p = photos[index];
      setContent({ src: p.src, alt: p.alt, title: p.caption, eyebrow: `${index + 1} / ${photos.length}` });
    };
    const step = (dir) => {
      if (!photos.length) return;
      index = (index + dir + photos.length) % photos.length;
      renderPhoto();
    };

    box.inert = true;
    $$('[data-lb-close]', box).forEach((el) => el.addEventListener('click', close));
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));

    document.addEventListener('keydown', (e) => {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (box.classList.contains('lightbox--photo')) {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }
      if (e.key === 'Tab') {
        const items = $$('button:not([hidden])', box).filter((b) => b.offsetParent !== null);
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // Swipe for photos on touch
    let sx = 0;
    let sy = 0;
    box.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    box.addEventListener('touchend', (e) => {
      if (!box.classList.contains('lightbox--photo')) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    }, { passive: true });

    return {
      openDish(dish) {
        box.classList.remove('lightbox--photo');
        setContent({
          src: dish.img,
          alt: dish.name,
          title: dish.name,
          eyebrow: CATEGORIES[dish.category],
          price: formatPKR(dish.price),
          desc: dish.desc,
          spice: spiceHTML(dish.spice, dish.spiceLabel),
        });
        show();
      },
      openPhotos(list, start) {
        photos = list;
        index = start;
        box.classList.add('lightbox--photo');
        renderPhoto();
        show();
      },
    };
  })();

  // One delegated listener opens any dish card, anywhere
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-dish]');
    if (!trigger) return;
    const dish = MENU.find((d) => d.id === trigger.dataset.dish);
    if (dish) Lightbox.openDish(dish);
  });

  /* =======================================================================
     SIGNATURE SLIDER (home)
  ======================================================================= */
  const initSlider = (root) => {
    const track = $('.slider__track', root);
    const prev = $('[data-slider-prev]', root);
    const next = $('[data-slider-next]', root);
    const bar = $('.slider__progress span', root);
    if (!track) return;

    const stepSize = () => {
      const first = track.children[0];
      if (!first) return track.clientWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return first.getBoundingClientRect().width + gap;
    };

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const visible = track.clientWidth / track.scrollWidth;
      const pos = max > 0 ? track.scrollLeft / max : 0;
      if (bar) bar.style.transform = `translateX(${(pos * (1 - visible) / visible) * 100}%) scaleX(1)`;
      if (bar) bar.style.width = `${visible * 100}%`;
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = track.scrollLeft > max - 4;
    };

    prev && prev.addEventListener('click', () => track.scrollBy({ left: -stepSize(), behavior: 'smooth' }));
    next && next.addEventListener('click', () => track.scrollBy({ left: stepSize(), behavior: 'smooth' }));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update, { passive: true });

    // Mouse drag-to-scroll (touch uses native scrolling)
    let down = false;
    let moved = false;
    let startX = 0;
    let startScroll = 0;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      moved = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5 && !moved) {
        moved = true;
        track.classList.add('is-dragging');
      }
      if (moved) track.scrollLeft = startScroll - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      if (moved) {
        track.classList.remove('is-dragging');
        const s = stepSize();
        track.scrollTo({ left: Math.round(track.scrollLeft / s) * s, behavior: 'smooth' });
      }
    });
    track.addEventListener('click', (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    }, true);

    update();
  };

  const initFeatured = () => {
    const track = $('#featured-track');
    if (!track) return;
    MENU.filter((d) => d.featured).forEach((d, i) => track.appendChild(dishCard(d, i)));
    initSlider(track.closest('.slider'));
  };

  /* =======================================================================
     FULL MENU PAGE
  ======================================================================= */
  const initMenuPage = () => {
    const grid = $('#menu-grid');
    if (!grid) return;
    const chipsWrap = $('#menu-chips');
    const search = $('#menu-search');
    const count = $('#menu-count');
    const empty = $('#menu-empty');
    const reset = $('#menu-reset');

    const params = new URLSearchParams(location.search);
    let cat = CATEGORIES[params.get('cat')] ? params.get('cat') : 'all';
    let q = '';

    const cats = [['all', 'All dishes'], ...Object.entries(CATEGORIES)];
    chipsWrap.innerHTML = cats
      .map(([key, label]) => {
        const n = key === 'all' ? MENU.length : MENU.filter((d) => d.category === key).length;
        return `<button type="button" class="chip" data-cat="${key}" aria-pressed="${key === cat}">${escapeHTML(label)} <span class="chip__count">${n}</span></button>`;
      })
      .join('');

    const render = () => {
      const term = q.trim().toLowerCase();
      const list = MENU.filter((d) =>
        (cat === 'all' || d.category === cat) &&
        (!term || `${d.name} ${d.desc} ${d.tag} ${CATEGORIES[d.category]}`.toLowerCase().includes(term))
      );
      grid.replaceChildren(...list.map((d, i) => dishCard(d, i)));
      empty.hidden = list.length > 0;
      count.textContent = `${list.length} ${list.length === 1 ? 'dish' : 'dishes'}${cat !== 'all' ? ` in ${CATEGORIES[cat]}` : ''}${term ? ` matching “${q.trim()}”` : ''}`;
    };

    const setCat = (key, push = true) => {
      cat = key;
      $$('.chip', chipsWrap).forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.cat === key)));
      const active = $(`.chip[data-cat="${key}"]`, chipsWrap);
      if (active && chipsWrap.scrollWidth > chipsWrap.clientWidth) {
        chipsWrap.scrollTo({ left: active.offsetLeft - chipsWrap.clientWidth / 2 + active.offsetWidth / 2, behavior: 'smooth' });
      }
      if (push) {
        const url = new URL(location.href);
        if (key === 'all') url.searchParams.delete('cat');
        else url.searchParams.set('cat', key);
        history.replaceState(null, '', url);
      }
      render();
    };

    chipsWrap.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (chip) setCat(chip.dataset.cat);
    });

    let t;
    search.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        q = search.value;
        render();
      }, 120);
    });

    reset.addEventListener('click', () => {
      search.value = '';
      q = '';
      setCat('all');
      search.focus();
    });

    render();
  };

  /* =======================================================================
     GALLERY (home bento + gallery page with filters)
  ======================================================================= */
  const initGalleries = () => {
    $$('[data-gallery]').forEach((gal) => {
      const items = () => $$('[data-photo]', gal).filter((el) => !el.closest('[hidden]'));
      gal.addEventListener('click', (e) => {
        const item = e.target.closest('[data-photo]');
        if (!item) return;
        const list = items();
        const photos = list.map((el) => ({
          src: el.dataset.photo,
          alt: $('img', el).alt,
          caption: el.dataset.caption || $('img', el).alt,
        }));
        Lightbox.openPhotos(photos, Math.max(list.indexOf(item), 0));
      });
    });

    const filters = $('#gallery-filters');
    if (filters) {
      const grid = $('#gallery-grid');
      filters.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        const f = chip.dataset.filter;
        $$('.chip', filters).forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        $$('.masonry__cell', grid).forEach((cell) => {
          const show = f === 'all' || cell.dataset.type === f;
          cell.hidden = !show;
          if (show && !reduceMotion) {
            cell.animate(
              [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }],
              { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
          }
        });
      });
    }
  };

  /* =======================================================================
     FAQ ACCORDION
  ======================================================================= */
  const initFaq = () => {
    $$('.faq__q').forEach((q) => {
      q.addEventListener('click', () => {
        const open = q.getAttribute('aria-expanded') === 'true';
        q.setAttribute('aria-expanded', String(!open));
      });
    });
  };

  /* =======================================================================
     LIVE OPENING STATUS (Asia/Karachi)
     Tue–Sun 12:30–23:30 · Fri prayer break 13:15–14:30 · Mon closed
  ======================================================================= */
  const HOURS = { open: 12 * 60 + 30, close: 23 * 60 + 30, friBreak: [13 * 60 + 15, 14 * 60 + 30], closedDay: 1 };
  const fmtTime = (mins) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const ap = h >= 12 ? 'PM' : 'AM';
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${ap}`;
  };
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const karachiNow = () => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Karachi', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
      }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t).value;
      return { day: DAYS.indexOf(get('weekday')), mins: (Number(get('hour')) % 24) * 60 + Number(get('minute')) };
    } catch (_) {
      const d = new Date();
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  };

  const openStatus = () => {
    const { day, mins } = karachiNow();
    const isOpenDay = (d) => d !== HOURS.closedDay;
    const nextOpenDay = () => {
      for (let i = 1; i <= 7; i += 1) {
        const d = (day + i) % 7;
        if (isOpenDay(d)) return i === 1 ? 'tomorrow' : DAYS[d];
      }
      return '';
    };

    if (!isOpenDay(day)) return { open: false, text: `Closed today · Opens ${nextOpenDay()} ${fmtTime(HOURS.open)}`, day };
    if (mins < HOURS.open) return { open: false, text: `Closed · Opens today at ${fmtTime(HOURS.open)}`, day };
    if (mins >= HOURS.close) return { open: false, text: `Closed · Opens ${nextOpenDay()} ${fmtTime(HOURS.open)}`, day };
    if (day === 5 && mins >= HOURS.friBreak[0] && mins < HOURS.friBreak[1]) {
      return { open: false, text: `Jumu'ah break · Back at ${fmtTime(HOURS.friBreak[1])}`, day };
    }
    return { open: true, text: `Open now · Until ${fmtTime(HOURS.close)}`, day };
  };

  const initOpenStatus = () => {
    const targets = $$('[data-open-status]');
    const rows = $$('.hours__row[data-days]');
    if (!targets.length && !rows.length) return;
    const apply = () => {
      const s = openStatus();
      targets.forEach((el) => {
        const dot = $('.status-dot', el);
        const txt = $('[data-open-text]', el) || el;
        if (dot) {
          dot.classList.toggle('is-open', s.open);
          dot.classList.toggle('is-closed', !s.open);
        }
        txt.textContent = s.text;
      });
      rows.forEach((r) => r.classList.toggle('is-today', r.dataset.days.split(',').map(Number).includes(s.day)));
    };
    apply();
    setInterval(apply, 60 * 1000);
  };

  /* =======================================================================
     BOOT
  ======================================================================= */
  const boot = () => {
    initPreloader();
    initScrollUI();
    initDrawer();
    initFooter();
    initFeatured();
    initMenuPage();
    initReveals();
    initCounters();
    initParallax();
    initGalleries();
    initFaq();
    initOpenStatus();
    $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
