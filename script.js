const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
let languageButtons = document.querySelectorAll("[data-lang]");
const metaDescription = document.querySelector('meta[name="description"]');
const cookieBanner = document.querySelector("[data-cookie-banner]");
const cookiePanel = document.querySelector("[data-cookie-panel]");
const cookieOptions = document.querySelector("[data-cookie-options]");
const mapFrame = document.querySelector(".map-card iframe");
const mapConsent = document.querySelector("[data-map-consent]");
const termsConsent = document.querySelector("#terms-consent");
const termsRequiredLinks = document.querySelectorAll(".terms-required");
const COOKIE_STORAGE_KEY = "colizeumCookieConsent";
const LANGUAGE_PREFERENCE_KEY = "siteLanguagePreference";
const birthdayLanguagePaths = {
  es: "/cumpleanos-gaming-barcelona/",
  ca: "/ca/cumpleanos-gaming-barcelona/",
  ru: "/ru/cumpleanos-gaming-barcelona/",
  zh: "/zh/cumpleanos-gaming-barcelona/",
  en: "/en/cumpleanos-gaming-barcelona/",
};
const corporateLanguagePaths = {
  es: "/team-building-barcelona/",
  ca: "/ca/team-building-barcelona/",
  ru: "/ru/team-building-barcelona/",
  zh: "/zh/team-building-barcelona/",
  en: "/en/team-building-barcelona/",
};

