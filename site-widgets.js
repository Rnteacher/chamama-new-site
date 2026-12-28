/* Chamama - site-wide floating widgets: WhatsApp button + accessibility toolbar.
   Loaded on every page, right before </body>. Self-contained (no deps). */
(function () {
  "use strict";

  /* ── 1) Prominent WhatsApp floating button ── */
  var WA_URL = "https://wa.me/message/3FOXCDGYKDMPE1";
  var waLink = document.createElement("a");
  waLink.href = WA_URL;
  waLink.target = "_blank";
  waLink.rel = "noopener noreferrer";
  waLink.className = "cw-whatsapp";
  waLink.title = "דברו איתנו בוואטסאפ";
  waLink.setAttribute("aria-label", "דברו איתנו בוואטסאפ");
  waLink.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>';
  document.body.appendChild(waLink);

  /* ── 2) Accessibility toolbar ── */
  var STORAGE_KEY = "chamama-a11y-v1";
  var ZOOM_STEPS = [100, 110, 120, 130]; // %

  function defaultState() {
    return { zoomStep: 0, contrast: false, grayscale: false, underline: false, readable: false, stopAnim: false };
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
    } catch (e) {
      return defaultState();
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  var state = loadState();
  var html = document.documentElement;

  function applyState() {
    html.style.zoom = state.zoomStep > 0 ? ZOOM_STEPS[state.zoomStep] + "%" : "";
    html.classList.toggle("cw-a11y-contrast", state.contrast);
    html.classList.toggle("cw-a11y-grayscale", state.grayscale);
    html.classList.toggle("cw-a11y-underline", state.underline);
    html.classList.toggle("cw-a11y-readable", state.readable);
    html.classList.toggle("cw-a11y-stop-anim", state.stopAnim);
  }
  applyState();

  var a11yBtn = document.createElement("button");
  a11yBtn.type = "button";
  a11yBtn.className = "cw-a11y-btn";
  a11yBtn.setAttribute("aria-label", "פתיחת כלי נגישות");
  a11yBtn.setAttribute("aria-expanded", "false");
  a11yBtn.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="10.3"></circle>' +
    '<circle cx="12" cy="7.3" r="1.4" fill="#fff" stroke="none"></circle>' +
    '<path d="M7.2 10.4c1.5.8 3 1.2 4.8 1.2s3.3-.4 4.8-1.2"></path>' +
    '<path d="M12 11.6v3.1"></path>' +
    '<path d="M9.4 18.2L12 14.7l2.6 3.5"></path>' +
    '<path d="M9.7 14.4l-1.5-2.7"></path>' +
    '<path d="M14.3 14.4l1.5-2.7"></path>' +
    "</svg>";

  var panel = document.createElement("div");
  panel.className = "cw-a11y-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "כלי נגישות");
  panel.hidden = true;

  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "cw-a11y-panel__close";
  closeBtn.setAttribute("aria-label", "סגירה");
  closeBtn.textContent = "\u00D7";
  panel.appendChild(closeBtn);

  var heading = document.createElement("h2");
  heading.textContent = "נגישות";
  panel.appendChild(heading);

  function makeRow(labelText) {
    var r = document.createElement("div");
    r.className = "cw-a11y-row";
    var span = document.createElement("span");
    span.textContent = labelText;
    r.appendChild(span);
    return r;
  }

  function makeToggleBtn(key) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = "הפעלה/כיבוי";
    b.setAttribute("aria-pressed", state[key] ? "true" : "false");
    b.addEventListener("click", function () {
      state[key] = !state[key];
      b.setAttribute("aria-pressed", state[key] ? "true" : "false");
      applyState();
      saveState();
    });
    toggleButtons.push(b);
    return b;
  }

  var toggleButtons = [];

  // Font size row
  var fontRow = makeRow("גודל טקסט");
  fontRow.classList.add("cw-a11y-fontrow");
  var fontWrap = document.createElement("div");
  var decBtn = document.createElement("button");
  decBtn.type = "button"; decBtn.textContent = "א-";
  decBtn.setAttribute("aria-label", "הקטנת טקסט");
  var resetFontBtn = document.createElement("button");
  resetFontBtn.type = "button"; resetFontBtn.textContent = "איפוס";
  var incBtn = document.createElement("button");
  incBtn.type = "button"; incBtn.textContent = "א+";
  incBtn.setAttribute("aria-label", "הגדלת טקסט");
  decBtn.addEventListener("click", function () {
    state.zoomStep = Math.max(0, state.zoomStep - 1);
    applyState(); saveState();
  });
  incBtn.addEventListener("click", function () {
    state.zoomStep = Math.min(ZOOM_STEPS.length - 1, state.zoomStep + 1);
    applyState(); saveState();
  });
  resetFontBtn.addEventListener("click", function () {
    state.zoomStep = 0;
    applyState(); saveState();
  });
  fontWrap.appendChild(decBtn);
  fontWrap.appendChild(resetFontBtn);
  fontWrap.appendChild(incBtn);
  fontRow.appendChild(fontWrap);
  panel.appendChild(fontRow);

  var toggles = [
    ["ניגודיות גבוהה", "contrast"],
    ["גווני אפור", "grayscale"],
    ["הדגשת קישורים", "underline"],
    ["גופן קריא", "readable"],
    ["עצירת אנימציות", "stopAnim"]
  ];
  toggles.forEach(function (t) {
    var r = makeRow(t[0]);
    r.appendChild(makeToggleBtn(t[1]));
    panel.appendChild(r);
  });

  var resetAll = document.createElement("button");
  resetAll.type = "button";
  resetAll.className = "cw-a11y-reset";
  resetAll.textContent = "איפוס כל ההגדרות";
  resetAll.addEventListener("click", function () {
    state = defaultState();
    applyState();
    saveState();
    toggleButtons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
  });
  panel.appendChild(resetAll);

  var contact = document.createElement("p");
  contact.className = "cw-a11y-contact";
  contact.innerHTML =
    'נתקלתם בבעיית נגישות באתר? נשמח לעזור - ' +
    '<a href="tel:097884549">09-7884549</a> או ' +
    '<a href="mailto:info@chamama.org">info@chamama.org</a>';
  panel.appendChild(contact);

  document.body.appendChild(a11yBtn);
  document.body.appendChild(panel);

  function openPanel() {
    panel.hidden = false;
    a11yBtn.setAttribute("aria-expanded", "true");
  }
  function closePanel() {
    panel.hidden = true;
    a11yBtn.setAttribute("aria-expanded", "false");
  }
  a11yBtn.addEventListener("click", function () {
    if (panel.hidden) openPanel(); else closePanel();
  });
  closeBtn.addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) closePanel();
  });
  document.addEventListener("click", function (e) {
    if (!panel.hidden && !panel.contains(e.target) && e.target !== a11yBtn && !a11yBtn.contains(e.target)) {
      closePanel();
    }
  });
})();
