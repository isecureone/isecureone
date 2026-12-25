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

  function initializeNavigation(nav, index) {
    const navList = nav.querySelector(':scope > ul');
    if (!navList) return;

    const serviceLink = Array.from(navList.querySelectorAll(':scope > li > a[href="/services/"]'))[0];
    if (!serviceLink) return;

    const serviceItem = serviceLink.parentElement;
    serviceItem.classList.add('has-mega');
    serviceLink.classList.add('mega-toggle');
    serviceLink.setAttribute('aria-haspopup', 'true');
    serviceLink.setAttribute('aria-expanded', 'false');
    serviceLink.setAttribute('aria-controls', 'services-mega-' + index);

    const menu = createMegaMenu();
    menu.id = 'services-mega-' + index;
    serviceItem.appendChild(menu);

    const menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'nav-menu-toggle';
    menuButton.setAttribute('aria-label', 'Toggle navigation menu');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = 'Menu';
    nav.insertBefore(menuButton, navList);

    const isSmallScreen = () => window.matchMedia('(max-width: 680px)').matches;
    const setServiceMenuOpen = (open) => {
      serviceItem.classList.toggle('open', open);
      serviceLink.setAttribute('aria-expanded', String(open));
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

    menuButton.addEventListener('click', () => {
      setNavigationOpen(!nav.classList.contains('site-nav-open'));
    });

    document.addEventListener('click', (event) => {
      if (serviceItem.classList.contains('open') && !serviceItem.contains(event.target)) {
        setServiceMenuOpen(false);
      }
      if (nav.classList.contains('site-nav-open') && !nav.contains(event.target)) {
        setNavigationOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      setServiceMenuOpen(false);
      setNavigationOpen(false);
    });
  }

  function initializeLanguageSwitcher() {
    const languages = [
      { code: 'en', googleCode: '', flag: '/images/flag-gb.svg', label: 'English' },
      { code: 'ar', googleCode: 'ar', flag: '/images/flag-sa.svg', label: 'العربية' },
      { code: 'fr-FR', googleCode: 'fr', flag: '/images/flag-fr.svg', label: 'Français (France)' }
    ];
    const storageKey = 'isecureone-language';
    const languageCodes = languages.map((language) => language.code);
    const statusMessages = {
      en: {
        unavailable: 'Translation could not be applied. Check your connection and browser cookie settings.',
        preference: 'Your browser could not save this language choice for other pages.'
      },
      ar: {
        unavailable: 'تعذر تطبيق الترجمة. تحقق من اتصالك وإعدادات ملفات تعريف الارتباط في المتصفح.',
        preference: 'تعذر على المتصفح حفظ اختيار اللغة للصفحات الأخرى.'
      },
      'fr-FR': {
        unavailable: 'La traduction n’a pas pu être appliquée. Vérifiez votre connexion et les cookies du navigateur.',
        preference: 'Votre navigateur n’a pas pu enregistrer cette langue pour les autres pages.'
      }
    };
    let activeLanguage = readSavedLanguage();
    const buttons = [];
    const statusElements = [];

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

    function readCookie(name) {
      const cookie = document.cookie.split(';').map((value) => value.trim())
        .find((value) => value.startsWith(name + '='));
      return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : '';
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

    function saveGoogleLanguage(language) {
      const googleCode = languages.find((item) => item.code === language).googleCode;
      if (googleCode) {
        document.cookie = 'googtrans=' + encodeURIComponent('/en/' + googleCode)
          + '; Max-Age=31536000; Path=/; SameSite=Lax';
        return readCookie('googtrans') === '/en/' + googleCode;
      }

      document.cookie = 'googtrans=; Max-Age=0; Path=/; SameSite=Lax';
      return !readCookie('googtrans');
    }

    function showStatus(key) {
      const message = statusMessages[activeLanguage][key];
      statusElements.forEach((element) => { element.textContent = message; });
    }

    function updateControls() {
      buttons.forEach((button) => {
        const selected = button.dataset.language === activeLanguage;
        button.setAttribute('aria-pressed', String(selected));
      });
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
      const previousLanguage = activeLanguage;
      activeLanguage = language;
      updateControls();
      applyDocumentLanguage();
      dispatchLanguageChange();
      if (!saveLanguage(language)) showStatus('preference');
      if (!saveGoogleLanguage(language)) {
        showStatus('unavailable');
        return;
      }
      if (previousLanguage !== language) window.location.reload();
    }

    document.querySelectorAll('nav').forEach((nav) => {
      if (nav.querySelector('.site-language-switcher')) return;
      const switcher = document.createElement('div');
      switcher.className = 'site-language-switcher';
      switcher.setAttribute('role', 'group');
      switcher.setAttribute('aria-label', 'Choose language');

      languages.forEach((language) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'site-language-button';
        button.dataset.language = language.code;
        button.setAttribute('aria-label', language.label);
        button.setAttribute('aria-pressed', 'false');
        const flag = document.createElement('img');
        flag.className = 'site-language-flag';
        flag.src = language.flag;
        flag.alt = '';
        flag.setAttribute('aria-hidden', 'true');
        button.appendChild(flag);
        button.addEventListener('click', () => selectLanguage(language.code));
        buttons.push(button);
        switcher.appendChild(button);
      });

      const credit = document.createElement('span');
      credit.className = 'site-language-credit';
      const creditLink = document.createElement('a');
      creditLink.href = 'https://translate.google.com/';
      creditLink.target = '_blank';
      creditLink.rel = 'noopener noreferrer';
      creditLink.textContent = 'Google Translate';
      credit.appendChild(creditLink);
      switcher.appendChild(credit);

      const status = document.createElement('span');
      status.className = 'site-language-status';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      switcher.appendChild(status);
      statusElements.push(status);
      nav.appendChild(switcher);
    });

    const translateElement = document.createElement('div');
    translateElement.id = 'google_translate_element';
    translateElement.setAttribute('translate', 'no');
    document.body.appendChild(translateElement);

    if (!saveGoogleLanguage(activeLanguage)) showStatus('unavailable');

    window.googleTranslateElementInit = function () {
      try {
        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'ar,fr',
          autoDisplay: false,
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
        }, 'google_translate_element');
      } catch (error) {
        console.error('Google Translate could not be initialized.', error);
        showStatus('unavailable');
      }
    };

    const googleScript = document.createElement('script');
    googleScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    googleScript.async = true;
    googleScript.onerror = () => showStatus('unavailable');
    document.head.appendChild(googleScript);

    updateControls();
    applyDocumentLanguage();
    dispatchLanguageChange();
  }

  document.querySelectorAll('nav').forEach(initializeNavigation);
  initializeLanguageSwitcher();
})();