const translations = {
  es: {
    meta: {
      title: "Gaming Center en Barcelona | Colizeum Tetuan Gaming arena E-sports",
      description: "Gaming center en Barcelona con PCs gaming, zona VIP, tarifas por horas y sesiones nocturnas. Visítanos en Gran Via de les Corts Catalanes 661.",
    },
    language: {
      aria: "Idioma",
    },
    nav: {
      aria: "Principal",
      openMenu: "Abrir menú",
      home: "Gaming Center",
      birthdays: "Cumpleaños Gaming",
      corporate: "Empresas",
      about: "Sobre Colizeum",
      prices: "Precios",
      arena: "Arena",
      equipment: "Equipos",
      offers: "Ofertas",
      app: "App",
      contact: "Contacto",
      legal: "Legal",
    },
    hero: {
      eyebrow: "Cyber sport arena en Barcelona",
      text: "Arena de gaming con PCs de alto rendimiento, torneos, bootcamps y zonas Standard y VIP para jugar en equipo.",
      pricesCta: "Ver precios",
      routeCta: "Cómo llegar",
      statsAria: "Datos clave",
      statClub: "cada día",
      statPc: "20 + 5 PC",
      statZones: "Standard y VIP",
    },
    prices: {
      eyebrow: "Tarifas",
      title: "Juega por horas o con paquetes",
      standardZone: "Standard zone",
      vipZone: "VIP zone",
      hour1: "1 hora",
      hours3: "3 horas",
      hours5: "5 horas",
      packageHours: "Los paquetes de 3 y 5 horas de Standard y VIP están disponibles de 14:00 a 20:00.",
      week: "Semana",
      weekend: "Fin de semana",
      nightTitle: "Play all night",
      nightStandard: "Standard: 17 EUR semana / 19.5 EUR fin de semana",
      nightVip: "VIP: 19.5 EUR semana / 21.5 EUR fin de semana",
    },
    arena: {
      imageAlt: "Zona PC de COLIZEUM Barcelona con equipos gaming y luces RGB",
      eyebrow: "La arena",
      title: "Un espacio hecho para competir y pasar la tarde",
      text: "La experiencia está pensada para partidas largas: iluminación ambiental, puestos ordenados, zonas diferenciadas y ambiente de esports sin ruido visual.",
      pointStandard: "2 salas Standard con 10 PCs cada una (20 en total), equipados con RTX 5060.",
      pointVip: "Una sala VIP independiente con 5 PCs y RTX 5070.",
      pointEvents: "Eventos, torneos y activaciones de comunidad.",
    },
    seo: {
      eyebrow: "Gaming in Barcelona",
      title: "Gaming club Barcelona for PC players and esports teams",
      text: "COLIZEUM Barcelona is a gaming club barcelona, gaming arena barcelona, esports center barcelona and gaming center barcelona for players who want high-performance pc gaming barcelona in a dedicated gaming room barcelona.",
      keywordsAria: "Gaming keywords",
      tournamentsTitle: "Tournaments and team play",
      tournamentsText: "Join gaming tournaments barcelona, train with your squad and use the arena for practice sessions, private matches and community events.",
      gamesTitle: "Popular games",
    },
    equipment: {
      eyebrow: "Hardware",
      title: "Equipos listos para partidas exigentes",
      general: "General",
      vip: "VIP",
      standardCount: "20 PCs",
      vipCount: "5 PCs",
      tableEquipment: "Equipo",
      processor: "Procesador",
      gpu: "Tarjeta gráfica",
      ram: "Memoria RAM",
      disk: "Disco duro",
      diskless: "Sistema sin disco",
      keyboard: "Teclado",
      mouse: "Ratón",
      mousepad: "Alfombrilla",
      chair: "Sillón",
      monitor: "Monitor",
      internet: "Internet",
    },
    offers: {
      eyebrow: "Ofertas",
      title: "Planes para venir solo o con tu squad",
      friendTitle: "Trae a un amigo",
      friendText: "Recibe 2 horas gratis por cada amigo que traigas al club.",
      nightTitle: "Horas nocturnas",
      nightText: "Sesiones largas para quienes prefieren jugar tarde.",
      eventsTitle: "Cumpleaños y eventos",
      eventsText: "Formato de arena para grupos, torneos privados y celebraciones.",
    },
    birthday: {
      title: "Cumpleaños gaming en Barcelona",
      text: "Celebra su cumpleaños en COLIZEUM Tetuan BCN con 5–25 jugadores y 3 horas de juego: Standard 20 €, Premium 30 € con comida y bebida, o VIP 40 € con comida, bebida, decoración y una tarjeta regalo con 1 hora gratis para cada participante. Reserva por WhatsApp con al menos una semana de antelación.",
      cta: "Ver paquetes de cumpleaños",
    },
    corporate: {
      title: "Team building gaming en Barcelona",
      text: "Eventos para empresas de 5 a 25 participantes: Casual Gaming, torneos y propuestas a medida. También ofrecemos un presupuesto de juego financiado por la empresa para sus empleados.",
      cta: "Organizar nuestro team building",
    },
    app: {
      eyebrow: "Mobile app",
      title: "C-world en tu teléfono",
      text: "Acceso rápido a las ventajas del club: consulta tu saldo, elige sala y tarifa, sigue las promociones y prepara tu visita desde C-world.",
      badgesAria: "Opciones de descarga de la app",
      appStoreLabel: "Descargar en",
      googlePlayLabel: "Disponible en",
      phoneTitle: "Club balance",
      phoneOffer: "Bring a friend: +2h",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Ven a jugar en Barcelona",
      text: "Gran Via de les Corts Catalanes 661, Barcelona. Escríbenos por WhatsApp o llama al club para confirmar horario y disponibilidad.",
      mapAria: "Mapa de COLIZEUM Barcelona",
    },
    footer: {
      text: "Arena gaming en Barcelona.",
    },
  },
  ca: {
    meta: {
      title: "Gaming Center en Barcelona | Colizeum Tetuan Gaming arena E-sports",
      description: "Gaming center en Barcelona amb PCs gaming, zona VIP, tarifes per hores i sessions nocturnes. Visita'ns a Gran Via de les Corts Catalanes 661.",
    },
    language: {
      aria: "Idioma",
    },
    nav: {
      aria: "Principal",
      openMenu: "Obrir menú",
      home: "Centre gaming",
      birthdays: "Aniversaris gaming",
      corporate: "Empreses",
      about: "Sobre Colizeum",
      prices: "Preus",
      arena: "Arena",
      equipment: "Equips",
      offers: "Ofertes",
      app: "App",
      contact: "Contacte",
      legal: "Legal",
    },
    hero: {
      eyebrow: "Cyber sport arena a Barcelona",
      text: "Arena gaming amb PCs d'alt rendiment, tornejos, bootcamps i zones Standard i VIP per jugar en equip.",
      pricesCta: "Veure preus",
      routeCta: "Com arribar",
      statsAria: "Dades clau",
      statClub: "cada dia",
      statPc: "20 + 5 PC",
      statZones: "Standard i VIP",
    },
    prices: {
      eyebrow: "Tarifes",
      title: "Juga per hores o amb paquets",
      standardZone: "Zona Standard",
      vipZone: "Zona VIP",
      hour1: "1 hora",
      hours3: "3 hores",
      hours5: "5 hores",
      packageHours: "Els paquets de 3 i 5 hores de Standard i VIP estan disponibles de 14:00 a 20:00.",
      week: "Entre setmana",
      weekend: "Cap de setmana",
      nightTitle: "Juga tota la nit",
      nightStandard: "Standard: 17 EUR entre setmana / 19.5 EUR cap de setmana",
      nightVip: "VIP: 19.5 EUR entre setmana / 21.5 EUR cap de setmana",
    },
    arena: {
      imageAlt: "Zona PC de COLIZEUM Barcelona amb equips gaming i llums RGB",
      eyebrow: "L'arena",
      title: "Un espai fet per competir i passar la tarda",
      text: "L'experiència està pensada per a partides llargues: il·luminació ambiental, llocs ordenats, zones diferenciades i ambient d'esports sense soroll visual.",
      pointStandard: "2 sales Standard amb 10 PCs cadascuna (20 en total), amb RTX 5060.",
      pointVip: "Una sala VIP independent amb 5 PCs i RTX 5070.",
      pointEvents: "Esdeveniments, tornejos i activacions de comunitat.",
    },
    seo: {
      eyebrow: "Gaming a Barcelona",
      title: "Gaming club Barcelona per a jugadors de PC i equips d'esports",
      text: "COLIZEUM Barcelona és un gaming club barcelona, gaming arena barcelona, esports center barcelona i gaming center barcelona per a jugadors que busquen pc gaming barcelona d'alt rendiment en una gaming room barcelona dedicada.",
      keywordsAria: "Paraules clau de gaming",
      tournamentsTitle: "Tornejos i joc en equip",
      tournamentsText: "Participa en gaming tournaments barcelona, entrena amb el teu squad i utilitza l'arena per a pràctiques, partides privades i esdeveniments de comunitat.",
      gamesTitle: "Jocs populars",
    },
    equipment: {
      eyebrow: "Hardware",
      title: "Equips preparats per a partides exigents",
      general: "General",
      vip: "VIP",
      standardCount: "20 PCs",
      vipCount: "5 PCs",
      tableEquipment: "Equip",
      processor: "Processador",
      gpu: "Targeta gràfica",
      ram: "Memòria RAM",
      disk: "Disc dur",
      diskless: "Sistema sense disc",
      keyboard: "Teclat",
      mouse: "Ratolí",
      mousepad: "Catifa",
      chair: "Cadira",
      monitor: "Monitor",
      internet: "Internet",
    },
    offers: {
      eyebrow: "Ofertes",
      title: "Plans per venir sol o amb el teu squad",
      friendTitle: "Porta un amic",
      friendText: "Rep 2 hores gratis per cada amic que portis al club.",
      nightTitle: "Hores nocturnes",
      nightText: "Sessions llargues per a qui prefereix jugar tard.",
      eventsTitle: "Aniversaris i esdeveniments",
      eventsText: "Format d'arena per a grups, tornejos privats i celebracions.",
    },
    birthday: {
      title: "Aniversaris gaming a Barcelona",
      text: "Celebra el seu aniversari a COLIZEUM Tetuan BCN amb 5–25 jugadors i 3 hores de joc: Standard 20 €, Premium 30 € amb menjar i beguda, o VIP 40 € amb menjar, beguda, decoració i una targeta regal amb 1 hora gratis per a cada participant. Reserva per WhatsApp amb almenys una setmana d’antelació.",
      cta: "Veure paquets d’aniversari",
    },
    corporate: {
      title: "Team building gaming a Barcelona",
      text: "Esdeveniments per a empreses de 5 a 25 participants: Casual Gaming, tornejos i propostes a mida. També oferim un pressupost de joc finançat per l’empresa per als seus empleats.",
      cta: "Organitzar el nostre team building",
    },
    app: {
      eyebrow: "App mòbil",
      title: "C-world al teu telèfon",
      text: "Accés ràpid als avantatges del club: consulta el saldo, tria sala i tarifa, segueix les promocions i prepara la visita des de C-world.",
      badgesAria: "Opcions de descàrrega de l'app",
      appStoreLabel: "Descarregar a",
      googlePlayLabel: "Disponible a",
      phoneTitle: "Saldo del club",
      phoneOffer: "Porta un amic: +2h",
    },
    contact: {
      eyebrow: "Contacte",
      title: "Vine a jugar a Barcelona",
      text: "Gran Via de les Corts Catalanes 661, Barcelona. Escriu-nos per WhatsApp o truca al club per confirmar horari i disponibilitat.",
      mapAria: "Mapa de COLIZEUM Barcelona",
    },
    footer: {
      text: "Arena gaming a Barcelona.",
    },
  },
  ru: {
    meta: {
      title: "Gaming Center en Barcelona | Colizeum Tetuan Gaming arena E-sports",
      description: "Gaming center en Barcelona с игровыми ПК, VIP-зоной, почасовыми тарифами и ночными сессиями. Gran Via de les Corts Catalanes 661.",
    },
    language: {
      aria: "Язык",
    },
    nav: {
      aria: "Главное меню",
      openMenu: "Открыть меню",
      home: "Игровой центр",
      birthdays: "Дни рождения",
      corporate: "Для компаний",
      about: "О Colizeum",
      prices: "Цены",
      arena: "Арена",
      equipment: "Оборудование",
      offers: "Акции",
      app: "Приложение",
      contact: "Контакты",
      legal: "Правовая информация",
    },
    hero: {
      eyebrow: "Киберспортивная арена в Барселоне",
      text: "Игровая арена с мощными ПК, турнирами, буткемпами и зонами Standard и VIP для командной игры.",
      pricesCta: "Смотреть цены",
      routeCta: "Как добраться",
      statsAria: "Ключевые данные",
      statClub: "ежедневно",
      statPc: "20 + 5 ПК",
      statZones: "Standard и VIP",
    },
    prices: {
      eyebrow: "Тарифы",
      title: "Играйте по часам или пакетами",
      standardZone: "Зона Standard",
      vipZone: "Зона VIP",
      hour1: "1 час",
      hours3: "3 часа",
      hours5: "5 часов",
      packageHours: "Пакеты на 3 и 5 часов в Standard и VIP действуют с 14:00 до 20:00.",
      week: "Будни",
      weekend: "Выходные",
      nightTitle: "Играй всю ночь",
      nightStandard: "Standard: 17 EUR в будни / 19.5 EUR в выходные",
      nightVip: "VIP: 19.5 EUR в будни / 21.5 EUR в выходные",
    },
    arena: {
      imageAlt: "PC-зона COLIZEUM Barcelona с игровыми компьютерами и RGB-подсветкой",
      eyebrow: "Арена",
      title: "Пространство для соревнований и долгих игровых сессий",
      text: "Зал рассчитан на длинные игровые сессии: атмосферная подсветка, аккуратные места, разные зоны и киберспортивная атмосфера без визуального шума.",
      pointStandard: "Два зала Standard по 10 ПК (20 всего) с RTX 5060.",
      pointVip: "Отдельная комната VIP на 5 ПК с RTX 5070.",
      pointEvents: "Ивенты, турниры и активности комьюнити.",
    },
    seo: {
      eyebrow: "Gaming in Barcelona",
      title: "Gaming club Barcelona для PC-игроков и esports-команд",
      text: "COLIZEUM Barcelona это gaming club barcelona, gaming arena barcelona, esports center barcelona и gaming center barcelona для игроков, которым нужен мощный pc gaming barcelona в отдельном gaming room barcelona.",
      keywordsAria: "Gaming keywords",
      tournamentsTitle: "Турниры и командная игра",
      tournamentsText: "Участвуйте в gaming tournaments barcelona, тренируйтесь со своей командой и используйте арену для практики, приватных матчей и событий комьюнити.",
      gamesTitle: "Популярные игры",
    },
    equipment: {
      eyebrow: "Железо",
      title: "Оборудование для требовательных игр",
      general: "Общий зал",
      vip: "VIP",
      standardCount: "20 ПК",
      vipCount: "5 ПК",
      tableEquipment: "Оборудование",
      processor: "Процессор",
      gpu: "Видеокарта",
      ram: "Оперативная память",
      disk: "Диск",
      diskless: "Система без диска",
      keyboard: "Клавиатура",
      mouse: "Мышь",
      mousepad: "Коврик",
      chair: "Кресло",
      monitor: "Монитор",
      internet: "Интернет",
    },
    offers: {
      eyebrow: "Акции",
      title: "Приходите один или со своей командой",
      friendTitle: "Приведи друга",
      friendText: "Получите 2 часа бесплатно за каждого друга, которого приведёте в клуб.",
      nightTitle: "Ночные часы",
      nightText: "Длинные сессии для тех, кто любит играть поздно.",
      eventsTitle: "Дни рождения и события",
      eventsText: "Формат арены для групп, частных турниров и праздников.",
    },
    birthday: {
      title: "Детский день рождения в Барселоне",
      text: "День рождения в COLIZEUM Tetuan BCN для 5–25 игроков: 3 часа игры во всех пакетах. Standard — 20 €, Premium — 30 € с едой и напитком, VIP — 40 € с едой, напитком, оформлением и подарочной картой с 1 бесплатным часом каждому участнику. Бронируйте через WhatsApp минимум за неделю.",
      cta: "Посмотреть пакеты для дня рождения",
    },
    corporate: {
      title: "Игровой тимбилдинг в Барселоне",
      text: "Мероприятия для компаний от 5 до 25 участников: Casual Gaming, турниры и индивидуальные форматы. Также предлагаем оплаченный компанией игровой бюджет для сотрудников.",
      cta: "Организовать тимбилдинг",
    },
    app: {
      eyebrow: "Мобильное приложение",
      title: "C-world в твоём телефоне",
      text: "Быстрый доступ к преимуществам клуба: проверяйте баланс, выбирайте зал и тариф, следите за акциями и готовьте визит через C-world.",
      badgesAria: "Варианты загрузки приложения",
      appStoreLabel: "Загрузить в",
      googlePlayLabel: "Скачать в",
      phoneTitle: "Баланс клуба",
      phoneOffer: "Приведи друга: +2ч",
    },
    contact: {
      eyebrow: "Контакты",
      title: "Приходите играть в Барселоне",
      text: "Gran Via de les Corts Catalanes 661, Barcelona. Напишите нам в WhatsApp или позвоните в клуб, чтобы уточнить расписание и наличие мест.",
      mapAria: "Карта COLIZEUM Barcelona",
    },
    footer: {
      text: "Игровая арена в Барселоне.",
    },
  },
  zh: {
    meta: {
      title: "Gaming Center en Barcelona | Colizeum Tetuan Gaming arena E-sports",
      description: "Gaming center en Barcelona，配备电竞电脑、VIP 区、按小时价格和夜间时段。地址 Gran Via de les Corts Catalanes 661。",
    },
    language: {
      aria: "语言",
    },
    nav: {
      aria: "主导航",
      openMenu: "打开菜单",
      home: "电竞中心",
      birthdays: "生日派对",
      corporate: "企业活动",
      about: "关于 Colizeum",
      prices: "价格",
      arena: "场馆",
      equipment: "设备",
      offers: "优惠",
      app: "App",
      contact: "联系",
      legal: "法律信息",
    },
    hero: {
      eyebrow: "巴塞罗那电竞馆",
      text: "配备高性能电脑的电竞空间，提供赛事、训练营以及 Standard 和 VIP 团队游戏区域。",
      pricesCta: "查看价格",
      routeCta: "如何到达",
      statsAria: "关键信息",
      statClub: "每天营业",
      statPc: "20 + 5 台电脑",
      statZones: "Standard 和 VIP",
    },
    prices: {
      eyebrow: "价格",
      title: "按小时游玩，也可选择套餐",
      standardZone: "Standard 区",
      vipZone: "VIP 区",
      hour1: "1 小时",
      hours3: "3 小时",
      hours5: "5 小时",
      packageHours: "Standard 和 VIP 的 3 小时及 5 小时套餐适用时段为 14:00 至 20:00。",
      week: "工作日",
      weekend: "周末",
      nightTitle: "通宵畅玩",
      nightStandard: "Standard：工作日 17 EUR / 周末 19.5 EUR",
      nightVip: "VIP：工作日 19.5 EUR / 周末 21.5 EUR",
    },
    arena: {
      imageAlt: "COLIZEUM Barcelona 电脑区，配备电竞设备和 RGB 灯光",
      eyebrow: "场馆",
      title: "为竞技和长时间游戏打造的空间",
      text: "这里适合长时间对战：氛围灯光、整洁座位、不同区域，以及清爽的电竞环境。",
      pointStandard: "2 间 Standard 游戏厅，每间 10 台电脑（共 20 台），配备 RTX 5060。",
      pointVip: "独立 VIP 房间配有 5 台电脑和 RTX 5070。",
      pointEvents: "活动、赛事和社群项目。",
    },
    seo: {
      eyebrow: "巴塞罗那电竞",
      title: "面向 PC 玩家和电竞队伍的 gaming club Barcelona",
      text: "COLIZEUM Barcelona 是 gaming club barcelona、gaming arena barcelona、esports center barcelona 和 gaming center barcelona，适合想在专业 gaming room barcelona 体验高性能 pc gaming barcelona 的玩家。",
      keywordsAria: "电竞关键词",
      tournamentsTitle: "赛事和团队训练",
      tournamentsText: "参加 gaming tournaments barcelona，和你的队伍训练，也可以把场馆用于练习、私人比赛和社群活动。",
      gamesTitle: "热门游戏",
    },
    equipment: {
      eyebrow: "硬件",
      title: "满足高要求游戏的设备",
      general: "普通区",
      vip: "VIP",
      standardCount: "20 台电脑",
      vipCount: "5 台电脑",
      tableEquipment: "设备",
      processor: "处理器",
      gpu: "显卡",
      ram: "内存",
      disk: "硬盘",
      diskless: "无盘系统",
      keyboard: "键盘",
      mouse: "鼠标",
      mousepad: "鼠标垫",
      chair: "座椅",
      monitor: "显示器",
      internet: "网络",
    },
    offers: {
      eyebrow: "优惠",
      title: "一个人来，或和你的队友一起来",
      friendTitle: "带朋友来",
      friendText: "每带一位朋友到俱乐部，即可获得 2 小时免费时间。",
      nightTitle: "夜间时段",
      nightText: "适合喜欢晚点开玩的长时间游戏。",
      eventsTitle: "生日和活动",
      eventsText: "适合团体、私人赛事和庆祝活动的电竞馆形式。",
    },
    birthday: {
      title: "巴塞罗那儿童电竞生日派对",
      text: "在COLIZEUM Tetuan BCN庆祝生日，适合5至25人，所有套餐均为3小时。Standard每人20欧元，Premium 30欧元含餐点和饮品，VIP 40欧元另含派对布置及每位参与者1张含1小时免费游戏的礼品卡。请至少提前一周通过WhatsApp预约。",
      cta: "查看生日套餐",
    },
    corporate: {
      title: "巴塞罗那电竞团建",
      text: "适合5至25人的企业活动：Casual Gaming、比赛及定制方案。另可安排由公司为员工支付的游戏预算。",
      cta: "筹备团队活动",
    },
    app: {
      eyebrow: "移动应用",
      title: "手机里的 C-world",
      text: "快速使用俱乐部权益：查看余额、选择大厅和价格、关注优惠，并通过 C-world 准备到店游玩。",
      badgesAria: "应用下载选项",
      appStoreLabel: "下载于",
      googlePlayLabel: "获取于",
      phoneTitle: "俱乐部余额",
      phoneOffer: "带朋友来：+2小时",
    },
    contact: {
      eyebrow: "联系",
      title: "来巴塞罗那一起玩",
      text: "Gran Via de les Corts Catalanes 661, Barcelona。可通过 WhatsApp 联系我们，或致电俱乐部确认营业时间和空位。",
      mapAria: "COLIZEUM Barcelona 地图",
    },
    footer: {
      text: "巴塞罗那电竞馆。",
    },
  },
  en: {
    meta: {
      title: "PC Gaming Centre in Barcelona | COLIZEUM Tetuan",
      description: "Play on high-performance PCs in Barcelona. Hourly rates, Standard and VIP rooms, and overnight sessions at Gran Via de les Corts Catalanes 661.",
    },
    language: { aria: "Language" },
    nav: {
      aria: "Main navigation", openMenu: "Open menu", home: "Gaming Centre",
      birthdays: "Gaming Birthdays", corporate: "Corporate Events", about: "About Colizeum",
      prices: "Prices", arena: "Arena", equipment: "Equipment", offers: "Offers",
      app: "App", contact: "Contact", legal: "Legal",
    },
    hero: {
      eyebrow: "Esports arena in Barcelona",
      text: "High-performance gaming PCs, tournaments, bootcamps, and Standard and VIP rooms for team play.",
      pricesCta: "See prices", routeCta: "Get directions", statsAria: "At a glance",
      statClub: "every day", statPc: "20 + 5 PCs", statZones: "Standard and VIP",
    },
    prices: {
      eyebrow: "Rates", title: "Play by the hour or choose a pass", standardZone: "Standard room",
      vipZone: "VIP room", hour1: "1 hour", hours3: "3 hours", hours5: "5 hours",
      packageHours: "Standard and VIP 3-hour and 5-hour passes are available from 14:00 to 20:00.",
      week: "Weekdays", weekend: "Weekend", nightTitle: "Play all night",
      nightStandard: "Standard: €17 weekdays / €19.50 weekend",
      nightVip: "VIP: €19.50 weekdays / €21.50 weekend",
    },
    arena: {
      imageAlt: "COLIZEUM Barcelona gaming room with PCs and RGB lighting",
      eyebrow: "The arena", title: "A place to compete and play with friends",
      text: "Settle in for a long session with ambient lighting, dedicated gaming stations, and separate rooms.",
      pointStandard: "Two Standard rooms, each with 10 RTX 5060 PCs (20 in total).",
      pointVip: "A separate VIP room with five RTX 5070 PCs.",
      pointEvents: "Events, tournaments and community activities.",
    },
    seo: {
      eyebrow: "Gaming in Barcelona", title: "PC gaming and esports in Barcelona",
      text: "Play on high-performance PCs at COLIZEUM Barcelona, whether you are visiting on your own or training with your team.",
      keywordsAria: "Gaming topics", tournamentsTitle: "Tournaments and team play",
      tournamentsText: "Enter local tournaments, practise with your squad, or meet up for private matches and community events.",
      gamesTitle: "Popular games",
    },
    equipment: {
      eyebrow: "Hardware", title: "PCs built for competitive gaming", general: "Standard",
      vip: "VIP", standardCount: "20 PCs", vipCount: "5 PCs", tableEquipment: "Equipment",
      processor: "Processor", gpu: "Graphics card", ram: "RAM", disk: "Storage",
      diskless: "Diskless system", keyboard: "Keyboard", mouse: "Mouse", mousepad: "Mouse pad",
      chair: "Chair", monitor: "Monitor", internet: "Internet",
    },
    offers: {
      eyebrow: "Offers", title: "Play solo or bring your squad",
      friendTitle: "Bring a friend", friendText: "Get two free hours for every friend you bring to the club.",
      nightTitle: "Overnight sessions", nightText: "Extended sessions for players who prefer to play late.",
      eventsTitle: "Birthdays and events", eventsText: "Gaming sessions for groups, private tournaments and celebrations.",
    },
    birthday: {
      title: "Gaming birthdays in Barcelona",
      text: "Celebrate with 5–25 players and three hours of PC gaming. Standard costs €20, Premium €30 with food and a drink, and VIP €40 with food, a drink, decorations and a one-hour gaming voucher for each player. Contact us on WhatsApp at least a week in advance.",
      cta: "See birthday packages",
    },
    corporate: {
      title: "Gaming team building in Barcelona",
      text: "Corporate events for 5–25 participants, including casual gaming, tournaments and custom formats. Companies can also sponsor gaming time for employees.",
      cta: "Plan a team-building event",
    },
    app: {
      eyebrow: "Mobile app", title: "C-world on your phone",
      text: "Check your balance, choose a room and rate, see offers, and plan your visit in C-world.",
      badgesAria: "App download options", appStoreLabel: "Download on the", googlePlayLabel: "Get it on",
      phoneTitle: "Club balance", phoneOffer: "Bring a friend: +2h",
    },
    contact: {
      eyebrow: "Contact", title: "Visit us in Barcelona",
      text: "Gran Via de les Corts Catalanes 661, Barcelona. Call or message us on WhatsApp to check opening hours and availability.",
      mapAria: "Map of COLIZEUM Barcelona",
    },
    footer: { text: "PC gaming arena in Barcelona." },
  },
};

