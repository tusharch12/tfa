// Shared interactions for The Fitness Arena (TFA) website

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('mobile-menu-icon');

  if (menuBtn && mobileMenu) {
    const toggleMenu = (forceClose = false) => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      const shouldClose = forceClose || isOpen;
      mobileMenu.classList.toggle('hidden', shouldClose);
      menuBtn.setAttribute('aria-expanded', String(!shouldClose));
      if (menuIcon) {
        menuIcon.textContent = shouldClose ? 'menu' : 'close';
      }
    };

    menuBtn.addEventListener('click', () => toggleMenu(false));

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(true));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        toggleMenu(true);
        menuBtn.focus();
      }
    });
  }

  // 2. Activities Page Category Filter Tabs
  const filterContainer = document.getElementById('gallery-filters');
  const filterSections = document.querySelectorAll('[data-category]');

  if (filterContainer && filterSections.length > 0) {
    const buttons = filterContainer.querySelectorAll('.filter-btn');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-filter') || 'all';

        buttons.forEach((b) => {
          b.classList.remove('bg-on-surface', 'text-surface', 'shadow-sm');
          b.classList.add('bg-surface-container', 'text-secondary');
          b.setAttribute('aria-pressed', 'false');
        });

        btn.classList.remove('bg-surface-container', 'text-secondary');
        btn.classList.add('bg-on-surface', 'text-surface', 'shadow-sm');
        btn.setAttribute('aria-pressed', 'true');

        filterSections.forEach((section) => {
          const categories = (section.getAttribute('data-category') || '').split(' ');
          const matches = selected === 'all' || categories.includes(selected);
          section.classList.toggle('hidden', !matches);
        });
      });
    });
  }

  // 3. Free Trial Inquiry Form (Home Page)
  const trialForm = document.getElementById('trial-form');
  const trialSuccess = document.getElementById('trial-success');

  if (trialForm && trialSuccess) {
    trialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = trialForm.querySelector('#trial-name');
      const phoneInput = trialForm.querySelector('#trial-phone');
      const branchInput = trialForm.querySelector('#trial-branch');
      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const branch = branchInput ? branchInput.value : 'TFA Kalwar Road';

      if (!name || !phone) return;

      const waMessage = encodeURIComponent(
        `Hi TFA! I'd like to book a Free Trial.\nName: ${name}\nPhone: ${phone}\nPreferred Branch: ${branch}`
      );
      const waLink = trialSuccess.querySelector('#trial-wa-link');
      if (waLink) {
        waLink.href = `https://wa.me/918619862788?text=${waMessage}`;
      }

      trialSuccess.classList.remove('hidden');
      trialForm.reset();
    });
  }
});
