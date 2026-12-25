/* ==========================================================
   Cookies by Wilson — Interactive Storefront Logic
   ========================================================== */

const CAKES = [
  {
    id: 'cookie-crunch',
    name: 'Crispy Cookie Crunch Cake',
    category: ['Signature', 'Chocolate', 'Cookie-Topped'],
    badge: 'Best Seller',
    image: 'assets/cake-chocolate-cookie.jpg',
    basePrice: 46,
    desc: 'Rich dark cocoa fudge layers stacked with glossy ganache, warm buttercream swirls, and our famous crispy chocolate-chip cookies.',
    tags: ['Dark Cocoa', 'Crispy Cookie Crown', 'Signature'],
    layers: [
      '3 layers of velvety dark cocoa fudge sponge',
      'Whipped vanilla-caramel buttercream filling',
      'Glossy bittersweet chocolate ganache drip',
      'Crowned with whole crispy chocolate-chip cookies'
    ],
    sizes: [
      { label: '6" (Serves 6–8)', price: 38 },
      { label: '8" (Serves 12–16)', price: 46 },
      { label: '10" (Serves 20–26)', price: 64 }
    ]
  },
  {
    id: 'strawberry-ribbon',
    name: 'Strawberry Ribbon Shortcake',
    category: ['Signature', 'Fruity'],
    badge: 'Fan Favorite',
    image: 'assets/cake-strawberry-bow.jpg',
    basePrice: 48,
    desc: 'Cloud-soft vanilla sponge layered with fresh strawberry compote, blush pink buttercream, lace piping, and adorable coral bows.',
    tags: ['Fresh Berries', 'Blush Buttercream', 'Light & Fluffy'],
    layers: [
      'Fluffy buttermilk vanilla sponge',
      'House-made macerated strawberry compote',
      'Whipped blush strawberry buttercream',
      'Glazed ripe berries & coral frosting bows'
    ],
    sizes: [
      { label: '6" (Serves 6–8)', price: 40 },
      { label: '8" (Serves 12–16)', price: 48 },
      { label: '10" (Serves 20–26)', price: 66 }
    ]
  },
  {
    id: 'vintage-scallop',
    name: 'Buttercream Scallop Vintage',
    category: ['Signature'],
    badge: 'Logo Classic',
    image: 'assets/cake-vanilla-scallop.jpg',
    basePrice: 52,
    desc: 'Inspired straight by our scalloped logo badge! Pale buttercream finished with ornate Lambeth shell ruffles and dark chocolate hearts.',
    tags: ['Lambeth Piping', 'Madagascar Vanilla', 'Photo-Ready'],
    layers: [
      'Double Madagascar vanilla bean cake',
      'Silky sweet-cream custard core',
      'Hand-piped buttercream & blush pink scallops',
      'Finished with delicate dark chocolate hearts'
    ],
    sizes: [
      { label: '6" (Serves 6–8)', price: 44 },
      { label: '8" (Serves 12–16)', price: 52 },
      { label: '10" (Serves 20–26)', price: 72 }
    ]
  },
  {
    id: 'rose-velvet',
    name: 'Rose Velvet Bow Cake',
    category: ['Chocolate', 'Fruity'],
    badge: 'Romantic Pick',
    image: 'assets/cake-red-velvet.jpg',
    basePrice: 50,
    desc: 'Plush cocoa-kissed red velvet cake topped with tangy whipped cream cheese swirls, blush macarons, and delicate rose petals.',
    tags: ['Cream Cheese Frosting', 'Macaron Topped', 'Velvet Sponge'],
    layers: [
      'Tender cocoa-buttermilk red velvet layers',
      'Whipped mascarpone cream cheese frosting',
      'Hand-crafted blush pink French macarons',
      'Dusting of dark cocoa & edible rose petals'
    ],
    sizes: [
      { label: '6" (Serves 6–8)', price: 42 },
      { label: '8" (Serves 12–16)', price: 50 },
      { label: '10" (Serves 20–26)', price: 68 }
    ]
  },
  {
    id: 'wilson-tower',
    name: 'Wilson Celebration Two-Tier',
    category: ['Signature', 'Cookie-Topped'],
    badge: 'Party Showstopper',
    image: 'assets/hero-cake.jpg',
    basePrice: 96,
    desc: 'Our grand two-tier centerpiece! Buttercream ruffles, real coral satin ribbon bows, dark cocoa drip, and crispy cookie crown.',
    tags: ['Serves 30+', 'Satin Ribbon Bows', 'Custom Plaque'],
    layers: [
      'Bottom 8" rich vanilla or dark cocoa tier',
      'Top 6" strawberry blush buttercream tier',
      'Signature cocoa ganache drip & cookie garnish',
      'Finished with coral satin ribbon bows'
    ],
    sizes: [
      { label: '2-Tier Classic (32+)', price: 96 },
      { label: '2-Tier Grand (45+)', price: 128 }
    ]
  }
];

const REVIEWS = [
  {
    quote: '“The Crispy Cookie Crunch Cake stole my daughter’s entire birthday party. The buttercream tastes like pure heaven and the pink bows were adorable!”',
    author: '— Maya R., Maplewood'
  },
  {
    quote: '“I walked in just for a cookie and left reserving a two-tier Buttercream Scallop cake. You can smell the warm vanilla halfway down Blossom Sugar Lane!”',
    author: '— Devon K., Regular Customer'
  },
  {
    quote: '“We spun the wheel on our phones, scored a free cookie gift bag, and picked up our Strawberry Ribbon cake 20 minutes later. 10/10 bakery vibes!”',
    author: '— Priya & Sam T.'
  }
];

const WHEEL_PRIZES = [
  { label: '10% Off', code: 'SWEET10', discountRate: 0.1, color: '#FFF3D1', emoji: '🎉', msg: '10% off your cart!' },
  { label: 'Free Cookie', code: 'CRISPCOOKIE', discountRate: 0, flatOff: 6, color: '#FBB6BF', emoji: '🍪', msg: 'A complimentary crispy cookie pack ($6 value)!' },
  { label: '15% Off', code: 'CAKELOVE15', discountRate: 0.15, color: '#FDE2E6', emoji: '💝', msg: '15% off any celebration cake today!' },
  { label: '$5 Off', code: 'BOWLOVER', discountRate: 0, flatOff: 5, color: '#FFF9E8', emoji: '🎀', msg: '$5 off your next in-store pickup!' },
  { label: 'Free Ribbon', code: 'SWEETWRAP', discountRate: 0, flatOff: 4, color: '#F8A3AE', emoji: '✨', msg: 'Free deluxe satin ribbon upgrade ($4 value)!' },
  { label: '20% Off', code: 'WILSONVIP', discountRate: 0.2, color: '#C47B52', textColor: '#FFF9E8', emoji: '👑', msg: 'JACKPOT! 20% off your entire order!' }
];

const PROMO_MAP = {
  SWEET10: { type: 'percent', value: 0.1, label: '10% off' },
  CAKELOVE15: { type: 'percent', value: 0.15, label: '15% off' },
  WILSONVIP: { type: 'percent', value: 0.2, label: '20% off' },
  BOWLOVER: { type: 'flat', value: 5, label: '$5 off' },
  CRISPCOOKIE: { type: 'flat', value: 6, label: '$6 cookie treat' },
  SWEETWRAP: { type: 'flat', value: 4, label: '$4 ribbon credit' }
};