const staticTextTranslations = {
  "Publicidad personalizada (requiere Analítica y Publicidad)": {
    ca: "Publicitat personalitzada (cal activar Analítica i Publicitat)",
    ru: "Персонализированная реклама (нужны «Аналитика» и «Реклама»)",
    zh: "个性化广告（需同时允许分析和广告）",
    en: "Personalised advertising (requires Analytics and Advertising)",
  },
  "La publicidad personalizada es opcional y se activa por separado en Configurar.": {
    ca: "La publicitat personalitzada és opcional i s’activa per separat a Configura.",
    ru: "Персонализированную рекламу можно отдельно включить в настройках cookies.",
    zh: "个性化广告为可选项，可在设置中单独启用。",
    en: "Personalised advertising is optional. Turn it on separately in Settings.",
  },
  "Si activas Publicidad personalizada junto con Analítica y Publicidad, Google puede asociar las visitas al sitio con datos de cuentas de Google de usuarios con sesión iniciada que hayan dado su consentimiento. Usamos esta función para crear audiencias en Google Ads y mostrar anuncios a quienes ya visitaron el sitio. Puedes retirar tu permiso desde Configurar cookies.": {
    ca: "Si actives Publicitat personalitzada juntament amb Analítica i Publicitat, Google pot associar les visites al web amb dades de comptes de Google amb sessió iniciada i consentiment. Fem servir aquesta funció per crear audiències a Google Ads i mostrar anuncis a les persones que ja han visitat el web. Pots retirar el permís des de Configura les galetes.",
    ru: "Если вы разрешите персонализированную рекламу, аналитику и рекламу, Google может связать посещения сайта с данными вошедших в аккаунт Google пользователей, давших согласие. Мы используем это для создания аудиторий в Google Ads и показа рекламы тем, кто уже посетил сайт. Согласие можно отозвать в настройках cookies.",
    zh: "如果你同时允许个性化广告、分析和广告，Google 可能会将网站访问与已登录并同意该用途的 Google 账号数据关联。我们使用此功能在 Google Ads 中创建受众，并向曾访问过本网站的用户展示广告。你可在 Cookie 设置中撤回许可。",
    en: "If you enable Personalised advertising along with Analytics and Advertising, Google may associate website visits with Google Account data for signed-in users who have consented. We use this feature to build audiences in Google Ads and show ads to previous visitors. You can withdraw permission in Cookie settings.",
  },
  "Gaming Center en Barcelona": {
    en: "Gaming Centre in Barcelona",
    ca: "Centre gaming a Barcelona",
    ru: "Игровой центр в Барселоне",
    zh: "巴塞罗那电竞中心",
  },
  "Gran Via 661": {
    en: "Gran Via 661",
    ca: "Gran Via 661",
    ru: "Gran Via 661",
    zh: "Gran Via 661",
  },
  "Juegos": {
    en: "Games",
    ca: "Jocs",
    ru: "Игры",
    zh: "游戏",
  },
  "Juegos disponibles": {
    en: "Available games",
    ca: "Jocs disponibles",
    ru: "Доступные игры",
    zh: "可玩的游戏",
  },
  "En Colizeum Barcelona puedes jugar a algunos de los títulos competitivos más populares, como Valorant, Counter-Strike 2, League of Legends y Dota 2. Consulta en el club la disponibilidad actual de juegos.": {
    en: "Play popular competitive games at Colizeum Barcelona, including Valorant, Counter-Strike 2, League of Legends and Dota 2. Ask the club which games are currently available.",
    ca: "A Colizeum Barcelona pots jugar a alguns dels títols competitius més populars, com Valorant, Counter-Strike 2, League of Legends i Dota 2. Consulta al club la disponibilitat actual dels jocs.",
    ru: "В Colizeum Barcelona можно играть в популярные соревновательные игры, включая Valorant, Counter-Strike 2, League of Legends и Dota 2. Актуальную доступность игр уточняйте в клубе.",
    zh: "在 Colizeum Barcelona，你可以体验 Valorant、Counter-Strike 2、League of Legends 和 Dota 2 等热门竞技游戏。具体可玩游戏请到店确认。",
  },
  "Cumpleaños Gaming": {
    en: "Gaming Birthdays",
    ca: "Aniversaris gaming",
    ru: "Дни рождения",
    zh: "电竞生日",
  },
  "Cumpleaños gaming en Barcelona": {
    en: "Gaming birthdays in Barcelona",
    ca: "Aniversaris gaming a Barcelona",
    ru: "День рождения в игровом формате в Барселоне",
    zh: "巴塞罗那电竞生日派对",
  },
  "Celebra un cumpleaños gaming en Colizeum Barcelona con PCs gaming, juegos multijugador y espacio para jugar en grupo.": {
    en: "Celebrate a birthday at Colizeum Barcelona with gaming PCs, multiplayer games and room for your group to play together.",
    ca: "Celebra un aniversari gaming a Colizeum Barcelona amb PCs gaming, jocs multijugador i espai per jugar en grup.",
    ru: "Отпразднуйте день рождения в Colizeum Barcelona: игровые ПК, мультиплеер и пространство для игры компанией.",
    zh: "在 Colizeum Barcelona 举办电竞生日派对：电竞电脑、多人游戏和适合团队游玩的空间。",
  },
  "Más información": {
    en: "Learn more",
    ca: "Més informació",
    ru: "Подробнее",
    zh: "了解更多",
  },
  "App Store": {
    en: "App Store",
    ca: "App Store",
    ru: "App Store",
    zh: "App Store",
  },
  "Google Play": {
    en: "Google Play",
    ca: "Google Play",
    ru: "Google Play",
    zh: "Google Play",
  },
  "Club balance": {
    en: "Club balance",
    ca: "Saldo del club",
    ru: "Баланс клуба",
    zh: "俱乐部余额",
  },
  "WhatsApp": {
    en: "WhatsApp",
    ca: "WhatsApp",
    ru: "WhatsApp",
    zh: "WhatsApp",
  },
  "Contacto y ubicación": {
    en: "Contact and location",
    ca: "Contacte i ubicació",
    ru: "Контакты и адрес",
    zh: "联系和地址",
  },
  "He leído y acepto los": {
    en: "I have read and accept the",
    ca: "He llegit i accepto els",
    ru: "Я прочитал(а) и принимаю",
    zh: "我已阅读并接受",
  },
  "Términos y Condiciones Generales": {
    en: "General Terms and Conditions",
    ca: "Termes i Condicions Generals",
    ru: "Общие условия",
    zh: "通用条款与条件",
  },
  "Términos y Condiciones Generales.": {
    en: "General Terms and Conditions.",
    ca: "Termes i Condicions Generals.",
    ru: "Общие условия.",
    zh: "通用条款与条件。",
  },
  "Legal": {
    en: "Legal",
    ca: "Legal",
    ru: "Правовая информация",
    zh: "法律信息",
  },
  "Información legal y privacidad": {
    en: "Legal and privacy information",
    ca: "Informació legal i privacitat",
    ru: "Правовая информация и конфиденциальность",
    zh: "法律信息和隐私",
  },
  "Documentos informativos del sitio web de COLIZEUM Barcelona, operado por VAYRON GAMING, S.L.": {
    en: "Website information for COLIZEUM Barcelona, operated by VAYRON GAMING, S.L.",
    ca: "Documents informatius del lloc web de COLIZEUM Barcelona, operat per VAYRON GAMING, S.L.",
    ru: "Информационные документы сайта COLIZEUM Barcelona, которым управляет VAYRON GAMING, S.L.",
    zh: "COLIZEUM Barcelona 网站信息文件，由 VAYRON GAMING, S.L. 运营。",
  },
  "Política de Privacidad": {
    en: "Privacy Policy",
    ca: "Política de Privacitat",
    ru: "Политика конфиденциальности",
    zh: "隐私政策",
  },
  "Responsable:": {
    en: "Controller:",
    ca: "Responsable:",
    ru: "Ответственный:",
    zh: "负责人：",
  },
  "Domicilio fiscal:": {
    en: "Registered address:",
    ca: "Domicili fiscal:",
    ru: "Юридический адрес:",
    zh: "税务地址：",
  },
  "Contacto de privacidad:": {
    en: "Privacy contact:",
    ca: "Contacte de privacitat:",
    ru: "Контакт по вопросам приватности:",
    zh: "隐私联系邮箱：",
  },
  "Datos tratados:": {
    en: "Data processed:",
    ca: "Dades tractades:",
    ru: "Обрабатываемые данные:",
    zh: "处理的数据：",
  },
  "datos que el usuario facilite voluntariamente al llamar, escribir por WhatsApp o contactar con el club.": {
    en: "information you voluntarily provide when calling, messaging on WhatsApp or contacting the club.",
    ca: "dades que l'usuari faciliti voluntàriament en trucar, escriure per WhatsApp o contactar amb el club.",
    ru: "данные, которые пользователь добровольно предоставляет при звонке, обращении в WhatsApp или контакте с клубом.",
    zh: "用户在致电、通过 WhatsApp 联系或与俱乐部联系时自愿提供的数据。",
  },
  "Finalidades:": {
    en: "Purposes:",
    ca: "Finalitats:",
    ru: "Цели:",
    zh: "目的：",
  },
  "atender consultas, informar sobre disponibilidad, gestionar reservas o eventos solicitados y mantener la relación comercial.": {
    en: "respond to enquiries, provide information about availability, handle requested bookings or events, and maintain the business relationship.",
    ca: "atendre consultes, informar sobre disponibilitat, gestionar reserves o esdeveniments sol·licitats i mantenir la relació comercial.",
    ru: "обработка запросов, информирование о доступности, управление бронями или мероприятиями и поддержание деловых отношений.",
    zh: "回复咨询、告知可用性、处理预订或活动请求并维护商业关系。",
  },
  "Base jurídica:": {
    en: "Legal basis:",
    ca: "Base jurídica:",
    ru: "Правовое основание:",
    zh: "法律依据：",
  },
  "solicitud precontractual o contractual del usuario, interés legítimo en responder comunicaciones y consentimiento cuando sea necesario.": {
    en: "your pre-contractual or contractual request, legitimate interest in responding to communications, and consent where required.",
    ca: "sol·licitud precontractual o contractual de l'usuari, interès legítim a respondre comunicacions i consentiment quan sigui necessari.",
    ru: "преддоговорный или договорный запрос пользователя, законный интерес в ответе на обращения и согласие, когда оно необходимо.",
    zh: "用户的合同前或合同请求、回复沟通的合法利益，以及必要时的同意。",
  },
  "Conservación:": {
    en: "Retention:",
    ca: "Conservació:",
    ru: "Хранение:",
    zh: "保存期限：",
  },
  "durante el tiempo necesario para atender la solicitud y cumplir obligaciones legales aplicables.": {
    en: "for as long as needed to handle your request and meet applicable legal obligations.",
    ca: "durant el temps necessari per atendre la sol·licitud i complir les obligacions legals aplicables.",
    ru: "в течение срока, необходимого для обработки запроса и соблюдения применимых юридических обязательств.",
    zh: "在处理请求和履行适用法律义务所需期间内保存。",
  },
  "Derechos:": {
    en: "Rights:",
    ca: "Drets:",
    ru: "Права:",
    zh: "权利：",
  },
  "acceso, rectificación, supresión, oposición, limitación, portabilidad y reclamación ante la Agencia Española de Protección de Datos.": {
    en: "access, rectification, erasure, objection, restriction, portability and the right to complain to the Spanish Data Protection Agency.",
    ca: "accés, rectificació, supressió, oposició, limitació, portabilitat i reclamació davant l'Agència Espanyola de Protecció de Dades.",
    ru: "доступ, исправление, удаление, возражение, ограничение, переносимость и жалоба в Испанское агентство по защите данных.",
    zh: "访问、更正、删除、反对、限制处理、数据可携带，以及向西班牙数据保护局投诉。",
  },
  "Aviso Legal": {
    en: "Legal Notice",
    ca: "Avís Legal",
    ru: "Правовое уведомление",
    zh: "法律声明",
  },
  "Sitio web:": {
    en: "Website:",
    ca: "Lloc web:",
    ru: "Сайт:",
    zh: "网站：",
  },
  "Titular:": {
    en: "Operator:",
    ca: "Titular:",
    ru: "Владелец:",
    zh: "所有者：",
  },
  "Domicilio fiscal y del club:": {
    en: "Registered and club address:",
    ca: "Domicili fiscal i del club:",
    ru: "Юридический адрес и адрес клуба:",
    zh: "税务地址和俱乐部地址：",
  },
  "Teléfono:": {
    en: "Phone:",
    ca: "Telèfon:",
    ru: "Телефон:",
    zh: "电话：",
  },
  "Email:": {
    en: "Email:",
    ca: "Email:",
    ru: "Email:",
    zh: "邮箱：",
  },
  "El contenido del sitio tiene carácter informativo. Los precios, promociones y disponibilidad pueden cambiar y deben confirmarse con el club.": {
    en: "This website is for information. Prices, offers and availability may change and should be confirmed with the club.",
    ca: "El contingut del lloc és informatiu. Els preus, promocions i disponibilitat poden canviar i s'han de confirmar amb el club.",
    ru: "Информация на сайте носит справочный характер. Цены, акции и наличие мест могут меняться, их нужно подтверждать в клубе.",
    zh: "网站内容仅供参考。价格、优惠和可用性可能变更，请向俱乐部确认。",
  },
  "Términos y Condiciones": {
    en: "Terms and Conditions",
    ca: "Termes i Condicions",
    ru: "Условия",
    zh: "条款与条件",
  },
  "El acceso al club, uso de equipos y participación en eventos queda sujeto a disponibilidad, normas internas de convivencia, respeto al personal y al resto de usuarios.": {
    en: "Access to the club, use of equipment and participation in events are subject to availability, house rules and respectful conduct towards staff and other visitors.",
    ca: "L'accés al club, l'ús dels equips i la participació en esdeveniments depenen de la disponibilitat, les normes internes de convivència i el respecte al personal i a la resta d'usuaris.",
    ru: "Доступ в клуб, использование оборудования и участие в мероприятиях зависят от доступности, внутренних правил и уважительного отношения к персоналу и другим посетителям.",
    zh: "进入俱乐部、使用设备和参加活动取决于可用性、内部规则，以及对工作人员和其他用户的尊重。",
  },
  "Los menores de edad deberán cumplir las condiciones de acceso aplicables y, cuando proceda, contar con autorización de su representante legal.": {
    en: "Minors must meet the applicable admission requirements and obtain authorisation from their legal representative where required.",
    ca: "Els menors d'edat hauran de complir les condicions d'accés aplicables i, quan correspongui, disposar d'autorització del seu representant legal.",
    ru: "Несовершеннолетние должны соблюдать применимые условия доступа и, при необходимости, иметь разрешение законного представителя.",
    zh: "未成年人须遵守适用的进入条件，必要时需获得法定监护人授权。",
  },
  "El usuario se compromete a usar los equipos de forma responsable y a no instalar software, modificar configuraciones, acceder a contenidos ilícitos ni dañar material del club.": {
    en: "Please use equipment responsibly. Do not install software, change settings, access unlawful content or damage club property.",
    ca: "L'usuari es compromet a utilitzar els equips de manera responsable i a no instal·lar programari, modificar configuracions, accedir a continguts il·lícits ni danyar material del club.",
    ru: "Пользователь обязуется ответственно использовать оборудование, не устанавливать ПО, не менять настройки, не открывать незаконный контент и не повреждать имущество клуба.",
    zh: "用户承诺负责任地使用设备，不安装软件、不修改设置、不访问非法内容，也不损坏俱乐部设备。",
  },
  "Las promociones, incluyendo “trae a un amigo y recibe 2 horas gratis”, pueden estar sujetas a condiciones, límites de uso y validación por el personal del club.": {
    en: "Offers, including “bring a friend and get two hours free”, may be subject to conditions, usage limits and staff approval.",
    ca: "Les promocions, inclosa “porta un amic i rep 2 hores gratis”, poden estar subjectes a condicions, límits d'ús i validació pel personal del club.",
    ru: "Акции, включая «приведи друга и получи 2 часа бесплатно», могут иметь условия, ограничения использования и требовать подтверждения персоналом клуба.",
    zh: "优惠活动，包括“带朋友来，获得 2 小时免费”，可能受条件、使用限制和俱乐部工作人员确认约束。",
  },
  "Política de Cookies": {
    en: "Cookie Policy",
    ca: "Política de Cookies",
    ru: "Политика cookies",
    zh: "Cookie 政策",
  },
  "Este sitio utiliza almacenamiento técnico local para recordar el idioma y la elección del banner de cookies. Estos elementos son necesarios para prestar el servicio solicitado.": {
    en: "This website uses essential local storage to remember your language and your cookie banner choice. These settings are needed to provide the requested service.",
    ca: "Aquest lloc utilitza emmagatzematge tècnic local per recordar l'idioma i l'elecció del bàner de cookies. Aquests elements són necessaris per prestar el servei sol·licitat.",
    ru: "Этот сайт использует техническое локальное хранение, чтобы запомнить язык и выбор в баннере cookies. Эти элементы нужны для работы запрошенного сервиса.",
    zh: "本网站使用必要的本地技术存储来记住所选语言和 Cookie 横幅选择。这些项目是提供所请求服务所必需的。",
  },
  "Las cookies o servicios no necesarios, como la carga de Google Maps, quedan bloqueados hasta que el usuario los acepte en el panel de configuración.": {
    en: "Optional cookies or services such as Google Maps remain blocked until you enable them in cookie settings.",
    ca: "Les cookies o serveis no necessaris, com la càrrega de Google Maps, queden bloquejats fins que l'usuari els accepti al panell de configuració.",
    ru: "Необязательные cookies и сервисы, например загрузка Google Maps, блокируются до согласия пользователя в панели настроек.",
    zh: "非必要 Cookie 或服务，例如 Google Maps 加载，会在用户于设置面板中同意前保持阻止。",
  },
  "Categorías:": {
    en: "Categories:",
    ca: "Categories:",
    ru: "Категории:",
    zh: "类别：",
  },
  "técnicas necesarias, preferencias, analíticas y terceros/medios externos.": {
    en: "strictly necessary, preferences, analytics, and third-party services or media.",
    ca: "tècniques necessàries, preferències, analítica i tercers/mitjans externs.",
    ru: "необходимые технические, предпочтения, аналитика и сторонние/внешние медиа.",
    zh: "必要技术、偏好、分析和第三方/外部媒体。",
  },
  "Terceros identificados:": {
    en: "Third-party services:",
    ca: "Tercers identificats:",
    ru: "Идентифицированные третьи стороны:",
    zh: "已识别第三方：",
  },
  "Google Maps, solo si el usuario acepta la categoría de terceros o pulsa una acción que lo habilite.": {
    en: "Google Maps, when you enable the third-party category or take an action that loads it.",
    ca: "Google Maps, només si l'usuari accepta la categoria de tercers o prem una acció que ho habiliti.",
    ru: "Google Maps, только если пользователь принимает категорию сторонних сервисов или нажимает действие, которое ее включает.",
    zh: "Google Maps，仅当用户接受第三方类别或点击启用该服务的操作时加载。",
  },
  "Configurar cookies": {
    en: "Manage cookies",
    ca: "Configurar cookies",
    ru: "Настроить cookies",
    zh: "设置 Cookie",
  },
  "Configuración de cookies": {
    en: "Cookie settings",
    ca: "Configuració de cookies",
    ru: "Настройка cookies",
    zh: "Cookie 设置",
  },
  "Usamos cookies técnicas necesarias y, solo con tu consentimiento, cookies opcionales para preferencias, analítica y servicios de terceros como Google Maps.": {
    en: "We use strictly necessary cookies. With your consent, we use optional cookies for preferences, analytics and third-party services such as Google Maps.",
    ca: "Fem servir cookies tècniques necessàries i, només amb el teu consentiment, cookies opcionals per a preferències, analítica i serveis de tercers com Google Maps.",
    ru: "Мы используем необходимые технические cookies, а с вашего согласия — дополнительные cookies для предпочтений, аналитики и сторонних сервисов, таких как Google Maps.",
    zh: "我们使用必要技术 Cookie；仅在你同意后，才使用用于偏好、分析和 Google Maps 等第三方服务的可选 Cookie。",
  },
  "Rechazar": {
    en: "Reject",
    ca: "Rebutjar",
    ru: "Отклонить",
    zh: "拒绝",
  },
  "Configurar": {
    en: "Configure",
    ca: "Configurar",
    ru: "Настроить",
    zh: "设置",
  },
  "Aceptar": {
    en: "Accept",
    ca: "Acceptar",
    ru: "Принять",
    zh: "接受",
  },
  "Guardar selección": {
    en: "Save choices",
    ca: "Desar selecció",
    ru: "Сохранить выбор",
    zh: "保存选择",
  },
  "Cookies técnicas necesarias": {
    en: "Strictly necessary cookies",
    ca: "Cookies tècniques necessàries",
    ru: "Необходимые технические cookies",
    zh: "必要技术 Cookie",
  },
  "Siempre activas: idioma, seguridad y preferencias de consentimiento.": {
    en: "Always active for language, security and consent settings.",
    ca: "Sempre actives: idioma, seguretat i preferències de consentiment.",
    ru: "Всегда активны: язык, безопасность и предпочтения согласия.",
    zh: "始终启用：语言、安全和同意偏好。",
  },
  "Preferencias": {
    en: "Preferences",
    ca: "Preferències",
    ru: "Предпочтения",
    zh: "偏好",
  },
  "Recordar ajustes de experiencia del sitio.": {
    en: "Remember your site settings.",
    ca: "Recordar ajustos de l'experiència del lloc.",
    ru: "Запоминать настройки работы сайта.",
    zh: "记住网站体验设置。",
  },
  "Analítica": {
    en: "Analytics",
    ca: "Analítica",
    ru: "Аналитика",
    zh: "分析",
  },
  "Medición agregada de visitas si se instala una herramienta en el futuro.": {
    en: "Aggregate visitor measurement if we add an analytics tool in future.",
    ca: "Mesura agregada de visites si s'instal·la una eina en el futur.",
    ru: "Агрегированное измерение посещений, если в будущем будет подключен инструмент.",
    zh: "如果未来安装相关工具，将用于聚合访问统计。",
  },
  "Terceros y medios externos": {
    en: "Third-party services and media",
    ca: "Tercers i mitjans externs",
    ru: "Сторонние и внешние медиа",
    zh: "第三方和外部媒体",
  },
  "Google Maps y otros contenidos externos.": {
    en: "Google Maps and other external content.",
    ca: "Google Maps i altres continguts externs.",
    ru: "Google Maps и другой внешний контент.",
    zh: "Google Maps 和其他外部内容。",
  },
  "Para mostrar el mapa se cargan servicios de Google, que pueden instalar cookies de terceros.": {
    en: "Showing the map loads Google services, which may set third-party cookies.",
    ca: "Per mostrar el mapa es carreguen serveis de Google, que poden instal·lar cookies de tercers.",
    ru: "Для показа карты загружаются сервисы Google, которые могут устанавливать сторонние cookies.",
    zh: "显示地图需要加载 Google 服务，可能会设置第三方 Cookie。",
  },
  "Privacy Policy": {
    en: "Privacy Policy",
    ca: "Política de Privacitat",
    ru: "Политика конфиденциальности",
    zh: "隐私政策",
  },
  "Gaming Center": {
    en: "Gaming Centre",
    ca: "Centre gaming",
    ru: "Игровой центр",
    zh: "电竞中心",
  },
  "Sobre Colizeum": {
    en: "About Colizeum",
    ca: "Sobre Colizeum",
    ru: "О Colizeum",
    zh: "关于 Colizeum",
  },
  "Contacto": {
    en: "Contact",
    ca: "Contacte",
    ru: "Контакты",
    zh: "联系",
  },
  "Gaming Center en Barcelona": {
    en: "Gaming Centre in Barcelona",
    ca: "Centre gaming a Barcelona",
    ru: "Игровой центр в Барселоне",
    zh: "巴塞罗那电竞中心",
  },
  "Cumpleaños Gamer en Barcelona": {
    en: "Gaming birthday parties in Barcelona",
    ca: "Aniversari gamer a Barcelona",
    ru: "Игровой день рождения в Барселоне",
    zh: "巴塞罗那电竞生日派对",
  },
  "Cumpleaños Gaming Barcelona": {
    en: "Barcelona gaming birthdays",
    ca: "Aniversaris gaming Barcelona",
    ru: "Дни рождения Gaming Barcelona",
    zh: "巴塞罗那电竞生日",
  },
  "Celebra un cumpleaños gaming en Barcelona en Colizeum. Organizamos sesiones de juego para grupos con PCs gaming, juegos multijugador y zonas Standard y VIP.": {
    en: "Celebrate a gaming birthday in Barcelona at Colizeum. We organise group sessions with gaming PCs, multiplayer games and Standard and VIP rooms.",
    ca: "Celebra un aniversari gaming a Barcelona a Colizeum. Organitzem sessions de joc per a grups amb PCs gaming, jocs multijugador i zones Standard i VIP.",
    ru: "Отпразднуйте игровой день рождения в Барселоне в Colizeum. Мы организуем игровые сессии для групп с игровыми ПК, мультиплеером и зонами Standard и VIP.",
    zh: "在 Colizeum 举办巴塞罗那电竞生日派对。我们为团体安排电竞电脑、多人游戏以及 Standard 和 VIP 区的游戏时段。",
  },
  "Reservar por WhatsApp": {
    en: "Book via WhatsApp",
    ca: "Reservar per WhatsApp",
    ru: "Забронировать через WhatsApp",
    zh: "通过 WhatsApp 预订",
  },
  "Cómo celebrar un cumpleaños gaming en Colizeum": {
    en: "How gaming birthdays work at Colizeum",
    ca: "Com celebrar un aniversari gaming a Colizeum",
    ru: "Как отпраздновать игровой день рождения в Colizeum",
    zh: "如何在 Colizeum 举办电竞生日",
  },
  "El grupo puede jugar junto durante la sesión utilizando los PCs. Según el formato elegido, se pueden utilizar las zonas Standard o VIP y organizar partidas entre los participantes.": {
    en: "Your group can play together on the PCs. Depending on the format, you can use the Standard or VIP rooms and organise matches within the group.",
    ca: "El grup pot jugar junt durant la sessió utilitzant els PCs. Segons el format triat, es poden utilitzar les zones Standard o VIP i organitzar partides entre participants.",
    ru: "Группа может играть вместе на ПК во время сессии. В зависимости от формата можно использовать зоны Standard или VIP и организовать матчи между участниками.",
    zh: "团队可以在游戏时段一起使用电脑游玩。根据所选形式，可使用 Standard 或 VIP 区，并组织参与者之间的对局。",
  },
  "El equipo del club puede orientar al grupo sobre juegos multijugador, duración recomendada y disponibilidad de puestos.": {
    en: "Club staff can help you choose multiplayer games, plan the session length and check which stations are available.",
    ca: "L'equip del club pot orientar el grup sobre jocs multijugador, durada recomanada i disponibilitat de llocs.",
    ru: "Команда клуба поможет с выбором мультиплеерных игр, рекомендуемой длительностью и доступностью мест.",
    zh: "俱乐部团队可以为团体推荐多人游戏、合适时长和可用座位。",
  },
  "Reserva tu cumpleaños gaming": {
    en: "Book a gaming birthday",
    ca: "Reserva el teu aniversari gaming",
    ru: "Забронируйте игровой день рождения",
    zh: "预订你的电竞生日派对",
  },
  "Consulta disponibilidad por teléfono o WhatsApp y confirma el formato antes de venir al club.": {
    en: "Ask about availability by phone or WhatsApp and confirm the format before visiting.",
    ca: "Consulta disponibilitat per telèfon o WhatsApp i confirma el format abans de venir al club.",
    ru: "Уточните доступность по телефону или WhatsApp и подтвердите формат до визита в клуб.",
    zh: "请通过电话或 WhatsApp 查询可用时间，并在到店前确认形式。",
  },
  "Dirección:": {
    en: "Address:",
    ca: "Adreça:",
    ru: "Адрес:",
    zh: "地址：",
  },
  "Llamar": {
    en: "Call",
    ca: "Trucar",
    ru: "Позвонить",
    zh: "拨打电话",
  },
  "Qué incluye": {
    en: "What’s included",
    ca: "Què inclou",
    ru: "Что входит",
    zh: "包含内容",
  },
  "Formato flexible para grupos": {
    en: "Flexible group sessions",
    ca: "Format flexible per a grups",
    ru: "Гибкий формат для групп",
    zh: "适合团体的灵活形式",
  },
  "Jugadores y zonas": {
    en: "Players and rooms",
    ca: "Jugadors i zones",
    ru: "Игроки и зоны",
    zh: "玩家和区域",
  },
  "20 PCs en zona Standard.": {
    en: "20 PCs in the Standard rooms.",
    ca: "20 PCs a la zona Standard.",
    ru: "20 ПК в зоне Standard.",
    zh: "Standard 区 20 台电脑。",
  },
  "5 PCs en zona VIP.": {
    en: "5 PCs in the VIP room.",
    ca: "5 PCs a la zona VIP.",
    ru: "5 ПК в зоне VIP.",
    zh: "VIP 区 5 台电脑。",
  },
  "Posibilidad de usar una o varias zonas según disponibilidad.": {
    en: "Use one or several rooms, subject to availability.",
    ca: "Possibilitat d'utilitzar una o diverses zones segons disponibilitat.",
    ru: "Можно использовать одну или несколько зон в зависимости от доступности.",
    zh: "可根据可用情况使用一个或多个区域。",
  },
  "Juegos y partidas": {
    en: "Games and matches",
    ca: "Jocs i partides",
    ru: "Игры и матчи",
    zh: "游戏和对局",
  },
  "Valorant, Counter-Strike 2, League of Legends y Dota 2.": {
    en: "Valorant, Counter-Strike 2, League of Legends and Dota 2.",
    ca: "Valorant, Counter-Strike 2, League of Legends i Dota 2.",
    ru: "Valorant, Counter-Strike 2, League of Legends и Dota 2.",
    zh: "Valorant、Counter-Strike 2、League of Legends 和 Dota 2。",
  },
  "Partidas privadas entre participantes cuando el juego lo permita.": {
    en: "Private matches between participants where the game supports them.",
    ca: "Partides privades entre participants quan el joc ho permeti.",
    ru: "Приватные матчи между участниками, если игра это позволяет.",
    zh: "在游戏允许时，可为参与者组织私人对局。",
  },
  "Disponibilidad actual confirmada por el club.": {
    en: "Ask the club about current availability.",
    ca: "Disponibilitat actual confirmada pel club.",
    ru: "Актуальная доступность подтверждается клубом.",
    zh: "当前可用情况由俱乐部确认。",
  },
  "Duración y precio": {
    en: "Duration and price",
    ca: "Durada i preu",
    ru: "Длительность и цена",
    zh: "时长和价格",
  },
  "Sesiones por horas o paquetes de 3 y 5 horas.": {
    en: "Hourly sessions or 3-hour and 5-hour passes.",
    ca: "Sessions per hores o paquets de 3 i 5 hores.",
    ru: "Сессии по часам или пакеты на 3 и 5 часов.",
    zh: "可按小时游玩，或选择 3 小时和 5 小时套餐。",
  },
  "Tarifas Standard y VIP según zona, día y duración.": {
    en: "Standard and VIP rates vary by room, day and duration.",
    ca: "Tarifes Standard i VIP segons zona, dia i durada.",
    ru: "Тарифы Standard и VIP зависят от зоны, дня и длительности.",
    zh: "Standard 和 VIP 价格取决于区域、日期和时长。",
  },
  "Condiciones de reserva y edad a confirmar con el club.": {
    en: "Confirm booking and age requirements with the club.",
    ca: "Condicions de reserva i edat a confirmar amb el club.",
    ru: "Условия бронирования и возраст нужно уточнить в клубе.",
    zh: "预订条件和年龄要求请向俱乐部确认。",
  },
  "Sobre nosotros": {
    en: "About us",
    ca: "Sobre nosaltres",
    ru: "О нас",
    zh: "关于我们",
  },
  "Sobre Colizeum Barcelona": {
    en: "About Colizeum Barcelona",
    ca: "Sobre Colizeum Barcelona",
    ru: "О Colizeum Barcelona",
    zh: "关于 Colizeum Barcelona",
  },
  "Colizeum Barcelona es un gaming center situado en Gran Via de les Corts Catalanes, 661, en el centro de Barcelona. El espacio está diseñado para jugadores individuales, grupos y equipos que buscan un lugar cómodo para jugar, entrenar y competir.": {
    en: "Colizeum Barcelona is a gaming centre at Gran Via de les Corts Catalanes 661 in central Barcelona. We welcome solo players, groups and teams looking for a place to play, practise and compete.",
    ca: "Colizeum Barcelona és un centre gaming situat a Gran Via de les Corts Catalanes, 661, al centre de Barcelona. L'espai està dissenyat per a jugadors individuals, grups i equips que busquen un lloc còmode per jugar, entrenar i competir.",
    ru: "Colizeum Barcelona — игровой центр на Gran Via de les Corts Catalanes, 661, в центре Барселоны. Пространство создано для игроков, компаний и команд, которым нужно удобное место для игры, тренировок и соревнований.",
    zh: "Colizeum Barcelona 是位于巴塞罗那市中心 Gran Via de les Corts Catalanes 661 的电竞中心。这里适合个人玩家、团体和战队游玩、训练和比赛。",
  },
  "Nuestro gaming center": {
    en: "Our gaming centre",
    ca: "El nostre centre gaming",
    ru: "Наш игровой центр",
    zh: "我们的电竞中心",
  },
  "El club cuenta con zona Standard y zona VIP, PCs de alto rendimiento, monitores de alta frecuencia y conexión rápida para partidas competitivas.": {
    en: "The club has Standard and VIP rooms, high-performance PCs, high-refresh-rate monitors and fast internet for competitive play.",
    ca: "El club disposa de zona Standard i zona VIP, PCs d'alt rendiment, monitors d'alta freqüència i connexió ràpida per a partides competitives.",
    ru: "В клубе есть зоны Standard и VIP, мощные ПК, мониторы с высокой частотой и быстрый интернет для соревновательных матчей.",
    zh: "俱乐部设有 Standard 区和 VIP 区，配备高性能电脑、高刷新率显示器和适合竞技游戏的高速网络。",
  },
  "También organizamos sesiones para grupos, torneos privados, cumpleaños gaming y eventos de comunidad.": {
    en: "We also organise group sessions, private tournaments, gaming birthdays and community events.",
    ca: "També organitzem sessions per a grups, tornejos privats, aniversaris gaming i esdeveniments de comunitat.",
    ru: "Мы также организуем групповые сессии, частные турниры, игровые дни рождения и комьюнити-события.",
    zh: "我们也组织团体游戏时段、私人赛事、电竞生日派对和社群活动。",
  },
  "Eventos y grupos": {
    en: "Events and groups",
    ca: "Esdeveniments i grups",
    ru: "События и группы",
    zh: "活动和团体",
  },
  "Contacto directo": {
    en: "Contact the club",
    ca: "Contacte directe",
    ru: "Прямая связь",
    zh: "直接联系",
  },
  "Dirección: GV. de les Corts Catalanes 661, 08010 Barcelona": {
    en: "Address: Gran Via de les Corts Catalanes 661, 08010 Barcelona",
    ca: "Adreça: GV. de les Corts Catalanes 661, 08010 Barcelona",
    ru: "Адрес: GV. de les Corts Catalanes 661, 08010 Barcelona",
    zh: "地址：GV. de les Corts Catalanes 661, 08010 Barcelona",
  },
  "Horario: todos los días de 14:00 a 08:00": {
    en: "Opening hours: 14:00–08:00 every day",
    ca: "Horari: cada dia de 14:00 a 08:00",
    ru: "Время работы: каждый день с 14:00 до 08:00",
    zh: "营业时间：每天 14:00 至 08:00",
  },
  "Contacto y ubicación": {
    en: "Contact and location",
    ca: "Contacte i ubicació",
    ru: "Контакты и адрес",
    zh: "联系和地址",
  },
  "Encuentra Colizeum Barcelona en Gran Via de les Corts Catalanes, 661, Barcelona. Consulta nuestros horarios o contacta con nosotros para información sobre sesiones gaming, grupos y reservas.": {
    en: "Find Colizeum Barcelona at Gran Via de les Corts Catalanes 661. Check our hours or contact us about gaming sessions, groups and bookings.",
    ca: "Troba Colizeum Barcelona a Gran Via de les Corts Catalanes, 661, Barcelona. Consulta els horaris o contacta amb nosaltres per obtenir informació sobre sessions gaming, grups i reserves.",
    ru: "Colizeum Barcelona находится по адресу Gran Via de les Corts Catalanes, 661, Barcelona. Уточните часы работы или свяжитесь с нами по вопросам игровых сессий, групп и бронирования.",
    zh: "Colizeum Barcelona 位于 Gran Via de les Corts Catalanes 661, Barcelona。可查看营业时间，或联系我们了解游戏时段、团体和预订信息。",
  },
  "Código postal:": {
    en: "Postcode:",
    ca: "Codi postal:",
    ru: "Индекс:",
    zh: "邮编：",
  },
  "todos los días de 14:00 a 08:00": {
    en: "14:00–08:00 every day",
    ca: "cada dia de 14:00 a 08:00",
    ru: "каждый день с 14:00 до 08:00",
    zh: "每天 14:00 至 08:00",
  },
  "Técnicas necesarias": {
    en: "Strictly necessary",
    ca: "Tècniques necessàries",
    ru: "Необходимые технические",
    zh: "必要技术 Cookie",
  },
  "Terceros: Google Maps": {
    en: "Third party: Google Maps",
    ca: "Tercers: Google Maps",
    ru: "Сторонние: Google Maps",
    zh: "第三方：Google Maps",
  },
  "Gestión de cookies": {
    en: "Manage cookies",
    ca: "Gestió de cookies",
    ru: "Управление cookies",
    zh: "Cookie 管理",
  },
  "Marketing": {
    en: "Marketing",
    ca: "Màrqueting",
    ru: "Маркетинг",
    zh: "营销",
  },
  "Cumpleaños Gaming en Barcelona": {
    en: "Gaming birthdays in Barcelona",
    ca: "Aniversaris gaming a Barcelona",
    ru: "Дни рождения gaming в Барселоне",
    zh: "巴塞罗那电竞生日",
  },
  "Sobre COLIZEUM": {
    en: "About COLIZEUM",
    ca: "Sobre COLIZEUM",
    ru: "О COLIZEUM",
    zh: "关于 COLIZEUM",
  },
  "Colizeum Barcelona es un gaming center situado en Gran Via de les Corts Catalanes, 661, en el centro de Barcelona. El espacio está diseñado para jugadores individuales, grupos y equipos que buscan jugar en PCs gaming de alto rendimiento.": {
    en: "Colizeum Barcelona is a gaming centre at Gran Via de les Corts Catalanes 661 in central Barcelona. Our high-performance gaming PCs are available to solo players, groups and teams.",
    ca: "Colizeum Barcelona és un centre gaming situat a Gran Via de les Corts Catalanes, 661, al centre de Barcelona. L'espai està dissenyat per a jugadors individuals, grups i equips que busquen jugar en PCs gaming d'alt rendiment.",
    ru: "Colizeum Barcelona — игровой центр на Gran Via de les Corts Catalanes, 661, в центре Барселоны. Пространство создано для игроков, групп и команд, которым нужны мощные игровые ПК.",
    zh: "Colizeum Barcelona 是位于巴塞罗那市中心 Gran Via de les Corts Catalanes 661 的电竞中心。这里适合个人玩家、团体和战队使用高性能电竞电脑游玩。",
  },
  "Colizeum cuenta con zonas Standard y VIP, PCs gaming, monitores de alta frecuencia de actualización, conexión de alta velocidad y una selección de juegos competitivos y multijugador.": {
    en: "Colizeum offers Standard and VIP rooms, gaming PCs, high-refresh-rate monitors, a fast connection and a selection of competitive and multiplayer games.",
    ca: "Colizeum disposa de zones Standard i VIP, PCs gaming, monitors d'alta freqüència d'actualització, connexió d'alta velocitat i una selecció de jocs competitius i multijugador.",
    ru: "В Colizeum есть зоны Standard и VIP, игровые ПК, мониторы с высокой частотой обновления, быстрый интернет и подборка соревновательных и мультиплеерных игр.",
    zh: "Colizeum 设有 Standard 和 VIP 区，配备电竞电脑、高刷新率显示器、高速网络，以及多款竞技和多人游戏。",
  },
  "El club combina sesiones por horas, paquetes, juego nocturno, actividades para grupos y eventos de comunidad.": {
    en: "The club offers hourly sessions, passes, overnight gaming, group activities and community events.",
    ca: "El club combina sessions per hores, paquets, joc nocturn, activitats per a grups i esdeveniments de comunitat.",
    ru: "В клубе есть почасовые сессии, пакеты, ночная игра, активности для групп и комьюнити-события.",
    zh: "俱乐部提供按小时游玩、套餐、夜间时段、团体活动和社群活动。",
  },
  "Datos del negocio": {
    en: "Business details",
    ca: "Dades del negoci",
    ru: "Данные компании",
    zh: "商家信息",
  },
  "Empresa:": {
    en: "Company:",
    ca: "Empresa:",
    ru: "Компания:",
    zh: "公司：",
  },
  "Horario:": {
    en: "Opening hours:",
    ca: "Horari:",
    ru: "Время работы:",
    zh: "营业时间：",
  },
  "Utilizamos cookies técnicas necesarias para que la web funcione. Las cookies analíticas, de marketing y de terceros, como Google Maps, solo se cargan si das tu consentimiento.": {
    en: "We use strictly necessary cookies to run the site. Analytics, marketing and third-party cookies for services such as Google Maps only load with your consent.",
    ca: "Utilitzem cookies tècniques necessàries perquè el web funcioni. Les cookies analítiques, de màrqueting i de tercers, com Google Maps, només es carreguen si dones el teu consentiment.",
    ru: "Мы используем необходимые технические cookies для работы сайта. Аналитические, маркетинговые и сторонние cookies, например Google Maps, загружаются только с вашего согласия.",
    zh: "我们使用网站运行所必需的技术 Cookie。分析、营销和 Google Maps 等第三方 Cookie 仅在你同意后加载。",
  },
};

