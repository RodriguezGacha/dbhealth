/*
 * Настройки сайта DBHealth. Это единственный файл, который нужно заполнить перед публикацией.
 * Пустая строка означает «не настроено»: кнопка показывается заглушкой или скрывается.
 * Секретов здесь нет и быть не должно: всё, что в этом файле, видно любому посетителю.
 * Тексты для посетителей можно задать на двух языках: { ru: "…", en: "…" }.
 */
window.DBH_CONFIG = {
  /* ---------- Скачивание ---------- */
  download: {
    version: "0.4.3",
    file: "DBHealth-0.4.3.zip",
    sizeMb: 191,
    // Прямая ссылка на архив, например
    // "https://github.com/<владелец>/<репозиторий>/releases/download/v0.2.0/DBHealth-0.2.0.zip"
    url: "https://github.com/RodriguezGacha/dbhealth/releases/download/v0.4.3/DBHealth-0.4.3.zip",
    // Страница со списком изменений (GitHub Releases и т. п.), необязательно.
    releaseNotesUrl: "https://github.com/RodriguezGacha/dbhealth/releases/tag/v0.4.3",
    // SHA-256 архива: по нему посетитель сверяет целостность файла.
    sha256: "C4A878389877918784BE306AD221E37733D7C1FD5B6251C8454A6B1152E3FBEF",
    released: "2026-12-07"
  },

  /* ---------- Пожертвования ----------
   * Заполните url у тех площадок, где завели страницу. Остальные оставьте пустыми, они не покажутся.
   * Пока не заполнена ни одна, на сайте видны карточки-заглушки (чтобы оценить вёрстку).
   */
  donate: [
    { id: "boosty",         name: "Boosty",          url: "", note: { ru: "Карты РФ, разовые и регулярные", en: "Russian cards, one-off or monthly" } },
    { id: "cloudtips",      name: "CloudTips",       url: "", note: { ru: "Разовый перевод картой или СБП", en: "One-off card or SBP payment" } },
    { id: "yoomoney",       name: "ЮMoney",          url: "", note: { ru: "Кошелёк или карта",              en: "YooMoney wallet or card" } },
    // PayPal: ссылка вида https://paypal.me/<имя> или кнопка Donate (https://www.paypal.com/donate/?hosted_button_id=…).
    { id: "paypal",         name: "PayPal",          url: "", note: { ru: "Зарубежные карты и счёт PayPal", en: "Cards or PayPal balance" } },
    { id: "kofi",           name: "Ko-fi",           url: "", note: { ru: "Зарубежные карты, PayPal",       en: "International cards, PayPal" } },
    { id: "github",         name: "GitHub Sponsors", url: "", note: { ru: "Для тех, кто на GitHub",         en: "If you are on GitHub" } },
    { id: "opencollective", name: "Open Collective", url: "", note: { ru: "Прозрачный бюджет проекта",      en: "Transparent project budget" } }
  ],

  /* ---------- Криптовалюта ----------
   * Адрес показывается вместе с QR-кодом; QR рисуется в браузере из этого адреса, отдельной картинки нет.
   * Пустой address: блок скрыт. Адрес публичный: по нему любой видит все переводы этого кошелька,
   * поэтому лучше держать для пожертвований отдельный кошелёк.
   * Адрес проверен по контрольной сумме EIP-55 (смешанный регистр букв): опечаток нет.
   */
  crypto: {
    address: "0xA6509037faD3B5CCe330F58aE07162dE4a79D6A8",
    // Личный кошелёк принимает переводы в любой EVM-сети (подтверждено автором 2026-12-01).
    network: { ru: "Ethereum и другие EVM-сети: BNB Chain, Polygon, Arbitrum, Optimism, Base", en: "Ethereum and other EVM networks: BNB Chain, Polygon, Arbitrum, Optimism, Base" },
    coins:   { ru: "ETH, BNB, USDT, USDC и другие токены", en: "ETH, BNB, USDT, USDC and other tokens" }
  },

  /* ---------- Обратная связь ----------
   * provider:
   *   "web3forms": форма шлёт письмо автору через web3forms.com (нужен web3formsKey, он публичный по задумке сервиса);
   *   "formspree": то же через formspree.io (нужен formspreeId вида "xxxxabcd");
   *   "github":    форма открывает новую задачу (issue) в репозитории githubRepo с заполненным текстом;
   *   "mailto":    форма открывает почтовую программу посетителя с письмом на адрес email;
   *   "":          не настроено, форма видна, но вместо отправки показывает подсказку.
   */
  feedback: {
    // Выбрано: Web3Forms (письма вам на почту) плюс ссылки на GitHub для публичных обсуждений.
    provider: "web3forms",
    // Ключ доступа Web3Forms: на https://web3forms.com введите свою почту, ключ придёт письмом.
    // Он публичный по задумке сервиса: по нему можно только отправить письмо вам, прочитать почту нельзя.
    web3formsKey: "e6e596b3-847d-4558-bf73-d45f68568b61",
    formspreeId: "",
    // "владелец/репозиторий" на GitHub. Даёт ссылки на задачи рядом с формой
    // и запасной путь, пока ключ Web3Forms не вписан.
    githubRepo: "RodriguezGacha/dbhealth",
    githubDiscussions: false, // true, если в репозитории включены Discussions
    email: ""                 // только для provider "mailto"
  },

  /* ---------- Статистика посещений ----------
   * GoatCounter (goatcounter.com): без cookies, IP-адрес не сохраняется.
   * goatcounter: код сайта, то есть часть адреса <код>.goatcounter.com. Он публичный.
   * Пустая строка: счётчик выключен, ничего не загружается. Считаются только посещения домена host.
   */
  stats: { goatcounter: "dbhealth",host: "dbhealthmonitor.com" },

  /* ---------- Прочее ---------- */
  // Ссылка на исходники или страницу проекта (необязательно).
  projectUrl: "",
  // Языковые версии: dir это папка версии относительно корня сайта.
  // Основная версия английская (в корне), русская в папке ru/ (решение автора 2026-12-01).
  languages: [
    { code: "en", label: "EN", dir: "" },
    { code: "ru", label: "RU", dir: "ru/" }
  ]
};