/* ---------- Fluctuating ~50 Reviews Generator Per Cake ---------- */
const REVIEW_NAMES = [
  'Maya R.', 'Jordan T.', 'Elena S.', 'Priya K.', 'Hannah L.', 'Marco D.', 'Chloe W.', 'Noah P.',
  'Sophie B.', 'Amara N.', 'Liam G.', 'Tessa M.', 'Devon K.', 'Rachel V.', 'Omar H.', 'Zoe C.',
  'Ethan F.', 'Nadia J.', 'Lucas M.', 'Camila R.', 'Owen S.', 'Isla T.', 'Caleb B.', 'Aria P.',
  'Julian W.', 'Hazel K.', 'Leo N.', 'Ruby D.', 'Mateo G.', 'Clara H.', 'Isaac V.', 'Stella L.',
  'Miles C.', 'Freya Q.', 'Gavin R.', 'Nora A.', 'Wyatt E.', 'Lydia Z.', 'Theo K.', 'Sienna B.',
  'Aiden M.', 'Mila P.', 'Jasper T.', 'Elena D.', 'Kieran S.', 'Naomi F.', 'Roman W.', 'Ivy L.',
  'Brooke H.', 'Gideon C.', 'Talia R.', 'Soren V.', 'Daphne M.', 'Felix N.', 'Brielle J.', 'Nico K.'
];

const CAKE_SPECIFIC_PHRASES = {
  'cookie-crunch': [
    'The crispy chocolate-chip cookies on top stayed crunchy even the next day!',
    'Dark cocoa sponge + glossy ganache + crispy cookie crown is an unbeatable combo.',
    'Ordered this for a birthday and everyone fought over the cookies on top.',
    'Rich chocolate flavor without feeling overly heavy. Pairs great with cold milk!'
  ],
  'strawberry-ribbon': [
    'Fresh glazed strawberries and the blush pink frosting bows were picture-perfect.',
    'So light and fluffy! The house-made strawberry compote inside is super fresh.',
    'Not too sweet—just real berry flavor and cloud-soft vanilla sponge.',
    'Brought this to a bridal brunch and the whole table asked where it was from.'
  ],
  'vintage-scallop': [
    'The Lambeth scalloped piping looks straight out of a storybook!',
    'Madagascar vanilla bean custard inside makes every forkful taste like heaven.',
    'Those tiny dark chocolate hearts on top are such a cute nod to the bakery logo.',
    'Classic, elegant, and moist—almost too pretty to slice into.'
  ],
  'rose-velvet': [
    'Tangy mascarpone cream cheese frosting + plush red velvet = pure perfection.',
    'The blush pink macarons on top were crisp and chewy. Felt so fancy!',
    'Bought this for our anniversary and it completely stole the evening.',
    'Subtle cocoa notes with velvety crumb and just the right hint of rose.'
  ],
  'wilson-tower': [
    'Two tiers fed over 32 guests easily and both layers stayed super moist.',
    'The coral satin ribbon bows and mini cookies on top matched our party theme!',
    'Worth every penny for a milestone celebration. Packed safely in the ribbon box.',
    'Showstopper centerpiece! Everyone took photos before we even cut the first slice.'
  ]
};

const GENERAL_POSITIVE = [
  'Buttercream is silky smooth and never grainy.',
  'Packed neatly in the signature ribbon box with zero smudges.',
  'You can tell it was baked fresh that morning—zero freezer taste.',
  'Friendly staff on Blossom Sugar Lane had it ready right on time.',
  'Will definitely be ordering from Cookies by Wilson again!'
];

const GENERAL_MIXED = [
  'Very tasty cake, though a little richer than I expected—small slices go a long way!',
  'Loved the look and flavor, wish I had ordered the larger 10" size for our crowd.',
  'Super cute decoration; frosting was slightly sweeter than my usual preference, still good.',
  'Delivery took a few extra minutes on Saturday afternoon, but the cake arrived intact and delicious.',
  'Great sponge texture; would love even more cookie crumble next time!'
];

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function generateFluctuatingReviews(cakeId, count, seedOffset) {
  const phrases = CAKE_SPECIFIC_PHRASES[cakeId] || GENERAL_POSITIVE;
  const reviews = [];
  const baseDate = new Date('2026-12-24T12:00:00Z').getTime();

  for (let i = 0; i < count; i++) {
    const r = hashStr(`${cakeId}-${seedOffset}-${i}`);
    const bucket = r % 100;
    // Fluctuating star distribution: ~62% 5★, ~24% 4★, ~8% 3★, ~4% 2★, ~2% 1★
    let stars = 5;
    if (bucket >= 98) stars = 1;
    else if (bucket >= 94) stars = 2;
    else if (bucket >= 86) stars = 3;
    else if (bucket >= 62) stars = 4;

    const name = REVIEW_NAMES[(r + i * 7) % REVIEW_NAMES.length];
    const daysAgo = 1 + ((r >> 3) % 110);
    const date = new Date(baseDate - daysAgo * 86400000).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });

    const p1 = phrases[(r >> 5) % phrases.length];
    const p2 = stars >= 4
      ? GENERAL_POSITIVE[(r >> 9) % GENERAL_POSITIVE.length]
      : GENERAL_MIXED[(r >> 9) % GENERAL_MIXED.length];

    const thought = stars >= 4 ? `${p1} ${p2}` : p2;
    reviews.push({ stars, name, date, thought, verified: true });
  }
  return reviews;
}

const SEED_COUNTS = {
  'cookie-crunch': 53,
  'strawberry-ribbon': 49,
  'vintage-scallop': 56,
  'rose-velvet': 47,
  'wilson-tower': 51
};

const SEED_REVIEWS = {};
Object.keys(SEED_COUNTS).forEach((id, idx) => {
  SEED_REVIEWS[id] = generateFluctuatingReviews(id, SEED_COUNTS[id], idx + 11);
});

const SEED_ORDERS = [
  {
    id: 'CBW-4102',
    mode: 'delivery',
    address: '742 Maple St, Maplewood',
    etaText: 'Delivered Dec 18, 2026',
    total: '$48',
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
    durationMs: 40 * 60 * 1000,
    status: 'received',
    items: ['1× Strawberry Ribbon Shortcake (8" Whole Cake)'],
    cakeIds: []
  },
  {
    id: 'CBW-3891',
    mode: 'pickup',
    address: '412 Blossom Sugar Lane, Suite B, Maplewood',
    etaText: 'Picked up Dec 12, 2026',
    total: '$52',
    createdAt: Date.now() - 13 * 24 * 60 * 60 * 1000,
    durationMs: 20 * 60 * 1000,
    status: 'received',
    items: ['1× Buttercream Scallop Vintage (8" Whole Cake)'],
    cakeIds: []
  }
];

function initReviewsStore() {
  const saved = loadJson('cbw_reviews', null);
  if (!saved) return { ...SEED_REVIEWS };
  const merged = { ...SEED_REVIEWS };
  Object.keys(saved).forEach((k) => {
    const existing = Array.isArray(SEED_REVIEWS[k]) ? SEED_REVIEWS[k] : [];
    const custom = Array.isArray(saved[k]) ? saved[k] : [];
    // Keep user-added reviews that aren't already in SEED_REVIEWS
    const extra = custom.filter(
      (c) => !existing.some((s) => s.name === c.name && s.thought === c.thought)
    );
    merged[k] = [...extra, ...existing];
  });
  return merged;
}

function initOrdersStore() {
  const raw = localStorage.getItem('cbw_orders');
  if (raw === null) return [...SEED_ORDERS];
  return loadJson('cbw_orders', []);
}

/* ---------- State ---------- */
function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

let state = {
  filter: 'All',
  favorites: new Set(),
  receivedCakeIds: new Set(loadJson('cbw_received', [])),
  myReviewsByCake: loadJson('cbw_my_reviews', {}),
  cakeReviews: initReviewsStore(),
  orders: initOrdersStore(),
  ordersTab: 'active',
  fulfillmentMode: 'pickup',
  ordersTimer: null,
  productCake: null,
  productSizeIdx: 1,
  productImgIdx: 0,
  productStarFilter: 'all',
  reviewDraftStars: 5,
  cart: [],
  promoCode: null,
  modalCake: null,
  modalSizeIdx: 1,
  reviewIdx: 0,
  wheelAngle: 0,
  isSpinning: false,
  builder: {
    size: 'celebration',
    sizePrice: 48,
    servings: 'Serves 12–16 guests',
    sponge: 'Vanilla Bean',
    frosting: 'Buttercream',
    bodyColor: '#FFF2CC',
    topColor: '#FFF9E6',
    dripColor: '#FBB6BF',
    strokeColor: '#E6D29E',
    topper: 'bows',
    topperPrice: 4,
    message: 'Happy Birthday!',
    cookieBag: false
  }
};