Object.assign(staticTextTranslations, {
  "Usamos almacenamiento técnico y Google Ads para medir los clics en WhatsApp y teléfono. Con tu permiso, Google Analytics 4 mide visitas y acciones en el sitio. Las cookies de publicidad y analítica requieren tu consentimiento. Google puede recibir señales sin cookies antes de aceptar o al rechazar. Google Maps solo se carga si aceptas terceros.": {
    en: "We use essential storage and Google Ads to measure WhatsApp and phone clicks. With your permission, Google Analytics 4 measures visits and actions on the site. Advertising and analytics cookies require your consent. Google may receive cookieless signals before you accept or after you reject. Google Maps only loads if you allow third-party services.",
    ca: "Fem servir emmagatzematge tècnic i Google Ads per mesurar els clics a WhatsApp i telèfon. Amb el teu permís, Google Analytics 4 mesura les visites i les accions al web. Les cookies de publicitat i analítica requereixen el teu consentiment. Google pot rebre senyals sense cookies abans d’acceptar o en rebutjar. Google Maps només es carrega si acceptes tercers.",
    ru: "Мы используем техническое хранение и Google Ads для измерения кликов по WhatsApp и телефону. С вашего согласия Google Analytics 4 измеряет посещения и действия на сайте. Рекламные и аналитические cookies требуют вашего согласия. До принятия или при отказе Google может получать сигналы без cookies. Google Maps загружается только при разрешении сторонних сервисов.",
    zh: "我们使用技术存储和 Google Ads 衡量 WhatsApp 和电话链接点击。经你同意后，Google Analytics 4 会衡量网站访问和操作。广告和分析 Cookie 需要你的同意。在同意前或拒绝后，Google 可能接收不使用 Cookie 的信号。Google Maps 仅在允许第三方服务后加载。",
  },
  "Publicidad: Google Ads": {
    en: "Advertising: Google Ads",ca: "Publicitat: Google Ads", ru: "Реклама: Google Ads", zh: "广告：Google Ads"},
  "Permitir almacenamiento para medición analítica de Google.": {
    en: "Allow storage for Google Analytics measurement.",
    ca: "Permetre l’emmagatzematge per al mesurament analític de Google.",
    ru: "Разрешить хранение данных для аналитических измерений Google.",
    zh: "允许 Google 分析测量所需的数据存储。",
  },
  "Google Analytics 4 mide las visitas y acciones en el sitio con tu consentimiento. Google Ads mide los clics en WhatsApp y teléfono. Usamos Consent Mode v2 avanzado: el tag se carga con publicidad y analítica denegadas. Antes de aceptar o al rechazar, Google puede recibir señales sin cookies; las cookies publicitarias requieren tu consentimiento. Google Maps permanece bloqueado hasta que aceptas terceros.": {
    en: "With your consent, Google Analytics 4 measures website visits and actions. Google Ads measures WhatsApp and phone clicks. We use advanced Consent Mode v2, so the tag loads with advertising and analytics denied. Google may receive cookieless signals before you accept or after you reject. Advertising cookies require your consent. Google Maps remains blocked until you allow third-party services.",
    ca: "Google Analytics 4 mesura les visites i les accions al web amb el teu consentiment. Google Ads mesura els clics a WhatsApp i telèfon. Fem servir Consent Mode v2 avançat: l’etiqueta es carrega amb publicitat i analítica denegades. Abans d’acceptar o en rebutjar, Google pot rebre senyals sense cookies; les cookies publicitàries requereixen el teu consentiment. Google Maps es manté bloquejat fins que acceptes tercers.",
    ru: "Google Analytics 4 измеряет посещения и действия на сайте с вашего согласия. Google Ads измеряет клики по WhatsApp и телефону. Мы используем расширенный Consent Mode v2: тег загружается с запретом рекламы и аналитики. До согласия или при отказе Google может получать сигналы без cookies; рекламные cookies требуют вашего согласия. Google Maps блокируется до разрешения сторонних сервисов.",
    zh: "经你同意后，Google Analytics 4 会衡量网站访问和操作。Google Ads 衡量 WhatsApp 和电话链接点击。我们使用高级 Consent Mode v2，标签加载时默认拒绝广告和分析权限。在同意前或拒绝后，Google 可能接收不使用 Cookie 的信号；广告 Cookie 需要你的同意。Google Maps 在允许第三方服务前保持阻止。",
  },
  "técnicas necesarias, preferencias, analítica, publicidad y terceros/medios externos.": {
    en: "strictly necessary, preferences, analytics, advertising, and third-party services or media.",
    ca: "tècniques necessàries, preferències, analítica, publicitat i tercers/mitjans externs.",
    ru: "необходимые технические, предпочтения, аналитика, реклама и сторонние сервисы/внешние медиа.",
    zh: "必要技术、偏好、分析、广告和第三方/外部媒体。",
  },
  "Google Ireland Limited / Google LLC: Google Analytics 4 para analítica web, Google Ads para medición publicitaria y Google Maps para mapas opcionales.": {
    en: "Google Ireland Limited / Google LLC: Google Analytics 4 for website analytics, Google Ads for advertising measurement and Google Maps for optional maps.",
    ca: "Google Ireland Limited / Google LLC: Google Analytics 4 per a l’analítica web, Google Ads per al mesurament publicitari i Google Maps per als mapes opcionals.",
    ru: "Google Ireland Limited / Google LLC: Google Analytics 4 для веб-аналитики, Google Ads для рекламных измерений и Google Maps для карт.",
    zh: "Google Ireland Limited / Google LLC：Google Analytics 4 用于网站分析，Google Ads 用于广告衡量，Google Maps 用于可选地图。",
  },
  "Tu elección se guarda en colizeumCookieConsent durante un máximo de 180 días; siteLanguagePreference recuerda el idioma. Google Ads puede usar cookies _gcl_* tras tu consentimiento, con una duración que depende de la cookie y de la configuración de Google. Google Analytics 4 puede usar cookies _ga y _ga_* cuando aceptas la analítica. Los eventos de medición excluyen el texto de las solicitudes, los nombres, las empresas y los teléfonos. Con tu permiso de analítica, colizeumLeadSource recuerda la categoría de origen de la visita en la pestaña durante 30 minutos de inactividad. El mensaje de reserva de cumpleaños incluye una etiqueta de origen sin identificadores personales.": {
    en: "Your choice is stored in colizeumCookieConsent for up to 180 days. siteLanguagePreference remembers your language. Google Ads may use _gcl_* cookies after consent. Their lifetime depends on the cookie and Google settings. Google Analytics 4 may use _ga and _ga_* cookies if you accept analytics. Measurement events exclude enquiry messages, names, companies and phone numbers. With your analytics consent, colizeumLeadSource remembers the visit’s source category in the tab for 30 minutes of inactivity. The birthday booking message includes a source label without personal identifiers.",
    ca: "La teva elecció es desa a colizeumCookieConsent durant un màxim de 180 dies; siteLanguagePreference recorda l’idioma. Google Ads pot utilitzar cookies _gcl_* després del teu consentiment, amb una durada que depèn de la cookie i de la configuració de Google. Google Analytics 4 pot utilitzar les cookies _ga i _ga_* quan acceptes l’analítica. Els esdeveniments de mesurament exclouen el text de les sol·licituds, els noms, les empreses i els telèfons. Amb el teu consentiment d’analítica, colizeumLeadSource recorda la categoria d’origen de la visita a la pestanya durant 30 minuts d’inactivitat. El missatge de reserva d’aniversari inclou una etiqueta d’origen sense identificadors personals.",
    ru: "Ваш выбор хранится в colizeumCookieConsent до 180 дней; siteLanguagePreference запоминает язык. После согласия Google Ads может использовать cookies _gcl_*; срок зависит от cookie и настроек Google. После согласия на аналитику Google Analytics 4 может использовать cookies _ga и _ga_*. События аналитики исключают текст заявки, имя, компанию и телефон. С согласия на аналитику colizeumLeadSource запоминает категорию источника посещения во вкладке на 30 минут бездействия. Сообщение о бронировании дня рождения содержит метку источника без личных идентификаторов.",
    zh: "你的选择保存在 colizeumCookieConsent 中，最长 180 天；siteLanguagePreference 记住语言。获得同意后，Google Ads 可能使用 _gcl_* Cookie，其期限取决于具体 Cookie 和 Google 设置。同意分析后，Google Analytics 4 可能使用 _ga 和 _ga_* Cookie。衡量事件不包含申请文本、姓名、公司或电话号码。 经你同意分析后，colizeumLeadSource 会在标签页中记住访问来源类别，闲置 30 分钟后失效。生日预订消息包含不带个人标识符的来源标签。",
  },
  "Puedes cambiar o retirar tu consentimiento desde «Configurar cookies» en cualquier momento. Al retirarlo actualizamos el consentimiento de Google; las cookies ya existentes pueden eliminarse también desde los ajustes de tu navegador.": {
    en: "Change or withdraw your consent any time in Cookie settings. If you withdraw it, we update your Google consent settings. You can also remove existing cookies in your browser settings.",
    ca: "Pots canviar o retirar el consentiment a «Configurar cookies» en qualsevol moment. En retirar-lo actualitzem el consentiment de Google; les cookies ja existents també es poden eliminar des de la configuració del navegador.",
    ru: "Вы можете изменить или отозвать согласие через «Настроить cookies» в любой момент. При отзыве мы обновляем статус согласия Google; уже существующие cookies можно также удалить в настройках браузера.",
    zh: "你可以随时通过“设置 Cookie”修改或撤回同意。撤回时我们会更新 Google 的同意状态；现有 Cookie 也可在浏览器设置中删除。",
  },
  "Información de privacidad de Google": {
    en: "Google privacy information",ca: "Informació de privacitat de Google", ru: "Информация Google о конфиденциальности", zh: "Google 隐私信息"},
  "Con tu consentimiento, medimos las visitas y acciones en el sitio con Google Analytics 4. También medimos clics en WhatsApp y teléfono con Google Ads para evaluar la publicidad. Google recibe información técnica de navegación y del dispositivo según el estado de consentimiento. Consulta la Política de Cookies y la información de privacidad de Google para conocer el tratamiento y las posibles transferencias internacionales.": {
    en: "With your consent we measure visits and actions on the site using Google Analytics 4. We also measure WhatsApp and telephone clicks using Google Ads to assess advertising. Google receives technical browser and device information depending on your consent. See the Cookie Policy and Google’s privacy information for details on processing and possible international transfers.",
    ca: "Amb el teu consentiment, mesurem les visites i les accions al web amb Google Analytics 4. També mesurem els clics a WhatsApp i telèfon amb Google Ads per avaluar la publicitat. Google rep informació tècnica de navegació i del dispositiu segons l’estat del consentiment. Consulta la Política de Cookies i la informació de privacitat de Google per conèixer el tractament i les possibles transferències internacionals.",
    ru: "С вашего согласия мы измеряем посещения и действия на сайте с помощью Google Analytics 4. Мы также измеряем клики по WhatsApp и телефону через Google Ads для оценки рекламы. Google получает техническую информацию о просмотре сайта и устройстве в зависимости от статуса согласия. Обработка и возможная международная передача данных описаны в Политике cookies и информации Google о конфиденциальности.",
    zh: "经你同意后，我们使用 Google Analytics 4 衡量网站访问和操作。我们还使用 Google Ads 衡量 WhatsApp 和电话点击，以评估广告效果。Google 根据同意状态接收浏览和设备技术信息。有关处理方式和可能的国际数据传输，请参阅 Cookie 政策和 Google 隐私信息。",
  },
});

