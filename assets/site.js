/* Сайт DBHealth: тема, меню, языки, блоки из config.js (скачивание, пожертвования, обратная связь).
   Без cookies. Посещения считает GoatCounter, если в config.js указан его код. В localStorage хранится только выбранная тема. */
(function () {
  "use strict";
  var C = window.DBH_CONFIG || {};
  var root = document.documentElement;
  var LANG = (root.lang || "ru").slice(0, 2) === "en" ? "en" : "ru";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var isUrl = function (u) { return typeof u === "string" && /^(https?:|mailto:)/i.test(u.trim()); };
  var tr = function (v) { return v && typeof v === "object" ? (v[LANG] || v.ru || v.en || "") : (v || ""); };
  root.classList.remove("no-js");

  var T = {
    ru: {
      light: "Светлая тема", dark: "Тёмная тема", mb: "МБ", locale: "ru-RU",
      noLink: "Ссылка на архив ещё не опубликована", notSet: "ссылка не настроена",
      cat: { bug: "Ошибка", idea: "Идея", question: "Вопрос", praise: "Похвала", license: "Запрос ключа (больше 5 экземпляров)" },
      needOrg: "Укажите организацию: ключ выписывается на неё.", needCount: "Укажите, сколько экземпляров СУБД нужно: число или «без ограничения».",
      needEmail: "Укажите почту: на неё придёт ключ.", licSent: "Спасибо! Запрос отправлен. Ключ придёт на указанную почту.",
      licNoMail: "Запрос ключа отправляется только на почту автора, а форма пока не подключена к сервису отправки. Сообщение никуда не ушло.",
      licEmailPh: "сюда придёт ключ", licTextPh: "Необязательно. Например, для каких серверов нужен ключ.", noComment: "(без комментария)",
      tooShort: "Опишите, пожалуйста, чуть подробнее, хотя бы парой предложений.",
      badEmail: "Похоже, в адресе почты опечатка. Поле необязательное, его можно оставить пустым.",
      org: "Организация", cnt: "Экземпляров", version: "Версия", noVersion: "не указана", replyTo: "Почта для ответа", category: "Категория", fromName: "Сайт DBHealth",
      ghOpened: "GitHub открыт в новой вкладке. Проверьте текст и нажмите «Submit new issue». Задача будет публичной.",
      mailOpened: "Открываем почтовую программу. Если ничего не произошло, напишите на ",
      notConnected: "Форма пока не подключена к сервису отправки (настраивается в <code>config.js</code>). Сообщение никуда не ушло.",
      tryGh: "Можно написать публично: ", sending: "Отправляем…",
      sent: "Спасибо! Сообщение отправлено. Мы читаем всё, но ответить можем не всегда.",
      failed: "Не получилось отправить", later: "Попробуйте позже.",
      offline: "Нет связи с сервисом отправки. Проверьте интернет или попробуйте позже.",
      ghNew: "новая задача", ghAll: "все задачи", btnGh: "Открыть задачу на GitHub", btnMail: "Открыть письмо",
      copy: "Копировать", copied: "Скопировано", copyFail: "Выделено, скопируйте", qr: "QR-код с адресом кошелька"
    },
    en: {
      light: "Light theme", dark: "Dark theme", mb: "MB", locale: "en-GB",
      noLink: "The download link has not been published yet", notSet: "link not set",
      cat: { bug: "Bug", idea: "Idea", question: "Question", praise: "Praise", license: "Key request (more than 5 instances)" },
      needOrg: "Enter your organization: the key is issued to it.", needCount: "Enter how many DBMS instances you need: a number or \u201cunlimited\u201d.",
      needEmail: "Enter your email: the key is sent to it.", licSent: "Thank you! Your request has been sent. The key will arrive at the email you gave.",
      licNoMail: "A key request goes only to the author's email, and the form is not connected to a delivery service yet. Nothing was sent.",
      licEmailPh: "the key is sent here", licTextPh: "Optional. For example, which servers the key is for.", noComment: "(no comment)",
      tooShort: "Please add a little more detail, a couple of sentences at least.",
      badEmail: "The email address looks mistyped. The field is optional, you can leave it empty.",
      org: "Organization", cnt: "Instances", version: "Version", noVersion: "not specified", replyTo: "Reply-to email", category: "Category", fromName: "DBHealth website",
      ghOpened: "GitHub opened in a new tab. Check the text and press “Submit new issue”. The issue will be public.",
      mailOpened: "Opening your mail app. If nothing happens, write to ",
      notConnected: "The form is not connected to a delivery service yet (set it in <code>config.js</code>). Nothing was sent.",
      tryGh: "You can post publicly instead: ", sending: "Sending…",
      sent: "Thank you! Your message has been sent. We read everything, but can't always reply.",
      failed: "Could not send", later: "Please try again later.",
      offline: "Can't reach the delivery service. Check your connection or try again later.",
      ghNew: "new issue", ghAll: "all issues", btnGh: "Open a GitHub issue", btnMail: "Open email",
      copy: "Copy", copied: "Copied", copyFail: "Selected, copy it", qr: "QR code with the wallet address"
    }
  }[LANG];

  var P = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var ICON = {
    ext: '<svg viewBox="0 0 24 24" ' + P + '><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    ok: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.7 2.7L16.2 9.5"/></svg>',
    bad: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2h.01"/></svg>',
    info: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/></svg>'
  };

  /* ---------- Тема: светлая по умолчанию, тёмная по переключателю ---------- */
  var KEY = "dbhealth.site.theme";
  function curTheme() { return root.getAttribute("data-theme") || "light"; }
  function label() { $$("[data-theme-toggle]").forEach(function (b) { var l = curTheme() === "dark" ? T.light : T.dark; b.setAttribute("aria-label", l); b.title = l; }); }
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem(KEY, t); } catch (e) { /* приватный режим */ }
    label();
  }
  $$("[data-theme-toggle]").forEach(function (b) { b.addEventListener("click", function () { setTheme(curTheme() === "dark" ? "light" : "dark"); }); });
  label();

  /* ---------- Меню на узком экране ---------- */
  var burger = $(".burger"), menu = $(".menu");
  if (burger && menu) {
    burger.addEventListener("click", function () { var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", String(o)); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }); });
  }

  /* ---------- Переходы по разделам: плавная прокрутка без #якоря в адресной строке ----------
     В разметке остаются обычные href="#раздел", поэтому без JS всё работает как раньше. */
  var samePage = function (p) { return p.replace(/index\.html?$/i, ""); };
  // Свёрнутый блок (например, «Поддержать проект») раскрываем, когда к нему ведёт ссылка.
  function openFolded(el) { $$("details[data-open-on-nav]", el).forEach(function (d) { d.open = true; }); }
  function cleanUrl() { if (location.hash && history.replaceState) history.replaceState(history.state, "", location.pathname + location.search); }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || a.target || a.hasAttribute("download")) return;
    var u; try { u = new URL(a.getAttribute("href"), location.href); } catch (e) { return; }
    if (u.origin !== location.origin || samePage(u.pathname) !== samePage(location.pathname) || u.search !== location.search) return;
    var id = decodeURIComponent(u.hash.slice(1)), el = id ? document.getElementById(id) : null;
    if (id && !el) return;
    ev.preventDefault();
    if (el) openFolded(el);
    if (el && id !== "top") el.scrollIntoView(); else window.scrollTo(0, 0);   // плавность задаёт CSS scroll-behavior
    cleanUrl();
    if (el) { if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
  });
  // Пришли по ссылке вида terms.html#privacy: сами встаём на раздел (без анимации), потом чистим адрес.
  if (location.hash) window.addEventListener("load", function () {
    var el = null; try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* кривой якорь */ }
    if (el) { openFolded(el); root.style.scrollBehavior = "auto"; el.scrollIntoView(); root.style.scrollBehavior = ""; }
    cleanUrl();
  });

  /* ---------- Языки: ссылка ведёт на ту же страницу в другой языковой папке ---------- */
  var langBox = $("[data-langs]");
  if (langBox && C.languages && C.languages.length > 1) {
    var base = root.getAttribute("data-root") || "";
    var file = (location.pathname.split("/").pop() || "index.html");
    if (!/\.html?$/i.test(file) || /^index\.html?$/i.test(file)) file = "";   // главная: просто папка, без index.html
    langBox.innerHTML = C.languages.map(function (l) {
      return '<a href="' + esc((base + (l.dir || "") + file) || "./") + '" hreflang="' + esc(l.code) + '" lang="' + esc(l.code) + '"' +
        (l.code === LANG ? ' class="on" aria-current="true"' : "") + ">" + esc(l.label) + "</a>";
    }).join("");
    langBox.hidden = false;
  }

  /* ---------- Кнопка «Копировать» у запросов в статьях ---------- */
  if (navigator.clipboard && window.isSecureContext) $$("[data-copy-code]").forEach(function (pre) {
    var box = document.createElement("div"), b = document.createElement("button"), text = pre.textContent, timer;
    box.className = "code-box"; b.type = "button"; b.className = "code-copy"; b.textContent = T.copy; b.setAttribute("aria-live", "polite");
    pre.parentNode.insertBefore(box, pre); box.appendChild(pre); box.appendChild(b);
    b.addEventListener("click", function () {
      var say = function (s) { b.textContent = s; clearTimeout(timer); timer = setTimeout(function () { b.textContent = T.copy; }, 2500); };
      navigator.clipboard.writeText(text).then(function () { say(T.copied); }, function () {
        // Буфер запрещён браузером: выделяем запрос, остаётся нажать Ctrl+C.
        var r = document.createRange(); r.selectNodeContents(pre);
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        say(T.copyFail);
      });
    });
  });

  /* ---------- Скачивание ---------- */
  var D = C.download || {};
  $$("[data-dl-version]").forEach(function (e) { e.textContent = D.version || ""; });
  $$("[data-dl-file]").forEach(function (e) { e.textContent = D.file || ""; });
  $$("[data-dl-size]").forEach(function (e) { e.textContent = D.sizeMb ? "≈ " + D.sizeMb + " " + T.mb : ""; });
  $$("[data-dl-date]").forEach(function (e) {
    if (!D.released) { e.hidden = true; return; }
    var d = new Date(D.released + "T00:00:00");
    e.textContent = isNaN(d) ? D.released : d.toLocaleDateString(T.locale, { day: "numeric", month: "long", year: "numeric" });
  });
  var hash = $("[data-dl-hash]");
  if (hash) { if (D.sha256) hash.textContent = "SHA-256: " + D.sha256; else hash.hidden = true; }
  var notes = $("[data-dl-notes]");
  if (notes) { if (isUrl(D.releaseNotesUrl)) notes.href = D.releaseNotesUrl; else notes.hidden = true; }
  $$("[data-dl-rel]").forEach(function (a) { if (isUrl(D.releaseNotesUrl)) a.href = D.releaseNotesUrl; });
  var vtOk = /^[0-9a-f]{64}$/i.test(D.sha256 || "");
  $$("[data-vt-link]").forEach(function (a) { if (vtOk) a.href = "https://www.virustotal.com/gui/file/" + D.sha256.toLowerCase(); });
  $$("[data-vt-item]").forEach(function (e) { e.hidden = !vtOk; });
  var dlReady = isUrl(D.url);
  $$("[data-dl-btn]").forEach(function (a) {
    if (dlReady) { a.href = D.url; a.setAttribute("download", ""); }
    else { a.setAttribute("aria-disabled", "true"); a.removeAttribute("href"); a.title = T.noLink; }
  });
  var pend = $("[data-dl-pending]");
  if (pend) pend.hidden = dlReady;

  /* ---------- Криптовалюта: адрес и QR-код, который рисуется из config.js ---------- */
  var K = C.crypto || {}, kAddr = String(K.address || "").trim();
  var kOk = /^[A-Za-z0-9:]{20,120}$/.test(kAddr), kBox = $("[data-crypto]");
  if (kBox && kOk) {
    $$("[data-crypto-addr]").forEach(function (e) {
      e.innerHTML = "<b>" + esc(kAddr.slice(0, 6)) + "</b>" + esc(kAddr.slice(6, -6)) + "<b>" + esc(kAddr.slice(-6)) + "</b>";
    });
    $$("[data-crypto-network]").forEach(function (e) { e.textContent = tr(K.network); });
    $$("[data-crypto-coins]").forEach(function (e) { var c = tr(K.coins); if (c) e.textContent = c; else e.parentElement.hidden = true; });
    var qrBox = $("[data-crypto-qr]");
    if (qrBox) { try { qrBox.innerHTML = window.DBH_QR.svg(kAddr, T.qr); } catch (e) { qrBox.hidden = true; } }
    $$("[data-crypto-copy]").forEach(function (b) {
      var flash = function (t) { b.textContent = t; clearTimeout(b._t); b._t = setTimeout(function () { b.textContent = T.copy; }, 2200); };
      b.addEventListener("click", function () {
        var manual = function () {
          var code = $("[data-crypto-addr]"), sel = window.getSelection(), rg = document.createRange();
          rg.selectNodeContents(code); sel.removeAllRanges(); sel.addRange(rg);
          var ok = false; try { ok = document.execCommand("copy"); } catch (e) { /* старый браузер */ }
          flash(ok ? T.copied : T.copyFail);
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(kAddr).then(function () { flash(T.copied); }, manual);
        else manual();
      });
    });
    kBox.hidden = false;
  }

  /* ---------- Пожертвования ---------- */
  var MARK = {
    boosty: ["B", "#f15f2c"], cloudtips: ["CT", "#2f6fe4"], yoomoney: ["Ю", "#8b3ffd"], paypal: ["P", "#003087"],
    kofi: ["K", "#29abe0"], github: ["GH", "#6e5494"], opencollective: ["OC", "#1f87ff"]
  };
  var donBox = $("[data-donate]");
  if (donBox) {
    var all = C.donate || [], ready = all.filter(function (d) { return isUrl(d.url); });
    // Заглушки показываем, только пока не настроено вообще ничего (ни ссылок, ни криптоадреса).
    var list = ready.length ? ready : (kOk ? [] : all);
    donBox.hidden = list.length === 0;
    donBox.innerHTML = list.map(function (d) {
      var m = MARK[d.id] || [String(d.name || "?").charAt(0), "var(--accent-fill)"];
      var inner = '<span class="mk" style="background:' + m[1] + '" aria-hidden="true">' + esc(m[0]) + "</span>" +
        "<div><b>" + esc(d.name) + "</b><span>" + esc(ready.length ? tr(d.note) : T.notSet) + "</span></div>";
      return ready.length
        ? '<a href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer">' + inner + '<span class="go">' + ICON.ext + "</span></a>"
        : '<div class="stub" aria-disabled="true">' + inner + "</div>";
    }).join("");
    var dn = $("[data-donate-pending]");
    if (dn) dn.hidden = ready.length > 0 || kOk;
  }

  /* ---------- Обратная связь ---------- */
  var F = C.feedback || {};
  var form = $("#fb-form");
  var gh = (F.githubRepo || "").replace(/^https?:\/\/github\.com\//i, "").replace(/\/+$/, "");
  var ghOk = /^[\w.-]+\/[\w.-]+$/.test(gh);
  var ghUrl = "https://github.com/" + gh;
  var ghLinks = $("[data-gh-links]");
  if (ghLinks && ghOk) {
    ghLinks.innerHTML = '<a href="' + esc(ghUrl) + '/issues/new/choose" target="_blank" rel="noopener noreferrer">' + T.ghNew + "</a> · " +
      '<a href="' + esc(ghUrl) + '/issues" target="_blank" rel="noopener noreferrer">' + T.ghAll + "</a>" +
      (F.githubDiscussions ? ' · <a href="' + esc(ghUrl) + '/discussions" target="_blank" rel="noopener noreferrer">Discussions</a>' : "");
    var card = ghLinks.closest(".card"); if (card) card.hidden = false;
  }
  if (form) {
    var msg = $("#fb-msg"), btn = $("button[type=submit]", form);
    var ver = $("#fb-version"); if (ver && !ver.value) ver.value = D.version || "";
    var show = function (kind, html) { msg.className = "fb-msg show " + kind; msg.innerHTML = (kind === "ok" ? ICON.ok : kind === "bad" ? ICON.bad : ICON.info) + "<div>" + html + "</div>"; };
    var provider = (F.provider || "").toLowerCase();
    var sendLabel = { github: T.btnGh, mailto: T.btnMail }[provider];
    if (sendLabel && btn) btn.lastChild.textContent = " " + sendLabel;

    // Тема «Нужно больше 5 экземпляров»: свои обязательные поля, отправка только на почту (без GitHub).
    var licBox = $("[data-lic]", form), fOrg = $("#fb-org"), fCnt = $("#fb-count"), fEm = $("#fb-email"), fTx = $("#fb-text");
    var emPh = fEm ? fEm.placeholder : "", txPh = fTx ? fTx.placeholder : "";
    var catNow = function () { var r = $("input[name=category]:checked", form); return r ? r.value : "idea"; };
    var setTopic = function () {
      var on = catNow() === "license";
      if (licBox) licBox.hidden = !on;
      $$("[data-lic-show]", form).forEach(function (e) { e.hidden = !on; });
      $$("[data-lic-hide]", form).forEach(function (e) { e.hidden = on; });
      if (fOrg) fOrg.required = on; if (fCnt) fCnt.required = on;
      if (fEm) { fEm.required = on; fEm.placeholder = on ? T.licEmailPh : emPh; }
      if (fTx) { fTx.required = !on; fTx.placeholder = on ? T.licTextPh : txPh; }
    };
    var pickTopic = function (t) {
      var r = $('input[name=category][value="' + String(t).replace(/[^a-z]/g, "") + '"]', form);
      if (!r) return false; r.checked = true; setTopic(); return true;
    };
    form.addEventListener("change", function (e) { if (e.target && e.target.name === "category") setTopic(); });
    try { var qTopic = new URLSearchParams(location.search).get("topic"); if (qTopic) pickTopic(qTopic); } catch (e) { /* старый браузер */ }
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest ? ev.target.closest("a[data-topic]") : null;
      if (!a || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      if (!pickTopic(a.getAttribute("data-topic"))) return;
      ev.preventDefault();
      var sec = $("#feedback"); if (sec) sec.scrollIntoView();
      var first = catNow() === "license" ? fOrg : fTx;
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 450);
    });
    setTopic();

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var fd = new FormData(form);
      if (fd.get("botcheck")) return;                                   // ловушка для ботов
      var cat = fd.get("category") || "idea", text = String(fd.get("message") || "").trim();
      var email = String(fd.get("email") || "").trim(), version = String(fd.get("version") || "").trim();
      var isLic = cat === "license", okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var org = String(fd.get("organization") || "").trim().replace(/\s+/g, " "), cnt = String(fd.get("instances") || "").trim().replace(/\s+/g, " ");
      if (isLic) {
        if (!org) { show("bad", T.needOrg); fOrg.focus(); return; }
        if (!cnt) { show("bad", T.needCount); fCnt.focus(); return; }
        if (!okMail) { show("bad", T.needEmail); fEm.focus(); return; }
      } else if (text.length < 10) { show("bad", T.tooShort); $("#fb-text").focus(); return; }
      if (email && !okMail) { show("bad", T.badEmail); $("#fb-email").focus(); return; }
      var subject = isLic
        ? "DBHealth: запрос ключа, " + org.slice(0, 80) + ", " + cnt.slice(0, 20) + " экз."
        : "[DBHealth " + (version || "?") + "] " + T.cat[cat] + ": " + text.split("\n")[0].slice(0, 70);
      if (isLic) text = text || T.noComment;
      var body = text + "\n\n---\n" + T.category + ": " + T.cat[cat] + (isLic ? "\n" + T.org + ": " + org + "\n" + T.cnt + ": " + cnt : "") +
        "\n" + T.version + ": " + (version || T.noVersion) + (email ? "\n" + T.replyTo + ": " + email : "");

      if (provider === "github" && ghOk && !isLic) {
        var label = { bug: "bug", idea: "enhancement", question: "question", praise: "feedback" }[cat];
        window.open(ghUrl + "/issues/new?title=" + encodeURIComponent(subject) + "&labels=" + encodeURIComponent(label) +
          "&body=" + encodeURIComponent(text + "\n\n---\n" + T.version + ": " + (version || T.noVersion)), "_blank", "noopener");
        show("info", T.ghOpened);
        return;
      }
      if (provider === "mailto" && F.email) {
        location.href = "mailto:" + encodeURIComponent(F.email).replace("%40", "@") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        show("info", T.mailOpened + "<b>" + esc(F.email) + "</b>.");
        return;
      }
      var url = null, payload = null, headers = { "Accept": "application/json", "Content-Type": "application/json" };
      if (provider === "web3forms" && F.web3formsKey) {
        url = "https://api.web3forms.com/submit";
        payload = JSON.stringify({ access_key: F.web3formsKey, subject: subject, from_name: T.fromName, category: T.cat[cat], version: version, language: LANG, email: email || undefined, message: text, botcheck: "" });
      } else if (provider === "formspree" && F.formspreeId) {
        url = "https://formspree.io/f/" + encodeURIComponent(F.formspreeId);
        payload = JSON.stringify({ _subject: subject, category: T.cat[cat], version: version, language: LANG, email: email || undefined, message: text });
      }
      if (url && isLic) {
        var pj = JSON.parse(payload); pj.organization = org; pj.instances = cnt; payload = JSON.stringify(pj);
      }
      if (!url && isLic) { show("info", T.licNoMail); return; }
      if (!url) {
        show("info", T.notConnected + (ghOk ? " " + T.tryGh + '<a href="' + esc(ghUrl) + '/issues/new/choose" target="_blank" rel="noopener noreferrer">GitHub Issues</a>.' : ""));
        return;
      }
      btn.disabled = true; var old = btn.innerHTML; btn.innerHTML = '<span class="spin"></span> ' + T.sending;
      fetch(url, { method: "POST", headers: headers, body: payload })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.success !== false, j: j }; }); })
        .then(function (res) {
          if (res.ok) { form.reset(); if (ver) ver.value = D.version || ""; setTopic(); show("ok", isLic ? T.licSent : T.sent); }
          else show("bad", T.failed + (res.j && res.j.message ? ": " + esc(res.j.message) : "") + ". " + T.later);
        })
        .catch(function () { show("bad", T.offline); })
        .then(function () { btn.disabled = false; btn.innerHTML = old; });
    });
  }

  /* ---------- Прочие ссылки из конфига ---------- */
  $$("[data-project-link]").forEach(function (a) { if (isUrl(C.projectUrl)) { a.href = C.projectUrl; a.parentElement.hidden = false; } });
  $$("[data-year]").forEach(function (e) { e.textContent = String(new Date().getFullYear()); });

  /* ---------- Появление при прокрутке ---------- */
  // Счётчик посещений: только на рабочем домене. Версия скрипта закреплена, целостность проверяет браузер (SRI).
  var ST = C.stats || {};
  if (/^[a-z0-9-]+$/i.test(ST.goatcounter || "") && location.hostname === ST.host) {
    if (dlReady) $$("[data-dl-btn]").forEach(function (a) { a.setAttribute("data-goatcounter-click", "download-" + D.version); });
    var gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.v5.js";
    gc.crossOrigin = "anonymous";
    gc.integrity = "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ";
    gc.setAttribute("data-goatcounter", "https://" + ST.goatcounter + ".goatcounter.com/count");
    document.head.appendChild(gc);
  }

  // Версии свёрнуты; ссылка вида #v0.4.1 раскрывает нужную.
  var openVer = function () {
    var m = /^#v(\d+\.\d+\.\d+)$/.exec(location.hash);
    var li = m && document.getElementById("v" + m[1]);
    var d = li && li.querySelector("details");
    if (d) { d.open = true; li.scrollIntoView({ block: "start" }); }
  };
  openVer();
  window.addEventListener("hashchange", openVer);

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else $$(".reveal").forEach(function (el) { el.classList.add("in"); });
})();
