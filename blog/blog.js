(function () {
  'use strict';

  function parseFrontmatter(raw) {
    var meta = {};
    var body = raw || '';
    var m = body.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/);
    if (m) {
      var lines = m[1].split(/\r?\n/);
      body = m[2];
      lines.forEach(function (line) {
        var idx = line.indexOf(':');
        if (idx === -1) return;
        var k = line.slice(0, idx).trim();
        var v = line.slice(idx + 1).trim();
        if (v.startsWith('[') && v.endsWith(']')) {
          try { meta[k] = JSON.parse(v); } catch (e) { meta[k] = []; }
        } else {
          meta[k] = v.replace(/^["']|["']$/g, '');
        }
      });
    }
    return { meta: meta, body: body };
  }

  /* Protect LaTeX blocks before Marked parses underscores/asterisks */
  function renderMarkdownWithMath(mdText) {
    var mathBlocks = [];
    var protectedText = mdText
      .replace(/\$\$([\s\S]+?)\$\$/g, function (_, expr) {
        mathBlocks.push({ display: true, expr: expr });
        return '@@MATH_BLOCK_' + (mathBlocks.length - 1) + '@@';
      })
      .replace(/\$([^\$\n]+?)\$/g, function (_, expr) {
        mathBlocks.push({ display: false, expr: expr });
        return '@@MATH_BLOCK_' + (mathBlocks.length - 1) + '@@';
      });

    var html = window.marked ? window.marked.parse(protectedText) : protectedText;

    html = html.replace(/@@MATH_BLOCK_(\d+)@@/g, function (_, idx) {
      var item = mathBlocks[Number(idx)];
      if (!item) return '';
      if (window.katex) {
        try {
          return window.katex.renderToString(item.expr.trim(), {
            displayMode: item.display,
            throwOnError: false
          });
        } catch (e) {}
      }
      return item.display ? '$$' + item.expr + '$$' : '$' + item.expr + '$';
    });

    return html;
  }

  /* --- A. Blog Index Page --- */
  var indexGrid = document.getElementById('blog-index-grid');
  var catBar = document.getElementById('blog-cat-filters');
  var searchInput = document.getElementById('blog-search-input');

  if (indexGrid) {
    var posts = window.BLOG_POSTS || [];
    var currentCat = 'all';
    var query = '';

    function drawIndex() {
      var filtered = posts.filter(function (p) {
        var catMatch = currentCat === 'all' || p.category === currentCat;
        var q = query.toLowerCase();
        var textMatch = !q ||
          p.title.toLowerCase().indexOf(q) !== -1 ||
          p.summary.toLowerCase().indexOf(q) !== -1 ||
          (p.tags || []).join(' ').toLowerCase().indexOf(q) !== -1;
        return catMatch && textMatch;
      });

      if (!filtered.length) {
        indexGrid.innerHTML = '<p style="color:var(--text-muted)">No matching articles found.</p>';
        return;
      }

      indexGrid.innerHTML = filtered.map(function (post) {
        var url = 'post.html?slug=' + encodeURIComponent(post.slug);
        var tagsHtml = (post.tags || []).map(function (t) {
          return '<span class="pub-metric">' + t + '</span>';
        }).join('');
        return (
          '<article class="blog-card">' +
            '<div>' +
              '<div class="blog-card__meta">' +
                '<span class="blog-cat">' + post.category + '</span>' +
                '<span class="blog-date">' + post.date + '</span>' +
              '</div>' +
              '<h3 class="blog-card__title"><a href="' + url + '">' + post.title + '</a></h3>' +
              '<p class="blog-card__excerpt">' + post.summary + '</p>' +
              '<div class="pub-row__metrics" style="margin-bottom:0.8rem;">' + tagsHtml + '</div>' +
            '</div>' +
            '<div class="blog-card__footer">' +
              '<span class="blog-readtime">' + post.readTime + '</span>' +
              '<a class="blog-readmore" href="' + url + '">Read Article &rarr;</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    drawIndex();

    if (catBar) {
      catBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cat]');
        if (!btn) return;
        currentCat = btn.getAttribute('data-cat');
        catBar.querySelectorAll('.filter-pill').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        drawIndex();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        query = searchInput.value || '';
        drawIndex();
      });
    }
  }

  /* --- B. Single Markdown Post Reader --- */
  var postBody = document.getElementById('post-markdown-body');
  if (postBody) {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug') || (window.BLOG_POSTS && window.BLOG_POSTS[0] && window.BLOG_POSTS[0].slug);

    function renderLoadedMarkdown(rawMd) {
      var parsed = parseFrontmatter(rawMd);
      var meta = parsed.meta;
      document.title = (meta.title || 'Article') + ' — Dang Nha Nguyen';

      var titleEl = document.getElementById('post-title');
      var metaEl = document.getElementById('post-meta');
      if (titleEl) titleEl.textContent = meta.title || slug;
      if (metaEl) {
        metaEl.innerHTML =
          '<span class="blog-cat">' + (meta.category || 'Research') + '</span>' +
          ' &nbsp;&middot;&nbsp; <span class="blog-date">' + (meta.date || '') + '</span>' +
          ' &nbsp;&middot;&nbsp; <span class="blog-readtime">' + (meta.readTime || '') + '</span>';
      }

      postBody.innerHTML = renderMarkdownWithMath(parsed.body);

      /* Build Sticky Table of Contents */
      var tocList = document.getElementById('post-toc-list');
      if (tocList) {
        var headings = postBody.querySelectorAll('h2, h3');
        tocList.innerHTML = Array.prototype.map.call(headings, function (h, i) {
          var id = 'sec-' + i;
          h.id = id;
          var indent = h.tagName === 'H3' ? ' style="padding-left:0.75rem;font-size:0.79rem;"' : '';
          return '<li' + indent + '><a href="#' + id + '">' + h.textContent + '</a></li>';
        }).join('');
      }
    }

    fetch('posts/' + encodeURIComponent(slug) + '.md')
      .then(function (r) {
        if (!r.ok) throw new Error('Not found');
        return r.text();
      })
      .then(renderLoadedMarkdown)
      .catch(function () {
        if (window.BLOG_MARKDOWN && window.BLOG_MARKDOWN[slug]) {
          renderLoadedMarkdown(window.BLOG_MARKDOWN[slug]);
        } else {
          postBody.innerHTML = '<p>Article not found. <a href="index.html">Return to all posts</a>.</p>';
        }
      });
  }
})();