const normalizeText = (value) => value.replace(/\s+/g, " ").trim();

const staticTextNodes = [];
const collectStaticTextNodes = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }
      const normalized = normalizeText(node.nodeValue || "");
      return staticTextTranslations[normalized] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    },
  });

  let node = walker.nextNode();
  while (node) {
    staticTextNodes.push({
      node,
      source: node.nodeValue || "",
      key: normalizeText(node.nodeValue || ""),
    });
    node = walker.nextNode();
  }
};

const applyStaticTextTranslations = (language) => {
  staticTextNodes.forEach((entry) => {
    const translated = staticTextTranslations[entry.key]?.[language];
    if (!translated || language === "es") {
      entry.node.nodeValue = entry.source;
      return;
    }

    const leading = entry.source.match(/^\s*/)?.[0] || "";
    const trailing = entry.source.match(/\s*$/)?.[0] || "";
    entry.node.nodeValue = `${leading}${translated}${trailing}`;
  });
};

const getTranslation = (language, key) => {
  return key.split(".").reduce((value, part) => value?.[part], translations[language]);
};

const ensureLanguageSwitch = () => {
  if (document.querySelector(".language-switch")) {
    return;
  }

  const headerActions = document.querySelector(".header-actions");
  if (!headerActions) {
    return;
  }

  const switcher = document.createElement("div");
  switcher.className = "language-switch";
  switcher.setAttribute("role", "group");
  switcher.setAttribute("aria-label", "Idioma");
  switcher.dataset.i18nAttr = "aria-label:language.aria";
  switcher.innerHTML = `
    <button type="button" data-lang="es" aria-pressed="true">ES</button>
    <button type="button" data-lang="ca" aria-pressed="false">CA</button>
    <button type="button" data-lang="ru" aria-pressed="false">RU</button>
    <button type="button" data-lang="zh" aria-pressed="false">中文</button>
    <button type="button" data-lang="en" aria-pressed="false">EN</button>
  `;

  if (navToggle) {
    headerActions.insertBefore(switcher, navToggle);
  } else {
    headerActions.appendChild(switcher);
  }

  languageButtons = document.querySelectorAll("[data-lang]");
};

