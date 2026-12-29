/* Novelty Ola – public website
 * Shows the built-in content (defaults.js) immediately, then loads the
 * latest content from Supabase and redraws. Enquiries are saved to
 * Supabase and also sent to the Google Sheet script if one is set.
 */
(function () {
  "use strict";

  const CFG = window.NOVELTY_CONFIG || {};
  const D = window.NOVELTY_DEFAULTS;
  const ICONS = window.NOVELTY_ICONS || {};
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const digits = (t) => String(t || "").replace(/\D/g, "");
  const fmtPhone = (t) => { const d = digits(t).slice(-10); return d.length === 10 ? d.slice(0, 5) + " " + d.slice(5) : t; };
  const telHref = (t) => { const d = digits(t); return "tel:+" + (d.length === 10 ? "91" + d : d); };

  let sb = null;
  if (CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && window.supabase) {
    try { sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, { auth: { persistSession: false } }); } catch (e) { console.warn(e); }
  }

  /* ---------- content state ---------- */
  const C = JSON.parse(JSON.stringify(D));
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), C.settings);

  /* ---------- render ---------- */
  function renderText() {
    document.querySelectorAll("[data-t]").forEach((el) => {
      const v = get(el.dataset.t);
      if (v != null && v !== "") el.textContent = v;
    });
    const seo = C.settings.seo || {};
    if (seo.title) document.title = seo.title;
    if (seo.description) { const m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute("content", seo.description); }
    const h = C.settings.hero;
    $("trust").innerHTML = (h.trust || []).filter(Boolean).map((t) => `<li>${esc(t)}</li>`).join("");
    $("trust").hidden = !(h.trust || []).filter(Boolean).length;
  }

  function renderContact() {
    const b = C.settings.business;
    $("addr").textContent = b.address || "";
    const waD = digits(b.whatsapp).slice(-10), phD = digits(b.phone || b.phone_display).slice(-10);
    $("tel").innerHTML = (b.phone_display ? `<a href="${telHref(b.phone || b.phone_display)}">${esc(b.phone_display)}</a>` : "") +
      (waD && waD !== phD ? `<br>WhatsApp: <a href="https://wa.me/${esc(digits(b.whatsapp))}" target="_blank" rel="noopener">${esc(fmtPhone(waD))}</a>` : "");
    $("ftel").textContent = b.phone_display || "";
    $("onums").innerHTML = String(b.outlet_numbers || "").split("\n").filter(Boolean).map((line) => {
      const m = line.match(/^(.*?:\s*)?([\d\s+]{10,})\s*$/);
      return m ? `${esc(m[1] || "")}<a href="${telHref(m[2])}">${esc(m[2].trim())}</a>` : esc(line);
    }).join("<br>");
    $("onums").parentElement.hidden = !b.outlet_numbers;
  }

  const slugOf = (n) => String(n || "").toLowerCase().replace(/\+/g, "-plus").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const modelArt = (m) => m.image_url
    ? `<img src="${esc(m.image_url)}" data-fb="${esc(m.fallback_url || "")}" alt="Ola ${esc(m.name)}" loading="lazy">`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">${ICONS.testride}</svg>`;

  let mfilter = "all";
  function renderModels() {
    const list = C.models.filter((m) => mfilter === "all" || m.type === mfilter);
    $("mgrid").innerHTML = list.map((m) => `
      <article class="mc">
        <a class="pic" href="#/model/${slugOf(m.name)}" aria-label="Ola ${esc(m.name)} details">${modelArt(m)}<span class="pic-cta">View variants &amp; specs →</span></a>
        <div class="bd">
          <h3><a class="mlink" href="#/model/${slugOf(m.name)}">Ola <b>${esc(m.name)}</b></a>${m.is_gen3 ? "<em>3<sup>rd</sup> Gen</em>" : ""}</h3>
          <p class="tag">${esc(m.tagline)}</p>
          <div class="pr">
            ${m.price ? `<p class="k">Starting at</p>
            ${m.emi ? `<p class="amt">₹${esc(m.emi)}<small>/month</small></p><p class="or">OR <b>₹${esc(m.price)}</b></p>` : `<p class="amt">₹${esc(m.price)}</p><p class="or">Ex-showroom</p>`}`
            : `<p class="k">Price</p><p class="amt">On request</p><p class="or">Ask us for today's price</p>`}
          </div>
          <div class="acts">
            <button class="btn btn-ola" type="button" data-book="${esc(m.name)}">Book Now</button>
            <button class="tr" type="button" data-tr="${esc(m.name)}">Book a test ride →</button>
          </div>
        </div>
      </article>`).join("") || `<p class="fine">No models in this category right now.</p>`;
    $("statModels").textContent = C.models.length;
    const opts = C.models.map((m) => `<option>${esc(m.name)}</option>`).join("");
    const keepModel = $("model").value;
    $("model").innerHTML = '<option value="">Select model</option>' + opts + "<option>Not sure yet</option>";
    if (keepModel && [...$("model").options].some((o) => o.value === keepModel)) $("model").value = keepModel;
  }

  function renderOutlets() {
    const cities = C.outlets.map((o) => o.city);
    const ul = () => `<ul>${cities.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;
    $("ribbon").innerHTML = ul() + ul().replace("<ul>", '<ul aria-hidden="true">');
    const hours = C.settings.business.hours || "";
    $("ogrid").innerHTML = C.outlets.map((o) => {
      const map = o.map_url || (o.address ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Novelty Ola, " + o.address) : "");
      return `
      <article class="oc${o.is_flagship ? " flag" : ""}">
        <p class="opin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>${o.is_flagship ? "Flagship showroom" : "Novelty Ola outlet"}</p>
        <h3>${esc(o.city)}</h3>
        ${o.area && !o.address ? `<p class="oarea">${esc(o.area)}</p>` : ""}
        ${o.address ? `<p class="oaddr">${esc(o.address)}</p>` : `<p class="oaddr muted">Call us for the exact outlet address.</p>`}
        ${hours ? `<p class="ohrs">Open ${esc(hours)}</p>` : ""}
        <div class="oacts">
          ${o.phone ? `<a class="otel" href="${telHref(o.phone)}">Call ${esc(fmtPhone(o.phone))}</a>` : ""}
          ${map ? `<a class="omap" href="${esc(map)}" target="_blank" rel="noopener">Get directions ↗</a>` : ""}
        </div>
        <button type="button" data-o="${esc(o.city)}">Enquire here →</button>
      </article>`;
    }).join("");
    $("fout").innerHTML = C.outlets.slice(0, 6).map((o) => `<li>${esc(o.city)}</li>`).join("") + '<li><a href="#/locations">All locations →</a></li>';
    const uniq = [...new Set(cities)];
    const keep = $("outlet").value;
    $("outlet").innerHTML = '<option value="">Select outlet</option>' + uniq.map((c) => `<option>${esc(c)}</option>`).join("");
    if (keep && uniq.includes(keep)) $("outlet").value = keep;
  }

  function renderServices() {
    $("svc").innerHTML = C.services.map((s) => `
      <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${ICONS[s.icon] || ICONS.service}</svg>
      <h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></div>`).join("");
  }

  function renderFaqs() {
    $("qa").innerHTML = C.faqs.map((f) => `<details><summary>${esc(f.question)}<span>+</span></summary><p>${esc(f.answer)}</p></details>`).join("");
    $("faq").hidden = !C.faqs.length;
  }

  /* hero photo switcher */
  let heroList = [], heroIdx = 0, heroTimer = null;
  function renderHero() {
    heroList = C.models.filter((m) => m.show_in_hero && m.image_url);
    if (!heroList.length) heroList = C.models.filter((m) => m.image_url).slice(0, 1);
    heroIdx = 0;
    const first = heroList[0];
    $("heroArt").innerHTML = first ? `<img class="photo" id="heroImg" src="${esc(first.image_url)}" data-fb="${esc(first.fallback_url || "")}" alt="Ola ${esc(first.name)}" fetchpriority="high">` : "";
    $("thumbs").innerHTML = heroList.length > 1 ? heroList.map((m, i) => `<button type="button" data-h="${i}" aria-pressed="${i === 0}" aria-label="Show Ola ${esc(m.name)}">${esc(m.name)}</button>`).join("") : "";
    setNowShow(first);
    heroAuto();
  }
  function setNowShow(m) {
    $("nowshow").innerHTML = m ? `<b>Ola ${esc(m.name)}</b><span>${m.price ? `Starting at <strong>₹${esc(m.price)}</strong>` : "Price on request"}${m.emi ? ` <em>or ₹${esc(m.emi)}/month</em>` : ""}</span><a class="nlink" href="#/model/${slugOf(m.name)}">View variants &amp; specs →</a>` : "";
    if ($("heroName")) $("heroName").textContent = m ? m.name : "";
  }
  function heroShow(i) {
    const m = heroList[i], img = $("heroImg");
    if (!m || !img) return;
    heroIdx = i;
    img.classList.add("out");
    setTimeout(() => { img.dataset.fb = m.fallback_url || ""; img.src = m.image_url; img.alt = "Ola " + m.name; img.classList.remove("out"); }, 320);
    $("thumbs").querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    setNowShow(m);
  }
  function heroAuto() {
    clearInterval(heroTimer);
    if (heroList.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      heroTimer = setInterval(() => heroShow((heroIdx + 1) % heroList.length), 4000);
  }

  function renderPopupText() {
    const h = C.settings.hero;
    if ($("enqForm")) {
      $("enqTitle").textContent = h.popup_title || "Get the best offer on your new Ola";
      if ($("enqSub")) $("enqSub").textContent = h.popup_sub || "";
      const keepM = $("eModel").value, keepO = $("eOutlet").value;
      $("eModel").innerHTML = '<option value="">Product interested in</option>' + C.models.map((m) => `<option>Ola ${esc(m.name)}</option>`).join("") + "<option>Not sure yet</option>";
      $("eOutlet").innerHTML = '<option value="">Nearest outlet</option>' + [...new Set(C.outlets.map((o) => o.city))].map((c) => `<option>${esc(c)}</option>`).join("");
      if (keepM) $("eModel").value = keepM;
      if (keepO) $("eOutlet").value = keepO;
    }
  }

  function renderAll() {
    renderText(); renderContact(); renderModels(); renderOutlets(); renderServices(); renderFaqs(); renderHero(); renderPopupText(); startCountdown();
  }

  /* ---------- countdown ---------- */
  let cdTimer = null;
  function startCountdown() {
    clearTimeout(cdTimer);
    const h = C.settings.hero, cd = $("cd");
    const target = Date.parse(h.countdown_target || "");
    if (!h.countdown_on || isNaN(target)) { cd.hidden = true; return; }
    cd.hidden = false;
    const pad = (n) => String(n).padStart(2, "0");
    const boxes = cd.querySelectorAll("div");
    (function tick() {
      let d = target - Date.now();
      if (d <= 0) { $("cdLabel").textContent = h.countdown_done || ""; boxes.forEach((x) => (x.hidden = true)); if (!h.countdown_done) cd.hidden = true; return; }
      boxes.forEach((x) => (x.hidden = false));
      $("cdLabel").textContent = h.countdown_label || "";
      $("cdD").textContent = pad(Math.floor(d / 864e5)); d %= 864e5;
      $("cdH").textContent = pad(Math.floor(d / 36e5)); d %= 36e5;
      $("cdM").textContent = pad(Math.floor(d / 6e4)); d %= 6e4;
      $("cdS").textContent = pad(Math.floor(d / 1e3));
      cdTimer = setTimeout(tick, 1000);
    })();
  }

  /* ---------- load from Supabase ---------- */
  async function loadRemote() {
    if (!sb) return false;
    try {
      const q = (t) => sb.from(t).select("*").eq("is_active", true).order("sort_order", { ascending: true });
      const [st, md, ou, fq, sv] = await Promise.all([sb.from("settings").select("key,value"), q("models"), q("outlets"), q("faqs"), q("services")]);
      if (st.error || md.error || ou.error || fq.error || sv.error) throw (st.error || md.error || ou.error || fq.error || sv.error);
      (st.data || []).forEach((r) => { if (r && r.key && r.value && typeof r.value === "object") C.settings[r.key] = Object.assign({}, D.settings[r.key] || {}, r.value); });
      C.models = md.data; C.outlets = ou.data; C.faqs = fq.data; C.services = sv.data;
      return true;
    } catch (e) {
      console.warn("Using built-in content:", e && e.message ? e.message : e);
      return false;
    }
  }

  /* ---------- enquiries ---------- */
  async function sendEnquiry(form, source) {
    const fd = new FormData(form);
    if (fd.get("bot-field")) return true;
    const row = {
      source,
      name: String(fd.get("name") || "").trim().slice(0, 100),
      phone: digits(fd.get("phone")).slice(-10),
      pincode: digits(fd.get("pincode")).slice(0, 6),
      product: String(fd.get("product") || fd.get("model") || ""),
      interest: String(fd.get("interest") || ""),
      outlet: String(fd.get("outlet") || ""),
      preferred_date: String(fd.get("date") || ""),
      message: String(fd.get("message") || "").slice(0, 1000),
      page: location.href.slice(0, 300)
    };
    const jobs = [];
    if (sb) jobs.push(sb.from("enquiries").insert(row).then((r) => { if (r.error) throw r.error; }));
    const gs = (C.settings.integrations || {}).google_script_url;
    if (gs) {
      const data = new URLSearchParams(fd); data.set("page", row.page);
      jobs.push(fetch(gs, { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data.toString() }));
    }
    if (!jobs.length) throw new Error("No enquiry destination set");
    const results = await Promise.allSettled(jobs);
    if (!results.some((r) => r.status === "fulfilled")) throw results[0].reason;
    return true;
  }
  const waLink = (text) => "https://wa.me/" + digits(C.settings.business.whatsapp) + "?text=" + encodeURIComponent(text);

  /* if an Ola image link stops working, show our own saved photo instead */
  document.addEventListener("error", (e) => {
    const i = e.target;
    if (i && i.tagName === "IMG" && i.dataset.fb && !i.src.endsWith(i.dataset.fb)) i.src = i.dataset.fb;
  }, true);

  /* ---------- static wiring (runs once) ---------- */
  function wire() {
    $("mtabs").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-f]"); if (!b) return;
      mfilter = b.dataset.f;
      $("mtabs").querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", x === b));
      renderModels();
    });
    $("mgrid").addEventListener("click", (e) => {
      const bk = e.target.closest("[data-book]"); if (bk) { openEnquiry(bk.dataset.book); return; }
      const tr = e.target.closest("[data-tr]"); if (tr) enquire({ interest: "Book a test ride", model: tr.dataset.tr });
    });
    $("ogrid").addEventListener("click", (e) => { const b = e.target.closest("button[data-o]"); if (b) enquire({ outlet: b.dataset.o }); });
    $("thumbs").addEventListener("click", (e) => { const b = e.target.closest("button[data-h]"); if (b) { heroShow(+b.dataset.h); heroAuto(); } });
    $("nyOffer").addEventListener("click", () => openEnquiry());
    $("heroArt").addEventListener("click", () => { const m = heroList[heroIdx]; if (m) location.hash = "#/model/" + slugOf(m.name); });
    document.querySelectorAll("a[data-interest]").forEach((a) => a.addEventListener("click", () => { $("interest").value = a.dataset.interest; }));

    $("burger").addEventListener("click", () => { const open = $("mnav").hidden; $("mnav").hidden = !open; $("burger").setAttribute("aria-expanded", open); });
    $("mnav").addEventListener("click", (e) => { if (e.target.tagName === "A") { $("mnav").hidden = true; $("burger").setAttribute("aria-expanded", "false"); } });

    /* savings */
    const inr = (n) => "₹" + Math.max(0, Math.round(n)).toLocaleString("en-IN");
    function calc() {
      const km = +$("km").value, p = +$("petrol").value, mi = +$("mileage").value, u = +$("unit").value;
      $("kmOut").textContent = km + " km"; $("petrolOut").textContent = "₹" + p + " / litre";
      $("mileageOut").textContent = mi + " km/l"; $("unitOut").textContent = "₹" + u + " / unit";
      const month = km * 30, pet = (month / mi) * p, ev = month * 0.035 * u, save = pet - ev;
      $("save").textContent = inr(save); $("year").textContent = inr(save * 12); $("five").textContent = inr(save * 60);
      $("petAmt").textContent = inr(pet); $("evAmt").textContent = inr(ev);
    }
    ["km", "petrol", "mileage", "unit"].forEach((id) => $(id).addEventListener("input", calc)); calc();

    $("yr").textContent = new Date().getFullYear();
    try { $("date").min = new Date().toISOString().slice(0, 10); } catch (e) {}

    /* contact form */
    $("form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.target, name = $("name").value.trim(), phone = digits($("phone").value);
      $("nameErr").textContent = name ? "" : "Enter your name.";
      $("phoneErr").textContent = /^[6-9]\d{9}$/.test(phone) ? "" : "Enter a 10-digit mobile number starting with 6–9.";
      $("outletErr").textContent = $("outlet").value ? "" : "Choose your nearest outlet.";
      $("interestErr").textContent = $("interest").value ? "" : "Choose what you're interested in.";
      $("modelErr").textContent = $("model").value ? "" : "Choose a model.";
      $("dateErr").textContent = $("date").value ? "" : "Choose a preferred date.";
      $("msgErr").textContent = $("msg").value.trim() ? "" : "Write a short message.";
      const firstErr = ["name", "phone", "outlet", "interest", "model", "date", "msg"].find((id) => $(id + "Err").textContent);
      if (firstErr) { $(firstErr).focus(); return; }
      const btn = $("cSend"), ok = $("ok"); btn.disabled = true; btn.textContent = "Sending…";
      const text = `Enquiry – Novelty Ola\nName: ${name}\nMobile: ${phone}\nOutlet: ${$("outlet").value}\nInterest: ${$("interest").value}\nModel: ${$("model").value}\nDate: ${$("date").value || "Any"}\n${$("msg").value.trim()}`;
      try {
        await sendEnquiry(form, "Contact form");
        try { sessionStorage.setItem("nolaDone", "1"); } catch (er2) {}
        clearTimeout(reopenTimer);
        ok.innerHTML = `Thank you, ${esc(name)}. We've received your enquiry and the Novelty Ola team at ${esc($("outlet").value)} will call you shortly.`;
        form.reset(); renderModels(); renderOutlets();
      } catch (err) {
        ok.innerHTML = `We couldn't send your enquiry just now. Please <a href="${waLink(text)}" target="_blank" rel="noopener">send it on WhatsApp</a> or call ${esc(C.settings.business.phone_display)}.`;
      }
      ok.hidden = false; btn.disabled = false; btn.textContent = "Send enquiry";
    });
  }

  function enquire({ outlet, interest, model }) {
    if (outlet) $("outlet").value = outlet;
    if (interest) $("interest").value = interest;
    if (model) $("model").value = model;
    $("contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("name").focus({ preventScroll: true }), 500);
  }

  /* ---------- popup ---------- */
  const modal = $("enq"), body = $("enqBody"), formHTML = body.innerHTML;
  let lastFocus = null;
  function bindPopupForm() { $("enqForm").addEventListener("submit", sendPopup); renderPopupText(); }
  function openEnquiry(model) {
    if (typeof model !== "string") model = "";
    if (!$("enqForm")) { body.innerHTML = formHTML; bindPopupForm(); }
    const h = C.settings.hero;
    $("enqTitle").textContent = model ? `Book your Ola ${model}` : (h.popup_title || "Get the best offer on your new Ola");
    if (model) $("eModel").value = "Ola " + model;
    if (!modal.hidden) return;
    lastFocus = document.activeElement; modal.hidden = false; document.body.classList.add("lock");
    try { sessionStorage.setItem("nolaPopup", "1"); } catch (e) {}
    setTimeout(() => { const f = $("eName"); (f || $("enqClose")).focus(); }, 60);
  }
  function closeEnquiry() {
    modal.hidden = true; document.body.classList.remove("lock");
    if (!$("enqForm")) { body.innerHTML = formHTML; bindPopupForm(); }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    scheduleReopen();
  }

  /* Re-open the popup every few minutes until the visitor sends an enquiry */
  let reopenTimer = null;
  const hasSubmitted = () => { try { return sessionStorage.getItem("nolaDone") === "1"; } catch (e) { return false; } };
  function scheduleReopen() {
    clearTimeout(reopenTimer);
    const h = C.settings.hero;
    const mins = Number(h.popup_repeat_minutes);
    if (h.popup_auto_open === false || !(mins > 0) || hasSubmitted()) return;
    reopenTimer = setTimeout(() => {
      const busy = document.activeElement && document.activeElement.closest("#form, #enq");
      if (modal.hidden && !busy && !hasSubmitted()) openEnquiry(); else scheduleReopen();
    }, mins * 60 * 1000);
  }
  async function sendPopup(e) {
    e.preventDefault();
    const name = $("eName").value.trim(), phone = digits($("ePhone").value), pin = digits($("ePin").value), model = $("eModel").value, outlet = $("eOutlet").value;
    let err = "";
    if (!name) err = "Enter your name.";
    else if (!/^[6-9]\d{9}$/.test(phone)) err = "Enter a 10-digit mobile number starting with 6–9.";
    else if (!/^[1-9]\d{5}$/.test(pin)) err = "Enter your 6-digit pincode.";
    else if (!model) err = "Choose the product you're interested in.";
    else if (!outlet) err = "Choose your nearest outlet.";
    $("eErr").textContent = err; if (err) return;
    const wa = waLink(`Enquiry – Novelty Ola website\nName: ${name}\nMobile: ${phone}\nPincode: ${pin}\nInterested in: ${model}\nNearest outlet: ${outlet}`);
    const btn = e.target.querySelector(".go"); btn.disabled = true; btn.textContent = "Sending…";
    try {
      await sendEnquiry(e.target, "Popup");
      try { sessionStorage.setItem("nolaDone", "1"); } catch (er2) {}
      clearTimeout(reopenTimer);
      body.innerHTML = `<div class="done"><div class="tick">✓</div><h2 id="enqTitle">Thank you, ${esc(name)}</h2><p class="sub">We've received your enquiry. The Novelty Ola team will call you shortly on ${esc(phone)}.</p><a class="btn btn-ghost go" href="${wa}" target="_blank" rel="noopener">Chat with us on WhatsApp</a></div>`;
    } catch (er) {
      btn.disabled = false; btn.textContent = "I am Interested";
      $("eErr").innerHTML = `Couldn't send right now. <a href="${wa}" target="_blank" rel="noopener">Send on WhatsApp</a> or call ${esc(C.settings.business.phone_display)}.`;
    }
  }
  bindPopupForm();
  window.openEnquiry = openEnquiry;
  $("helpBtn").addEventListener("click", () => openEnquiry());
  $("enqClose").addEventListener("click", closeEnquiry);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeEnquiry(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeEnquiry(); });

  /* ---------- confetti + fireworks ---------- */
  function fireworks() {
    /* slow rising electric sparks behind the home section */
    const cv = $("fw"), ctx = cv.getContext("2d"), hero = cv.parentElement;
    const COLORS = ["#FFFFFF", "#FFE2B8", "#FFC14D", "#FF7A3D", "#FF4F8B", "#8FF5FF"];
    let W = 0, H = 0, sparks = [], running = true;
    const mk = (y) => ({ x: Math.random() * W, y, r: 0.8 + Math.random() * 2.2, vy: 0.25 + Math.random() * 0.7, sway: Math.random() * 6.28, a: 0.25 + Math.random() * 0.6, c: COLORS[(Math.random() * COLORS.length) | 0] });
    function size() {
      const dpr = Math.min(2, window.devicePixelRatio || 1); W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sparks = Array.from({ length: Math.min(90, Math.round((W * H) / 14000)) }, () => mk(Math.random() * H));
    }
    function draw(move) {
      ctx.clearRect(0, 0, W, H);
      for (const p of sparks) {
        if (move) { p.y -= p.vy; p.sway += 0.02; p.x += Math.sin(p.sway) * 0.3; if (p.y < -10) Object.assign(p, mk(H + 10)); }
        const fade = Math.min(1, p.y / (H * 0.35));
        ctx.globalAlpha = p.a * Math.max(0, fade); ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    }
    function frame() { if (!running) return; draw(true); requestAnimationFrame(frame); }
    size(); addEventListener("resize", size);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(false); return; }
    new IntersectionObserver((es) => { const vis = es[0].isIntersecting; if (vis && !running) { running = true; requestAnimationFrame(frame); } else if (!vis) running = false; }).observe(hero);
    document.addEventListener("visibilitychange", () => { if (document.hidden) running = false; else if (!running) { running = true; requestAnimationFrame(frame); } });
    requestAnimationFrame(frame);
  }

  /* ---------- hero showcase tilt (mouse only) ---------- */
  (function tilt() {
    const st = $("heroStage");
    if (!st || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;
    st.addEventListener("pointermove", (e) => {
      const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      st.style.setProperty("--ry", (x * 10).toFixed(2) + "deg"); st.style.setProperty("--rx", (-y * 8).toFixed(2) + "deg");
    });
    st.addEventListener("pointerleave", () => { st.style.setProperty("--ry", "0deg"); st.style.setProperty("--rx", "0deg"); });
  })();

  /* ---------- pages (Home, Models, Services, Locations, FAQ, Contact, model details) ---------- */
  const PAGES = {
    models:    { ids: ["models"], crumb: "Models", eyebrow: "The Ola lineup", title: "Ola scooters & motorcycles", sub: "Tap any model to see its variants, range, top speed and today's price at Novelty Ola." },
    services:  { ids: ["services", "savings"], crumb: "Services", eyebrow: "Under one roof", title: "Sales, service & everything in between", sub: "Test rides, finance, exchange, delivery and after-sales service, all handled by the Novelty Ola team." },
    locations: { ids: ["outlets"], crumb: "Locations", eyebrow: "Across Punjab", title: "", sub: "Find your nearest Novelty Ola outlet, call us or get directions." },
    faq:       { ids: ["faq"], crumb: "FAQ", eyebrow: "Good to know", title: "Your questions, answered", sub: "Charging, running costs, finance and more." },
    contact:   { ids: [], crumb: "Contact", eyebrow: "We're here to help", title: "Talk to Novelty Ola", sub: "Book a test ride, ask for today's price or schedule a service." }
  };
  const allSections = () => [...document.querySelectorAll("main > section, main > .ribbon")];
  const specFor = (m, v) => (C.specs || {})[modelKey(m.name) + "|" + (v.kwh || "")] || {};
  const rupees = (n) => "₹" + Number(n).toLocaleString("en-IN");
  let lastView = "";
  function showOnly(ids) { allSections().forEach((el) => { el.hidden = !ids.includes(el.id); }); }
  function route(soft) {
    const h = location.hash || "";
    const m = h.match(/^#\/([\w-]*)(?:\/([\w-]+))?/);
    if (!m) {
      if (h && h !== "#top" && lastView && lastView !== "home") {     // plain anchor such as #contact
        const t = document.querySelector(h);
        if (t && !t.hidden) return;
      }
      if (!soft || lastView !== "home") setView("home");
      if (h && h !== "#top") { const t = document.querySelector(h); if (t) t.scrollIntoView(); }
      return;
    }
    const page = m[1] || "home";
    if (page === "model") { if (!renderModelPage(m[2])) { location.hash = "#/models"; return; } setView("model:" + m[2], soft); return; }
    if (!PAGES[page]) { setView("home"); return; }
    setView(page, soft);
  }
  function setView(v, soft) {
    const page = v.split(":")[0];
    document.body.dataset.view = page;
    if (page === "home") {
      allSections().forEach((el) => { el.hidden = el.id === "pageHead" || el.id === "modelPage"; });
    } else if (page === "model") {
      showOnly(["modelPage", "contact"]);
    } else {
      const P = PAGES[page];
      showOnly(["pageHead", ...P.ids, "contact"]);
      $("phCrumb").textContent = P.crumb; $("phEyebrow").textContent = P.eyebrow; $("phSub").textContent = P.sub;
      $("phTitle").textContent = P.title || `${C.settings.business.outlets_count || 17} outlets in ${C.settings.business.cities_count || 11} cities`;
    }
    document.querySelectorAll("[data-nav]").forEach((a) => a.toggleAttribute("aria-current", a.dataset.nav === (page === "model" ? "models" : page)));
    if (!soft && v !== lastView) window.scrollTo(0, 0);
    lastView = v;
  }
  const FICON = {
    motor: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3"/></svg>',
    brake: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4a8 8 0 0 1 7 4"/></svg>',
    display: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    modes: '<svg viewBox="0 0 24 24"><path d="M4 15a8 8 0 0 1 16 0"/><path d="M12 15l4-5"/><circle cx="12" cy="15" r="1.5"/></svg>',
    key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/></svg>',
    boot: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    battery: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10v4M11 9l-2 3h4l-2 3"/></svg>',
    app: '<svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
    colours: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-2 0-3 4 0 5-2a9 9 0 0 0-7-11z"/><circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="7" r="1.2"/><circle cx="16" cy="10" r="1.2"/></svg>',
    cruise: '<svg viewBox="0 0 24 24"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>',
    gps: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    ota: '<svg viewBox="0 0 24 24"><path d="M7 18a5 5 0 0 1-.5-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-1 9"/><path d="M12 12v8M9 17l3 3 3-3"/></svg>',
    park: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/></svg>',
    charge: '<svg viewBox="0 0 24 24"><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/></svg>'
  };
  function countUp() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("#mpStats b[data-count]").forEach((el) => {
      const raw = el.dataset.count, n = parseFloat(raw), dec = (raw.split(".")[1] || "").length, plus = raw.endsWith("+") ? "+" : "";
      if (isNaN(n)) return;
      const t0 = performance.now(), dur = 1100;
      (function step(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = (n * e).toFixed(dec) + (k === 1 ? plus : ""); if (k < 1) requestAnimationFrame(step); })(t0);
    });
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-scroll]"); if (b) { const t = $(b.dataset.scroll); if (t) t.scrollIntoView({ behavior: "smooth" }); } });
  function renderModelPage(slug) {
    const m = C.models.find((x) => slugOf(x.name) === slug);
    if (!m) return false;
    const key = modelKey(m.name), vars = ((C.variants || {})[key] || []).slice().sort((a, b) => (a.price || 9e9) - (b.price || 9e9));
    $("mpCrumb").textContent = "Ola " + m.name;
    $("mpType").textContent = (m.type === "bike" ? "Electric motorcycle" : "Electric scooter") + (m.is_gen3 ? " · 3rd Gen" : "");
    $("mpName").innerHTML = `Ola <span>${esc(m.name)}</span>`;
    $("mpTag").textContent = m.tagline || "";
    $("mpImg").innerHTML = m.image_url ? `<img class="photo" src="${esc(m.image_url)}" data-fb="${esc(m.fallback_url || "")}" alt="Ola ${esc(m.name)}">` : "";
    $("mpPrice").innerHTML = m.price
      ? `<span class="k">Starting at</span><b>₹${esc(m.price)}</b><span class="k">ex-showroom${m.emi ? ` · or ₹${esc(m.emi)}/month` : ""}</span>`
      : `<span class="k">Price</span><b>On request</b>`;
    const bats = vars.filter((v) => v.kwh).map((v) => v.kwh + " kWh");
    $("mpBats").innerHTML = bats.length ? `<span class="k">Battery options</span>${bats.map((b) => `<span class="chip">⚡ ${esc(b)}</span>`).join("")}` : "";
    const A = (C.about || {})[key] || {};
    $("mpStats").innerHTML = (A.stats || []).map(([n, u, l]) => `<div><b data-count="${esc(n)}">${esc(n)}</b>${u ? `<small>${esc(u)}</small>` : ""}<span>${esc(l)}</span></div>`).join("");
    $("mpStats").hidden = !(A.stats || []).length;
    $("mpAboutTitle").textContent = `About the Ola ${m.name}`;
    $("mpIntro").textContent = A.intro || m.tagline || "";
    $("mpFeats").innerHTML = (A.features || []).map(([ic, t, d], i) => `<article class="ft" style="--i:${i}"><span class="fi" aria-hidden="true">${FICON[ic] || FICON.shield}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("");
    $("mpFeats").hidden = !(A.features || []).length;
    $("mpBarName").textContent = "Ola " + m.name;
    $("mpBarPrice").textContent = m.price ? "From ₹" + m.price : "Price on request";
    $("mpBarBook").onclick = () => openEnquiry(m.name);
    countUp();
    $("mpVarTitle").textContent = vars.length > 1 ? `${vars.length} variants of the Ola ${m.name}.` : `Ola ${m.name} variant.`;
    const ROWS = [["range", "Range (IDC)"], ["speed", "Top speed"], ["power", "Peak power"], ["accel", "0–40 km/h"], ["charge", "Charging 0–80%"]];
    $("mpVars").innerHTML = vars.length ? vars.map((v, i) => {
      const sp = specFor(m, v);
      const rows = ROWS.filter(([k]) => sp[k]).map(([k, l]) => `<div><dt>${l}</dt><dd>${esc(sp[k])}</dd></div>`).join("");
      return `<article class="vc${i === 0 ? " first" : ""}">
        <p class="vbat">${v.kwh ? `<span class="bolt" aria-hidden="true">⚡</span>${esc(String(v.kwh))} kWh battery` : esc(v.label || "Standard")}</p>
        <h3>Ola ${esc(m.name)} <span>${esc(v.label || "")}</span></h3>
        <p class="vprice">${v.price ? `${rupees(v.price)}<small>ex-showroom</small>` : `Price on request<small>Ask us for today's price</small>`}</p>
        ${rows ? `<dl class="vspec">${rows}</dl>` : `<p class="vnone">Ask our team for full specifications of this variant.</p>`}
        <button class="btn btn-ola" type="button" data-vbook="${esc(m.name)}">Book this variant</button>
      </article>`;
    }).join("") : `<p class="fine">Ask us about the variants and today's price of the Ola ${esc(m.name)}.</p>`;
    $("mpOthers").innerHTML = C.models.filter((x) => x !== m).map((x) => `
      <a class="mo" href="#/model/${slugOf(x.name)}"><span class="mo-pic">${x.image_url ? `<img src="${esc(x.image_url)}" data-fb="${esc(x.fallback_url || "")}" alt="" loading="lazy">` : ""}</span><span class="mo-t"><b>Ola ${esc(x.name)}</b><small>${x.price ? "From ₹" + esc(x.price) : "Price on request"}</small></span></a>`).join("");
    $("mpBook").onclick = () => openEnquiry(m.name);
    $("mpRide").onclick = () => enquire({ interest: "Book a test ride", model: m.name });
    return true;
  }
  addEventListener("hashchange", () => route());
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-vbook]"); if (b) openEnquiry(b.dataset.vbook);
  });

  /* ---------- live prices from the OLA Master Sheet (Price List, column E) ---------- */
  const modelKey = (n) => String(n || "").toLowerCase().replace(/^ola\s+/, "").replace(/\s*plus\b/g, "+").replace(/\s+/g, " ").trim();
  async function loadPrices() {
    const url = C.settings.integrations && C.settings.integrations.google_script_url;
    if (!url) return;
    try {
      const res = await fetch(url + (url.includes("?") ? "&" : "?") + "action=prices", { cache: "no-store" });
      const data = await res.json();
      const prices = (data && data.prices) || {};
      let changed = false;
      C.models.forEach((m) => {
        const v = Number(prices[modelKey(m.name)]);
        if (v > 0) { m.price = v.toLocaleString("en-IN"); changed = true; }
      });
      if (data && data.variants) {
        Object.keys(data.variants).forEach((k) => { if (Array.isArray(data.variants[k]) && data.variants[k].length) C.variants[k] = data.variants[k]; });
        changed = true;
      }
      if (changed) { renderModels(); renderHero(); route(true); }
    } catch (e) { /* keep the prices already on the page */ }
  }

  /* ---------- start ---------- */
  wire();
  renderAll();
  route();
  fireworks();
  let seen = false; try { seen = sessionStorage.getItem("nolaPopup") === "1"; } catch (e) {}
  const started = Date.now();
  loadRemote().then((ok) => {
    if (ok) renderAll();
    loadPrices();
    const h = C.settings.hero;
    if (h.popup_auto_open === false) return;
    if (seen) { scheduleReopen(); return; }
    const wait = Math.max(0, (Number(h.popup_delay_seconds) || 2.5) * 1000 - (Date.now() - started));
    setTimeout(() => {
      if (!(document.activeElement && document.activeElement.closest("#form"))) openEnquiry();
    }, wait);
  });
})();
