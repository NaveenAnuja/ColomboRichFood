/**
 * The Colombo Rich Food — Multi-Page Interactive Experience (Vanilla ES6+)
 * - Animated gold-crest canvas favicon
 * - Minimalist preloader on first visit (Home)
 * - Sticky glassmorphic navbar, mobile drawer & scroll-to-top
 * - IntersectionObserver staggered scroll reveals
 * - 44-dish deduplicated photo menu with live search, category filter & lightbox
 */

(() => {
  'use strict';

  const CATEGORY_LABELS = {
    'rice-curry': 'Rice & Curry',
    'kottu-hoppers': 'Kottu & Hoppers',
    seafood: 'Seafood Specials',
    'starters-soups': 'Starters & Soups',
    'beverages-desserts': 'Ceylon Beverages & Desserts',
  };

  /**
   * 44 unique dishes — zero duplicate images across the entire menu.
   */
  const MENU_ITEMS = [
    {
      id: 'colombo-crab-curry',
      name: 'Colombo Crab Curry',
      category: 'seafood',
      price: 4950,
      spice: 3,
      spiceLabel: 'Fiery Ceylon',
      tag: 'House Crown',
      featured: true,
      img: 'assets/hero-feast.png',
      desc: 'Fresh mud crab simmered in roasted curry leaves, fenugreek, drumstick-infused coconut gravy, and crushed black pepper. Served with roast paan or samba rice.',
    },
    {
      id: 'kalu-pol-curry',
      name: 'Black Pork-Free Beef/Mutton Curry (Kalu Pol)',
      category: 'rice-curry',
      price: 3450,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: '100% Halal',
      featured: true,
      img: 'assets/dishes/kalu-pol-curry.jpg',
      desc: 'Slow-braised prime Halal beef or tender mutton coated in deeply toasted grated coconut, dark roasted Ceylon spices, tamarind, and goraka reduction.',
    },
    {
      id: 'sri-lankan-lamprais',
      name: 'Sri Lankan Lamprais',
      category: 'rice-curry',
      price: 3250,
      spice: 2,
      spiceLabel: 'Balanced Heat',
      tag: 'Royal Parcel',
      featured: true,
      img: 'assets/plating-lamprais.png',
      desc: 'Dutch-Burgher heirloom feast baked in scorched banana leaf: ghee-infused stock rice, spiced mutton curry, brinjal moju, ash plantain, seeni sambol, and golden egg.',
    },
    {
      id: 'chicken-kottu-roti',
      name: 'Chicken Kottu Roti',
      category: 'kottu-hoppers',
      price: 2450,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: 'Street Icon',
      featured: true,
      img: 'assets/dishes/chicken-kottu.jpg',
      desc: 'Flaky hand-stretched godamba roti chopped on a searing iron griddle with roasted chicken curry, farm egg, leeks, and aromatic Ceylon gravy.',
    },
    {
      id: 'egg-milk-hoppers',
      name: 'Egg & Milk Hoppers with Lunu Miris',
      category: 'kottu-hoppers',
      price: 1950,
      spice: 2,
      spiceLabel: 'Sambol Side',
      tag: 'Artisan Appam',
      featured: true,
      img: 'assets/dishes/hoppers-bowl.jpg',
      desc: 'Lacy, crisp-edged fermented rice-and-coconut hopper bowls paired with spiced stir-fry, stone-ground chili onion lunu miris, and rich sambol.',
    },
    {
      id: 'watalappan',
      name: 'Watalappan',
      category: 'beverages-desserts',
      price: 1350,
      spice: 0,
      spiceLabel: 'Sweet & Spiced',
      tag: 'Royal Finale',
      featured: true,
      img: 'assets/dishes/watalappan.jpg',
      desc: 'Silky steamed coconut custard sweetened with dark Sri Lankan kithul palm jaggery, scented with green cardamom and nutmeg, finished with toasted cashews.',
    },
    {
      id: 'ceylon-ginger-tea',
      name: 'Ceylon Ginger Tea (Inguru Kahata)',
      category: 'beverages-desserts',
      price: 750,
      spice: 0,
      spiceLabel: 'Soothing Brew',
      tag: 'Highland Leaf',
      featured: false,
      img: 'assets/dishes/ceylon-ginger-tea.jpg',
      desc: 'Single-estate Nuwara Eliya highland black tea steeped with freshly crushed ginger root, raw kithul treacle, and a whisper of Ceylon cardamom.',
    },
    {
      id: 'yellow-rice-platter',
      name: 'Colombo Yellow Rice & Chicken Platter',
      category: 'rice-curry',
      price: 1500,
      spice: 2,
      spiceLabel: 'Balanced Heat',
      tag: 'Chef Special',
      featured: false,
      img: 'assets/dishes/yellow-rice-platter.jpg',
      desc: 'Fragrant turmeric & pandan rice served on banana leaf with roasted spiced chicken, golden boiled egg, fish cutlet, and caramelized seeni sambol.',
    },
    {
      id: 'devilled-prawns',
      name: 'Devilled Ceylon Prawns',
      category: 'seafood',
      price: 3850,
      spice: 3,
      spiceLabel: 'Fiery Ceylon',
      tag: 'Signature Wok',
      featured: false,
      img: 'assets/dishes/devilled-prawns.jpg',
      desc: 'Jumbo prawns flash-seared in a sweet-fiery chili glaze with caramelized red onions, capsicum, tomatoes, and crispy curry leaves.',
    },
    {
      id: 'string-hoppers-chicken',
      name: 'String Hoppers (Idiyappam) & Chicken Curry',
      category: 'kottu-hoppers',
      price: 1850,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: 'Heritage',
      featured: false,
      img: 'assets/dishes/string-hoppers.jpg',
      desc: 'Delicate red & white steamed rice-vermicelli nests paired with slow-simmered chicken curry, creamy kiri hodi, and fiery pol sambol.',
    },
    {
      id: 'pittu-kiri-hodi',
      name: 'Red & White Pittu with Kiri Hodi',
      category: 'kottu-hoppers',
      price: 550,
      spice: 1,
      spiceLabel: 'Gentle Warmth',
      tag: 'Traditional',
      featured: false,
      img: 'assets/dishes/pittu-kiri-hodi.jpg',
      desc: 'Bamboo-steamed red rice & coconut flour cylinders served with velvety turmeric coconut milk gravy and stone-ground lunu miris.',
    },
    {
      id: 'ginger-passion-cooler',
      name: 'Ginger Passion Cooler',
      category: 'beverages-desserts',
      price: 750,
      spice: 0,
      spiceLabel: 'Chilled Elixir',
      tag: 'House Craft',
      featured: false,
      img: 'assets/dishes/ginger-passion.jpg',
      desc: 'Freshly pressed ginger root shaken with tart passionfruit nectar, bruised mint leaves, and sparkling crushed ice.',
    },
    {
      id: 'ceylon-breakfast-platter',
      name: 'Royal Sri Lankan Hoppers Spread',
      category: 'kottu-hoppers',
      price: 2650,
      spice: 2,
      spiceLabel: 'Balanced Heat',
      tag: 'Sharing Platter',
      featured: false,
      img: 'assets/dishes/ceylon-breakfast-platter.jpg',
      desc: 'An abundant spread of crispy plain & egg hoppers, string hoppers, spiced chicken curry, dhal, kiri hodi, and traditional sambols.',
    },
    {
      id: 'seafood-kottu',
      name: 'Seafood Prawn Kottu Roti',
      category: 'kottu-hoppers',
      price: 2950,
      spice: 3,
      spiceLabel: 'Fiery Ceylon',
      tag: 'Coastal Griddle',
      featured: false,
      img: 'assets/dishes/seafood-kottu.jpg',
      desc: 'Chopped godamba roti wok-tossed with succulent Gulf prawns, squid, farm egg, curry leaves, and roasted Ceylon chili paste.',
    },
    {
      id: 'godamba-roti-curry',
      name: 'Godamba Roti & Heritage Curries',
      category: 'kottu-hoppers',
      price: 1450,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: '',
      featured: false,
      img: 'assets/dishes/godamba-roti-curry.jpg',
      desc: 'Flaky, golden pan-griddled Sri Lankan flatbread folded fresh and served with slow-simmered meat curry and tempered dhal.',
    },
    {
      id: 'stuffed-beef-roti',
      name: 'Stuffed Beef Godamba Roti',
      category: 'kottu-hoppers',
      price: 1250,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: 'Savory Fold',
      featured: false,
      img: 'assets/dishes/beef-roti.jpg',
      desc: 'Crisp triangular flatbread parcels generously filled with pepper-spiced minced Halal beef, onions, and curry leaves, served with house dips.',
    },
    {
      id: 'stuffed-veg-roti',
      name: 'Stuffed Vegetable Roti',
      category: 'kottu-hoppers',
      price: 950,
      spice: 1,
      spiceLabel: 'Gentle Warmth',
      tag: 'Vegetarian',
      featured: false,
      img: 'assets/dishes/veg-roti.jpg',
      desc: 'Golden griddle-toasted godamba roti folded around curried potato, leeks, carrots, and toasted mustard seed masala.',
    },
    {
      id: 'prawn-noodles',
      name: 'Colombo Stir-Fried Prawn Noodles',
      category: 'kottu-hoppers',
      price: 2450,
      spice: 2,
      spiceLabel: 'Balanced Heat',
      tag: '',
      featured: false,
      img: 'assets/dishes/prawn-noodles.jpg',
      desc: 'Wok-charred Sri Lankan noodles tossed with plump prawns, julienned garden vegetables, soy-chili reduction, and fried shallots.',
    },
    {
      id: 'chicken-noodles',
      name: 'Sri Lankan Spiced Chicken Noodles',
      category: 'kottu-hoppers',
      price: 2150,
      spice: 2,
      spiceLabel: 'Balanced Heat',
      tag: '',
      featured: false,
      img: 'assets/dishes/chicken-noodles.jpg',
      desc: 'Aromatic wok-tossed noodles with tender spiced chicken strips, scrambled egg, leeks, carrots, and crushed black pepper.',
    },
    {
      id: 'pepper-beef-bistek',
      name: 'Pepper Beef Bistek',
      category: 'rice-curry',
      price: 2850,
      spice: 3,
      spiceLabel: 'Cracked Pepper',
      tag: 'Chef Cut',
      featured: false,
      img: 'assets/dishes/pepper-beef-bistek.jpg',
      desc: 'Tender Halal beef medallions seared with cracked Tellicherry & Ceylon black pepper, caramelized red onions, vinegar glaze, and steamed rice.',
    },
    {
      id: 'beef-stew',
      name: 'Ceylon Spiced Beef Stew',
      category: 'rice-curry',
      price: 2650,
      spice: 1,
      spiceLabel: 'Gentle Warmth',
      tag: 'Slow Braised',
      featured: false,
      img: 'assets/dishes/beef-stew.jpg',
      desc: 'Comforting heirloom beef stew simmered with Ceylon cinnamon, cloves, baby carrots, potatoes, and rich bone-broth gravy.',
    },
    {
      id: 'ceylon-chicken-fry',
      name: 'Colombo Red-Spiced Chicken Fry',
      category: 'rice-curry',
      price: 2150,
      spice: 3,
      spiceLabel: 'Fiery Ceylon',
      tag: '',
      featured: false,
      img: 'assets/dishes/ceylon-chicken-fry.jpg',
      desc: 'Crisp-glazed chicken morsels marinated in Kashmiri & Jaffna chili paste, garlic, ginger, and toasted curry leaves.',
    },
    {
      id: 'assorted-veg-curry',
      name: 'Assorted Veg Curry, Papad & Rice',
      category: 'rice-curry',
      price: 1850,
      spice: 1,
      spiceLabel: 'Gentle Warmth',
      tag: 'Vegetarian Feast',
      featured: false,
      img: 'assets/dishes/assorted-veg-curry.jpg',
      desc: 'A vibrant traditional rice & curry spread with tempered eggplant, parippu dhal, green beans, crispy papadam, and steamed rice.',
    },
    {
      id: 'seafood-fried-rice',
      name: 'Ceylon Prawn Fried Rice',
      category: 'rice-curry',
      price: 2550,
      spice: 2,
      spiceLabel: 'Balanced Heat',
      tag: '',
      featured: false,
      img: 'assets/dishes/seafood-fried-rice.jpg',
      desc: 'Long-grain basmati wok-fried with wild prawns, spring onions, bell peppers, and aromatic Ceylon spice oil.',
    },
    {
      id: 'beef-fried-rice',
      name: 'Spiced Beef Fried Rice',
      category: 'rice-curry',
      price: 2250,
      spice: 2,
      spiceLabel: 'Balanced Heat',
      tag: '',
      featured: false,
      img: 'assets/dishes/beef-fried-rice.jpg',
      desc: 'Savory wok-seared Halal beef tossed with fragrant rice, crisp cabbage, carrots, leeks, and roasted garlic.',
    },
    {
      id: 'veg-fried-rice',
      name: 'Garden Vegetable Fried Rice',
      category: 'rice-curry',
      price: 1650,
      spice: 1,
      spiceLabel: 'Gentle Warmth',
      tag: 'Vegetarian',
      featured: false,
      img: 'assets/dishes/veg-fried-rice.jpg',
      desc: 'Wok-tossed basmati rice with vibrant seasonal vegetables, sweet corn, purple cabbage, and light soy-ginger seasoning.',
    },
    {
      id: 'prawn-stew',
      name: 'Colombo Prawn Stew',
      category: 'seafood',
      price: 3650,
      spice: 1,
      spiceLabel: 'Gentle Warmth',
      tag: '',
      featured: false,
      img: 'assets/dishes/prawn-stew.jpg',
      desc: 'Plump tiger prawns poached gently in spiced coconut & pepper broth with sweet onions, carrots, and celery.',
    },
    {
      id: 'fish-stew',
      name: 'Sri Lankan Fish Stew',
      category: 'seafood',
      price: 3150,
      spice: 1,
      spiceLabel: 'Gentle Warmth',
      tag: '',
      featured: false,
      img: 'assets/dishes/fish-stew.jpg',
      desc: 'Flaky white sea fish braised with whole peppercorns, sweet peppers, leeks, and silky coconut herb reduction.',
    },
    {
      id: 'garlic-curry-prawns',
      name: 'Curry-Leaf Garlic Prawns & Green Sambol',
      category: 'seafood',
      price: 3750,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: 'Coastal Roast',
      featured: false,
      img: 'assets/dishes/garlic-curry-prawns.jpg',
      desc: 'Pan-roasted king prawns blistered with crisp curry leaves, charred garlic, and zesty coriander-mint green sambol.',
    },
    {
      id: 'garlic-prawns-platter',
      name: 'Charred King Prawns & Herb Frites',
      category: 'seafood',
      price: 4100,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: 'Grill Plate',
      featured: false,
      img: 'assets/dishes/garlic-prawns-platter.jpg',
      desc: 'Flame-grilled whole king prawns brushed with chili-herb butter, accompanied by crisp frites and garden greens.',
    },
    {
      id: 'grilled-sea-bream',
      name: 'Herb-Grilled Whole Sea Bream',
      category: 'seafood',
      price: 4450,
      spice: 1,
      spiceLabel: 'Aromatic Herb',
      tag: 'Daily Catch',
      featured: false,
      img: 'assets/dishes/grilled-sea-bream.jpg',
      desc: 'Whole Mediterranean-cut sea bream char-grilled with lemon, crushed pepper, olive oil mash, and roasted seasonal vegetables.',
    },
    {
      id: 'crispy-calamari',
      name: 'Ceylon Pepper Crispy Calamari',
      category: 'seafood',
      price: 2850,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: '',
      featured: false,
      img: 'assets/dishes/crispy-calamari.jpg',
      desc: 'Tender squid rings tossed in spiced rice-flour crunch with red chili rings, scallions, lemon, and crisp golden frites.',
    },
    {
      id: 'fish-cutlets',
      name: 'Sri Lankan Fish Cutlets',
      category: 'starters-soups',
      price: 1250,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: 'Tea-Time Classic',
      featured: false,
      img: 'assets/dishes/fish-cutlets.jpg',
      desc: 'Golden crumb-crusted mackerel & spiced potato croquettes seasoned with Ceylon curry powder, served with duo chili & garlic dips.',
    },
    {
      id: 'mutton-rolls',
      name: 'Crispy Sri Lankan Mutton & Fish Rolls',
      category: 'starters-soups',
      price: 1150,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: 'Short Eats',
      featured: false,
      img: 'assets/dishes/mutton-rolls.jpg',
      desc: 'Hand-rolled savory crepes stuffed with spiced slow-cooked mutton & potato, breaded crisp and served with green chilies.',
    },
    {
      id: 'spiced-cashews',
      name: 'Devilled Roasted Cashews',
      category: 'starters-soups',
      price: 1450,
      spice: 2,
      spiceLabel: 'Warm & Spiced',
      tag: 'Bar Bite',
      featured: false,
      img: 'assets/dishes/spiced-cashews.jpg',
      desc: 'Whole plump cashews roasted golden in clarified butter with crispy curry leaves, sea salt, and crushed Ceylon red chili.',
    },
    {
      id: 'beef-soup',
      name: 'Hearty Spiced Beef Soup',
      category: 'starters-soups',
      price: 950,
      spice: 1,
      spiceLabel: 'Gentle Warmth',
      tag: '',
      featured: false,
      img: 'assets/dishes/beef-soup.jpg',
      desc: 'Slow-simmered Halal beef and root vegetable broth infused with black peppercorn, cinnamon bark, and fresh herbs.',
    },
    {
      id: 'veg-soup',
      name: 'Ceylon Vegetable Broth',
      category: 'starters-soups',
      price: 300,
      spice: 1,
      spiceLabel: 'Light & Clear',
      tag: 'Light Starter',
      featured: false,
      img: 'assets/dishes/veg-soup.jpg',
      desc: 'Delicate clear broth simmered with garden carrots, leeks, mushrooms, and subtle cracked white pepper.',
    },
    {
      id: 'curd-treacle',
      name: 'Clay-Pot Curd & Kithul Treacle',
      category: 'beverages-desserts',
      price: 1150,
      spice: 0,
      spiceLabel: 'Sweet & Tangy',
      tag: 'Ruhuna Classic',
      featured: false,
      img: 'assets/dishes/curd-treacle.jpg',
      desc: 'Traditional clay-pot cultured thick curd drizzled generously with pure golden Sri Lankan kithul palm treacle.',
    },
    {
      id: 'wood-apple-nectar',
      name: 'Wood Apple Nectar',
      category: 'beverages-desserts',
      price: 750,
      spice: 0,
      spiceLabel: 'Cooling Classic',
      tag: 'Ceylon Exotic',
      featured: false,
      img: 'assets/dishes/wood-apple-nectar.jpg',
      desc: 'Authentic Sri Lankan wood apple (divul) blended velvety smooth with kithul jaggery and chilled spring water.',
    },
    {
      id: 'pineapple-gold',
      name: 'Pure Golden Pineapple Juice',
      category: 'beverages-desserts',
      price: 750,
      spice: 0,
      spiceLabel: 'Cold Pressed',
      tag: '',
      featured: false,
      img: 'assets/dishes/pineapple-gold.jpg',
      desc: 'Sun-ripened Mauritius-variety golden pineapple pressed fresh to order with a hint of sea salt.',
    },
    {
      id: 'avocado-juice',
      name: 'Creamy Fresh Avocado Juice',
      category: 'beverages-desserts',
      price: 750,
      spice: 0,
      spiceLabel: 'Velvety Shake',
      tag: '',
      featured: false,
      img: 'assets/dishes/avocado-juice.jpg',
      desc: 'Ripe highland avocado whipped smooth with chilled milk, raw honey, and a delicate touch of lime.',
    },
    {
      id: 'passion-mojito',
      name: 'Passionfruit Mojito',
      category: 'beverages-desserts',
      price: 750,
      spice: 0,
      spiceLabel: 'Zero-Proof',
      tag: 'Signature Cooler',
      featured: false,
      img: 'assets/dishes/passion-mojito.jpg',
      desc: 'Muddled garden mint and fresh lime topped with Sri Lankan passionfruit pulp and sparkling soda.',
    },
    {
      id: 'strawberry-mojito',
      name: 'Strawberry Mojito',
      category: 'beverages-desserts',
      price: 750,
      spice: 0,
      spiceLabel: 'Zero-Proof',
      tag: '',
      featured: false,
      img: 'assets/dishes/strawberry-mojito.jpg',
      desc: 'Crushed ripe strawberries layered with cooling mint, pressed lime juice, and sparkling mineral mist.',
    },
    {
      id: 'lime-quencher',
      name: 'Ceylon Lime Quencher',
      category: 'beverages-desserts',
      price: 750,
      spice: 0,
      spiceLabel: 'Zero-Proof',
      tag: '',
      featured: false,
      img: 'assets/dishes/lime-quencher.jpg',
      desc: 'Crisp crushed-ice lime cooler infused with fresh mint sprigs and subtle palm sugar syrup.',
    },
  ];

  /* =========================================================
     ANIMATED GOLD CREST CANVAS FAVICON
  ========================================================= */
  const initAnimatedFavicon = () => {
    const linkEl = document.getElementById('dynamic-favicon');
    if (!linkEl) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const crestImg = new Image();
    crestImg.src = 'assets/favicon.png';

    let angle = 0;
    let timerId = null;

    const drawFrame = () => {
      if (document.hidden) return;
      ctx.clearRect(0, 0, 64, 64);

      ctx.save();
      ctx.beginPath();
      ctx.arc(32, 32, 27, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, 64, 64);
      ctx.drawImage(crestImg, 5, 5, 54, 54);
      ctx.restore();

      ctx.beginPath();
      ctx.arc(32, 32, 29.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(32, 32, 29.5, angle, angle + Math.PI * 0.55);
      const grad = ctx.createLinearGradient(0, 0, 64, 64);
      grad.addColorStop(0, '#D4AF37');
      grad.addColorStop(1, '#F3E5AB');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.stroke();

      angle = (angle + 0.22) % (Math.PI * 2);

      try {
        linkEl.href = canvas.toDataURL('image/png');
      } catch {
        if (timerId) clearInterval(timerId);
      }
    };

    crestImg.onload = () => {
      drawFrame();
      timerId = setInterval(drawFrame, 110);
    };
  };

  /* =========================================================
     PRELOADER (HOME FIRST VISIT)
  ========================================================= */
  const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    if (!preloader) {
      document.body.classList.remove('is-loading');
      document.querySelectorAll('.hero .reveal, .page-hero .reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const revealHero = () => {
      document.querySelectorAll('.hero .reveal').forEach((el, idx) => {
        el.style.transitionDelay = `${idx * 85}ms`;
        el.classList.add('is-visible');
      });
    };

    const alreadyVisited = (() => {
      try {
        return sessionStorage.getItem('colombo_visited') === '1';
      } catch {
        return false;
      }
    })();

    if (alreadyVisited) {
      preloader.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
      revealHero();
      return;
    }

    const hidePreloader = () => {
      preloader.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
      try {
        sessionStorage.setItem('colombo_visited', '1');
      } catch {
        // ignore storage restrictions
      }
      revealHero();
    };

    const minDelay = new Promise((resolve) => setTimeout(resolve, 680));
    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('load', resolve, { once: true });
      }
    });

    const safetyTimer = setTimeout(hidePreloader, 2400);

    Promise.all([minDelay, pageLoaded]).then(() => {
      clearTimeout(safetyTimer);
      hidePreloader();
    });
  };

  /* =========================================================
     HEADER SCROLL & SCROLL-TOP BUTTON
  ========================================================= */
  const initHeader = () => {
    const header = document.getElementById('site-header');
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    const hasFullHero = Boolean(document.querySelector('.hero'));

    const onScroll = () => {
      const y = window.scrollY;
      if (header && hasFullHero) {
        header.classList.toggle('is-scrolled', y > 36);
      }
      if (scrollTopBtn) {
        scrollTopBtn.hidden = y < 440;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  };

  /* =========================================================
     MOBILE FULL-SCREEN DRAWER
  ========================================================= */
  const initMobileDrawer = () => {
    const toggleBtn = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    const drawerLinks = drawer.querySelectorAll('.mobile-nav-link, .btn');

    const setDrawerState = (open) => {
      toggleBtn.classList.toggle('is-open', open);
      drawer.classList.toggle('is-open', open);
      document.body.classList.toggle('drawer-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
    };

    toggleBtn.addEventListener('click', () => {
      setDrawerState(!drawer.classList.contains('is-open'));
    });

    drawerLinks.forEach((el) => {
      el.addEventListener('click', () => setDrawerState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerState(false);
        toggleBtn.focus();
      }
    });
  };

  /* =========================================================
     INTERSECTION OBSERVER STAGGERED REVEAL
  ========================================================= */
  const initScrollReveal = () => {
    const revealEls = Array.from(document.querySelectorAll('.reveal')).filter(
      (el) => !el.closest('.hero')
    );

    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        visible.forEach((entry, index) => {
          entry.target.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  };

  /* =========================================================
     DISH CARD RENDERER & LIGHTBOX
  ========================================================= */
  const formatPKR = (num) => `PKR ${num.toLocaleString('en-PK')}`;

  const renderSpiceMeter = (spice, label) => {
    if (spice === 0) {
      return `
        <span class="spice-meter" aria-label="${label}">
          <span class="spice-meter__label">${label}</span>
          <span class="spice-pips spice-pips--sweet" aria-hidden="true">
            <i class="is-gold"></i>
          </span>
        </span>`;
    }

    const pips = [1, 2, 3]
      .map((n) => `<i class="${n <= spice ? 'is-lit' : ''}"></i>`)
      .join('');

    return `
      <span class="spice-meter" aria-label="Spice level: ${label} (${spice} of 3)">
        <span class="spice-meter__label">${label}</span>
        <span class="spice-pips" aria-hidden="true">${pips}</span>
      </span>`;
  };

  const createDishCard = (dish, openLightbox) => {
    const card = document.createElement('article');
    card.className = 'menu-item';
    card.dataset.category = dish.category;

    const tagHtml = dish.tag ? `<span class="menu-item__tag">${dish.tag}</span>` : '';
    const catLabel = CATEGORY_LABELS[dish.category] || 'Signature Dish';

    card.innerHTML = `
      <div class="menu-item__media" role="button" tabindex="0" aria-label="Inspect ${dish.name} photo">
        <img src="${dish.img}" alt="${dish.name}" class="menu-item__img" loading="lazy" />
        <div class="menu-item__media-vignette" aria-hidden="true"></div>
        ${tagHtml}
        <span class="menu-item__zoom-btn" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="1.5" />
            <path d="M15.5 15.5L20 20M11 8.5V13.5M8.5 11H13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </span>
      </div>
      <div class="menu-item__body">
        <div class="menu-item__header">
          <h3 class="menu-item__name">${dish.name}</h3>
          <span class="menu-item__price">${formatPKR(dish.price)}</span>
        </div>
        <p class="menu-item__desc">${dish.desc}</p>
        <div class="menu-item__meta">
          <span class="menu-item__cat">${catLabel}</span>
          ${renderSpiceMeter(dish.spice, dish.spiceLabel)}
        </div>
      </div>
    `;

    const mediaEl = card.querySelector('.menu-item__media');
    mediaEl.addEventListener('click', () => openLightbox(dish));
    mediaEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(dish);
      }
    });

    return card;
  };

  const initLightbox = () => {
    const lightbox = document.getElementById('dish-lightbox');
    if (!lightbox) return () => {};

    const lbImg = document.getElementById('lightbox-img');
    const lbCat = document.getElementById('lightbox-cat');
    const lbTitle = document.getElementById('lightbox-title');
    const lbPrice = document.getElementById('lightbox-price');
    const lbDesc = document.getElementById('lightbox-desc');
    const lbSpice = document.getElementById('lightbox-spice');

    const openLightbox = (dish) => {
      if (!dish) return;
      lbImg.src = dish.img;
      lbImg.alt = dish.name;
      lbCat.textContent = CATEGORY_LABELS[dish.category] || 'Signature Dish';
      lbTitle.textContent = dish.name;
      lbPrice.textContent = formatPKR(dish.price);
      lbDesc.textContent = dish.desc;
      lbSpice.innerHTML = renderSpiceMeter(dish.spice, dish.spiceLabel);

      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };

    lightbox.querySelectorAll('.js-close-lightbox').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });

    return openLightbox;
  };

  const initMenuViews = (openLightbox) => {
    // Home Page: 6 Featured Signature Highlights
    const homePreviewGrid = document.getElementById('home-menu-preview');
    if (homePreviewGrid) {
      const highlights = MENU_ITEMS.filter((d) => d.featured).slice(0, 6);
      highlights.forEach((dish) => {
        homePreviewGrid.appendChild(createDishCard(dish, openLightbox));
      });
    }

    // Menu Page: Full 44-Dish Interactive Gallery
    const grid = document.getElementById('menu-grid');
    if (!grid) return;

    const searchInput = document.getElementById('menu-search');
    const countBadge = document.getElementById('menu-count-badge');
    const emptyEl = document.getElementById('menu-empty');
    const resetBtn = document.getElementById('reset-menu-btn');
    const tabs = Array.from(document.querySelectorAll('.filter-tab'));

    let activeCategory = 'all';
    let searchTerm = '';

    const renderMenu = () => {
      const q = searchTerm.trim().toLowerCase();
      const filtered = MENU_ITEMS.filter((item) => {
        const catOk = activeCategory === 'all' || item.category === activeCategory;
        const qOk =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          (CATEGORY_LABELS[item.category] || '').toLowerCase().includes(q);
        return catOk && qOk;
      });

      grid.innerHTML = '';

      if (emptyEl) {
        emptyEl.hidden = filtered.length > 0;
      }

      if (countBadge) {
        countBadge.textContent = `${filtered.length} ${filtered.length === 1 ? 'Dish' : 'Dishes'}`;
      }

      filtered.forEach((dish) => {
        grid.appendChild(createDishCard(dish, openLightbox));
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        activeCategory = tab.dataset.filter || 'all';
        renderMenu();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        renderMenu();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        searchTerm = '';
        activeCategory = 'all';
        if (searchInput) searchInput.value = '';
        tabs.forEach((t) => {
          const isAll = t.dataset.filter === 'all';
          t.classList.toggle('is-active', isAll);
          t.setAttribute('aria-selected', String(isAll));
        });
        renderMenu();
      });
    }

    renderMenu();
  };

  /* =========================================================
     FOOTER YEAR
  ========================================================= */
  const initFooterYear = () => {
    const yearEl = document.getElementById('year-now');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initAnimatedFavicon();
    initPreloader();
    initHeader();
    initMobileDrawer();
    initScrollReveal();
    const openLightbox = initLightbox();
    initMenuViews(openLightbox);
    initFooterYear();
  });
})();