const landingPaths = {
  birthday: birthdayLanguagePaths,
  corporate: corporateLanguagePaths,
}[document.body.dataset.page];

const supportedLanguage = (value) => {
  const language = value?.toLowerCase().split("-")[0];
  return Object.hasOwn(translations, language) ? language : undefined;
};

const initialLanguage = () => {
  const pathLocale = Object.keys(landingPaths || {}).find(
    (language) => landingPaths[language] === location.pathname
  );
  if (pathLocale && pathLocale !== "es") return pathLocale;

  const requested = supportedLanguage(new URLSearchParams(location.search).get("lang"));
  if (requested) return requested;

  try {
    const remembered = supportedLanguage(localStorage.getItem(LANGUAGE_PREFERENCE_KEY));
    if (remembered) return remembered;
  } catch {
    // Language selection still works when storage is unavailable.
  }
  return (navigator.languages?.length ? navigator.languages : [navigator.language])
    .map(supportedLanguage).find(Boolean) || "es";
};

const updateLanguageLinks = (language) => {
  document.querySelectorAll("a[href]:not([data-lang])").forEach((link) => {
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    if (Object.values(birthdayLanguagePaths).includes(url.pathname)) {
      url.pathname = birthdayLanguagePaths[language];
      if (language === "es") url.searchParams.set("lang", "es");
    } else if (Object.values(corporateLanguagePaths).includes(url.pathname)) {
      url.pathname = corporateLanguagePaths[language];
      if (language === "es") url.searchParams.set("lang", "es");
    } else if (["/", "/contacto/", "/sobre-colizeum/"].includes(url.pathname) &&
      link.getAttribute("href").startsWith("/")) {
      url.searchParams.set("lang", language);
    } else {
      return;
    }
    link.setAttribute("href", url.pathname + url.search + url.hash);
  });
};