/* ---------- Helper Functions ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function showToast(msg) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('is-show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('is-show'), 2800);
}

function money(val) {
  return `$${val.toFixed(2).replace(/\.00$/, '')}`;
}

/* ---------- Live Open/Closed Bakery Pill ---------- */
function updateBakeryStatus() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon
  const hr = now.getHours();
  const el = $('#openStatusText');
  if (!el) return;

  if (day === 1) {
    el.textContent = 'Baking prep today · Opens Tuesday 8 AM (Pre-order now!)';
  } else if ((day >= 2 && day <= 5 && hr >= 8 && hr < 19) || ((day === 0 || day === 6) && hr >= 9 && hr < 20)) {
    el.textContent = 'Open now in Maplewood · Fresh cakes in the display dome!';
  } else {
    el.textContent = 'Ovens warming up soon · Reserve your pickup box now!';
  }
}

function isCakeOnTheWay(cakeId) {
  return state.orders.some(
    (o) => o.status === 'active' && Array.isArray(o.cakeIds) && o.cakeIds.includes(cakeId)
  );
}

/* ---------- Cakes Grid Rendering ---------- */
function renderCakes() {
  const grid = $('#cakesGrid');
  const filtered = CAKES.filter((c) => {
    if (state.filter === 'All') return true;
    if (state.filter === 'Favorites') return state.favorites.has(c.id);
    return c.category.includes(state.filter);
  });

  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:2.5rem 1rem;color:#7E523D;">
      <p style="font-family:var(--font-display);font-size:1.25rem;margin-bottom:0.4rem;">No saved cakes yet!</p>
      <p>Tap the heart icon on any cake you love to save it right here.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((cake, idx) => {
    const isFav = state.favorites.has(cake.id);
    const received = state.receivedCakeIds.has(cake.id);
    const onTheWay = !received && isCakeOnTheWay(cake.id);
    const reviews = state.cakeReviews[cake.id] || [];
    const avg = reviews.length
      ? (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1)
      : null;
    const reviewBtnLabel = received
      ? '&#9733; Review'
      : onTheWay
        ? '&#9203; Arriving Soon'
        : '&#128274; Buy to Review';
    return `
      <article class="cake-card reveal-scale" style="--reveal-delay:${idx * 85}ms">
        <div class="cake-card__media" data-open-modal="${cake.id}">
          <img src="${cake.image}" alt="${cake.name}" class="cake-card__img" loading="lazy" />
          <span class="cake-card__badge">${cake.badge}</span>
          <button class="cake-card__fav ${isFav ? 'is-fav' : ''}" type="button" data-fav="${cake.id}" aria-label="Save ${cake.name}">
            ${isFav ? '&#9829;' : '&#9825;'}
          </button>
        </div>
        <div class="cake-card__body">
          <h3 class="cake-card__title">${cake.name}</h3>
          <p class="cake-card__desc">${cake.desc}</p>
          <div class="cake-card__tags">
            ${cake.tags.map((t) => `<span class="mini-tag">${t}</span>`).join('')}
          </div>
          <div class="cake-card__rating-row">
            <button type="button" class="cake-rating-pill" data-open-reviews="${cake.id}" title="View reviews">
              <span class="star-gold">${avg ? '&#9733;' : '&#9734;'}</span>
              <span>${avg ? `${avg} (${reviews.length})` : 'No reviews yet'}</span>
            </button>
            <button type="button" class="btn-review ${received ? '' : 'btn-review--locked'}" data-open-reviews="${cake.id}">
              ${reviewBtnLabel}
            </button>
          </div>
          <div class="cake-card__footer">
            <div class="cake-price">
              ${money(cake.basePrice)}
              <small>whole cake</small>
            </div>
            <div class="card-btns">
              <button class="btn-chip" type="button" data-open-modal="${cake.id}">Details</button>
              <button class="btn-mini" type="button" data-quick-add="${cake.id}">+ Cart</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  observeReveals(grid);
}

/* ---------- Amazon-Style Cake Detail & Reviews Page ---------- */
function getCakeGallery(cake) {
  return [
    { src: cake.image, caption: 'Full Cake View · Hover to zoom', closeup: false },
    { src: cake.image, caption: 'Frosting & Cookie Texture Close-Up', closeup: true },
    { src: 'assets/bakery-storefront.jpg', caption: 'Freshly Displayed in Our Maplewood Bakery', closeup: false },
    { src: 'assets/logo.jpg', caption: 'Packed in Our Signature Ribbon Gift Box', closeup: false }
  ];
}

function openProductPage(cakeId, scrollToReviews = false) {
  const cake = CAKES.find((c) => c.id === cakeId);
  if (!cake) return;
  state.productCake = cake;
  state.productSizeIdx = Math.min(1, cake.sizes.length - 1);
  state.productImgIdx = 0;
  state.productStarFilter = 'all';
  state.reviewDraftStars = 5;

  $('#pdBreadcrumb').textContent = `Cookies by Wilson › ${cake.category[0]} › ${cake.name}`;
  $('#pdTitle').textContent = cake.name;
  $('#pdBadge').textContent = cake.badge;
  $('#pdDesc').textContent = cake.desc;
  $('#pdLayers').innerHTML = cake.layers.map((l) => `<li>${l}</li>`).join('');
  $('#pdTags').innerHTML = cake.tags.map((t) => `<span class="mini-tag">${t}</span>`).join('');
  $('#pdQtySelect').value = '1';

  renderProductGallery();
  renderProductSizes();
  renderProductReviews();

  const page = $('#productPage');
  page.hidden = false;
  page.scrollTop = 0;
  document.body.style.overflow = 'hidden';

  if (scrollToReviews) {
    setTimeout(() => {
      $('#pdReviewsSection').scrollIntoView({ behavior: 'smooth' });
    }, 80);
  }
}

function closeProductPage() {
  $('#productPage').hidden = true;
  document.body.style.overflow = '';
}

function renderProductGallery() {
  const gallery = getCakeGallery(state.productCake);
  const current = gallery[state.productImgIdx] || gallery[0];
  const mainImg = $('#pdMainImg');
  mainImg.src = current.src;
  mainImg.alt = `${state.productCake.name} — ${current.caption}`;
  mainImg.classList.toggle('is-closeup', Boolean(current.closeup));
  $('#pdImgCaption').textContent = current.caption;

  $('#pdThumbs').innerHTML = gallery.map((g, i) => `
    <button type="button" class="pd-thumb-btn ${i === state.productImgIdx ? 'is-active' : ''}" data-pd-thumb="${i}" aria-label="${g.caption}">
      <img src="${g.src}" alt="" style="${g.closeup ? 'transform:scale(1.45);' : ''}" />
    </button>
  `).join('');
}

function renderProductSizes() {
  const cake = state.productCake;
  const currentSize = cake.sizes[state.productSizeIdx];
  $('#pdSizeChips').innerHTML = cake.sizes.map((s, i) => `
    <button type="button" class="opt-btn ${i === state.productSizeIdx ? 'is-selected' : ''}" data-pd-size="${i}">
      ${s.label} <span>${money(s.price)}</span>
    </button>
  `).join('');
  $('#pdPrice').textContent = money(currentSize.price);
  $('#pdBuyBoxPrice').textContent = money(currentSize.price);
}

/* ---------- Cart / Bakery Box ---------- */
function addToCart(item) {
  const existing = state.cart.find((c) => c.key === item.key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
  launchConfetti(32);
  showToast(`Added ${item.name} to your cart! 🍰`);
}

function quickAddCake(cakeId) {
  const cake = CAKES.find((c) => c.id === cakeId);
  if (!cake) return;
  addToCart({
    key: `${cake.id}-default`,
    cakeId: cake.id,
    name: cake.name,
    subtitle: '8" Whole Cake',
    price: cake.basePrice,
    image: cake.image
  });
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
  $('#cartCount').textContent = totalCount;

  const container = $('#cartItems');
  const footer = $('#cartFooter');
  footer.hidden = false;

  if (!state.cart.length) {
    container.innerHTML = `
      <div class="cart-empty">
        <img src="assets/logo.jpg" alt="Cookies by Wilson" />
        <p style="font-family:var(--font-display);font-size:1.15rem;color:var(--cocoa);margin:0 0 0.35rem;">Your cart is empty!</p>
        <p>Pick a signature cake or build your own sweet creation.</p>
      </div>
    `;
    footer.style.opacity = '0.6';
    footer.style.pointerEvents = 'none';
    $('#cartSubtotal').textContent = '$0.00';
    $('#cartTotal').textContent = '$0.00';
    $('#discountRow').hidden = true;
    return;
  }

  footer.style.opacity = '1';
  footer.style.pointerEvents = 'auto';

  container.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="" class="cart-item__thumb" />
      <div class="cart-item__info">
        <strong>${item.name}</strong>
        <small>${item.subtitle}</small>
        <div class="qty-controls">
          <button class="qty-btn" type="button" data-qty-delta="-1" data-idx="${idx}" aria-label="Decrease quantity">−</button>
          <span><strong>${item.qty}</strong></span>
          <button class="qty-btn" type="button" data-qty-delta="1" data-idx="${idx}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-item__price">${money(item.price * item.qty)}</div>
    </div>
  `).join('');

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  let discount = 0;
  if (state.promoCode && PROMO_MAP[state.promoCode]) {
    const p = PROMO_MAP[state.promoCode];
    discount = p.type === 'percent' ? subtotal * p.value : Math.min(subtotal, p.value);
    $('#discountRow').hidden = false;
    $('#cartDiscount').textContent = `-${money(discount)} (${state.promoCode})`;
  } else {
    $('#discountRow').hidden = true;
  }

  $('#cartSubtotal').textContent = money(subtotal);
  $('#cartTotal').textContent = money(Math.max(0, subtotal - discount));
}

function openCart() {
  $('#cartDrawer').classList.add('is-open');
  $('#cartDrawer').setAttribute('aria-hidden', 'false');
  $('#cartBackdrop').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  $('#cartDrawer').classList.remove('is-open');
  $('#cartDrawer').setAttribute('aria-hidden', 'true');
  $('#cartBackdrop').hidden = true;
  document.body.style.overflow = '';
}

function applyPromo(codeRaw) {
  const code = (codeRaw || '').trim().toUpperCase();
  if (!code) return;
  if (PROMO_MAP[code]) {
    state.promoCode = code;
    $('#promoCodeInput').value = code;
    updateCartUI();
    showToast(`Promo ${code} applied (${PROMO_MAP[code].label})! 🎉`);
  } else {
    showToast('Hmm, try spinning the Cake Wheel for a valid code!');
  }
}

/* ---------- Custom Cake Builder SVG ---------- */
function renderBuilderSvg() {
  const b = state.builder;
  const topTier = $('#svgTopTier');
  topTier.style.display = b.size === 'twotier' ? 'block' : 'none';

  const body = $('#svgMainBody');
  const top = $('#svgMainTop');
  const drip = $('#svgDrip');

  body.setAttribute('fill', b.bodyColor);
  body.setAttribute('stroke', b.strokeColor);
  top.setAttribute('fill', b.topColor);
  top.setAttribute('stroke', b.strokeColor);
  drip.setAttribute('fill', b.dripColor);

  if (b.size === 'twotier') {
    $('#svgTopSponge').setAttribute('fill', b.dripColor === '#5C3422' ? '#FBB6BF' : b.dripColor);
    $('#svgTopRim').setAttribute('fill', b.topColor);
  }

  // Scallops along bottom
  const scallops = $('#svgScallops');
  let scallopHtml = '';
  for (let x = 94; x <= 266; x += 17.2) {
    scallopHtml += `<circle cx="${x}" cy="236" r="9" fill="#FFFCF5" stroke="${b.strokeColor}" stroke-width="1" />`;
  }
  scallops.innerHTML = scallopHtml;

  // Toppers
  const toppers = $('#svgToppers');
  const yBase = b.size === 'twotier' ? 92 : 148;
  if (b.topper === 'bows') {
    toppers.innerHTML = [138, 180, 222].map((x) => `
      <g transform="translate(${x}, ${yBase - 6})">
        <path d="M0 0 C-14 -12 -18 8 0 2 C18 8 14 -12 0 0Z" fill="#F87B89" />
        <circle cx="0" cy="0" r="3.5" fill="#E25668" />
        <path d="M-2 2 L-8 14 M2 2 L8 14" stroke="#F87B89" stroke-width="3" stroke-linecap="round"/>
      </g>
    `).join('');
  } else if (b.topper === 'cookies') {
    toppers.innerHTML = [142, 180, 218].map((x, i) => `
      <g transform="translate(${x}, ${yBase - (i === 1 ? 10 : 2)})">
        <circle r="15" fill="#C47B52" stroke="#8C4F2F" stroke-width="1.5"/>
        <circle cx="-5" cy="-4" r="2.4" fill="#5C3422"/>
        <circle cx="5" cy="-2" r="2" fill="#5C3422"/>
        <circle cx="-2" cy="6" r="2.2" fill="#5C3422"/>
        <circle cx="6" cy="5" r="1.8" fill="#5C3422"/>
      </g>
    `).join('');
  } else if (b.topper === 'berries') {
    toppers.innerHTML = [144, 168, 192, 216].map((x, i) => `
      <g transform="translate(${x}, ${yBase - (i % 2 === 0 ? 4 : 10)})">
        <path d="M0 10 C-11 2 -11 -10 0 -10 C11 -10 11 2 0 10Z" fill="#E24258" />
        <path d="M-4 -10 L0 -15 L4 -10 Z" fill="#4BA867" />
      </g>
    `).join('');
  } else {
    toppers.innerHTML = [142, 180, 218].map((x, i) => `
      <g transform="translate(${x}, ${yBase - (i === 1 ? 8 : 2)})">
        <path d="M0 8 C-14 -4 -8 -16 0 -7 C8 -16 14 -4 0 8Z" fill="#5C3422" />
      </g>
    `).join('');
  }

  $('#svgCakeText').textContent = (b.message || 'Sweet & Crispy').slice(0, 20);
  $('#builderServings').textContent = b.servings;
  const total = b.sizePrice + b.topperPrice + (b.cookieBag ? 12 : 0);
  $('#builderTotalPrice').textContent = money(total);
  $('#builderBtnPrice').textContent = money(total);
  $('#builderCookieNote').textContent = b.cookieBag
    ? '+ Tied gift bag of 6 crispy cookies included!'
    : 'Includes crispy cookie crumb garnish!';
}

/* ---------- Prize Wheel Canvas ---------- */
function drawWheel(angle = 0) {
  const canvas = $('#wheelCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = cx - 6;
  const slice = (Math.PI * 2) / WHEEL_PRIZES.length;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  WHEEL_PRIZES.forEach((p, i) => {
    const start = angle + i * slice;
    const end = start + slice;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = p.color;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + slice / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = p.textColor || '#5C3422';
    ctx.font = '700 20px Fredoka, sans-serif';
    ctx.fillText(p.label, radius - 22, 7);
    ctx.restore();
  });
}

function spinWheel() {
  if (state.isSpinning) return;
  state.isSpinning = true;
  const spinBtn = $('#spinWheelBtn');
  spinBtn.disabled = true;

  const extraSpins = 5 + Math.random() * 2;
  const winIndex = Math.floor(Math.random() * WHEEL_PRIZES.length);
  const slice = (Math.PI * 2) / WHEEL_PRIZES.length;
  // Pointer is at top (-PI/2)
  const targetAngle = -Math.PI / 2 - (winIndex * slice + slice / 2);
  const startAngle = state.wheelAngle;
  const totalDelta = extraSpins * Math.PI * 2 + ((targetAngle - startAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  const duration = 3400;
  const startTime = performance.now();

  function animate(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const ease = 1 - Math.pow(1 - t, 3);
    state.wheelAngle = startAngle + totalDelta * ease;
    drawWheel(state.wheelAngle);

    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      state.isSpinning = false;
      spinBtn.disabled = false;
      const prize = WHEEL_PRIZES[winIndex];
      $('#wheelResultEmoji').textContent = prize.emoji;
      $('#wheelResultTitle').textContent = `You won ${prize.label}!`;
      $('#wheelResultSub').textContent = prize.msg;
      $('#wonPromoCode').textContent = prize.code;
      $('#wonPromoPill').hidden = false;
      launchConfetti(60);
      showToast(`Winner! Use code ${prize.code} in your cart 🎉`);
    }
  }
  requestAnimationFrame(animate);
}

/* ---------- Reviews Carousel ---------- */
function renderReview() {
  const r = REVIEWS[state.reviewIdx];
  $('#reviewQuote').textContent = r.quote;
  $('#reviewAuthor').textContent = r.author;
  $('#reviewDots').innerHTML = REVIEWS.map((_, i) => `
    <button type="button" class="review-dot ${i === state.reviewIdx ? 'is-active' : ''}" data-review="${i}" aria-label="Show review ${i + 1}"></button>
  `).join('');
}

/* ---------- Confetti Burst ---------- */
function launchConfetti(count = 45) {
  const canvas = $('#confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#F87B89', '#FBB6BF', '#FFF3D1', '#5C3422', '#C47B52'];

  const pieces = Array.from({ length: count }, () => ({
    x: window.innerWidth * (0.3 + Math.random() * 0.4),
    y: window.innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 12 - 4,
    size: 5 + Math.random() * 7,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 16
  }));

  let frames = 0;
  function step() {
    frames++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.36;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });
    if (frames < 85) requestAnimationFrame(step);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(step);
}

/* ---------- Subtle Floating Hearts / Crumbs Canvas ---------- */
function startAmbientCanvas() {
  const canvas = $('#ambientCanvas');
  const ctx = canvas.getContext('2d');
  let w, h;
  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const dots = Array.from({ length: 18 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 3 + Math.random() * 5,
    vy: 0.25 + Math.random() * 0.45,
    alpha: 0.14 + Math.random() * 0.16,
    color: Math.random() > 0.5 ? '#FBB6BF' : '#F8D794'
  }));

  function loop() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach((d) => {
      d.y -= d.vy;
      if (d.y < -12) {
        d.y = h + 12;
        d.x = Math.random() * w;
      }
      ctx.globalAlpha = d.alpha;
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  loop();
}

/* ---------- Event Wiring ---------- */
function initEvents() {
  // Mobile nav
  $('#mobileMenuBtn').addEventListener('click', () => {
    const nav = $('#mainNav');
    const open = nav.classList.toggle('is-open');
    $('#mobileMenuBtn').setAttribute('aria-expanded', open);
  });

  // Top ribbon jump
  $('#jumpToWheelBtn').addEventListener('click', () => {
    $('#wheel').scrollIntoView({ behavior: 'smooth' });
  });

  // Hero mood chips
  $$('.mood-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      $$('.filter-pill').forEach((p) => p.classList.toggle('is-active', p.dataset.filter === state.filter));
      renderCakes();
      $('#menu').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Menu filter pills
  $$('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.filter = pill.dataset.filter;
      $$('.filter-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      renderCakes();
    });
  });

  // Nav favorite filter shortcut
  $('#favFilterBtn').addEventListener('click', () => {
    state.filter = 'Favorites';
    $$('.filter-pill').forEach((p) => p.classList.toggle('is-active', p.dataset.filter === 'Favorites'));
    renderCakes();
    $('#menu').scrollIntoView({ behavior: 'smooth' });
  });

  // Delegated clicks inside cakes grid + hero quick add
  document.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      const id = favBtn.dataset.fav;
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
        showToast('Removed from saved cakes');
      } else {
        state.favorites.add(id);
        showToast('Saved to your favorite cakes! ♥');
      }
      $('#favCount').textContent = state.favorites.size;
      renderCakes();
      return;
    }

    const addBtn = e.target.closest('[data-quick-add]');
    if (addBtn) {
      quickAddCake(addBtn.dataset.quickAdd);
      return;
    }

    const modalTrigger = e.target.closest('[data-open-modal]');
    if (modalTrigger) {
      openProductPage(modalTrigger.dataset.openModal, false);
      return;
    }

    const openReviewsBtn = e.target.closest('[data-open-reviews]');
    if (openReviewsBtn) {
      openProductPage(openReviewsBtn.dataset.openReviews, true);
      return;
    }

    const pdThumb = e.target.closest('[data-pd-thumb]');
    if (pdThumb) {
      state.productImgIdx = Number(pdThumb.dataset.pdThumb);
      renderProductGallery();
      return;
    }

    const pdSize = e.target.closest('[data-pd-size]');
    if (pdSize) {
      state.productSizeIdx = Number(pdSize.dataset.pdSize);
      renderProductSizes();
      return;
    }

    const starFilter = e.target.closest('[data-star-filter]');
    if (starFilter) {
      state.productStarFilter = starFilter.dataset.starFilter;
      renderProductReviews();
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.idx);
      const delta = Number(qtyBtn.dataset.qtyDelta);
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      updateCartUI();
      return;
    }

    const reviewDot = e.target.closest('[data-review]');
    if (reviewDot) {
      state.reviewIdx = Number(reviewDot.dataset.review);
      renderReview();
      return;
    }
  });

  // Amazon-style Product Page controls
  $('#closeProductPageBtn').addEventListener('click', closeProductPage);
  $('#pdBrandLink').addEventListener('click', () => {
    closeProductPage();
  });
  $('#pdReviewsJump').addEventListener('click', () => {
    $('#pdReviewsSection').scrollIntoView({ behavior: 'smooth' });
  });
  $('#pdAddToCartBtn').addEventListener('click', () => {
    const cake = state.productCake;
    const size = cake.sizes[state.productSizeIdx];
    const qty = Number($('#pdQtySelect').value || 1);
    for (let i = 0; i < qty; i++) {
      addToCart({
        key: `${cake.id}-${size.label}`,
        cakeId: cake.id,
        name: cake.name,
        subtitle: size.label,
        price: size.price,
        image: cake.image
      });
    }
  });
  $('#pdBuyNowBtn').addEventListener('click', () => {
    const cake = state.productCake;
    const size = cake.sizes[state.productSizeIdx];
    const qty = Number($('#pdQtySelect').value || 1);
    for (let i = 0; i < qty; i++) {
      addToCart({
        key: `${cake.id}-${size.label}`,
        cakeId: cake.id,
        name: cake.name,
        subtitle: size.label,
        price: size.price,
        image: cake.image
      });
    }
    closeProductPage();
    openCart();
  });

  // Cart drawer
  $('#openCartBtn').addEventListener('click', openCart);
  $('#closeCartBtn').addEventListener('click', closeCart);
  $('#cartBackdrop').addEventListener('click', closeCart);
  $('#applyPromoBtn').addEventListener('click', () => applyPromo($('#promoCodeInput').value));

  // Orders drawer
  $('#openOrdersBtn').addEventListener('click', openOrders);
  $('#closeOrdersBtn').addEventListener('click', closeOrders);
  $('#ordersBackdrop').addEventListener('click', closeOrders);
  $$('[data-order-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.ordersTab = tab.dataset.orderTab;
      $$('[data-order-tab]').forEach((t) => t.classList.toggle('is-active', t === tab));
      renderOrders();
    });
  });

  // Fulfillment toggle (Pick Up vs House Delivery)
  $$('.fulfill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.fulfill-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.fulfillmentMode = btn.dataset.fulfill;
      const isDelivery = state.fulfillmentMode === 'delivery';
      $('#pickupDetails').hidden = isDelivery;
      $('#deliveryDetails').hidden = !isDelivery;
      $('#cartTotalLabel').textContent = isDelivery ? 'Total (Free Local Delivery)' : 'Total at Pickup';
    });
  });

  $('#reserveBoxBtn').addEventListener('click', () => {
    if (!state.cart.length) return;
    const isDelivery = state.fulfillmentMode === 'delivery';
    const deliveryAddr = ($('#deliveryAddressInput').value || '').trim();
    if (isDelivery && !deliveryAddr) {
      showToast('Please enter your house address for delivery! 🏡');
      $('#deliveryAddressInput').focus();
      return;
    }

    const prepMinutes = isDelivery ? 40 : Number($('#pickupSlot').value || 20);
    const durationMs = prepMinutes * 60 * 1000;
    const createdAt = Date.now();
    const readyAt = createdAt + durationMs;
    const readyTimeStr = new Date(readyAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const etaText = isDelivery
      ? `35–45 mins (Arriving ~${readyTimeStr})`
      : `Ready in ${prepMinutes} mins (Around ${readyTimeStr})`;

    const ticket = `CBW-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = $('#cartTotal').textContent;
    const cakeIds = [...new Set(state.cart.map((i) => i.cakeId).filter(Boolean))];

    const newOrder = {
      id: ticket,
      mode: state.fulfillmentMode,
      address: isDelivery ? deliveryAddr : '412 Blossom Sugar Lane, Suite B, Maplewood',
      etaText,
      readyTimeStr,
      total,
      createdAt,
      durationMs,
      status: 'active',
      cakeIds,
      items: state.cart.map((i) => `${i.qty}× ${i.name} (${i.subtitle})`)
    };

    state.orders.unshift(newOrder);
    saveOrders();
    updateOrdersBadge();
    renderCakes();

    $('#cartItems').innerHTML = `
      <div class="order-ticket">
        <img src="assets/logo.jpg" alt="Cookies by Wilson" />
        <h4 style="font-family:var(--font-display);margin:0;">Order Placed!</h4>
        <div class="ticket-num">#${ticket}</div>
        <p style="margin:0 0 0.5rem;font-size:0.9rem;">
          ${isDelivery
            ? `Delivering to <strong>${escapeHtml(deliveryAddr)}</strong>`
            : `Pick up at <strong>412 Blossom Sugar Lane</strong>`}<br/>
          <strong>${etaText}</strong>
        </p>
        <p style="margin:0 0 0.5rem;font-size:0.9rem;">Total: <strong>${total}</strong></p>
        <p style="margin:0 0 1rem;font-size:0.82rem;color:var(--coral-deep);font-weight:800;">
          &#9203; Track in Orders! Reviews unlock once you receive your cake.
        </p>
        <div style="display:flex;gap:0.5rem;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary btn-mini" type="button" id="viewOrderInOrdersBtn">View in Orders</button>
          <button class="btn-chip" type="button" id="closeAfterOrder">Close</button>
        </div>
      </div>
    `;
    state.cart = [];
    state.promoCode = null;
    $('#cartCount').textContent = '0';
    $('#cartFooter').hidden = true;
    launchConfetti(80);
    $('#viewOrderInOrdersBtn').addEventListener('click', () => {
      updateCartUI();
      closeCart();
      openOrders();
    });
    $('#closeAfterOrder').addEventListener('click', () => {
      updateCartUI();
      closeCart();
    });
  });

  // Builder controls
  $$('[data-builder="size"] .opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('[data-builder="size"] .opt-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      state.builder.size = btn.dataset.value;
      state.builder.sizePrice = Number(btn.dataset.price);
      state.builder.servings = btn.dataset.servings;
      renderBuilderSvg();
    });
  });

  $$('[data-builder="sponge"] .opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('[data-builder="sponge"] .opt-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      state.builder.sponge = btn.dataset.value;
    });
  });

  $$('[data-builder="frosting"] .swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('[data-builder="frosting"] .swatch-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      state.builder.frosting = btn.dataset.value;
      state.builder.bodyColor = btn.dataset.body;
      state.builder.topColor = btn.dataset.top;
      state.builder.dripColor = btn.dataset.drip;
      state.builder.strokeColor = btn.dataset.stroke;
      renderBuilderSvg();
    });
  });

  $$('[data-builder="topper"] .opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('[data-builder="topper"] .opt-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      state.builder.topper = btn.dataset.value;
      state.builder.topperPrice = Number(btn.dataset.price);
      renderBuilderSvg();
    });
  });

  $('#cakeMessageInput').addEventListener('input', (e) => {
    state.builder.message = e.target.value;
    renderBuilderSvg();
  });

  $('#cookieBagAddon').addEventListener('change', (e) => {
    state.builder.cookieBag = e.target.checked;
    renderBuilderSvg();
  });

  $('#addCustomCakeBtn').addEventListener('click', () => {
    const b = state.builder;
    const price = b.sizePrice + b.topperPrice + (b.cookieBag ? 12 : 0);
    addToCart({
      key: `custom-${b.size}-${b.sponge}-${b.frosting}-${b.topper}-${b.cookieBag}`,
      name: `Custom ${b.sponge} Cake`,
      subtitle: `${b.frosting} · ${b.topper}${b.cookieBag ? ' + Cookie Bag' : ''} · "${b.message || 'No text'}"`,
      price,
      image: 'assets/logo.jpg'
    });
    openCart();
  });

  // Wheel
  $('#spinWheelBtn').addEventListener('click', spinWheel);
  $('#wheelCenterBtn').addEventListener('click', spinWheel);
  $('#applyWonCodeBtn').addEventListener('click', () => {
    applyPromo($('#wonPromoCode').textContent);
    openCart();
  });

  // Copy address
  $('#copyAddressBtn').addEventListener('click', async () => {
    const text = '412 Blossom Sugar Lane, Suite B, Maplewood, OR 97214';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored safely
    }
    showToast('Address copied! See you soon at Blossom Sugar Ln 📍');
  });

  // Reviews carousel
  $('#prevReviewBtn').addEventListener('click', () => {
    state.reviewIdx = (state.reviewIdx - 1 + REVIEWS.length) % REVIEWS.length;
    renderReview();
  });
  $('#nextReviewBtn').addEventListener('click', () => {
    state.reviewIdx = (state.reviewIdx + 1) % REVIEWS.length;
    renderReview();
  });

  // Newsletter
  $('#newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#newsletterEmail').value;
    $('#newsletterEmail').value = '';
    launchConfetti(30);
    showToast(`Welcome ${email}! Watch your inbox for warm cookie drops 💌`);
  });
}

/* ---------- Scroll Reveal, Progress Bar & Subtle Parallax ---------- */
let revealObserver;

function getRevealObserver() {
  if (revealObserver) return revealObserver;
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.14,
    rootMargin: '0px 0px -40px 0px'
  });
  return revealObserver;
}

function observeReveals(scope = document) {
  const observer = getRevealObserver();
  scope.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-spin-in').forEach((el) => {
    observer.observe(el);
  });
}

function setupScrollAnimations() {
  // Tag key static sections & cards with fitting reveal choreography
  $$('.section-header').forEach((el) => el.classList.add('reveal'));
  $$('.filter-bar').forEach((el) => el.classList.add('reveal'));
  $$('.builder-preview-card').forEach((el) => el.classList.add('reveal-left'));
  $$('.builder-controls-card').forEach((el) => el.classList.add('reveal-right'));
  $$('.wheel-copy').forEach((el) => el.classList.add('reveal-left'));
  $$('.wheel-visual').forEach((el) => el.classList.add('reveal-spin-in'));
  $$('.visit-photo-card').forEach((el) => el.classList.add('reveal-left'));
  $$('.visit-info-card').forEach((el) => el.classList.add('reveal-right'));
  $$('.reviews-card').forEach((el) => el.classList.add('reveal-scale'));
  $$('.footer-inner > div').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${i * 90}ms`);
  });

  observeReveals(document);

  // Scroll progress ribbon + gentle hero parallax
  const bar = $('#scrollProgressBar');
  const heroSeal = $('.hero-logo-seal');
  const heroCard = $('.hero-cake-card');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && docHeight > 0) {
        bar.style.width = `${Math.min(100, (y / docHeight) * 100)}%`;
      }
      if (!reduced && y < 780) {
        if (heroCard) heroCard.style.transform = `translate3d(0, ${y * 0.045}px, 0) rotate(${Math.max(0, 1.2 - y * 0.002)}deg)`;
        if (heroSeal) heroSeal.style.transform = `translate3d(0, ${y * -0.04}px, 0) rotate(${y * 0.04}deg)`;
      }
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Product Page Reviews (50+ Fluctuating & 1 Review Per Person Per Cake) ---------- */
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

