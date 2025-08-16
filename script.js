document.addEventListener('DOMContentLoaded', () => {
  /* ===== Sidebar logic ===== */
  const sidebar = document.getElementById('sidebar');
  const burgerBtn = document.getElementById('burger-btn');
  const searchInput = document.getElementById('sidebar-search');
  const navLinks = sidebar.querySelectorAll('nav ul li a');

  const isBigScreen = () => window.innerWidth > 900;

  function setSidebarState(expanded) {
    sidebar.classList.toggle('expanded', expanded);
    burgerBtn.classList.toggle('open', expanded);
    burgerBtn.setAttribute('aria-expanded', expanded);
    if (expanded && isBigScreen()) searchInput?.focus();
  }

  setSidebarState(isBigScreen());

  burgerBtn.addEventListener('click', () => {
    const expanded = !sidebar.classList.contains('expanded');
    setSidebarState(expanded);
  });

  window.addEventListener('resize', () => {
    if (!isBigScreen()) setSidebarState(false);
    else setSidebarState(true);
  });

  searchInput?.addEventListener('input', () => {
    const filter = searchInput.value.toLowerCase();
    navLinks.forEach(link => {
      const text = link.textContent.toLowerCase();
      link.parentElement.style.display = text.includes(filter) ? '' : 'none';
    });
  });

  /* ===== Hard snap sections + instant color change ===== */
  const sections = [
    document.querySelector('.section-one'),
    document.querySelector('.section-two'),
    document.querySelector('.section-three'),
    document.querySelector('.section-four')
  ];

  const colors = [
    { primary: '#056715', bgStart: '#f3f3f3', bgEnd: '#56e66e' },
    { primary: '#403f00', bgStart: '#fed003', bgEnd: '#f5c1f0' },
    { primary: '#0077b6', bgStart: '#ffffff', bgEnd: '#43bad1' },
    { primary: '#74add6ff', bgStart: '#525554ff', bgEnd: '#ffffff' }
  ];

  const root = document.documentElement;
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  function updateOnScroll() {
    const track = document.getElementById('scroll-track');
    const scrollY = clamp(window.scrollY, 0, track.offsetHeight - window.innerHeight);

    // Hard snap to nearest section
    const sectionIndex = Math.round(scrollY / window.innerHeight);

    // Show only the active section
    sections.forEach((sec, i) => {
      if (i === sectionIndex) {
        sec.style.opacity = '1';
        sec.classList.add('active');
      } else {
        sec.style.opacity = '0';
        sec.classList.remove('active');
      }
    });

    // Instant color change
    if (sectionIndex < colors.length) {
      const c = colors[sectionIndex];
      root.style.setProperty('--color-primary', c.primary);
      root.style.setProperty('--color-secondary', c.primary);
      document.body.style.background = `linear-gradient(to left, ${c.bgStart} 0%, ${c.bgEnd} 100%)`;
    }

    // Keep note & image containers aligned
    sections.forEach(sec => {
      const note = sec.querySelector('.note');
      const imgContainer = sec.querySelector('.note-image');

      note.style.flex = '1';
      imgContainer.style.flex = '1';
      imgContainer.style.display = 'flex';
      imgContainer.style.justifyContent = 'center';
      imgContainer.style.alignItems = 'center';

      note.style.display = 'flex';
      note.style.flexDirection = 'column';
      note.style.justifyContent = 'center';
    });
  }

  function onScroll() {
    requestAnimationFrame(updateOnScroll);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  updateOnScroll();
});