const applyLanguage = (activeLanguage) => {
  document.documentElement.lang = activeLanguage === "zh" ? "zh-Hans" : activeLanguage;
  updateLanguageLinks(activeLanguage);
  if (landingPaths) return;
  if (document.body.dataset.page === "home") {
    document.title = translations[activeLanguage].meta.title;
  }
  if (document.body.dataset.page === "home" && metaDescription) {
    metaDescription.setAttribute("content", translations[activeLanguage].meta.description);
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getTranslation(activeLanguage, element.dataset.i18n);
    if (typeof value === "string") {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(",").forEach((pair) => {
      const [attribute, key] = pair.split(":").map((item) => item.trim());
      const value = getTranslation(activeLanguage, key);
      if (attribute && typeof value === "string") {
        element.setAttribute(attribute, value);
      }
    });
  });

  applyStaticTextTranslations(activeLanguage);

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === activeLanguage));
  });
};

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

ensureLanguageSwitch();
collectStaticTextNodes();

const header = document.querySelector(".site-header");
if (header) {
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
  };
  updateHeaderHeight();
  new ResizeObserver(updateHeaderHeight).observe(header);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const language = button.dataset.lang;
    try {
      localStorage.setItem(LANGUAGE_PREFERENCE_KEY, language);
    } catch {
      // Allow switching languages without local storage.
    }
    const url = new URL(location.href);
    if (landingPaths) {
      event.preventDefault();
      url.pathname = landingPaths[language];
      url.searchParams.delete("lang");
      if (language === "es") url.searchParams.set("lang", "es");
      if (url.href !== location.href) location.assign(url);
      return;
    }
    url.searchParams.set("lang", language);
    history.replaceState(history.state, "", url);
    applyLanguage(language);
  });
});

