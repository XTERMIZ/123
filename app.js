(() => {
  const form = document.getElementById('searchForm');
  const input = document.getElementById('query');
  const engines = [...document.querySelectorAll('.engine')];
  let engine = 'google';
  const urls = {
    google: q => 'https://www.google.com/search?q=' + encodeURIComponent(q),
    bing: q => 'https://www.bing.com/search?q=' + encodeURIComponent(q),
    duck: q => 'https://duckduckgo.com/?q=' + encodeURIComponent(q)
  };
  engines.forEach(button => button.addEventListener('click', () => {
    engine = button.dataset.engine;
    engines.forEach(item => item.classList.toggle('active', item === button));
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) return;
    window.location.href = urls[engine](query);
  });
  document.querySelectorAll('[data-query]').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.dataset.query;
      form.requestSubmit();
    });
  });
  input.focus({ preventScroll: true });
})();