function renderProductReviews() {
  const cake = state.productCake;
  if (!cake) return;
  const cakeId = cake.id;

  const reviews = state.cakeReviews[cakeId] || [];
  const total = reviews.length;
  const avgNum = total
    ? (reviews.reduce((s, r) => s + r.stars, 0) / total).toFixed(1)
    : '0.0';
  const roundedStars = Math.round(Number(avgNum));
  const starStr = '★'.repeat(roundedStars) + '☆'.repeat(5 - roundedStars);

  // Header & Summary
  $('#pdAvgNum').textContent = avgNum;
  $('#pdStarsInline').textContent = starStr;
  $('#pdReviewsJump').textContent = `${total} ratings`;
  $('#pdOverallStars').textContent = starStr;
  $('#pdOverallText').textContent = `${avgNum} out of 5`;
  $('#pdTotalRatings').textContent = `${total} customer ratings`;

  // 5★ to 1★ Histogram
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    if (counts[r.stars] !== undefined) counts[r.stars] += 1;
  });
  $('#pdHistogram').innerHTML = [5, 4, 3, 2, 1].map((star) => {
    const pct = total ? Math.round((counts[star] / total) * 100) : 0;
    return `
      <button type="button" class="hist-row" data-star-filter="${star}">
        <span>${star} star</span>
        <div class="hist-track"><div class="hist-fill" style="width:${pct}%"></div></div>
        <span>${pct}%</span>
      </button>
    `;
  }).join('');

  // Star filter active state
  $$('#pdStarFilters [data-star-filter]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.starFilter === String(state.productStarFilter));
  });

  // Write a Review Box (Enforces: 1) Received cake, 2) Only 1 review per person per cake)
  const received = state.receivedCakeIds.has(cakeId);
  const onTheWay = !received && isCakeOnTheWay(cakeId);
  const alreadyReviewed = state.myReviewsByCake[cakeId];
  const writeBox = $('#pdWriteReviewBox');

  if (alreadyReviewed) {
    writeBox.innerHTML = `
      <div>
        <strong style="font-family:var(--font-display);color:#1f6b43;display:block;margin-bottom:0.35rem;">
          &#10003; You already reviewed this cake
        </strong>
        <p style="margin:0 0 0.45rem;font-size:0.84rem;color:var(--cocoa-soft);">
          Each customer can post 1 review per cake. Here is your review:
        </p>
        <div class="cake-review-item">
          <div class="cake-review-item__top">
            <span class="cake-review-item__stars">${'★'.repeat(alreadyReviewed.stars)}${'☆'.repeat(5 - alreadyReviewed.stars)}</span>
            <span class="cake-review-item__meta">${escapeHtml(alreadyReviewed.name)} · ${escapeHtml(alreadyReviewed.date)}</span>
          </div>
          <p>${escapeHtml(alreadyReviewed.thought)}</p>
        </div>
      </div>
    `;
  } else if (received) {
    writeBox.innerHTML = `
      <form id="cakeReviewForm">
        <strong style="font-family:var(--font-display);display:block;">Review this cake</strong>
        <small style="color:var(--cocoa-soft);display:block;">Share your thoughts with other bakery customers (limit 1 per cake).</small>
        <div class="star-picker" role="radiogroup" aria-label="Star rating">
          ${[1, 2, 3, 4, 5].map((n) => `
            <button type="button" class="star-btn ${n <= state.reviewDraftStars ? 'is-active' : ''}" data-star="${n}" aria-label="${n} star${n > 1 ? 's' : ''}">&#9733;</button>
          `).join('')}
        </div>
        <input type="text" id="reviewerNameInput" class="text-input" placeholder="Your name (optional)" maxlength="32" />
        <textarea id="reviewerThoughtInput" class="review-textarea" placeholder="How was the frosting, sponge, and crispy cookie crunch?" required></textarea>
        <button type="submit" class="btn btn-primary btn-block">Post My Review</button>
      </form>
    `;

    writeBox.querySelectorAll('.star-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.reviewDraftStars = Number(btn.dataset.star);
        writeBox.querySelectorAll('.star-btn').forEach((s) => {
          s.classList.toggle('is-active', Number(s.dataset.star) <= state.reviewDraftStars);
        });
      });
    });

    writeBox.querySelector('#cakeReviewForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.myReviewsByCake[cakeId]) return; // Hard guard: 1 review per cake
      const name = (writeBox.querySelector('#reviewerNameInput').value || '').trim() || 'Happy Customer';
      const thought = writeBox.querySelector('#reviewerThoughtInput').value.trim();
      if (!thought) return;

      const entry = {
        stars: state.reviewDraftStars,
        name,
        thought,
        verified: true,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      if (!state.cakeReviews[cakeId]) state.cakeReviews[cakeId] = [];
      state.cakeReviews[cakeId].unshift(entry);
      state.myReviewsByCake[cakeId] = entry;

      try {
        localStorage.setItem('cbw_reviews', JSON.stringify(state.cakeReviews));
        localStorage.setItem('cbw_my_reviews', JSON.stringify(state.myReviewsByCake));
      } catch {
        // Ignore storage limits
      }

      renderCakes();
      renderProductReviews();
      launchConfetti(35);
      showToast(`Thanks for reviewing ${cake.name}! 💛`);
    });
  } else if (onTheWay) {
    writeBox.innerHTML = `
      <div class="review-locked-msg">
        <span>&#9203; Your <strong>${cake.name}</strong> is on the way! You can review it once you receive it.</span>
        <button type="button" class="btn-mini" id="trackOrderFromReviewBtn">Track in Orders</button>
      </div>
    `;
    writeBox.querySelector('#trackOrderFromReviewBtn').addEventListener('click', () => {
      closeProductPage();
      openOrders();
    });
  } else {
    writeBox.innerHTML = `
      <div class="review-locked-msg">
        <span>&#128274; Buy &amp; receive <strong>${cake.name}</strong> first to write a review!</span>
      </div>
    `;
  }

  // Filter & render reviews feed
  const filtered = state.productStarFilter === 'all'
    ? reviews
    : reviews.filter((r) => r.stars === Number(state.productStarFilter));

  $('#pdFeedHeading').textContent = state.productStarFilter === 'all'
    ? `Showing all ${filtered.length} customer reviews`
    : `Showing ${filtered.length} ${state.productStarFilter}-star reviews`;

  const list = $('#pdReviewsList');
  if (!filtered.length) {
    list.innerHTML = `<p class="reviews-empty-note">No ${state.productStarFilter}-star reviews for this cake yet.</p>`;
  } else {
    list.innerHTML = filtered.map((r) => `
      <div class="cake-review-item">
        <div class="cake-review-item__top">
          <div>
            <span class="cake-review-item__stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span>
            ${r.verified ? '<span class="verified-badge">Verified Cake Buyer</span>' : ''}
          </div>
          <span class="cake-review-item__meta">${escapeHtml(r.name)} · ${escapeHtml(r.date)}</span>
        </div>
        <p>${escapeHtml(r.thought)}</p>
      </div>
    `).join('');
  }
}

