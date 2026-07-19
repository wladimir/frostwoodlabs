(function () {
  function setupMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    const closeMenu = () => {
      menu.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isOpen = !menu.classList.contains('hidden');
      menu.classList.toggle('hidden', isOpen);
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  function setupLegalDropdown() {
    const dropdown = document.getElementById('legal-dropdown');
    const toggle = document.getElementById('legal-toggle');
    const menu = document.getElementById('legal-menu');
    if (!dropdown || !toggle || !menu) return;

    let closeTimeout = null;

    const cancelClose = () => {
      if (closeTimeout) {
        clearTimeout(closeTimeout);
        closeTimeout = null;
      }
    };

    const closeMenu = () => {
      cancelClose();
      menu.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
    };

    const scheduleClose = () => {
      cancelClose();
      closeTimeout = setTimeout(closeMenu, 250);
    };

    const openMenu = () => {
      cancelClose();
      menu.classList.remove('hidden');
      toggle.setAttribute('aria-expanded', 'true');
    };

    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      if (menu.classList.contains('hidden')) openMenu(); else closeMenu();
    });

    dropdown.addEventListener('mouseenter', openMenu);
    dropdown.addEventListener('mouseleave', scheduleClose);
    dropdown.addEventListener('focusin', cancelClose);
    dropdown.addEventListener('focusout', (event) => {
      if (!dropdown.contains(event.relatedTarget)) scheduleClose();
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  function setupMarquee() {
    const track = document.getElementById('marquee-track');
    const toggle = document.getElementById('marquee-toggle');
    if (!track || !toggle) return;

    toggle.addEventListener('click', () => {
      const isPaused = track.classList.toggle('paused');
      toggle.setAttribute('aria-pressed', String(isPaused));
      toggle.setAttribute('aria-label', isPaused ? 'Play animation' : 'Pause animation');
      toggle.textContent = isPaused ? '▶' : '⏸';
    });
  }

  setupMobileMenu();
  setupLegalDropdown();
  setupMarquee();
})();
