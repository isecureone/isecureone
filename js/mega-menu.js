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

  document.querySelectorAll('nav').forEach(initializeNavigation);
})();
