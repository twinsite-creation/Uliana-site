// Мобільне меню: відкрити / закрити кнопкою-бургером
(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  if (!header || !toggle) return;

  function setOpen(open) {
    header.classList.toggle('site-header--open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
  }

  toggle.addEventListener('click', function () {
    setOpen(!header.classList.contains('site-header--open'));
  });

  // Закриваємо після переходу за посиланням у меню
  header.querySelectorAll('.site-header__menu a').forEach(function (link) {
    link.addEventListener('click', function () { setOpen(false); });
  });

  // Закриваємо клавішею Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();

// Часті запитання: плавне відкриття / закриття
(function () {
  var toggles = document.querySelectorAll('.faq__toggle');
  toggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq__item');
      var open = !item.classList.contains('faq__item--open');
      item.classList.toggle('faq__item--open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();
