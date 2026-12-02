(() => {
  'use strict';

  const grid = document.getElementById('blog-index-grid');
  if (!grid) {
    const slug = new URLSearchParams(location.search).get('slug');
    const posts = window.BLOG_POSTS || [];
    const post = slug ? posts.find(item => item.slug === slug) : posts[0];
    if (post) location.replace(encodeURIComponent(post.slug) + '.html' + location.hash);
    return;
  }

  const cards = Array.from(grid.querySelectorAll('.blog-card'));
  const filters = document.getElementById('blog-cat-filters');
  const search = document.getElementById('blog-search-input');
  const empty = document.getElementById('blog-empty');
  let category = 'all';

  function updateResults() {
    const query = search.value.trim().toLowerCase();
    cards.forEach(card => {
      const matchesCategory = category === 'all' || card.dataset.category === category;
      card.hidden = !matchesCategory || !card.dataset.search.toLowerCase().includes(query);
    });
    empty.hidden = cards.some(card => !card.hidden);
  }

  filters.addEventListener('click', event => {
    const selected = event.target.closest('[data-cat]');
    if (!selected) return;
    category = selected.dataset.cat;
    filters.querySelectorAll('[data-cat]').forEach(button => {
      button.classList.toggle('active', button === selected);
      button.setAttribute('aria-pressed', String(button === selected));
    });
    updateResults();
  });

  search.addEventListener('input', updateResults);
  updateResults();
})();
