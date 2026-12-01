/*
 * Интерактивное демо портала в hero (.win[data-demo]): разделы, период, плитки, поиск, шаблоны.
 * Все имена и цифры вымышленные. Без JS остаётся статичный макет «Обзора» из разметки.
 */
(function () {
  "use strict";
  var win = document.querySelector(".win[data-demo]");
  if (!win) return;
  var main = win.querySelector(".app-main"), side = win.querySelector(".app-side");
  if (!main || !side) return;
  var EN = (document.documentElement.lang || "").slice(0, 2) === "en";

  /* ---------- Тексты ---------- */
  var L = EN ? {
    tag: "Live demo · test data", coach: "Try it: click a section or a tile", aria: "Interactive DBHealth portal demo with test data",
    views: { overview: "Overview", instances: "Instances", hosts: "Hosts", alerts: "Alerts", insights: "Query Insights", explorer: "Query Explorer", templates: "Alert templates" },
    per: { h1: "1 h", h24: "24 h", d7: "7 d" }, perLong: { h1: "last hour", h24: "last 24 hours", d7: "last 7 days" },
    kInst: "Instances", kHosts: "Hosts", kAlerts: "Active alerts", kSize: "Database size", tb: "TB",
    cpu: "% CPU", down: "unreachable", tileHint: "Click a tile to open the instance",
    shown: function (a, b) { return "Showing " + a + " of " + b + " (demo)"; },
    thInst: "Instance", thVer: "Version", thCpu: "CPU", thMem: "Memory", thSess: "Sessions", thHost: "Host", thOs: "OS", thDisk: "Fullest disk",
    thSev: "Severity", thObj: "Object", thMsg: "Alert", thAge: "Lasting", thQuery: "Query", thDb: "Database", thWait: "Wait", thCalls: "Calls", thShare: "Share",
    sev: { fatal: "Down", crit: "Critical", warn: "Warning" },
    back: "Back", dbs: "Databases", topWaits: "Top waits", cpuChart: "CPU, %", avg: "avg",
    noConn: "No connection to the instance since 11:46. Last attempt 30 s ago: TCP connect timeout (port 1433).",
    blocking: "Blocking: session 87 holds LCK_M_U on dbo.Orders, 14 sessions are waiting.",
    alertsHint: "Click an alert to open the instance",
    search: "Search by query text, instance or database", nothing: "Nothing found",
    avgDur: "avg duration", reads: "logical reads", lastRun: "last run",
    tplOn: function (a, b) { return a + " of " + b + " templates on"; },
    min: "min", h: "h", ago: " ago", s: "s", u: { ms: "ms", s: "s", min: "min" }
  } : {
    tag: "Демо · тестовые данные", coach: "Попробуйте: нажмите на раздел или плитку", aria: "Интерактивное демо портала DBHealth на тестовых данных",
    views: { overview: "Обзор", instances: "Экземпляры СУБД", hosts: "Хосты", alerts: "Алерты", insights: "Query Insights", explorer: "Query Explorer", templates: "Шаблоны алертов" },
    per: { h1: "1 ч", h24: "24 ч", d7: "7 д" }, perLong: { h1: "за последний час", h24: "за 24 часа", d7: "за 7 дней" },
    kInst: "Экземпляров", kHosts: "Хостов", kAlerts: "Активных алертов", kSize: "Размер баз", tb: "ТБ",
    cpu: "% CPU", down: "недоступен", tileHint: "Нажмите на плитку, чтобы открыть экземпляр",
    shown: function (a, b) { return "Показаны " + a + " из " + b + " (демо)"; },
    thInst: "Экземпляр", thVer: "Версия", thCpu: "CPU", thMem: "Память", thSess: "Сессии", thHost: "Хост", thOs: "ОС", thDisk: "Самый полный диск",
    thSev: "Уровень", thObj: "Объект", thMsg: "Алерт", thAge: "Длится", thQuery: "Запрос", thDb: "База", thWait: "Ожидание", thCalls: "Вызовов", thShare: "Доля",
    sev: { fatal: "Недоступен", crit: "Критично", warn: "Внимание" },
    back: "Назад", dbs: "Базы", topWaits: "Главные ожидания", cpuChart: "CPU, %", avg: "среднее",
    noConn: "Нет подключения к экземпляру с 11:46. Последняя попытка 30 с назад: TCP connect timeout (порт 1433).",
    blocking: "Блокировки: сессия 87 держит LCK_M_U на dbo.Orders, ждут 14 сессий.",
    alertsHint: "Нажмите на алерт, чтобы открыть экземпляр",
    search: "Поиск по тексту запроса, экземпляру или базе", nothing: "Ничего не найдено",
    avgDur: "средняя длительность", reads: "логических чтений", lastRun: "последний запуск",
    tplOn: function (a, b) { return "Включено " + a + " из " + b + " шаблонов"; },
    min: "мин", h: "ч", ago: " назад", s: "с", u: { ms: "мс", s: "с", min: "мин" }
  };
  var num = function (n, d) { var s = Number(n).toFixed(d || 0); s = s.replace(/\B(?=(\d{3})+(?!\d))/g, EN ? "," : " "); return EN ? s : s.replace(".", ","); };
  var mins = function (m) { return m >= 120 ? num(m / 60, m % 60 ? 1 : 0) + " " + L.h : m + " " + L.min; };

  /* ---------- Тестовые данные (вымышленные) ---------- */
  var INST = [
    { id: "SRV-DB01", pg: 0, ver: "SQL Server 2022", cpu: { h1: 41, h24: 34, d7: 29 }, mem: 72, sess: 148, dbs: "Sales, Billing, Warehouse", waits: [["CXPACKET", 38, "s1"], ["PAGEIOLATCH_SH", 27, "s3"], ["WRITELOG", 14, "s7"]] },
    { id: "SRV-DB02", pg: 0, ver: "SQL Server 2019", cpu: { h1: 88, h24: 82, d7: 61 }, mem: 91, sess: 212, dbs: "CRM, Portal", waits: [["SOS_SCHEDULER_YIELD", 44, "s1"], ["CXPACKET", 21, "s1"], ["LCK_M_S", 9, "s8"]] },
    { id: "PG-APP01", pg: 1, ver: "PostgreSQL 16", cpu: { h1: 18, h24: 21, d7: 24 }, mem: 58, sess: 64, dbs: "app, auth", waits: [["IO: DataFileRead", 31, "s3"], ["Lock: transactionid", 12, "s8"], ["LWLock: WALWrite", 8, "s7"]] },
    { id: "SRV-ERP01", pg: 0, ver: "SQL Server 2019", cpu: { h1: 97, h24: 94, d7: 78 }, mem: 88, sess: 356, dbs: "ERP", waits: [["LCK_M_U", 52, "s8"], ["SOS_SCHEDULER_YIELD", 23, "s1"], ["PAGEIOLATCH_SH", 11, "s3"]], block: 1 },
    { id: "SRV-DWH01", pg: 0, ver: "SQL Server 2022", cpu: { h1: 12, h24: 47, d7: 52 }, mem: 64, sess: 41, dbs: "DWH, Staging", waits: [["PAGEIOLATCH_SH", 46, "s3"], ["CXPACKET", 30, "s1"], ["ASYNC_NETWORK_IO", 7, "s7"]] },
    { id: "PG-WEB02", pg: 1, ver: "PostgreSQL 15", cpu: { h1: 9, h24: 12, d7: 14 }, mem: 41, sess: 37, dbs: "web", waits: [["Client: ClientRead", 40, "s7"], ["IO: DataFileRead", 9, "s3"], ["Lock: tuple", 3, "s8"]] },
    { id: "SRV-HR01", pg: 0, ver: "SQL Server 2017", down: 1, dbs: "HR, Payroll" },
    { id: "SRV-BI01", pg: 0, ver: "SQL Server 2022", cpu: { h1: 71, h24: 63, d7: 44 }, mem: 69, sess: 93, dbs: "Reports", waits: [["CXPACKET", 41, "s1"], ["PAGEIOLATCH_SH", 18, "s3"], ["RESOURCE_SEMAPHORE", 6, "s4"]] }
  ];
  var byId = {}; INST.forEach(function (i) { byId[i.id] = i; });
  var HOSTS = [
    ["SRV-DB01", "Windows Server 2022", "D:", 88], ["SRV-DB02", "Windows Server 2019", "E:", 64], ["SRV-ERP01", "Windows Server 2019", "D:", 71],
    ["SRV-DWH01", "Windows Server 2022", "F:", 79], ["SRV-BI01", "Windows Server 2022", "D:", 52], ["SRV-HR01", "Windows Server 2016", "", 0]
  ];
  var ALERTS = [
    ["fatal", "SRV-HR01", EN ? "No connection to the instance" : "Нет подключения к экземпляру", 4],
    ["crit", "SRV-ERP01", EN ? "CPU above 90 % for over 15 min" : "CPU выше 90 % дольше 15 мин", 22],
    ["warn", "SRV-DB01", EN ? "Disk D: is 88 % full" : "Диск D: заполнен на 88 %", 180],
    ["warn", "PG-APP01", EN ? "Replica lag 45 s" : "Отставание реплики 45 с", 6]
  ];
  var QUERIES = [
    { sql: "UPDATE dbo.Orders SET Status = @p1 WHERE OrderId = @p2", inst: "SRV-ERP01", db: "ERP", wt: "LCK_M_U", c: "s8", wait: { h1: 9, h24: 41, d7: 183 }, calls: { h1: 812, h24: 18204, d7: 121530 }, dur: [142, "ms"], reads: 38, last: 0 },
    { sql: "SELECT c.Name, SUM(i.Amount) FROM dbo.Invoices i JOIN dbo.Customers c ON c.Id = i.CustomerId GROUP BY c.Name", inst: "SRV-DB01", db: "Billing", wt: "CPU", c: "s1", wait: { h1: 3, h24: 12, d7: 71 }, calls: { h1: 4, h24: 96, d7: 688 }, dur: [7.4, "s"], reads: 1204551, last: 2 },
    { sql: "SELECT d.Region, SUM(f.Amount) FROM dbo.FactSales f JOIN dbo.DimDate d ON d.DateKey = f.DateKey WHERE f.DateKey >= @from GROUP BY d.Region", inst: "SRV-DWH01", db: "DWH", wt: "PAGEIOLATCH_SH", c: "s3", wait: { h1: 1, h24: 18, d7: 140 }, calls: { h1: 2, h24: 31, d7: 220 }, dur: [34, "s"], reads: 9880410, last: 14 },
    { sql: "EXEC dbo.usp_RebuildStock @WarehouseId", inst: "SRV-DB01", db: "Warehouse", wt: "PAGEIOLATCH_SH", c: "s3", wait: { h1: 0, h24: 7, d7: 52 }, calls: { h1: 0, h24: 4, d7: 28 }, dur: [1.8, "min"], reads: 4410002, last: 95 },
    { sql: "SELECT id, payload FROM jobs WHERE state = $1 ORDER BY id LIMIT 50 FOR UPDATE SKIP LOCKED", inst: "PG-APP01", db: "app", wt: "Lock: transactionid", c: "s8", wait: { h1: 1, h24: 5, d7: 33 }, calls: { h1: 3104, h24: 71880, d7: 502113 }, dur: [4, "ms"], reads: 112, last: 0 },
    { sql: "SELECT TOP (100) * FROM dbo.Leads WHERE OwnerId = @owner ORDER BY CreatedAt DESC", inst: "SRV-DB02", db: "CRM", wt: "CPU", c: "s1", wait: { h1: 2, h24: 9, d7: 48 }, calls: { h1: 640, h24: 15020, d7: 98410 }, dur: [61, "ms"], reads: 18230, last: 0 },
    { sql: "SELECT p.slug, p.title FROM pages p WHERE p.site_id = $1 AND p.published", inst: "PG-WEB02", db: "web", wt: "IO: DataFileRead", c: "s3", wait: { h1: 0, h24: 1, d7: 6 }, calls: { h1: 2210, h24: 50400, d7: 341000 }, dur: [2, "ms"], reads: 40, last: 0 },
    { sql: "EXEC dbo.usp_MonthlyRevenueReport @Year, @Month", inst: "SRV-BI01", db: "Reports", wt: "RESOURCE_SEMAPHORE", c: "s4", wait: { h1: 2, h24: 6, d7: 29 }, calls: { h1: 1, h24: 12, d7: 80 }, dur: [48, "s"], reads: 6102930, last: 31 }
  ];
  var TEMPLATES = EN ? [
    ["Instance unreachable", "fatal", 1], ["CPU above 90 % for 15 min", "crit", 1], ["Disk more than 85 % full", "warn", 1], ["Blocking longer than 60 s", "crit", 1],
    ["No full backup for 7 days", "warn", 1], ["Replica lag above 30 s", "warn", 1], ["SQL Agent job failed", "warn", 0]
  ] : [
    ["Экземпляр недоступен", "fatal", 1], ["CPU выше 90 % 15 минут", "crit", 1], ["Диск заполнен больше чем на 85 %", "warn", 1], ["Блокировка дольше 60 с", "crit", 1],
    ["Нет полной копии 7 дней", "warn", 1], ["Отставание реплики больше 30 с", "warn", 1], ["Задание агента завершилось с ошибкой", "warn", 0]
  ];

  /* ---------- Состояние и отрисовка ---------- */
  var st = { view: "overview", per: "h24", inst: null, from: "overview", q: "", open: -1 };
  var cls = function (cpu) { return cpu >= 90 ? "c-crit" : cpu >= 75 ? "c-warn" : "c-good"; };
  var engIc = function (i) { return '<i class="dm-eng ' + (i.pg ? "pg" : "ms") + '" aria-hidden="true"></i>'; };
  var head = function (title, withPer, backTo) {
    var b = backTo ? '<button type="button" class="dm-back" data-back>← ' + L.back + "</button>" : "";
    var seg = withPer ? '<span class="seg" role="group">' + ["h1", "h24", "d7"].map(function (p) {
      return '<button type="button" data-per="' + p + '"' + (p === st.per ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ">" + L.per[p] + "</button>";
    }).join("") + "</span>" : "";
    return '<div class="app-h">' + b + "<b>" + title + '</b><span class="grow"></span>' + seg + "</div>";
  };
  var tabs = function () {
    return '<div class="dm-tabs">' + Object.keys(L.views).map(function (v) {
      return '<button type="button" data-view="' + v + '"' + (v === st.view ? ' class="on"' : "") + ">" + L.views[v] + "</button>";
    }).join("") + "</div>";
  };
  var GO = '<svg class="dm-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var bar = function (pct, color) { return '<span class="dm-bar"><i style="width:' + Math.max(2, Math.min(100, pct)) + "%;background:var(--" + color + ')"></i></span>'; };

  function overview() {
    var tiles = INST.map(function (i) {
      if (i.down) return '<button type="button" class="tile c-fatal" data-inst="' + i.id + '"><div class="tt">' + i.id + GO + '</div><div class="val" style="font-size:12px;font-weight:600">' + L.down + '</div><div class="meter"><i style="width:0"></i></div></button>';
      var c = i.cpu[st.per];
      return '<button type="button" class="tile ' + cls(c) + '" data-inst="' + i.id + '"><div class="tt">' + i.id + GO + '</div><div class="val">' + c + "<small>" + L.cpu + '</small></div><div class="meter"><i style="width:' + c + '%"></i></div></button>';
    }).join("");
    return head(L.views.overview, true) +
      '<div class="kpis"><div class="kpi"><b>24</b><span>' + L.kInst + '</span></div><div class="kpi"><b>18</b><span>' + L.kHosts + "</span></div>" +
      '<div class="kpi"><b style="color:var(--crit-text)">' + ALERTS.length + "</b><span>" + L.kAlerts + '</span></div><div class="kpi"><b>' + num(1.2, 1) + '<small class="muted" style="font-size:11px"> ' + L.tb + "</small></b><span>" + L.kSize + "</span></div></div>" +
      '<div class="tiles">' + tiles + '</div><p class="dm-hint">' + L.tileHint + "</p>";
  }
  function instances() {
    var rows = INST.map(function (i) {
      var cpu = i.down ? '<span class="sev c-fatal"><i></i>' + L.down + "</span>" : '<span class="sev ' + cls(i.cpu[st.per]) + '"><i></i>' + i.cpu[st.per] + " %</span>";
      return '<tr class="dm-row" data-inst="' + i.id + '" tabindex="0"><td>' + engIc(i) + "<b>" + i.id + "</b></td><td>" + i.ver + "</td><td>" + cpu + '</td><td class="n">' + (i.down ? "—" : i.mem + " %") + '</td><td class="n">' + (i.down ? "—" : num(i.sess)) + "</td></tr>";
    }).join("");
    return head(L.views.instances, true) + '<div class="dm-card"><table class="mtbl"><thead><tr><th>' + L.thInst + "</th><th>" + L.thVer + "</th><th>" + L.thCpu + '</th><th class="n">' + L.thMem + '</th><th class="n">' + L.thSess + "</th></tr></thead><tbody>" + rows + '</tbody></table></div><p class="dm-hint">' + L.shown(INST.length, 24) + "</p>";
  }
  function hosts() {
    var rows = HOSTS.map(function (h) {
      var i = byId[h[0]];
      if (i.down) return '<tr class="dm-row r-crit" data-inst="' + h[0] + '" tabindex="0"><td><b>' + h[0] + "</b></td><td>" + h[1] + '</td><td colspan="3"><span class="sev c-fatal"><i></i>' + L.down + "</span></td></tr>";
      var c = i.cpu[st.per], dc = h[3] >= 85 ? "warn" : "good";
      return '<tr class="dm-row' + (h[3] >= 85 ? " r-warn" : "") + '" data-inst="' + h[0] + '" tabindex="0"><td><b>' + h[0] + "</b></td><td>" + h[1] + '</td><td><span class="sev ' + cls(c) + '"><i></i>' + c + ' %</span></td><td class="n">' + i.mem + ' %</td><td><span class="sev c-' + dc + '"><i></i>' + h[2] + " " + h[3] + " %</span></td></tr>";
    }).join("");
    return head(L.views.hosts, true) + '<div class="dm-card"><table class="mtbl"><thead><tr><th>' + L.thHost + "</th><th>" + L.thOs + "</th><th>" + L.thCpu + '</th><th class="n">' + L.thMem + "</th><th>" + L.thDisk + "</th></tr></thead><tbody>" + rows + '</tbody></table></div><p class="dm-hint">' + L.shown(HOSTS.length, 18) + "</p>";
  }
  function alerts() {
    var rows = ALERTS.map(function (a) {
      return '<tr class="dm-row' + (a[0] === "crit" ? " r-crit" : a[0] === "warn" ? " r-warn" : "") + '" data-inst="' + a[1] + '" tabindex="0"><td><span class="sev c-' + a[0] + '"><i></i>' + L.sev[a[0]] + "</span></td><td><b>" + a[1] + "</b></td><td>" + a[2] + '</td><td class="n muted">' + mins(a[3]) + "</td></tr>";
    }).join("");
    return head(L.views.alerts, false) + '<div class="dm-card"><table class="mtbl"><thead><tr><th>' + L.thSev + "</th><th>" + L.thObj + "</th><th>" + L.thMsg + '</th><th class="n">' + L.thAge + "</th></tr></thead><tbody>" + rows + '</tbody></table></div><p class="dm-hint">' + L.alertsHint + "</p>";
  }
  function insights() {
    var qs = QUERIES.filter(function (q) { return q.wait[st.per] > 0; }).sort(function (a, b) { return b.wait[st.per] - a.wait[st.per]; }).slice(0, 5);
    var max = qs.length ? qs[0].wait[st.per] : 1;
    var rows = qs.map(function (q) {
      return '<tr class="dm-row" data-inst="' + q.inst + '" tabindex="0"><td class="dm-sqlc"><span class="sql">' + esc(q.sql) + '</span><span class="sub">' + q.inst + " · " + q.wt + "</span></td><td>" + q.db + '</td><td class="n">' + mins(q.wait[st.per]) + '</td><td class="n">' + num(q.calls[st.per]) + "</td><td>" + bar(q.wait[st.per] / max * 100, q.c) + "</td></tr>";
    }).join("");
    return head(L.views.insights, true) + '<div class="dm-card"><table class="mtbl fixed"><colgroup><col><col style="width:74px"><col style="width:62px"><col style="width:62px"><col style="width:52px"></colgroup><thead><tr><th>' + L.thQuery + "</th><th>" + L.thDb + '</th><th class="n">' + L.thWait + '</th><th class="n">' + L.thCalls + "</th><th>" + L.thShare + "</th></tr></thead><tbody>" + rows + '</tbody></table></div><p class="dm-hint">' + L.perLong[st.per] + "</p>";
  }
  function explorerList() {
    var q = st.q.trim().toLowerCase();
    var list = QUERIES.map(function (x, i) { return [x, i]; }).filter(function (p) { var x = p[0]; return !q || (x.sql + " " + x.inst + " " + x.db).toLowerCase().indexOf(q) >= 0; });
    if (!list.length) return '<p class="dm-hint">' + L.nothing + "</p>";
    return list.map(function (p) {
      var x = p[0], i = p[1], open = st.open === i;
      return '<button type="button" class="dm-q' + (open ? " open" : "") + '" data-q="' + i + '" aria-expanded="' + open + '"><span class="sql">' + esc(x.sql) + '</span><span class="sub">' + x.inst + " · " + x.db + " · " + num(x.calls.h24) + " " + L.thCalls.toLowerCase() + " / 24 " + L.h + "</span>" +
        (open ? '<span class="dm-qd"><span><b>' + num(x.dur[0], x.dur[0] % 1 ? 1 : 0) + " " + L.u[x.dur[1]] + "</b> " + L.avgDur + "</span><span><b>" + num(x.reads) + "</b> " + L.reads + "</span><span>" + L.lastRun + " <b>" + (x.last ? mins(x.last) + L.ago : "&lt; 1 " + L.min) + "</b></span><span>" + L.thWait + " <b>" + x.wt + "</b></span></span>" : "") + "</button>";
    }).join("");
  }
  function explorer() {
    return head(L.views.explorer, false) + '<input class="inp dm-search" type="search" data-search placeholder="' + L.search + '" aria-label="' + L.search + '" value="' + esc(st.q) + '"><div class="dm-qlist" data-qlist>' + explorerList() + "</div>";
  }
  function templates() {
    var on = TEMPLATES.filter(function (t) { return t[2]; }).length;
    var rows = TEMPLATES.map(function (t, i) {
      return '<div class="dm-tpl"><span class="sev c-' + t[1] + '"><i></i>' + t[0] + '</span><button type="button" class="dm-sw' + (t[2] ? " on" : "") + '" role="switch" aria-checked="' + !!t[2] + '" aria-label="' + t[0] + '" data-tpl="' + i + '"><i></i></button></div>';
    }).join("");
    return head(L.views.templates, false) + '<div class="dm-card dm-tpls">' + rows + '</div><p class="dm-hint">' + L.tplOn(on, TEMPLATES.length) + "</p>";
  }
  function spark(i) {
    var n = 48, avg = i.cpu[st.per], seed = 0, k, pts = [], W = 300, H = 64;
    for (k = 0; k < i.id.length; k++) seed = (seed * 31 + i.id.charCodeAt(k)) % 2147483647;
    seed = (seed + st.per.length * 7919 + (st.per === "d7" ? 17 : 0)) % 2147483647;
    var rnd = function () { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
    for (k = 0; k < n; k++) {
      var v = avg + Math.sin(k / 5 + avg) * Math.min(14, avg * .35) + (rnd() - .5) * Math.min(18, avg * .5);
      pts.push([k / (n - 1) * W, H - Math.max(2, Math.min(100, v)) / 100 * H]);
    }
    var line = pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    return '<svg class="dm-spark" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ' + (H * .1) + "H" + W + '" stroke="var(--crit)" stroke-dasharray="3 4" stroke-opacity=".5"/><polygon points="0,' + H + " " + line + " " + W + "," + H + '" fill="var(--s1)" fill-opacity=".12"/><polyline points="' + line + '" fill="none" stroke="var(--s1)" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>';
  }
  function instance() {
    var i = byId[st.inst];
    var t = head(engIc(i) + i.id, !i.down, true);
    if (i.down) return t + '<div class="dm-note c-fatal">' + L.noConn + '</div><div class="dm-card dm-pad"><div class="dm-kv"><span>' + L.thVer + "</span><b>" + i.ver + '</b></div><div class="dm-kv"><span>' + L.dbs + "</span><b>" + i.dbs + "</b></div></div>";
    var c = i.cpu[st.per];
    var waits = i.waits.map(function (w) { return '<div class="dm-wait"><span class="mono">' + w[0] + "</span>" + bar(w[1], w[2]) + '<b class="n">' + w[1] + " %</b></div>"; }).join("");
    return t + (i.block ? '<div class="dm-note c-crit">' + L.blocking + "</div>" : "") +
      '<div class="kpis"><div class="kpi"><b style="color:var(--' + (c >= 90 ? "crit-text" : c >= 75 ? "warn-text" : "fg") + ')">' + c + " %</b><span>CPU, " + L.avg + '</span></div><div class="kpi"><b>' + i.mem + " %</b><span>" + L.thMem + '</span></div><div class="kpi"><b>' + num(i.sess) + "</b><span>" + L.thSess + '</span></div><div class="kpi"><b style="font-size:13px;line-height:1.6">' + i.ver.replace(/^SQL Server /, "SQL ") + "</b><span>" + L.dbs + ": " + i.dbs + "</span></div></div>" +
      '<div class="dm-card dm-pad"><div class="dm-ch"><span>' + L.cpuChart + "</span><span class=\"muted\">" + L.perLong[st.per] + "</span></div>" + spark(i) + "</div>" +
      '<div class="dm-card dm-pad"><div class="dm-ch"><span>' + L.topWaits + '</span></div>' + waits + "</div>";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var VIEWS = { overview: overview, instances: instances, hosts: hosts, alerts: alerts, insights: insights, explorer: explorer, templates: templates };
  function render(keepScroll) {
    var top = main.scrollTop;
    main.innerHTML = tabs() + (st.inst ? instance() : VIEWS[st.view]());
    main.scrollTop = keepScroll ? top : 0;
    side.querySelectorAll("[data-view]").forEach(function (n) {
      var on = n.getAttribute("data-view") === st.view && !st.inst;
      n.classList.toggle("on", n.getAttribute("data-view") === st.view);
      if (on) n.setAttribute("aria-current", "page"); else n.removeAttribute("aria-current");
    });
  }

  /* ---------- Включение ---------- */
  win.removeAttribute("role");
  win.setAttribute("aria-label", L.aria);
  win.setAttribute("role", "region");
  win.setAttribute("data-demo-on", "");
  var bar0 = win.querySelector(".win-bar");
  if (bar0) bar0.insertAdjacentHTML("beforeend", '<span class="demo-tag"><span class="dm-dot"></span>' + L.tag + "</span>");
  side.querySelectorAll("[data-view]").forEach(function (n) { n.setAttribute("role", "button"); n.setAttribute("tabindex", "0"); });
  win.insertAdjacentHTML("beforeend", '<div class="dm-coach" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.9-2.5L4 14.8a1.5 1.5 0 0 1 2.3-1.9L9 15.5"/></svg><span>' + L.coach + "</span></div>");
  var used = function () { win.setAttribute("data-demo-used", ""); };

  function go(el) {
    if (el.hasAttribute("data-view")) { st.view = el.getAttribute("data-view"); st.inst = null; st.open = -1; render(); return true; }
    if (el.hasAttribute("data-per")) { st.per = el.getAttribute("data-per"); render(true); return true; }
    if (el.hasAttribute("data-inst")) { st.from = st.view; st.inst = el.getAttribute("data-inst"); render(); return true; }
    if (el.hasAttribute("data-back")) { st.inst = null; render(); return true; }
    if (el.hasAttribute("data-q")) { var q = +el.getAttribute("data-q"); st.open = st.open === q ? -1 : q; var box = main.querySelector("[data-qlist]"); if (box) box.innerHTML = explorerList(); return true; }
    if (el.hasAttribute("data-tpl")) { var t = TEMPLATES[+el.getAttribute("data-tpl")]; t[2] = t[2] ? 0 : 1; render(true); return true; }
    return false;
  }
  var SEL = "[data-view],[data-per],[data-inst],[data-back],[data-q],[data-tpl]";
  win.addEventListener("click", function (e) { var el = e.target.closest(SEL); if (el && win.contains(el) && go(el)) used(); });
  win.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var el = e.target.closest(SEL);
    if (!el || el.tagName === "BUTTON" || el.tagName === "INPUT") return;   // у кнопок Enter/пробел работают сами
    e.preventDefault(); if (go(el)) used();
  });
  win.addEventListener("input", function (e) {
    if (!e.target.hasAttribute("data-search")) return;
    st.q = e.target.value; st.open = -1; used();
    var box = main.querySelector("[data-qlist]"); if (box) box.innerHTML = explorerList();
  });
  render();
})();
