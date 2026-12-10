(function () {
  'use strict';

  // Menú de temas (móvil)
  var menuButton = document.querySelector('.menu');
  var topicNav = document.querySelector('.nav-row');
  if (menuButton && topicNav) {
    menuButton.addEventListener('click', function () {
      var open = topicNav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
  }

  // Buscador
  var searchButton = document.querySelector('.home-search-btn');
  var searchForm = document.getElementById('home-search');
  if (searchButton && searchForm) {
    searchButton.addEventListener('click', function () {
      var hidden = searchForm.hasAttribute('hidden');
      if (hidden) {
        searchForm.removeAttribute('hidden');
      } else {
        searchForm.setAttribute('hidden', '');
      }
      searchButton.setAttribute('aria-expanded', String(hidden));
       if (hidden) document.getElementById('home-search-query').focus();
    });
    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();
       var query = document.getElementById('home-search-query').value.trim();
      if (query) window.location.hash = '#related';
    });
  }

  document.querySelectorAll('.nav-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.closest('.nav-item');
      var open = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(open));
    });
  });

  // Índice activo según el scroll
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc nav a'));
  var sections = links.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  }).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-15% 0px -70% 0px' });
    sections.forEach(function (section) { observer.observe(section); });
  }

  // Guardar lectura
  var saveButton = document.querySelector('.save-btn');
  if (saveButton) {
    var saved = localStorage.getItem('uvp-saved-article') === 'true';
    saveButton.setAttribute('aria-pressed', String(saved));
    if (saved) saveButton.querySelector('span').textContent = 'Lectura guardada';
    saveButton.addEventListener('click', function () {
      var next = saveButton.getAttribute('aria-pressed') !== 'true';
      saveButton.setAttribute('aria-pressed', String(next));
      saveButton.querySelector('span').textContent = next ? 'Lectura guardada' : 'Guardar lectura';
      localStorage.setItem('uvp-saved-article', String(next));
    });
  }

  // Guardar tarjetas
  document.querySelectorAll('.card-save').forEach(function (button) {
    button.addEventListener('click', function () {
      var active = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', String(!active));
      button.style.background = active ? '' : '#fed900';
    });
  });

  // Boletín
  var subscribeForm = document.getElementById('subscribe-form');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var email = document.getElementById('email');
      var output = subscribeForm.querySelector('output');
      output.textContent = '¡Listo! Te suscribiste con ' + email.value + '.';
      email.value = '';
    });
  }
})();
