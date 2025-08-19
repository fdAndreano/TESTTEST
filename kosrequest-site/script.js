const translations = {
  en: {
    'meta.title': 'KosRequest — Helvar Lighting Automation in Yerevan',
    'meta.description': 'Modern lighting automation with Helvar in Yerevan, Armenia. Design, commissioning, BMS integration, and support. Case studies and contacts.',
    brand: 'KosRequest',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.contacts': 'Contacts',
    'nav.blog': 'Blog',
    'hero.slogan': 'Modern lighting automation solutions in Yerevan',
    'hero.description': 'Engineering and integration of Helvar-based lighting control systems: energy-efficient, reliable, and easy to manage.',
    'hero.cta': 'Get a consultation',
    'hero.ctaSecondary': 'View projects',
    'about.title': 'About us',
    'about.subtitle': 'Lighting automation with Helvar in Yerevan, Armenia',
    'about.experience': 'We design, program, and commission lighting control systems based on Helvar equipment. We implement projects from apartments and offices to commercial and public buildings.',
    'about.adv1': 'Energy efficiency and comfort',
    'about.adv2': 'Time schedules and sensor-based automation',
    'about.adv3': 'Integration with Building Management Systems (BMS)',
    'about.qualTitle': "Engineers' qualifications",
    'about.qualText': 'Certified specialists with experience in Helvar Designer and Imagine, DALI, relay and dimming modules, panel programming (Helvar 134/435), and network integration.',
    'services.title': 'Services',
    'services.subtitle': 'End-to-end delivery and support',
    'services.design': 'Design and supply of Helvar equipment',
    'services.designDesc': 'System architecture, device selection, specifications, and delivery.',
    'services.commissioning': 'Commissioning',
    'services.commissioningDesc': 'Configuration, addressing, scenes, schedules, panels, and functional testing.',
    'services.integration': 'Integration with BMS',
    'services.integrationDesc': 'BACnet/Modbus, schedules, statuses, night/day modes, and monitoring.',
    'services.support': 'Technical support',
    'services.supportDesc': 'Warranty, remote support, optimization, and training.',
    'projects.title': 'Completed projects',
    'projects.subtitle': 'Yerevan and other cities',
    'projects.photo1': 'Office lighting control, Yerevan — scenes, schedules, occupancy and daylight sensors',
    'projects.photo2': 'Retail space — Helvar DALI with 134 panels, emergency testing',
    'projects.photo3': 'Hotel public areas — scenes, night mode integration via BACnet',
    'projects.caseAbkTitle': 'Case study: ABK1 & ABK2',
    'projects.caseAbkDesc': 'Lighting control by schedule and Helvar 134 panels. Night mode integration with BMS, per-floor overrides, and safe fallback behavior.',
    'projects.case990Title': 'Case study: 990 schedule call limit',
    'projects.case990Desc': 'Implementation respecting a 990 calls per schedule constraint. Optimized grouping and offloading routine events to BMS while maintaining local resilience.',
    'contacts.title': 'Contacts',
    'contacts.subtitle': 'Reach us via phone, email, or messengers',
    'contacts.phoneLabel': 'Phone / WhatsApp:',
    'contacts.emailLabel': 'Email:',
    'contacts.telegramLabel': 'Telegram bot:',
    'contacts.locationLabel': 'Location:',
    'contacts.location': 'Yerevan, Armenia',
    'contacts.mapLabel': 'Map',
    'footer.copy': '©',
    'footer.rights': 'All rights reserved',
    'footer.blog': 'Blog (coming soon)'
  },
  ru: {
    'meta.title': 'KosRequest — Автоматизация освещения Helvar в Ереване',
    'meta.description': 'Современная автоматизация освещения на Helvar в Ереване, Армения. Проектирование, пуско-наладка, интеграция с BMS и поддержка. Кейсы и контакты.',
    brand: 'KosRequest',
    'nav.home': 'Главная',
    'nav.about': 'О нас',
    'nav.services': 'Услуги',
    'nav.projects': 'Проекты',
    'nav.contacts': 'Контакты',
    'nav.blog': 'Блог',
    'hero.slogan': 'Современные решения по автоматизации освещения в Ереване',
    'hero.description': 'Проектирование и интеграция систем управления освещением на базе Helvar: энергоэффективно, надежно и удобно.',
    'hero.cta': 'Получить консультацию',
    'hero.ctaSecondary': 'Смотреть проекты',
    'about.title': 'О нас',
    'about.subtitle': 'Автоматизация освещения на Helvar, Ереван, Армения',
    'about.experience': 'Проектируем, программируем и вводим в эксплуатацию системы управления освещением на оборудовании Helvar. Реализуем объекты от квартир и офисов до коммерческих и общественных зданий.',
    'about.adv1': 'Энергоэффективность и комфорт',
    'about.adv2': 'Автоматизация по расписанию и от датчиков',
    'about.adv3': 'Интеграция с системами диспетчеризации (BMS)',
    'about.qualTitle': 'Квалификация инженеров',
    'about.qualText': 'Сертифицированные специалисты с опытом в Helvar Designer и Imagine, DALI, релейных и диммерных модулях, программировании панелей (Helvar 134/435) и сетевой интеграции.',
    'services.title': 'Услуги',
    'services.subtitle': 'Полный цикл работ и поддержка',
    'services.design': 'Проектирование и поставка оборудования Helvar',
    'services.designDesc': 'Архитектура системы, подбор устройств, спецификации и поставка.',
    'services.commissioning': 'Пуско-наладка',
    'services.commissioningDesc': 'Конфигурация, адресация, сцены, расписания, панели и функциональные испытания.',
    'services.integration': 'Интеграция с BMS',
    'services.integrationDesc': 'BACnet/Modbus, расписания, статусы, ночной/дневной режим и мониторинг.',
    'services.support': 'Техническая поддержка',
    'services.supportDesc': 'Гарантия, удаленная поддержка, оптимизация и обучение.',
    'projects.title': 'Реализованные проекты',
    'projects.subtitle': 'Ереван и другие города',
    'projects.photo1': 'Офис — сцены, расписания, датчики присутствия и освещенности',
    'projects.photo2': 'Ритейл — Helvar DALI с панелями 134, тестирование аварийного освещения',
    'projects.photo3': 'Гостиница — сцены, ночной режим через BACnet',
    'projects.caseAbkTitle': 'Кейс: АБК1 и АБК2',
    'projects.caseAbkDesc': 'Управление по расписанию и панелями Helvar 134. Интеграция ночного режима с BMS, поквартирные/пофлорные переопределения, безопасные режимы.',
    'projects.case990Title': 'Кейс: ограничение 990 вызовов расписания',
    'projects.case990Desc': 'Реализация с учетом лимита 990 вызовов на расписание: группировка событий и перенос рутинных задач в BMS при сохранении локальной устойчивости.',
    'contacts.title': 'Контакты',
    'contacts.subtitle': 'Свяжитесь с нами по телефону, email или в мессенджерах',
    'contacts.phoneLabel': 'Телефон / WhatsApp:',
    'contacts.emailLabel': 'Email:',
    'contacts.telegramLabel': 'Telegram-бот:',
    'contacts.locationLabel': 'Локация:',
    'contacts.location': 'Ереван, Армения',
    'contacts.mapLabel': 'Карта',
    'footer.copy': '©',
    'footer.rights': 'Все права защищены',
    'footer.blog': 'Блог (скоро)'
  },
  hy: {
    'meta.title': 'KosRequest — Helvar լուսավորության ավտոմատացում Երևանում',
    'meta.description': 'Ժամանակակից լուսավորության ավտոմատացում Helvar-ով Երևանում։ Նախագծում, շահագործում, BMS ինտեգրում և աջակցություն։ Օրինակներ և կապ।',
    brand: 'KosRequest',
    'nav.home': 'Գլխավոր',
    'nav.about': 'Մեր մասին',
    'nav.services': 'Ծառայություններ',
    'nav.projects': 'Նախագծեր',
    'nav.contacts': 'Կոնտակտներ',
    'nav.blog': 'Բլոգ',
    'hero.slogan': 'Ժամանակակից լուծումներ լուսավորության ավտոմատացման համար Երևանում',
    'hero.description': 'Helvar հիմքով լուսավորության կառավարման համակարգերի նախագծում և ինտեգրում՝ էներգախնայող, հուսալի և օգտագործման համար հարմար։',
    'hero.cta': 'Ստանալ խորհրդատվություն',
    'hero.ctaSecondary': 'Դիտել նախագծերը',
    'about.title': 'Մեր մասին',
    'about.subtitle': 'Լուսավորության ավտոմատացում Helvar-ով, Երևան, Հայաստան',
    'about.experience': 'Նախագծում ենք, ծրագրավորում ու շահագործման ենք հանձնում Helvar սարքավորմամբ լուսավորության կառավարման համակարգեր։ Իրականացնում ենք բնակարաններ, գրասենյակներ, առևտրային և հասարակական շինություններ։',
    'about.adv1': 'Էներգաարդյունավետություն և հարմարավետություն',
    'about.adv2': 'Ավտոմատացում ըստ ժամանակացույցի և սենսորների',
    'about.adv3': 'Ինտեգրում շենքի կառավարման համակարգերի հետ (BMS)',
    'about.qualTitle': 'Ինժեներների որակավորում',
    'about.qualText': 'Սերտիֆիկացված մասնագետներ Helvar Designer և Imagine, DALI, ռելե և դիմմեր մոդուլներ, 134/435 պանելների ծրագրավորում և ցանցային ինտեգրում փորձով։',
    'services.title': 'Ծառայություններ',
    'services.subtitle': 'Ամբողջական ցիկլ և աջակցություն',
    'services.design': 'Helvar սարքավորումների նախագծում և մատակարարում',
    'services.designDesc': 'Համակարգի ճարտարապետություն, սարքերի ընտրություն, սպեցիֆիկացիաներ և մատակարարում։',
    'services.commissioning': 'Շահագործման հանձնում',
    'services.commissioningDesc': 'Կոնֆիգուրացիա, հասցեավորում, սցենարներ, ժամանակացույցեր, պանելի կարգավորում և փորձարկումներ։',
    'services.integration': 'Ինտեգրում BMS-ի հետ',
    'services.integrationDesc': 'BACnet/Modbus, ժամանակացույցեր, կարգավիճակներ, գիշերային/ցերեկային ռեժիմներ և մոնիթորինգ։',
    'services.support': 'Տեխնիկական աջակցություն',
    'services.supportDesc': 'Երաշխիք, հեռավար աջակցություն, օպտիմիզացում և ուսուցում։',
    'projects.title': 'Իրականացված նախագծեր',
    'projects.subtitle': 'Երևան և այլ քաղաքներ',
    'projects.photo1': 'Գրասենյակ — սցենարներ, ժամանակացույցեր, ներկայության և լուսավորության սենսորներ',
    'projects.photo2': 'Ռիթեյլ — Helvar DALI 134 պանելներով, արտակարգ լուսավորության թեստավորում',
    'projects.photo3': 'Հյուրանոց — հասարակական տարածքներ, գիշերային ռեժիմ BACnet-ով',
    'projects.caseAbkTitle': 'Գործնական դեպք՝ ABK1 և ABK2',
    'projects.caseAbkDesc': 'Կառավարում ըստ ժամանակացույցի և Helvar 134 պանելներով։ Գիշերային ռեժիմի ինտեգրում BMS-ի հետ, հարկային override-ներ և ապահով պահվածք։',
    'projects.case990Title': 'Գործնական դեպք՝ 990 կանչի սահմանափակում',
    'projects.case990Desc': 'Իրականացում 990 կանչ մեկ ժամանակացույցի սահմանափակմամբ. իրադարձությունների խմբավորում և սովորական գործողությունների տեղափոխում BMS՝ պահպանելով տեղային կայունությունը։',
    'contacts.title': 'Կոնտակտներ',
    'contacts.subtitle': 'Կապ հաստատեք հեռախոսով, էլ. փոստով կամ մեսենջերներում',
    'contacts.phoneLabel': 'Հեռախոս / WhatsApp:',
    'contacts.emailLabel': 'Էլ. հասցե:',
    'contacts.telegramLabel': 'Telegram բոտ:',
    'contacts.locationLabel': 'Տեղադրություն:',
    'contacts.location': 'Երևան, Հայաստան',
    'contacts.mapLabel': 'Քարտեզ',
    'footer.copy': '©',
    'footer.rights': 'Բոլոր իրավունքները պաշտպանված են',
    'footer.blog': 'Բլոգ (շուտով)'
  }
};

function applyTranslations(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = dict[key];
    if (!value) return;
    if (el.tagName.toLowerCase() === 'meta') {
      el.setAttribute('content', value);
    } else {
      el.textContent = value;
    }
  });
  document.title = dict['meta.title'] || document.title;
}

function initLanguage() {
  const saved = localStorage.getItem('lang');
  const initial = saved || (navigator.language || 'en').slice(0, 2);
  const lang = ['en', 'ru', 'hy'].includes(initial) ? initial : 'en';
  setLanguage(lang);
}

function setLanguage(lang) {
  localStorage.setItem('lang', lang);
  document.querySelectorAll('.lang').forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
  applyTranslations(lang);
}

function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('#primary-menu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

function initLangSwitcher() {
  document.querySelectorAll('.lang').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initNavToggle();
  initLangSwitcher();
});