const defaultCookieConsent = {
  version: 2,
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
  personalization: false,
  thirdParty: false,
  decidedAt: "",
};

const readCookieConsent = () => {
  return window.colizeumGoogleAds?.readConsent() || { ...defaultCookieConsent };
};

const writeCookieConsent = (preferences) => {
  const nextPreferences = {
    ...defaultCookieConsent,
    ...preferences,
    necessary: true,
    decidedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(nextPreferences));
  } catch {
    // The current choice still works when browser storage is unavailable.
  }
  return nextPreferences;
};

const loadThirdPartyServices = (preferences) => {
  if (!mapFrame || !mapConsent) {
    return;
  }

  if (preferences.thirdParty && mapFrame.dataset.src && !mapFrame.src) {
    mapFrame.src = mapFrame.dataset.src;
    mapFrame.hidden = false;
    mapConsent.hidden = true;
  } else if (!preferences.thirdParty) {
    mapFrame.removeAttribute("src");
    mapFrame.hidden = true;
    mapConsent.hidden = false;
  }
};

const applyCookieConsent = (preferences) => {
  window.colizeumGoogleAds?.updateConsent(preferences);
  window.colizeumLeadSource?.updateConsent(preferences.analytics === true);
  loadThirdPartyServices(preferences);

  if (cookiePanel) {
    cookiePanel.elements.preferences.checked = Boolean(preferences.preferences);
    cookiePanel.elements.analytics.checked = Boolean(preferences.analytics);
    cookiePanel.elements.marketing.checked = Boolean(preferences.marketing);
    if (cookiePanel.elements.personalization) {
      cookiePanel.elements.personalization.checked = Boolean(preferences.personalization);
    }
    cookiePanel.elements.thirdParty.checked = Boolean(preferences.thirdParty);
  }

  document.querySelectorAll("[data-cookie-category]").forEach((checkbox) => {
    checkbox.checked = Boolean(preferences[checkbox.dataset.cookieCategory]);
  });
};

const closeCookieBanner = () => {
  if (cookieBanner) {
    cookieBanner.hidden = true;
  }
};

const openCookieBanner = () => {
  if (cookieBanner) {
    cookieBanner.hidden = false;
  }
};

document.querySelectorAll("[data-cookie-open]").forEach((button) => {
  button.addEventListener("click", () => {
    applyCookieConsent(readCookieConsent());
    openCookieBanner();
    if (cookiePanel) {
      cookiePanel.hidden = false;
    }
    if (cookieOptions) {
      cookieOptions.hidden = false;
      document.querySelector("[data-cookie-save]")?.removeAttribute("hidden");
    }
  });
});

document.querySelector("[data-cookie-config]")?.addEventListener("click", () => {
  if (cookiePanel) {
    cookiePanel.hidden = !cookiePanel.hidden;
  }
  if (cookieOptions) {
    cookieOptions.hidden = !cookieOptions.hidden;
  }
  document.querySelector("[data-cookie-save]")?.removeAttribute("hidden");
});

document.querySelector("[data-cookie-accept]")?.addEventListener("click", () => {
  const preferences = writeCookieConsent({
    preferences: true,
    analytics: true,
    marketing: true,
    thirdParty: true,
  });
  applyCookieConsent(preferences);
  closeCookieBanner();
});

document.querySelector("[data-cookie-reject]")?.addEventListener("click", () => {
  const preferences = writeCookieConsent({
    preferences: false,
    analytics: false,
    marketing: false,
    thirdParty: false,
  });
  applyCookieConsent(preferences);
  closeCookieBanner();
});

document.querySelector("[data-cookie-save]")?.addEventListener("click", () => {
  const preferences = writeCookieConsent({
    preferences: Boolean(cookiePanel?.elements.preferences.checked),
    analytics: Boolean(cookiePanel?.elements.analytics.checked || document.querySelector('[data-cookie-category="analytics"]')?.checked),
    marketing: Boolean(cookiePanel?.elements.marketing.checked || document.querySelector('[data-cookie-category="marketing"]')?.checked),
    personalization: Boolean(
      cookiePanel?.elements.personalization?.checked ||
      document.querySelector('[data-cookie-category="personalization"]')?.checked
    ),
    thirdParty: Boolean(cookiePanel?.elements.thirdParty.checked || document.querySelector('[data-cookie-category="thirdParty"]')?.checked),
  });

  applyCookieConsent(preferences);
  closeCookieBanner();
});

const updateTermsLinks = () => {
  termsRequiredLinks.forEach((link) => {
    link.removeAttribute("aria-disabled");
  });
};

termsConsent?.addEventListener("change", updateTermsLinks);

const openWhatsAppConsent = (link) => {
  const labels = {
    es: { title: "Contactar por WhatsApp", continue: "Abrir WhatsApp", cancel: "Cancelar" },
    ca: { title: "Contactar per WhatsApp", continue: "Obrir WhatsApp", cancel: "Cancel·lar" },
    ru: { title: "Связаться в WhatsApp", continue: "Открыть WhatsApp", cancel: "Отмена" },
    zh: { title: "通过 WhatsApp 联系", continue: "打开 WhatsApp", cancel: "取消" },
    en: { title: "Contact us on WhatsApp", continue: "Open WhatsApp", cancel: "Cancel" },
  };
  const copy = labels[document.documentElement.lang.split("-")[0]] || labels.es;
  const consentLabel = termsConsent?.closest("label");
  if (!consentLabel) {
    return;
  }

  const dialog = document.createElement("dialog");
  dialog.className = "whatsapp-dialog";
  dialog.setAttribute("aria-labelledby", "whatsapp-dialog-title");
  const heading = document.createElement("h2");
  heading.id = "whatsapp-dialog-title";
  heading.textContent = copy.title;

  const label = consentLabel.cloneNode(true);
  const checkbox = label.querySelector("input");
  checkbox.id = "whatsapp-dialog-consent";
  checkbox.checked = false;
  const actions = document.createElement("div");
  actions.className = "whatsapp-dialog-actions";
  const proceed = document.createElement("a");
  proceed.className = "button primary";
  proceed.href = link.href;
  proceed.dataset.adsPlacement = link.dataset.adsPlacement ||
    (link.closest('.birthday-hero') ? 'hero' : link.closest('#reserva') ? 'reserva' : 'footer');
  const placement = window.colizeumAnalytics?.contactPlacement(link);
  if (placement) proceed.dataset.analyticsPlacement = placement;
  proceed.textContent = copy.continue;
  proceed.setAttribute("aria-disabled", "true");
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "button ghost";
  cancel.textContent = copy.cancel;
  cancel.addEventListener("click", () => dialog.close());
  checkbox.addEventListener("change", () => {
    proceed.setAttribute("aria-disabled", String(!checkbox.checked));
  });
  proceed.addEventListener("click", (event) => {
    if (!checkbox.checked) {
      event.preventDefault();
      checkbox.focus();
      return;
    }
    termsConsent.checked = true;
    updateTermsLinks();
    dialog.close();
  });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  actions.append(proceed, cancel);
  dialog.append(heading, label, actions);
  document.body.append(dialog);
  dialog.showModal();
};

termsRequiredLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!termsConsent?.checked) {
      event.preventDefault();
      openWhatsAppConsent(link);
    }
  });
});

const language = initialLanguage();
if (landingPaths && language !== document.body.dataset.locale) {
  const destination = new URL(location.href);
  destination.pathname = landingPaths[language];
  window.colizeumLanguageRedirecting = true;
  location.replace(destination);
} else {
  applyLanguage(language);
}
const storedCookieConsent = readCookieConsent();
applyCookieConsent(storedCookieConsent);
if (!storedCookieConsent.decidedAt) {
  openCookieBanner();
}
updateTermsLinks();
