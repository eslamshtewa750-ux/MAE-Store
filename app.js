(() => {
  "use strict";
  const C = window.MAE_CONFIG;
  const PRODUCTS = window.MAE_PRODUCTS;
  const CATS = window.MAE_CATEGORIES;

  /* ---------- النصوص (عربي / إنجليزي) ---------- */
  const T = {
    ar: {
      skip: "انتقل للمنتجات", searchPh: "ابحث عن شاحن، سماعة، كابل…",
      heroTitle: "كل اللي موبايلك محتاجه، في مكان واحد",
      heroText: "شواحن وكابلات وباور بانك وسماعات وأجهزة ذكية. أسعار مكتوبة بوضوح، وبتطلب في دقيقة عن طريق واتساب.",
      shopNow: "تسوّق دلوقتي", whyUs: "ليه MAE؟",
      f1t: "توصيل لحد الباب", f1d: "لكل المحافظات، ومجاني فوق {n} جنيه",
      f2t: "ضمان على المنتجات", f2d: "استبدال لو فيه عيب تصنيع",
      f3t: "الدفع عند الاستلام", f3d: "تفحص طلبك وبعدين تدفع",
      f4t: "دعم على واتساب", f4d: "بنرد عليك ونساعدك تختار",
      catalog: "المنتجات", sortBy: "الترتيب", sFeatured: "الأكثر طلبًا", sLow: "السعر: من الأقل",
      sHigh: "السعر: من الأعلى", sName: "الاسم", all: "الكل",
      emptyT: "مفيش منتجات مطابقة للبحث.", reset: "اعرض كل المنتجات",
      howT: "إزاي تطلب؟", h1t: "اختار منتجاتك", h1d: "ضيفها للسلة وعدّل الكمية.",
      h2t: "اكتب بيانات التوصيل", h2d: "الاسم والتليفون والعنوان.",
      h3t: "ابعت الطلب على واتساب", h3d: "هنأكد معاك ونحدد ميعاد التوصيل.",
      footT: "إكسسوارات الموبايل والتقنية الذكية.", contact: "تواصل معنا على واتساب",
      add: "أضف للسلة", cart: "السلة", subtotal: "إجمالي المنتجات", shipping: "الشحن", total: "الإجمالي",
      checkout: "إتمام الطلب", back: "رجوع للسلة", delivery: "بيانات التوصيل",
      fName: "الاسم", fPhone: "رقم الموبايل", fCity: "المحافظة / المدينة", fAddr: "العنوان بالتفصيل", fNote: "ملاحظات (اختياري)",
      sendWa: "ابعت الطلب على واتساب",
      fine: "الدفع عند الاستلام. هيتفتح واتساب والرسالة جاهزة، وإنت بس تدوس إرسال.",
      egp: "ج.م", free: "مجاني", remove: "حذف", close: "إغلاق", cartLabel: "السلة",
      cartEmpty: "السلة فاضية. ضيف منتجات وهتظهر هنا.", browse: "تصفح المنتجات",
      count: "{n} منتج", inStock: "متوفر", lowStock: "باقي {n} قطع فقط", off: "وفّر {p}%",
      badge_new: "جديد", badge_sale: "خصم", badge_best: "الأكثر مبيعًا",
      shipHint: "أضف {n} ج.م كمان وهيبقى الشحن مجاني.", shipFree: "الشحن مجاني على طلبك.",
      added: "اتضاف للسلة", removed: "اتحذف من السلة", maxed: "وصلت لأقصى كمية للمنتج ده",
      eName: "اكتب اسمك.", ePhone: "اكتب رقم موبايل مصري صحيح، زي 01012345678.", eCity: "اكتب المحافظة أو المدينة.",
      eAddr: "اكتب العنوان بالتفصيل.", sent: "اتفتح واتساب. دوس إرسال علشان يوصلنا الطلب.",
      waNotSet: "رقم الواتساب لسه مش متظبط في ملف config.js",
      m_title: "طلب جديد من MAE Store", m_items: "المنتجات", m_sub: "إجمالي المنتجات", m_ship: "الشحن",
      m_total: "الإجمالي", m_cust: "بيانات العميل", m_name: "الاسم", m_phone: "الموبايل", m_city: "المدينة",
      m_addr: "العنوان", m_note: "ملاحظات", m_pay: "الدفع: عند الاستلام", pcs: "قطعة"
    },
    en: {
      skip: "Skip to products", searchPh: "Search chargers, earbuds, cables…",
      heroTitle: "Everything your phone needs, in one place",
      heroText: "Chargers, cables, power banks, audio and smart gear. Clear prices, and you order in a minute over WhatsApp.",
      shopNow: "Shop now", whyUs: "Why MAE?",
      f1t: "Delivery to your door", f1d: "All governorates, free over {n} EGP",
      f2t: "Product warranty", f2d: "Replacement for manufacturing defects",
      f3t: "Cash on delivery", f3d: "Check your order, then pay",
      f4t: "WhatsApp support", f4d: "We reply and help you choose",
      catalog: "Products", sortBy: "Sort", sFeatured: "Most popular", sLow: "Price: low to high",
      sHigh: "Price: high to low", sName: "Name", all: "All",
      emptyT: "No products match your search.", reset: "Show all products",
      howT: "How to order", h1t: "Pick your products", h1d: "Add them to the cart and adjust quantities.",
      h2t: "Enter delivery details", h2d: "Name, phone and address.",
      h3t: "Send the order on WhatsApp", h3d: "We confirm with you and set a delivery time.",
      footT: "Mobile accessories and smart tech.", contact: "Contact us on WhatsApp",
      add: "Add to cart", cart: "Cart", subtotal: "Subtotal", shipping: "Shipping", total: "Total",
      checkout: "Checkout", back: "Back to cart", delivery: "Delivery details",
      fName: "Name", fPhone: "Mobile number", fCity: "Governorate / City", fAddr: "Full address", fNote: "Notes (optional)",
      sendWa: "Send order on WhatsApp",
      fine: "Cash on delivery. WhatsApp opens with your message ready. Just press send.",
      egp: "EGP", free: "Free", remove: "Remove", close: "Close", cartLabel: "Cart",
      cartEmpty: "Your cart is empty. Add products and they will show up here.", browse: "Browse products",
      count: "{n} products", inStock: "In stock", lowStock: "Only {n} left", off: "Save {p}%",
      badge_new: "New", badge_sale: "Sale", badge_best: "Best seller",
      shipHint: "Add {n} EGP more for free shipping.", shipFree: "Your order ships free.",
      added: "Added to cart", removed: "Removed from cart", maxed: "Maximum quantity reached for this item",
      eName: "Enter your name.", ePhone: "Enter a valid Egyptian mobile number, like 01012345678.", eCity: "Enter your governorate or city.",
      eAddr: "Enter your full address.", sent: "WhatsApp opened. Press send so the order reaches us.",
      waNotSet: "The WhatsApp number is not set yet in config.js",
      m_title: "New order from MAE Store", m_items: "Items", m_sub: "Subtotal", m_ship: "Shipping",
      m_total: "Total", m_cust: "Customer", m_name: "Name", m_phone: "Mobile", m_city: "City",
      m_addr: "Address", m_note: "Notes", m_pay: "Payment: cash on delivery", pcs: "pcs"
    }
  };

  /* ---------- أدوات صغيرة ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } }
  };

  const state = {
    lang: store.get("mae.lang", "ar") === "en" ? "en" : "ar",
    cat: "all", q: "", sort: "featured",
    cart: sanitizeCart(store.get("mae.cart", [])),
    openId: null
  };

  function sanitizeCart(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter(l => l && PRODUCTS.some(p => p.id === l.id) && Number.isInteger(l.qty) && l.qty > 0)
      .map(l => ({ id: l.id, qty: Math.min(l.qty, C.maxQty) }));
  }

  const t = (k, vars = {}) => {
    let s = (T[state.lang][k] ?? k);
    for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, b);
    return s;
  };
  const nf = () => new Intl.NumberFormat(state.lang === "ar" ? "ar-EG" : "en-US");
  const num = n => nf().format(n);
  const money = n => `${num(n)} ${t("egp")}`;
  const prod = id => PRODUCTS.find(p => p.id === id);
  const pdata = p => p[state.lang];
  const catName = id => (CATS.find(c => c.id === id) || {})[state.lang] || "";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normDigits = s => s.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));

  /* ---------- رسمات المنتجات (SVG) ---------- */
  const TONES = ["#FFB224", "#4FE3B0", "#5CC8FF", "#A78BFA", "#FF7A6B"];
  function art(p) {
    const c = TONES[p.tone % TONES.length];
    const body = "#2C3342", edge = "#3D465A";
    const g = {
      chargers: `<rect x="68" y="52" width="104" height="128" rx="22" fill="${body}" stroke="${edge}" stroke-width="3"/>
        <rect x="96" y="22" width="12" height="34" rx="4" fill="${edge}"/><rect x="132" y="22" width="12" height="34" rx="4" fill="${edge}"/>
        <circle cx="120" cy="104" r="9" fill="${c}"/><rect x="92" y="136" width="56" height="10" rx="5" fill="${edge}"/><rect x="92" y="154" width="36" height="8" rx="4" fill="${edge}"/>`,
      cables: `<path d="M52 176c0-70 136-24 136-98" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>
        <rect x="32" y="168" width="34" height="38" rx="8" fill="${body}" stroke="${edge}" stroke-width="3"/><rect x="40" y="154" width="18" height="16" rx="3" fill="${edge}"/>
        <rect x="176" y="34" width="34" height="38" rx="8" fill="${body}" stroke="${edge}" stroke-width="3" transform="rotate(180 193 53)"/><rect x="184" y="72" width="18" height="16" rx="3" fill="${edge}"/>`,
      power: `<rect x="62" y="40" width="116" height="164" rx="24" fill="${body}" stroke="${edge}" stroke-width="3"/>
        <rect x="100" y="28" width="40" height="16" rx="5" fill="${edge}"/>
        <rect x="84" y="150" width="72" height="12" rx="6" fill="${c}"/><rect x="84" y="124" width="72" height="12" rx="6" fill="${c}"/><rect x="84" y="98" width="72" height="12" rx="6" fill="${c}" opacity=".35"/>
        <path d="M124 62 110 84h12l-4 16 16-22h-12z" fill="${c}"/>`,
      audio: `<ellipse cx="86" cy="118" rx="30" ry="38" fill="${body}" stroke="${edge}" stroke-width="3"/><rect x="76" y="148" width="16" height="54" rx="8" fill="${edge}"/>
        <ellipse cx="154" cy="118" rx="30" ry="38" fill="${body}" stroke="${edge}" stroke-width="3"/><rect x="148" y="148" width="16" height="54" rx="8" fill="${edge}"/>
        <circle cx="86" cy="112" r="9" fill="${c}"/><circle cx="154" cy="112" r="9" fill="${c}"/>`,
      cases: `<rect x="62" y="30" width="116" height="188" rx="28" fill="${body}" stroke="${edge}" stroke-width="3"/>
        <rect x="74" y="42" width="92" height="164" rx="18" fill="none" stroke="${c}" stroke-width="3" opacity=".7"/>
        <rect x="80" y="52" width="48" height="48" rx="14" fill="${edge}"/><circle cx="96" cy="68" r="9" fill="#171B24"/><circle cx="114" cy="86" r="9" fill="#171B24"/><circle cx="148" cy="62" r="4" fill="${c}"/>`,
      smart: `<rect x="92" y="16" width="56" height="52" rx="12" fill="${edge}"/><rect x="92" y="180" width="56" height="52" rx="12" fill="${edge}"/>
        <rect x="64" y="56" width="112" height="128" rx="30" fill="${body}" stroke="${edge}" stroke-width="3"/>
        <rect x="76" y="68" width="88" height="104" rx="22" fill="#12161D"/>
        <circle cx="120" cy="120" r="26" fill="none" stroke="${c}" stroke-width="7" stroke-dasharray="120 44" stroke-linecap="round"/><rect x="164" y="104" width="8" height="24" rx="4" fill="${edge}"/>`,
      holders: `<rect x="86" y="28" width="68" height="112" rx="14" fill="${body}" stroke="${edge}" stroke-width="3"/><rect x="94" y="38" width="52" height="82" rx="8" fill="#12161D"/>
        <circle cx="120" cy="128" r="3.5" fill="${c}"/><path d="M120 140v34" stroke="${edge}" stroke-width="10" stroke-linecap="round"/>
        <rect x="76" y="172" width="88" height="16" rx="8" fill="${c}"/>`
    };
    return `<svg viewBox="0 0 240 240" role="img" aria-hidden="true" focusable="false">${g[p.cat] || ""}</svg>`;
  }

  /* ---------- الترجمة والعرض ---------- */
  function applyLang() {
    const l = state.lang;
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    document.title = l === "ar" ? "MAE Store | إكسسوارات الموبايل والتقنية الذكية" : "MAE Store | Mobile accessories and smart tech";
    $$("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      el.textContent = t(k, { n: num(C.freeShippingFrom) });
    });
    $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $("#langBtn").textContent = l === "ar" ? "EN" : "عربي";
    $("#langBtn").setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل للعربية");
    $("#cartBtn").setAttribute("aria-label", t("cartLabel"));
    $("#cartClose").setAttribute("aria-label", t("close"));
    $("#pdClose").setAttribute("aria-label", t("close"));
    $("#searchInput").setAttribute("aria-label", t("searchPh"));
    $("#filters").setAttribute("aria-label", t("catalog"));
    $("#fPhone").placeholder = "01XXXXXXXXX";
    renderFilters(); renderGrid(); renderCart();
    if (state.openId) renderDialog(state.openId);
  }

  function renderFilters() {
    const all = [{ id: "all", [state.lang]: t("all") }, ...CATS];
    $("#filters").innerHTML = all.map(c =>
      `<button class="filter" role="tab" type="button" data-cat="${c.id}" aria-selected="${state.cat === c.id}">${esc(c[state.lang])}</button>`
    ).join("");
  }

  function visibleProducts() {
    const q = state.q.trim().toLowerCase();
    let list = PRODUCTS.filter(p => (state.cat === "all" || p.cat === state.cat) &&
      (!q || [p.ar.name, p.en.name, p.ar.desc, p.en.desc, catName(p.cat)].join(" ").toLowerCase().includes(q)));
    const by = {
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
      name: (a, b) => pdata(a).name.localeCompare(pdata(b).name, state.lang)
    }[state.sort];
    if (by) list = [...list].sort(by);
    else list = [...list].sort((a, b) => (b.badge === "best") - (a.badge === "best"));
    return list;
  }

  function priceHTML(p) {
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    return `<span class="price">${money(p.price)}</span>` +
      (p.old ? `<span class="was">${money(p.old)}</span><span class="save">${t("off", { p: num(off) })}</span>` : "");
  }

  function renderGrid() {
    const list = visibleProducts();
    $("#grid").innerHTML = list.map(p => `
      <article class="card">
        <button class="card-art" type="button" data-open="${p.id}" aria-label="${esc(pdata(p).name)}">
          ${p.badge ? `<span class="badge ${p.badge}">${t("badge_" + p.badge)}</span>` : ""}
          ${art(p)}
        </button>
        <div class="card-body">
          <span class="card-cat">${esc(catName(p.cat))}</span>
          <button class="card-name" type="button" data-open="${p.id}">${esc(pdata(p).name)}</button>
          <div class="price-row">${priceHTML(p)}</div>
          <button class="btn primary" type="button" data-add="${p.id}">${t("add")}</button>
        </div>
      </article>`).join("");
    $("#empty").hidden = list.length > 0;
    $("#resultNote").textContent = list.length ? t("count", { n: num(list.length) }) : "";
  }

  /* ---------- نافذة المنتج ---------- */
  function renderDialog(id) {
    const p = prod(id); if (!p) return;
    $("#pdArt").innerHTML = art(p);
    $("#pdName").textContent = pdata(p).name;
    $("#pdDesc").textContent = pdata(p).desc;
    $("#pdPrice").innerHTML = priceHTML(p);
    const low = p.stock <= 15;
    const st = $("#pdStock");
    st.textContent = low ? t("lowStock", { n: num(p.stock) }) : t("inStock");
    st.classList.toggle("low", low);
    $("#pdAdd").dataset.add = p.id;
    $("#pdAdd").textContent = t("add");
  }
  function openDialog(id) {
    state.openId = id; renderDialog(id);
    const d = $("#pdlg");
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }
  function closeDialog() {
    state.openId = null;
    const d = $("#pdlg");
    if (typeof d.close === "function") d.close(); else d.removeAttribute("open");
  }

  /* ---------- السلة ---------- */
  const saveCart = () => store.set("mae.cart", state.cart);
  const totals = () => {
    const sub = state.cart.reduce((s, l) => s + prod(l.id).price * l.qty, 0);
    const ship = sub === 0 ? 0 : (sub >= C.freeShippingFrom ? 0 : C.shipping);
    return { sub, ship, total: sub + ship };
  };

  function addToCart(id, qty = 1) {
    const line = state.cart.find(l => l.id === id);
    if (line) {
      if (line.qty >= C.maxQty) return toast(t("maxed"));
      line.qty = Math.min(C.maxQty, line.qty + qty);
    } else state.cart.push({ id, qty });
    saveCart(); renderCart(); toast(t("added"));
  }
  function changeQty(id, d) {
    const line = state.cart.find(l => l.id === id); if (!line) return;
    const next = line.qty + d;
    if (next > C.maxQty) return toast(t("maxed"));
    if (next < 1) return removeLine(id);
    line.qty = next; saveCart(); renderCart();
  }
  function removeLine(id) {
    state.cart = state.cart.filter(l => l.id !== id);
    saveCart(); renderCart(); toast(t("removed"));
  }

  function renderCart() {
    const n = state.cart.reduce((s, l) => s + l.qty, 0);
    const badge = $("#cartCount");
    badge.hidden = n === 0; badge.textContent = num(n);
    const body = $("#cartBody"), foot = $("#cartFoot");

    if (!state.cart.length) {
      body.innerHTML = `<div class="cart-empty"><p>${t("cartEmpty")}</p><button class="btn ghost" type="button" data-close-cart>${t("browse")}</button></div>`;
      foot.hidden = true; return;
    }
    body.innerHTML = state.cart.map(l => {
      const p = prod(l.id);
      return `<div class="line">
        <div class="line-art">${art(p)}</div>
        <div>
          <div class="line-name">${esc(pdata(p).name)}</div>
          <div class="line-meta">
            <div class="qty">
              <button type="button" data-dec="${p.id}" aria-label="-">−</button>
              <span aria-live="polite">${num(l.qty)}</span>
              <button type="button" data-inc="${p.id}" aria-label="+">+</button>
            </div>
            <span class="line-price">${money(p.price * l.qty)}</span>
          </div>
          <button class="rm" type="button" data-rm="${p.id}">${t("remove")}</button>
        </div></div>`;
    }).join("");

    const { sub, ship, total } = totals();
    $("#sumSub").textContent = money(sub);
    $("#sumShip").textContent = ship === 0 ? t("free") : money(ship);
    $("#sumTotal").textContent = money(total);
    $("#shipHint").textContent = ship === 0 ? t("shipFree") : t("shipHint", { n: num(C.freeShippingFrom - sub) });
    foot.hidden = false;
  }

  /* ---------- فتح وقفل السلة ---------- */
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    showCheckout(false);
    const d = $("#drawer"), s = $("#scrim");
    s.hidden = false; requestAnimationFrame(() => s.classList.add("on"));
    d.classList.add("open"); d.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#cartClose").focus();
  }
  function closeCart() {
    const d = $("#drawer"), s = $("#scrim");
    d.classList.remove("open"); d.setAttribute("aria-hidden", "true");
    s.classList.remove("on"); setTimeout(() => { s.hidden = true; }, 250);
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function showCheckout(on) {
    $("#checkoutForm").hidden = !on;
    if (on) $("#fName").focus();
  }

  /* ---------- الطلب عبر واتساب ---------- */
  function validate() {
    const v = {
      fName: $("#fName").value.trim(),
      fPhone: normDigits($("#fPhone").value.replace(/[\s-]/g, "")),
      fCity: $("#fCity").value.trim(),
      fAddr: $("#fAddr").value.trim()
    };
    const errs = {};
    if (v.fName.length < 2) errs.fName = t("eName");
    if (!/^(\+?20|0)?1[0125]\d{8}$/.test(v.fPhone)) errs.fPhone = t("ePhone");
    if (v.fCity.length < 2) errs.fCity = t("eCity");
    if (v.fAddr.length < 6) errs.fAddr = t("eAddr");
    $$(".field").forEach(f => f.classList.remove("bad"));
    $$(".err").forEach(e => { e.textContent = ""; });
    for (const [k, msg] of Object.entries(errs)) {
      $(`.err[data-for="${k}"]`).textContent = msg;
      $("#" + k).closest(".field").classList.add("bad");
    }
    const first = Object.keys(errs)[0];
    if (first) $("#" + first).focus();
    return first ? null : v;
  }

  function buildMessage(v) {
    const { sub, ship, total } = totals();
    const lines = state.cart.map(l => {
      const p = prod(l.id);
      return `• ${pdata(p).name} × ${l.qty} = ${money(p.price * l.qty)}`;
    });
    const note = $("#fNote").value.trim();
    return [
      `*${t("m_title")}*`, "",
      `*${t("m_items")}:*`, ...lines, "",
      `${t("m_sub")}: ${money(sub)}`,
      `${t("m_ship")}: ${ship === 0 ? t("free") : money(ship)}`,
      `*${t("m_total")}: ${money(total)}*`, "",
      `*${t("m_cust")}:*`,
      `${t("m_name")}: ${v.fName}`,
      `${t("m_phone")}: ${v.fPhone}`,
      `${t("m_city")}: ${v.fCity}`,
      `${t("m_addr")}: ${v.fAddr}`,
      note ? `${t("m_note")}: ${note}` : null, "",
      t("m_pay")
    ].filter(x => x !== null).join("\n");
  }

  function submitOrder(e) {
    e.preventDefault();
    if (!state.cart.length) return;
    const v = validate(); if (!v) return;
    if (!/^\d{10,15}$/.test(C.whatsapp) || C.whatsapp === "201000000000") {
      toast(t("waNotSet"));
      return;
    }
    const url = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(buildMessage(v))}`;
    window.open(url, "_blank", "noopener");
    toast(t("sent"));
    state.cart = []; saveCart(); renderCart();
    $("#checkoutForm").reset(); showCheckout(false); closeCart();
  }

  /* ---------- إشعار صغير ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("on"), 2400);
  }

  /* ---------- حلقة الشحن في الهيرو ---------- */
  function runCharge() {
    const el = $("#chargePct");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.textContent = "100"; return; }
    const start = performance.now() + 300, dur = 2400;
    const ease = x => 1 - Math.pow(1 - x, 3);
    (function tick(now) {
      const p = Math.min(1, Math.max(0, (now - start) / dur));
      el.textContent = Math.round(ease(p) * 100);
      if (p < 1) requestAnimationFrame(tick);
    })(performance.now());
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("button, a");
    if (!el) return;
    if (el.dataset.add) { addToCart(el.dataset.add); if (el.id === "pdAdd") closeDialog(); }
    else if (el.dataset.open) openDialog(el.dataset.open);
    else if (el.dataset.cat) { state.cat = el.dataset.cat; renderFilters(); renderGrid(); }
    else if (el.dataset.inc) changeQty(el.dataset.inc, 1);
    else if (el.dataset.dec) changeQty(el.dataset.dec, -1);
    else if (el.dataset.rm) removeLine(el.dataset.rm);
    else if (el.hasAttribute("data-close-cart")) { closeCart(); $("#products").scrollIntoView(); }
  });

  $("#cartBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#scrim").addEventListener("click", closeCart);
  $("#toCheckout").addEventListener("click", () => showCheckout(true));
  $("#backBtn").addEventListener("click", () => showCheckout(false));
  $("#checkoutForm").addEventListener("submit", submitOrder);
  $("#pdClose").addEventListener("click", closeDialog);
  $("#pdlg").addEventListener("click", e => { if (e.target === e.currentTarget) closeDialog(); });
  $("#pdlg").addEventListener("close", () => { state.openId = null; });
  $("#langBtn").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar"; store.set("mae.lang", state.lang); applyLang();
  });
  $("#sortSel").addEventListener("change", e => { state.sort = e.target.value; renderGrid(); });
  $("#searchForm").addEventListener("submit", e => { e.preventDefault(); $("#products").scrollIntoView(); });
  $("#searchInput").addEventListener("input", e => { state.q = e.target.value; renderGrid(); });
  $("#resetBtn").addEventListener("click", () => {
    state.cat = "all"; state.q = ""; $("#searchInput").value = ""; renderFilters(); renderGrid();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && $("#drawer").classList.contains("open")) closeCart();
  });

  /* ---------- تشغيل ---------- */
  $("#year").textContent = new Date().getFullYear();
  $("#waLink").href = `https://wa.me/${C.whatsapp}`;
  if (/^01[0125]\d{8}$/.test(C.extraPhone || "")) {
    const ph = $("#phoneLink");
    ph.href = `tel:+20${C.extraPhone.slice(1)}`;
    ph.textContent = C.extraPhone;
    ph.hidden = false;
  }
  applyLang();
  runCharge();
})();
