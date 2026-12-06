document.addEventListener('DOMContentLoaded', () => {
  // 1. Auto-populate copyright year
  const yearEl = document.getElementById('y');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Drawer
  const openBtn = document.querySelector('[data-nav-open]');
  const closeBtn = document.querySelector('[data-nav-close]');
  const panel = document.querySelector('[data-nav-panel]');
  const scrim = document.querySelector('[data-scrim]');

  if (openBtn && closeBtn && panel && scrim) {
    const openNav = () => {
      panel.classList.add('open');
      scrim.classList.add('open');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };
    const closeNav = () => {
      panel.classList.remove('open');
      scrim.classList.remove('open');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    openBtn.addEventListener('click', openNav);
    closeBtn.addEventListener('click', closeNav);
    scrim.addEventListener('click', closeNav);
    panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && panel.classList.contains('open')) closeNav();
    });
  }

  // 3. Desktop Software Suite Dropdown
  const dropdown = document.querySelector('[data-dropdown]');
  if (dropdown) {
    const trigger = dropdown.querySelector('[data-dropdown-trigger]');
    const setOpen = (isOpen) => {
      dropdown.classList.toggle('open', isOpen);
      if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
    };
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(!dropdown.classList.contains('open'));
      });
    }
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  // 4. Scroll Reveal with Fail-Safe
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('in'));
    }
  }

  // 5. Subtle Machined Surface Pointer Highlight on Cards
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }
});
