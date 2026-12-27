/* Portfolio interactions. Loaded with "defer", so the page is ready when this runs. */
(function () {
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  var sections = document.querySelectorAll('main > section[id]');
  var toTop = document.getElementById('toTop');

  /* ---- Footer year ---- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---- Mobile menu ---- */
  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }
  navToggle.addEventListener('click', function () {
    setMenu(!navLinks.classList.contains('open'));
  });

  /* ---- Active-section tracking ----
     The menu link of the section you are reading gets highlighted. */
  var links = navLinks.querySelectorAll('a');
  function trackSection() {
    var line = window.innerHeight * 0.4;
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= line) current = section;
    });
    // the last section may be too short to reach the line
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    links.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + current.id;
      link.classList.toggle('nav-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  links.forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });
  window.addEventListener('scroll', trackSection, { passive: true });
  window.addEventListener('resize', trackSection);
  trackSection();

  /* ---- Project filter ---- */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.proj-card');
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      filterButtons.forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === button));
      });
      projectCards.forEach(function (card) {
        card.hidden = filter !== 'all' && card.getAttribute('data-category') !== filter;
      });
    });
  });

  /* ---- "See my tools" button: scroll to the second Home screen ---- */
  document.querySelectorAll('[data-scroll]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.getElementById(button.getAttribute('data-scroll')).scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---- Copy email button ---- */
  var copyStatus = document.getElementById('copyStatus');
  document.getElementById('copyEmail').addEventListener('click', function () {
    var email = 'pudeasih@gmail.com';
    if (!navigator.clipboard) {
      copyStatus.textContent = 'Please copy this: ' + email;
      return;
    }
    navigator.clipboard.writeText(email).then(function () {
      copyStatus.textContent = 'Email copied!';
      setTimeout(function () { copyStatus.textContent = ''; }, 2500);
    }).catch(function () {
      copyStatus.textContent = 'Please copy this: ' + email;
    });
  });

  /* ---- Back-to-top button ---- */
  window.addEventListener('scroll', function () {
    toTop.classList.toggle('visible', window.scrollY > 480);
  }, { passive: true });
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