/* ---------- Orders Drawer & 50% Cancellation Rule ---------- */
function saveOrders() {
  try {
    localStorage.setItem('cbw_orders', JSON.stringify(state.orders));
  } catch {
    // Ignore storage limits
  }
}

function updateOrdersBadge() {
  const activeCount = state.orders.filter((o) => o.status === 'active').length;
  const badge = $('#ordersCount');
  if (badge) badge.textContent = activeCount;
}

function saveReceivedCakes() {
  try {
    localStorage.setItem('cbw_received', JSON.stringify([...state.receivedCakeIds]));
  } catch {
    // Ignore storage limits
  }
}

function markOrderReceived(orderId, silent = false) {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order || order.status !== 'active') return;

  order.status = 'received';
  order.etaText = `${order.mode === 'delivery' ? 'Delivered' : 'Picked up'} · Received`;
  if (Array.isArray(order.cakeIds)) {
    order.cakeIds.forEach((id) => state.receivedCakeIds.add(id));
  }
  saveOrders();
  saveReceivedCakes();
  updateOrdersBadge();
  renderCakes();
  renderOrders();
  if (!silent) {
    launchConfetti(30);
    showToast(`Order #${order.id} marked received! You can now review your cake(s) ★`);
  }
}

function formatRemaining(ms) {
  if (ms <= 0) return 'Ready now!';
  const totalSec = Math.ceil(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}m ${String(secs).padStart(2, '0')}s left`;
}

function renderOrderCard(order, now) {
  const elapsed = Math.max(0, now - order.createdAt);
  const pct = Math.min(100, (elapsed / order.durationMs) * 100);
  const remainingMs = Math.max(0, order.durationMs - elapsed);
  const isCancelled = order.status === 'cancelled';
  const isReceived = order.status === 'received';
  const isActive = order.status === 'active';
  const canCancel = isActive && pct < 50;

  let statusText = 'Baking & Prepping';
  let statusClass = '';
  if (isCancelled) {
    statusText = 'Cancelled';
    statusClass = 'order-status-pill--cancelled';
  } else if (isReceived) {
    statusText = 'Received';
    statusClass = 'order-status-pill--ready';
  } else if (pct >= 100) {
    statusText = order.mode === 'delivery' ? 'Arrived!' : 'Ready for Pickup!';
    statusClass = 'order-status-pill--ready';
  } else if (pct >= 50) {
    statusText = 'Frosting (Past 50%)';
  }

  return `
    <div class="order-card ${isCancelled ? 'order-card--cancelled' : ''}">
      <div class="order-card__top">
        <span class="order-card__id">#${escapeHtml(order.id)}</span>
        <span class="order-status-pill ${statusClass}">${statusText}</span>
      </div>

      <div class="order-card__meta">
        <div>${order.mode === 'delivery' ? '&#128666; Home Delivery' : '&#127978; In-Store Pickup'} · <strong>${escapeHtml(order.address)}</strong></div>
        <div>&#9201; ${escapeHtml(order.etaText)}</div>
      </div>

      <div class="order-card__items">
        ${order.items.map((it) => `<div>${escapeHtml(it)}</div>`).join('')}
      </div>

      ${isActive ? `
        <div class="order-progress-wrap">
          <div class="order-progress-labels">
            <span>${pct.toFixed(0)}% complete (50% cancel cutoff)</span>
            <span>${formatRemaining(remainingMs)}</span>
          </div>
          <div class="order-progress-track">
            <div class="order-progress-fill" style="width:${pct.toFixed(1)}%"></div>
            <div class="order-progress-half-mark" title="50% cancellation limit"></div>
          </div>
        </div>
      ` : ''}

      <div class="order-card__footer">
        <strong>Total: ${escapeHtml(order.total)}</strong>
        <div class="order-actions-row">
          ${isActive ? `<button type="button" class="btn-receive-order" data-receive-order="${escapeHtml(order.id)}">Mark Received</button>` : ''}
          ${isCancelled
            ? `<span class="cancel-locked-note">Cancelled</span>`
            : isReceived
              ? `<span class="cancel-locked-note" style="color:#1f6b43;">Completed &#10003;</span>`
              : canCancel
                ? `<button type="button" class="btn-cancel-order" data-cancel-order="${escapeHtml(order.id)}">Cancel</button>`
                : `<span class="cancel-locked-note">Past 50% — locked</span>`
          }
        </div>
      </div>
    </div>
  `;
}

function renderOrders() {
  const list = $('#ordersList');
  if (!list) return;

  const now = Date.now();
  // Auto-complete any active order whose timer reached 100%
  state.orders.forEach((o) => {
    if (o.status === 'active' && now - o.createdAt >= o.durationMs) {
      markOrderReceived(o.id, true);
    }
  });

  const activeOrders = state.orders.filter((o) => o.status === 'active');
  const historyOrders = state.orders.filter((o) => o.status !== 'active');

  let html = '';
  if (state.ordersTab === 'history') {
    html = historyOrders.length
      ? historyOrders.map((o) => renderOrderCard(o, now)).join('')
      : `<div class="cart-empty"><p style="font-family:var(--font-display);color:var(--cocoa);">No past orders yet!</p></div>`;
  } else {
    html = activeOrders.length
      ? activeOrders.map((o) => renderOrderCard(o, now)).join('')
      : `<div class="cart-empty"><p style="font-family:var(--font-display);color:var(--cocoa);">No orders on the way right now!</p><p>Order a cake from our menu or check your Order History.</p></div>`;
  }

  list.innerHTML = html;
  list.querySelectorAll('[data-cancel-order]').forEach((btn) => {
    btn.addEventListener('click', () => cancelOrder(btn.dataset.cancelOrder));
  });
  list.querySelectorAll('[data-receive-order]').forEach((btn) => {
    btn.addEventListener('click', () => markOrderReceived(btn.dataset.receiveOrder));
  });
}

function cancelOrder(orderId) {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order || order.status === 'cancelled') return;

  const pct = ((Date.now() - order.createdAt) / order.durationMs) * 100;
  if (pct >= 50) {
    showToast('Sorry! This order already passed the 50% prep mark.');
    renderOrders();
    return;
  }

  order.status = 'cancelled';
  saveOrders();
  updateOrdersBadge();
  renderOrders();
  showToast(`Order #${order.id} cancelled cleanly.`);
}

function openOrders() {
  renderOrders();
  $('#ordersDrawer').classList.add('is-open');
  $('#ordersDrawer').setAttribute('aria-hidden', 'false');
  $('#ordersBackdrop').hidden = false;
  document.body.style.overflow = 'hidden';
  clearInterval(state.ordersTimer);
  state.ordersTimer = setInterval(renderOrders, 1000);
}

function closeOrders() {
  $('#ordersDrawer').classList.remove('is-open');
  $('#ordersDrawer').setAttribute('aria-hidden', 'true');
  $('#ordersBackdrop').hidden = true;
  document.body.style.overflow = '';
  clearInterval(state.ordersTimer);
}

/* ---------- Boot ---------- */
updateBakeryStatus();
renderCakes();
renderBuilderSvg();
drawWheel();
renderReview();
updateCartUI();
updateOrdersBadge();
startAmbientCanvas();
setupScrollAnimations();
initEvents();
