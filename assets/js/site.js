(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  // Email links are assembled here so the address isn't sitting in the HTML for spam bots
  document.querySelectorAll('.js-email').forEach(function (a) {
    a.href = 'mailto:' + a.dataset.u + '@' + a.dataset.d;
  });

  // Home page news: hide items whose time is up, even if the site has not been
  // rebuilt since (see _includes/news.html). Removes the whole box when nothing is left.
  var today = new Date();
  today = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
  document.querySelectorAll('[data-news]').forEach(function (box) {
    box.querySelectorAll('[data-expires]').forEach(function (item) {
      if (item.dataset.expires <= today) item.remove();
    });
    if (!box.querySelector('[data-expires]')) box.remove();
  });

  // Show / hide paper abstracts
  document.querySelectorAll('[data-abstract]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open);
      box.classList.toggle('is-open', open);
    });
  });
})();
