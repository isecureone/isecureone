(function () {
  const serviceGroups = [
    {
      title: 'Strategy & Advisory',
      services: [
        ['IAM Readiness Assessment', '/iam-readiness-assessment/'],
        ['IAM Strategy & Roadmap', '/iam-strategy-roadmap/'],
        ['IAM Maturity Review', '/iam-maturity-review/'],
        ['Platform & Vendor Selection', '/platform-vendor-selection/'],
        ['Directory Identity Assessment', '/directory-identity-assessment/'],
        ['IAM Compliance Assessment', '/iam-compliance-assessment/']
      ]
    },
    {
      title: 'IGA & Deployment',
      services: [
        ['IGA Implementation Accelerator', '/iga-implementation-accelerator/'],
        ['IGA Platform Migration', '/iga-platform-migration/'],
        ['Joiner-Mover-Leaver Automation', '/joiner-mover-leaver-automation/'],
        ['Policy & Access Governance', '/policy-access-governance/'],
        ['Cloud Entitlement Management', '/cloud-entitlement-management/'],
        ['Role-Based Access Management', '/role-based-access-management/']
      ]
    },
    {
      title: 'Authentication & Access',
      services: [
        ['SSO & MFA Implementation', '/sso-mfa-implementation/'],
        ['IAM Platform Migration', '/iam-platform-migration/'],
        ['Application Integration & Security', '/application-integration-security/'],
        ['Zero Trust Access', '/zero-trust-access/']
      ]
    },
    {
      title: 'Privileged Access',
      services: [
        ['Service & Non-Human Identities', '/service-non-human-identities/'],
        ['Secrets & Certificate Management', '/secrets-certificate-management/'],
        ['PAM Implementation Quick Start', '/pam-implementation-quick-start/'],
        ['PAM Platform Integration', '/pam-platform-integration/']
      ]
    },
    {
      title: 'Customer Identity',
      services: [
        ['Customer Identity Architecture', '/customer-identity-architecture/'],
        ['IDP Architecture & Deployment', '/idp-architecture-deployment/'],
        ['App & Service Provider Integration', '/app-service-provider-integration/'],
        ['Social Login & Progressive Profiling', '/social-login-progressive-profiling/'],
        ['B2B & B2C Federation', '/b2b-b2c-federation/']
      ]
    },
    {
      title: 'Managed IAM Services',
      services: [
        ['24×7 IAM Operations', '/24x7-iam-operations/'],
        ['Continuous IAM Improvement', '/continuous-iam-improvement/'],
        ['IAM Support Desk', '/iam-support-desk/'],
        ['IAM Staff Augmentation', '/iam-staff-augmentation/'],
        ['Access Reviews as a Service', '/access-reviews-as-a-service/'],
        ['IAM Analytics & Reporting', '/iam-analytics-reporting/']
      ]
    }
  ];

  const industryTiers = [
    {
      title: 'Tier 1: Highest Priority',
      industries: [
        ['Banking & Financial Services', '/industries/banking-financial-services/'],
        ['Healthcare', '/industries/healthcare/'],
        ['Pharmaceutical', '/industries/pharmaceutical/'],
        ['Government', '/industries/government/'],
        ['Insurance', '/industries/insurance/']
      ]
    },
    {
      title: 'Tier 2: Strong Potential',
      industries: [
        ['IT Services', '/industries/it-services/'],
        ['Manufacturing', '/industries/manufacturing/'],
        ['Telecom', '/industries/telecom/'],
        ['Retail & E-Commerce', '/industries/retail-e-commerce/'],
        ['Real Estate', '/industries/real-estate/']
      ]
    },
    {
      title: 'Tier 3: Opportunistic',
      industries: [
        ['Education', '/industries/education/'],
        ['Hospitality', '/industries/hospitality/'],
        ['Logistics', '/industries/logistics/'],
        ['Media & Entertainment', '/industries/media-entertainment/']
      ]
    }
  ];

  const whatWeDoCategories = [
    {
      label: 'AI Solution and Services',
      children: [
        'Agentic AI & Automation',
        'Data & AI Strategy',
        'AI Products & Solutions',
        'AI-Powered Insights & Analytics Services'
      ]
    },
    {
      label: 'Data Engineering',
      children: [
        'Data Advisory',
        'Data & Analytics',
        'Data Transformation',
        'Data Visualization',
        'Digital Twins / IOT / IIOT'
      ]
    },
    {
      label: 'Cloud Services & Management',
      children: [
        'Cloud Advisory',
        'Cloud Migration'
      ]
    },
    {
      label: 'Cyber Security',
      children: [
        'Cyber Security Advisory',
        'Cyber Security Defence & SOC',
        'Cyber Security Services',
        'Cyber Security Strategy'
      ]
    },
    {
      label: 'Applications Development',
      children: [
        'DevSecOps',
        'Application Modernization',
        'Legacy Application Migration',
        'Managed Application Services',
        'Software Engineering'
      ]
    },
    {
      label: 'Enterprise Solutions',
      children: [
        'ERP & CRM Implementation',
        'SAP Implementation'
      ]
    },
    {
      label: 'Process Automation',
      children: [
        'Robotic Process Automation',
        'Chatbots'
      ]
    },
    {
      label: 'Software Testing',
      children: [
        'Automated Testing',
        'Manual Testing',
        'Performance Testing',
        'Verification & Validation Services'
      ]
    },
    {
      label: 'Professional Services',
      children: [
        'Squad Hiring & Staff Augmentation',
        'Project & Product Management',
        'Managed Service'
      ]
    }
  ];

  function createMegaMenu() {
    const menu = document.createElement('div');
    menu.className = 'mega';
    menu.setAttribute('aria-label', 'Services');

    const inner = document.createElement('div');
    inner.className = 'mega-inner';

    serviceGroups.forEach((group) => {
      const column = document.createElement('div');
      column.className = 'mega-col';

      const heading = document.createElement('h3');
      heading.textContent = group.title;
      column.appendChild(heading);

      const list = document.createElement('ul');
      group.services.forEach(([label, href]) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = href;
        link.textContent = label;
        item.appendChild(link);
        list.appendChild(item);
      });

      column.appendChild(list);
      inner.appendChild(column);
    });

    const footer = document.createElement('div');
    footer.className = 'mega-foot';
    const message = document.createElement('span');
    message.textContent = 'Not sure where to start? Our architects will scope the right IAM program for you.';
    const allServices = document.createElement('a');
    allServices.href = '/services/#service-directory';
    allServices.className = 'mega-all';
    allServices.textContent = 'View all services →';
    footer.append(message, allServices);
    inner.appendChild(footer);
    menu.appendChild(inner);
    return menu;
  }

  function createIndustriesMegaMenu() {
    const menu = document.createElement('div');
    menu.className = 'mega industries-mega';
    menu.setAttribute('aria-label', 'Industries');

    const inner = document.createElement('div');
    inner.className = 'mega-inner industries-inner';

    industryTiers.forEach((tier) => {
      const column = document.createElement('div');
      column.className = 'mega-col';

      const heading = document.createElement('h3');
      heading.textContent = tier.title;
      column.appendChild(heading);

      const list = document.createElement('ul');
      tier.industries.forEach(([label, href]) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = href;
        link.textContent = label;
        item.appendChild(link);
        list.appendChild(item);
      });

      column.appendChild(list);
      inner.appendChild(column);
    });

    menu.appendChild(inner);
    return menu;
  }

  function createWhatWeDoMenu(index) {
    const menu = document.createElement('div');
    menu.className = 'mega what-we-do-mega';
    menu.setAttribute('aria-label', 'What We Do');

    const list = document.createElement('ul');
    list.className = 'what-we-do-list';
    whatWeDoCategories.forEach((category, categoryIndex) => {
      const item = document.createElement('li');
      if (category.children) {
        item.className = 'what-we-do-category';
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'what-we-do-row what-we-do-category-toggle';
        toggle.setAttribute('aria-haspopup', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', 'what-we-do-submenu-' + index + '-' + categoryIndex);
        toggle.textContent = category.label;

        const submenu = document.createElement('ul');
        submenu.className = 'what-we-do-submenu';
        submenu.id = 'what-we-do-submenu-' + index + '-' + categoryIndex;
        submenu.setAttribute('aria-label', category.label);
        category.children.forEach((child) => {
          const childItem = document.createElement('li');
          const childLink = document.createElement('a');
          childLink.href = '/services/#service-directory';
          childLink.textContent = child;
          childItem.appendChild(childLink);
          submenu.appendChild(childItem);
        });

        item.append(toggle, submenu);
      } else {
        const link = document.createElement('a');
        link.className = 'what-we-do-row';
        link.href = '/services/#service-directory';
        link.textContent = category.label;
        item.appendChild(link);
      }
      list.appendChild(item);
    });

    menu.appendChild(list);
    return menu;
  }

  function initializeNavigation(nav, index) {
    const navList = nav.querySelector(':scope > ul');
    if (!navList) return;

    const serviceLink = Array.from(navList.querySelectorAll(':scope > li > a[href="/services/"]'))[0];
    if (!serviceLink) return;
    const industriesLink = Array.from(navList.querySelectorAll(':scope > li > a[href="/industries/"]'))[0];

    const serviceItem = serviceLink.parentElement;
    serviceItem.classList.add('has-mega');
    serviceLink.classList.add('mega-toggle');
    serviceLink.setAttribute('aria-haspopup', 'true');
    serviceLink.setAttribute('aria-expanded', 'false');
    serviceLink.setAttribute('aria-controls', 'services-mega-' + index);

    const menu = createMegaMenu();
    menu.id = 'services-mega-' + index;
    serviceItem.appendChild(menu);

    const industriesItem = industriesLink && industriesLink.parentElement;
    if (industriesItem) {
      industriesItem.classList.add('has-mega');
      industriesItem.classList.add('industries-nav-item');
      industriesLink.classList.add('mega-toggle');
      industriesLink.setAttribute('aria-haspopup', 'true');
      industriesLink.setAttribute('aria-expanded', 'false');
      industriesLink.setAttribute('aria-controls', 'industries-mega-' + index);

      const industriesMenu = createIndustriesMegaMenu();
      industriesMenu.id = 'industries-mega-' + index;
      industriesItem.appendChild(industriesMenu);
    }

    const whatWeDoLink = navList.querySelector(':scope > li > a[data-what-we-do-menu]');
    const whatWeDoItem = whatWeDoLink && whatWeDoLink.parentElement;
    if (whatWeDoItem) {
      whatWeDoItem.classList.add('has-mega', 'what-we-do-nav-item');
      whatWeDoLink.classList.add('mega-toggle');
      whatWeDoLink.setAttribute('aria-haspopup', 'true');
      whatWeDoLink.setAttribute('aria-expanded', 'false');
      whatWeDoLink.setAttribute('aria-controls', 'what-we-do-menu-' + index);

      const whatWeDoMenu = createWhatWeDoMenu(index);
      whatWeDoMenu.id = 'what-we-do-menu-' + index;
      whatWeDoItem.appendChild(whatWeDoMenu);
    }

    const menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'nav-menu-toggle';
    menuButton.setAttribute('aria-label', 'Toggle navigation menu');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = 'Menu';
    nav.insertBefore(menuButton, navList);

    const isSmallScreen = () => window.matchMedia('(max-width: 680px)').matches;
    const closeWhatWeDoSubmenus = () => {
      if (!whatWeDoItem) return;
      whatWeDoItem.querySelectorAll('.what-we-do-category.open').forEach((item) => {
        item.classList.remove('open', 'opens-left');
        item.querySelector('.what-we-do-category-toggle').setAttribute('aria-expanded', 'false');
      });
    };
    const setServiceMenuOpen = (open) => {
      serviceItem.classList.toggle('open', open);
      serviceLink.setAttribute('aria-expanded', String(open));
      if (open && industriesItem) {
        industriesItem.classList.remove('open');
        industriesLink.setAttribute('aria-expanded', 'false');
      }
      if (open && whatWeDoItem) {
        whatWeDoItem.classList.remove('open');
        whatWeDoLink.setAttribute('aria-expanded', 'false');
        closeWhatWeDoSubmenus();
      }
    };
    const setIndustriesMenuOpen = (open) => {
      if (!industriesItem) return;
      industriesItem.classList.toggle('open', open);
      industriesLink.setAttribute('aria-expanded', String(open));
      if (open) {
        serviceItem.classList.remove('open');
        serviceLink.setAttribute('aria-expanded', 'false');
        if (whatWeDoItem) {
          whatWeDoItem.classList.remove('open');
          whatWeDoLink.setAttribute('aria-expanded', 'false');
          closeWhatWeDoSubmenus();
        }
      }
    };
    const setWhatWeDoMenuOpen = (open) => {
      if (!whatWeDoItem) return;
      whatWeDoItem.classList.toggle('open', open);
      whatWeDoLink.setAttribute('aria-expanded', String(open));
      if (!open) closeWhatWeDoSubmenus();
      if (open) {
        serviceItem.classList.remove('open');
        serviceLink.setAttribute('aria-expanded', 'false');
        if (industriesItem) {
          industriesItem.classList.remove('open');
          industriesLink.setAttribute('aria-expanded', 'false');
        }
      }
    };
    const setNavigationOpen = (open) => {
      nav.classList.toggle('site-nav-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
    };

    serviceLink.addEventListener('click', (event) => {
      event.preventDefault();
      if (isSmallScreen()) {
        setServiceMenuOpen(!serviceItem.classList.contains('open'));
      } else {
        setServiceMenuOpen(true);
      }
    });

    serviceItem.addEventListener('mouseenter', () => {
      if (!isSmallScreen()) setServiceMenuOpen(true);
    });
    serviceItem.addEventListener('mouseleave', () => {
      if (!isSmallScreen()) setServiceMenuOpen(false);
    });
    serviceItem.addEventListener('focusin', () => {
      if (!isSmallScreen()) setServiceMenuOpen(true);
    });
    serviceItem.addEventListener('focusout', (event) => {
      if (!serviceItem.contains(event.relatedTarget) && !isSmallScreen()) setServiceMenuOpen(false);
    });

    if (industriesItem) {
      industriesLink.addEventListener('click', (event) => {
        event.preventDefault();
        if (isSmallScreen()) {
          setIndustriesMenuOpen(!industriesItem.classList.contains('open'));
        } else {
          setIndustriesMenuOpen(true);
        }
      });

      industriesItem.addEventListener('mouseenter', () => {
        if (!isSmallScreen()) setIndustriesMenuOpen(true);
      });
      industriesItem.addEventListener('mouseleave', () => {
        if (!isSmallScreen()) setIndustriesMenuOpen(false);
      });
      industriesItem.addEventListener('focusin', () => {
        if (!isSmallScreen()) setIndustriesMenuOpen(true);
      });
      industriesItem.addEventListener('focusout', (event) => {
        if (!industriesItem.contains(event.relatedTarget) && !isSmallScreen()) {
          setIndustriesMenuOpen(false);
        }
      });
    }

    if (whatWeDoItem) {
      whatWeDoLink.addEventListener('click', (event) => {
        event.preventDefault();
        if (isSmallScreen()) {
          setWhatWeDoMenuOpen(!whatWeDoItem.classList.contains('open'));
        } else {
          setWhatWeDoMenuOpen(true);
        }
      });

      whatWeDoItem.addEventListener('mouseenter', () => {
        if (!isSmallScreen()) setWhatWeDoMenuOpen(true);
      });
      whatWeDoItem.addEventListener('mouseleave', () => {
        if (!isSmallScreen()) setWhatWeDoMenuOpen(false);
      });
      whatWeDoItem.addEventListener('focusin', () => {
        if (!isSmallScreen()) setWhatWeDoMenuOpen(true);
      });
      whatWeDoItem.addEventListener('focusout', (event) => {
        if (!whatWeDoItem.contains(event.relatedTarget) && !isSmallScreen()) {
          setWhatWeDoMenuOpen(false);
        }
      });

      whatWeDoItem.querySelectorAll('.what-we-do-category').forEach((categoryItem) => {
        const categoryToggle = categoryItem.querySelector('.what-we-do-category-toggle');
        if (!categoryToggle) return;

        const setCategoryOpen = (open) => {
          categoryItem.classList.toggle('open', open);
          categoryToggle.setAttribute('aria-expanded', String(open));
          const submenu = categoryItem.querySelector('.what-we-do-submenu');
          const submenuWidth = parseFloat(window.getComputedStyle(submenu).minWidth) || 0;
          const bounds = categoryItem.getBoundingClientRect();
          const roomRight = window.innerWidth - bounds.right;
          const roomLeft = bounds.left;
          categoryItem.classList.toggle(
            'opens-left',
            open && !isSmallScreen() && roomRight < submenuWidth + 8 && roomLeft >= submenuWidth + 8
          );
        };
        categoryToggle.addEventListener('click', () => {
          if (isSmallScreen()) {
            setCategoryOpen(!categoryItem.classList.contains('open'));
          } else {
            setCategoryOpen(true);
          }
        });
        categoryItem.addEventListener('mouseenter', () => {
          if (!isSmallScreen()) setCategoryOpen(true);
        });
        categoryItem.addEventListener('mouseleave', () => {
          if (!isSmallScreen()) setCategoryOpen(false);
        });
        categoryItem.addEventListener('focusin', () => {
          if (!isSmallScreen()) setCategoryOpen(true);
        });
        categoryItem.addEventListener('focusout', (event) => {
          if (!categoryItem.contains(event.relatedTarget) && !isSmallScreen()) {
            setCategoryOpen(false);
          }
        });
      });
    }

    menuButton.addEventListener('click', () => {
      setNavigationOpen(!nav.classList.contains('site-nav-open'));
    });

    document.addEventListener('click', (event) => {
      if (serviceItem.classList.contains('open') && !serviceItem.contains(event.target)) {
        setServiceMenuOpen(false);
      }
      if (industriesItem && industriesItem.classList.contains('open') && !industriesItem.contains(event.target)) {
        setIndustriesMenuOpen(false);
      }
      if (whatWeDoItem && whatWeDoItem.classList.contains('open') && !whatWeDoItem.contains(event.target)) {
        setWhatWeDoMenuOpen(false);
      }
      if (nav.classList.contains('site-nav-open') && !nav.contains(event.target)) {
        setNavigationOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      setServiceMenuOpen(false);
      setIndustriesMenuOpen(false);
      setWhatWeDoMenuOpen(false);
      setNavigationOpen(false);
    });
  }

  function initializeLanguageSwitcher() {
    const languages = [
      { code: 'en', googleCode: '', label: 'English (United Kingdom)', flag: 'gb' },
      { code: 'ar', googleCode: 'ar', label: 'العربية (السعودية)', flag: 'sa' },
      { code: 'fr-FR', googleCode: 'fr', label: 'Français (France)', flag: 'fr' },
      { code: 'es', googleCode: 'es', label: 'Español (España)', flag: 'es' },
      { code: 'de', googleCode: 'de', label: 'Deutsch (Deutschland)', flag: 'de' },
      { code: 'zh-CN', googleCode: 'zh-CN', label: '中文（中国）', flag: 'cn' },
      { code: 'ru', googleCode: 'ru', label: 'Русский (Россия)', flag: 'ru' },
      { code: 'pt', googleCode: 'pt', label: 'Português (Portugal)', flag: 'pt' },
      { code: 'hi', googleCode: 'hi', label: 'हिन्दी (भारत)', flag: 'in' }
    ];
    const storageKey = 'isecureone-language';
    const languageCodes = languages.map((language) => language.code);
    const statusMessages = {
      en: {
        unavailable: 'Translation could not be applied. Check your connection and try again.',
        preference: 'Your browser could not save this language choice for other pages.'
      },
      ar: {
        unavailable: 'تعذر تطبيق الترجمة. تحقق من اتصالك وحاول مرة أخرى.',
        preference: 'تعذر على المتصفح حفظ اختيار اللغة للصفحات الأخرى.'
      },
      'fr-FR': {
        unavailable: 'La traduction n’a pas pu être appliquée. Vérifiez votre connexion et réessayez.',
        preference: 'Votre navigateur n’a pas pu enregistrer cette langue pour les autres pages.'
      },
      es: {
        unavailable: 'No se pudo aplicar la traducción. Comprueba tu conexión e inténtalo de nuevo.',
        preference: 'El navegador no pudo guardar este idioma para las demás páginas.'
      },
      de: {
        unavailable: 'Die Übersetzung konnte nicht angewendet werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
        preference: 'Der Browser konnte diese Sprache nicht für andere Seiten speichern.'
      },
      'zh-CN': {
        unavailable: '无法应用翻译。请检查网络连接后重试。',
        preference: '浏览器无法为其他页面保存此语言设置。'
      },
      ru: {
        unavailable: 'Не удалось применить перевод. Проверьте подключение и попробуйте снова.',
        preference: 'Браузер не смог сохранить этот язык для других страниц.'
      },
      pt: {
        unavailable: 'Não foi possível aplicar a tradução. Verifique sua conexão e tente novamente.',
        preference: 'O navegador não conseguiu salvar este idioma para outras páginas.'
      },
      hi: {
        unavailable: 'अनुवाद लागू नहीं हो सका। अपना कनेक्शन जाँचें और फिर कोशिश करें।',
        preference: 'ब्राउज़र अन्य पृष्ठों के लिए इस भाषा को सहेज नहीं सका।'
      }
    };
    let activeLanguage = readSavedLanguage();
    const languageControls = [];
    const statusElements = [];
    let googleTranslateReady = false;
    let googleTranslateObserver = null;
    let googleTranslateReadyTimer = null;

    function isSupportedLanguage(language) {
      return languageCodes.includes(language);
    }

    function readSavedLanguage() {
      try {
        const saved = localStorage.getItem(storageKey);
        if (languageCodes.includes(saved)) return saved;
      } catch {
        // Fall back to the same-site cookie when local storage is unavailable.
      }

      try {
        const savedCookie = document.cookie.split('; ').find((cookie) => cookie.startsWith(storageKey + '='));
        const saved = savedCookie ? decodeURIComponent(savedCookie.slice(storageKey.length + 1)) : '';
        if (languageCodes.includes(saved)) return saved;
      } catch {
        return 'en';
      }
      return 'en';
    }

    function saveLanguage(language) {
      let saved = false;
      try {
        localStorage.setItem(storageKey, language);
        saved = true;
      } catch {
        // Try a cookie so the choice still carries between site pages.
      }

      try {
        document.cookie = storageKey + '=' + encodeURIComponent(language) + '; Max-Age=31536000; Path=/; SameSite=Lax';
        saved = saved || document.cookie.split('; ').some((cookie) => cookie === storageKey + '=' + encodeURIComponent(language));
      } catch {
        return saved;
      }
      return saved;
    }

    function getGoogleCookieDomains() {
      const hostname = window.location.hostname;
      if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname)) return [];

      const labels = hostname.split('.');
      const domains = [];
      for (let index = 0; index < labels.length - 1; index += 1) {
        domains.push('.' + labels.slice(index).join('.'));
      }
      return domains;
    }

    function saveGoogleLanguage(language) {
      try {
        const googleCode = languages.find((item) => item.code === language).googleCode;
        const cookieValue = googleCode ? '/en/' + googleCode : '';
        const maxAge = googleCode ? 31536000 : 0;
        const cookie = 'googtrans=' + cookieValue + '; Max-Age=' + maxAge
          + '; Path=/; SameSite=Lax';

        document.cookie = cookie;
        getGoogleCookieDomains().forEach((domain) => {
          document.cookie = cookie + '; Domain=' + domain;
        });

        const savedValues = document.cookie.split(';').map((value) => value.trim())
          .filter((value) => value.startsWith('googtrans='))
          .map((value) => decodeURIComponent(value.slice('googtrans='.length)));
        return googleCode
          ? savedValues.length > 0 && savedValues.every((value) => value === cookieValue)
          : savedValues.length === 0;
      } catch (error) {
        console.warn('Google Translate could not save its language cookie; using in-page translation.', error);
        return false;
      }
    }

    function applyGoogleLanguage(language) {
      const googleSelect = document.querySelector('#google_translate_element .goog-te-combo');
      if (!googleSelect) return false;

      const googleCode = languages.find((item) => item.code === language).googleCode;
      googleSelect.value = googleCode;
      googleSelect.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }

    function enableGoogleTranslation() {
      if (googleTranslateReady || !applyGoogleLanguage(activeLanguage)) return;

      googleTranslateReady = true;
      updateControls();
      if (googleTranslateObserver) googleTranslateObserver.disconnect();
      window.clearTimeout(googleTranslateReadyTimer);
    }

    function showStatus(key) {
      const message = statusMessages[activeLanguage][key];
      statusElements.forEach((element) => { element.textContent = message; });
    }

    function updateControls() {
      languageControls.forEach((control) => {
        const selectedLanguage = languages.find((language) => language.code === activeLanguage) || languages[0];
        control.flag.replaceChildren(createFlag(selectedLanguage.flag));
        control.label.textContent = '';
        control.toggle.setAttribute('aria-label', 'Choose language: ' + selectedLanguage.label);
        control.options.forEach(({ element, language }) => {
          element.setAttribute('aria-selected', String(language.code === activeLanguage));
        });
      });
    }

    function createFlag(code) {
      const svgNamespace = 'http://www.w3.org/2000/svg';
      const createNode = (name, attributes) => {
        const element = document.createElementNS(svgNamespace, name);
        Object.entries(attributes).forEach(([attribute, value]) => {
          element.setAttribute(attribute, String(value));
        });
        return element;
      };
      const svg = createNode('svg', {
        viewBox: '0 0 30 20',
        class: 'site-language-flag',
        'aria-hidden': 'true',
        focusable: 'false'
      });
      const rect = (x, y, width, height, fill) => {
        svg.appendChild(createNode('rect', { x, y, width, height, fill }));
      };
      const path = (d, attributes) => {
        svg.appendChild(createNode('path', { d, ...attributes }));
      };
      const star = (cx, cy, outerRadius, innerRadius) => {
        const points = Array.from({ length: 10 }, (_, index) => {
          const angle = (Math.PI * index / 5) - (Math.PI / 2);
          const radius = index % 2 === 0 ? outerRadius : innerRadius;
          return (cx + Math.cos(angle) * radius).toFixed(2) + ','
            + (cy + Math.sin(angle) * radius).toFixed(2);
        }).join(' ');
        svg.appendChild(createNode('polygon', { points, fill: '#ffde00' }));
      };

      if (code === 'gb') {
        rect(0, 0, 30, 20, '#012169');
        path('M 0 0 L 30 20 M 30 0 L 0 20', { fill: 'none', stroke: '#fff', 'stroke-width': 6 });
        path('M 0 0 L 30 20 M 30 0 L 0 20', { fill: 'none', stroke: '#c8102e', 'stroke-width': 2.5 });
        rect(0, 7, 30, 6, '#fff');
        rect(12, 0, 6, 20, '#fff');
        rect(0, 9, 30, 2, '#c8102e');
        rect(14, 0, 2, 20, '#c8102e');
      } else if (code === 'sa') {
        rect(0, 0, 30, 20, '#006c35');
        const declaration = createNode('text', {
          x: 15, y: 7, fill: '#fff', 'font-size': 2.5, 'font-family': 'Arial, sans-serif',
          'text-anchor': 'middle', direction: 'rtl', 'textLength': 26, 'lengthAdjust': 'spacingAndGlyphs'
        });
        declaration.textContent = 'لا إله إلا الله محمد رسول الله';
        svg.appendChild(declaration);
        path('M 6 14 L 23 13.5 L 24 14.5 L 6 15', { fill: '#fff' });
        path('M 6 14 L 4.5 13', { fill: 'none', stroke: '#fff', 'stroke-width': 0.6 });
      } else if (code === 'fr') {
        ['#0055a4', '#fff', '#ef4135'].forEach((color, index) => rect(index * 10, 0, 10, 20, color));
      } else if (code === 'ru') {
        ['#fff', '#0039a6', '#d52b1e'].forEach((color, index) => rect(0, index * 6.67, 30, index === 1 ? 6.66 : 6.67, color));
      } else if (code === 'es') {
        rect(0, 0, 30, 5, '#aa151b');
        rect(0, 5, 30, 10, '#f1bf00');
        rect(0, 15, 30, 5, '#aa151b');
      } else if (code === 'de') {
        rect(0, 0, 30, 6.67, '#000');
        rect(0, 6.67, 30, 6.66, '#dd0000');
        rect(0, 13.33, 30, 6.67, '#ffce00');
      } else if (code === 'cn') {
        rect(0, 0, 30, 20, '#de2910');
        star(7, 6, 3, 1.25);
        star(13, 3, 1.1, 0.45);
        star(15, 6, 1.1, 0.45);
        star(15, 9, 1.1, 0.45);
        star(13, 12, 1.1, 0.45);
      } else if (code === 'pt') {
        rect(0, 0, 12, 20, '#006600');
        rect(12, 0, 18, 20, '#ff0000');
        svg.appendChild(createNode('circle', { cx: 12, cy: 10, r: 3.2, fill: '#ffcc00' }));
        svg.appendChild(createNode('circle', { cx: 12, cy: 10, r: 1.5, fill: '#fff' }));
      } else if (code === 'in') {
        rect(0, 0, 30, 6.67, '#ff9933');
        rect(0, 6.67, 30, 6.66, '#fff');
        rect(0, 13.33, 30, 6.67, '#138808');
        svg.appendChild(createNode('circle', { cx: 15, cy: 10, r: 3.1, fill: 'none', stroke: '#000080', 'stroke-width': 0.6 }));
        svg.appendChild(createNode('circle', { cx: 15, cy: 10, r: 0.55, fill: '#000080' }));
        Array.from({ length: 12 }, (_, index) => {
          const angle = (Math.PI * index) / 6;
          path(
            'M 15 10 L ' + (15 + Math.cos(angle) * 2.6).toFixed(2) + ' '
              + (10 + Math.sin(angle) * 2.6).toFixed(2),
            { fill: 'none', stroke: '#000080', 'stroke-width': 0.3 }
          );
        });
      }

      return svg;
    }

    function openLanguageMenu(control, focusLast) {
      control.menu.hidden = false;
      control.toggle.setAttribute('aria-expanded', 'true');
      const selected = control.options.find(({ language }) => language.code === activeLanguage);
      const target = focusLast
        ? control.options[control.options.length - 1]
        : selected || control.options[0];
      if (target) target.element.focus();
    }

    function closeLanguageMenu(control, restoreFocus) {
      control.menu.hidden = true;
      control.toggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus) control.toggle.focus();
    }

    function dispatchLanguageChange() {
      window.dispatchEvent(new CustomEvent('isecureone:languagechange', {
        detail: { language: activeLanguage }
      }));
    }

    function applyDocumentLanguage() {
      document.documentElement.lang = activeLanguage;
      document.documentElement.dir = activeLanguage === 'ar' ? 'rtl' : 'ltr';
    }

    function selectLanguage(language) {
      if (!isSupportedLanguage(language)) return;
      activeLanguage = language;
      updateControls();
      applyDocumentLanguage();
      dispatchLanguageChange();
      if (!saveLanguage(language)) showStatus('preference');
      if (saveGoogleLanguage(language)) {
        window.location.reload();
        return;
      }
      if (googleTranslateReady && !applyGoogleLanguage(language)) {
        showStatus('unavailable');
      }
    }

    document.querySelectorAll('nav').forEach((nav) => {
      if (nav.querySelector('.site-language-switcher')) return;
      const navList = nav.querySelector(':scope > ul');
      if (!navList) return;

      const languageItem = document.createElement('li');
      languageItem.className = 'site-language-item';

      const switcher = document.createElement('div');
      switcher.className = 'site-language-switcher';
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'site-language-toggle';
      toggle.setAttribute('aria-haspopup', 'listbox');
      toggle.setAttribute('aria-expanded', 'false');

      const selectedFlag = document.createElement('span');
      selectedFlag.className = 'site-language-selected-flag';
      const selectedLabel = document.createElement('span');
      selectedLabel.className = 'site-language-selected-label';
      toggle.append(selectedFlag, selectedLabel);

      const menu = document.createElement('ul');
      menu.className = 'site-language-menu';
      menu.id = 'site-language-options-' + languageControls.length;
      menu.setAttribute('role', 'listbox');
      menu.setAttribute('aria-label', 'Choose language');
      menu.hidden = true;
      toggle.setAttribute('aria-controls', menu.id);

      const control = {
        toggle,
        menu,
        flag: selectedFlag,
        label: selectedLabel,
        options: []
      };

      languages.forEach((language) => {
        const option = document.createElement('li');
        option.className = 'site-language-option';
        option.setAttribute('role', 'option');
        option.setAttribute('tabindex', '-1');
        option.append(createFlag(language.flag));
        option.setAttribute('aria-label', language.label);
        option.addEventListener('click', () => {
          closeLanguageMenu(control, true);
          selectLanguage(language.code);
        });
        option.addEventListener('keydown', (event) => {
          const currentIndex = control.options.findIndex((item) => item.element === option);
          let nextIndex = currentIndex;
          if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % control.options.length;
          else if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + control.options.length) % control.options.length;
          else if (event.key === 'Home') nextIndex = 0;
          else if (event.key === 'End') nextIndex = control.options.length - 1;
          else if (event.key === 'Escape') {
            event.preventDefault();
            closeLanguageMenu(control, true);
            return;
          } else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            closeLanguageMenu(control, true);
            selectLanguage(language.code);
            return;
          } else if (event.key === 'Tab') {
            closeLanguageMenu(control, false);
            return;
          } else {
            return;
          }

          event.preventDefault();
          control.options[nextIndex].element.focus();
        });
        control.options.push({ element: option, language });
        menu.appendChild(option);
      });
      toggle.addEventListener('click', () => {
        if (menu.hidden) openLanguageMenu(control, false);
        else closeLanguageMenu(control, false);
      });
      toggle.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        openLanguageMenu(control, event.key === 'ArrowUp');
      });
      document.addEventListener('click', (event) => {
        if (!languageItem.contains(event.target)) closeLanguageMenu(control, false);
      });

      switcher.append(toggle, menu);
      languageItem.appendChild(switcher);
      languageControls.push(control);

      const status = document.createElement('span');
      status.className = 'site-language-status';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      languageItem.appendChild(status);
      statusElements.push(status);

      const contactLink = navList.querySelector(':scope > li > a[href="/contact/"]');
      navList.insertBefore(languageItem, contactLink ? contactLink.parentElement.nextSibling : null);
    });

    const translateElement = document.createElement('div');
    translateElement.id = 'google_translate_element';
    translateElement.setAttribute('translate', 'no');
    document.body.appendChild(translateElement);

    saveGoogleLanguage(activeLanguage);

    window.googleTranslateElementInit = function () {
      try {
        googleTranslateObserver = new MutationObserver(enableGoogleTranslation);
        googleTranslateObserver.observe(translateElement, { childList: true, subtree: true });
        googleTranslateReadyTimer = window.setTimeout(() => {
          if (googleTranslateReady) return;
          googleTranslateObserver.disconnect();
          updateControls();
          showStatus('unavailable');
        }, 10000);

        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'ar,fr,es,de,zh-CN,ru,pt,hi',
          autoDisplay: false,
          layout: window.google.translate.TranslateElement.InlineLayout.HORIZONTAL
        }, 'google_translate_element');
        enableGoogleTranslation();
      } catch (error) {
        googleTranslateReady = false;
        if (googleTranslateObserver) googleTranslateObserver.disconnect();
        window.clearTimeout(googleTranslateReadyTimer);
        updateControls();
        console.error('Google Translate could not be initialized.', error);
        showStatus('unavailable');
      }
    };

    const googleScript = document.createElement('script');
    googleScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    googleScript.async = true;
    googleScript.onerror = () => {
      googleTranslateReady = false;
      if (googleTranslateObserver) googleTranslateObserver.disconnect();
      window.clearTimeout(googleTranslateReadyTimer);
      updateControls();
      showStatus('unavailable');
    };
    document.head.appendChild(googleScript);

    updateControls();
    applyDocumentLanguage();
    dispatchLanguageChange();
  }

  let languageSwitcherInitialized = false;

  function initializeSiteNavigation() {
    const navs = Array.from(document.querySelectorAll('nav'))
      .filter((nav) => nav.querySelector(':scope > ul'));

    navs.forEach((nav, index) => {
      if (nav.dataset.megaMenuInitialized === 'true') return;
      initializeNavigation(nav, index);
      nav.dataset.megaMenuInitialized = 'true';
    });

    if (navs.length && !languageSwitcherInitialized) {
      initializeLanguageSwitcher();
      languageSwitcherInitialized = true;
    }
  }

  document.addEventListener('isecureone:site-shell-ready', initializeSiteNavigation);
  initializeSiteNavigation();
})();
