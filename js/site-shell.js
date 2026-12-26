(function () {
  const header = document.querySelector('[data-site-header]');
  const footer = document.querySelector('[data-site-footer]');
  if (!header && !footer) return;

  async function loadSiteShell() {
    try {
      const sourceScript = document.currentScript;
      if (!sourceScript || !sourceScript.src) {
        throw new Error('The shared site shell script URL is unavailable.');
      }

      const shellUrl = new URL('../includes/site-shell.html', sourceScript.src);
      const response = await fetch(shellUrl);
      if (!response.ok) {
        throw new Error('The shared site shell could not be loaded (' + response.status + ').');
      }

      const shellDocument = new DOMParser().parseFromString(await response.text(), 'text/html');
      const headerTemplate = shellDocument.getElementById('site-header-template');
      const footerTemplate = shellDocument.getElementById('site-footer-template');
      const sharedHeader = headerTemplate && headerTemplate.content.querySelector('nav');
      const sharedFooter = footerTemplate && footerTemplate.content.querySelector('footer');
      if (!sharedHeader || !sharedFooter) {
        throw new Error('The shared site shell is missing its header or footer template.');
      }

      if (header) {
        header.innerHTML = sharedHeader.innerHTML;
        header.lang = sharedHeader.lang;
        header.dir = sharedHeader.dir;

        const section = header.dataset.currentSection;
        if (section === 'home') {
          header.setAttribute('translate', 'no');
        } else {
          header.removeAttribute('translate');
        }
        header.querySelectorAll('[data-nav-i18n]').forEach((link) => {
          if (link.dataset.navI18n === section) {
            link.setAttribute('aria-current', 'page');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }

      if (footer) {
        footer.replaceWith(footerTemplate.content.cloneNode(true));
      }

      document.dispatchEvent(new CustomEvent('isecureone:site-shell-ready'));
    } catch (error) {
      console.error('Could not load the shared site header and footer.', error);
    }
  }

  loadSiteShell();
})();
