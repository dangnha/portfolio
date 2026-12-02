(function () {
  'use strict';

  /* --- 1. Theme Toggle (Light / Dark) --- */
  var themeToggle = document.querySelector('.theme-toggle');
  var storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  /* --- 2. Mobile Navigation --- */
  var navToggle = document.querySelector('.nav__toggle');
  var navLinks = document.querySelector('.nav__links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  /* --- 3. Active Section Highlighting --- */
  var sections = document.querySelectorAll('section[id]');
  var navItems = document.querySelectorAll('.nav__links a[href^="#"]');
  if (sections.length && navItems.length) {
    window.addEventListener('scroll', function () {
      var scrollPos = window.scrollY + 120;
      sections.forEach(function (sec) {
        var top = sec.offsetTop;
        var height = sec.offsetHeight;
        var id = sec.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
          navItems.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { passive: true });
  }

  /* --- 4. Publications Renderer & Filter --- */
  var pubGrid = document.getElementById('publications-grid');
  var activeFilter = 'all';

  function renderPublications() {
    if (!pubGrid || !window.PAPERS) return;

    var list = window.PAPERS.filter(function (p) {
      return activeFilter === 'all' || (p.category && p.category.indexOf(activeFilter) !== -1);
    });

    pubGrid.innerHTML = list.map(function (p) {
      var posterAttr = p.poster ? ' poster="' + p.poster + '"' : '';
      var mediaContent = p.video
        ? '<video src="' + p.video + '"' + posterAttr + ' autoplay loop muted playsinline preload="metadata"></video>'
        : (p.poster ? '<img src="' + p.poster + '" alt="' + p.shortTitle + '">' : '');

      var mediaWrapper = p.hasWebpage
        ? '<a class="pub-row__media" href="' + p.page + '">' + mediaContent + '</a>'
        : '<div class="pub-row__media">' + mediaContent + '</div>';

      var titleHtml = p.hasWebpage
        ? '<a href="' + p.page + '">' + p.title + '</a>'
        : p.title;

      var metricsHtml = (p.metrics || []).map(function (m) {
        return '<span class="pub-metric">' + m + '</span>';
      }).join('');

      var linkBtns = (p.links || []).map(function (l) {
        var cls = l.primary ? 'pub-btn pub-btn--primary' : 'pub-btn';
        var target = l.internal ? '' : ' target="_blank" rel="noopener"';
        return '<a class="' + cls + '" href="' + l.url + '"' + target + '>' + l.label + '</a>';
      }).join('');

      var nonPublicBadge = p.nonPublicLabel
        ? '<span class="pub-btn pub-btn--muted">' + p.nonPublicLabel + '</span>'
        : '';

      var bibLabel = p.bibtexPending ? 'Citation (Pending)' : 'BibTeX';

      return (
        '<article class="pub-row">' +
          mediaWrapper +
          '<div class="pub-row__body">' +
            '<div>' +
              '<div class="pub-row__meta">' +
                '<span class="pub-row__status pub-row__status--' + p.statusClass + '">' + p.status + '</span>' +
                '<span class="pub-venue-tag">' + p.venue + '</span>' +
                '<span class="pub-rank-pill">' + p.venueRank + '</span>' +
                '<span class="pub-role-pill">' + p.roleBadge + '</span>' +
              '</div>' +
              '<h3 class="pub-row__title">' + titleHtml + '</h3>' +
              '<p class="pub-row__authors">' + p.authors + '</p>' +
              '<p class="pub-row__tldr">' + p.tldr + '</p>' +
              '<div class="pub-row__metrics">' + metricsHtml + '</div>' +
            '</div>' +
            '<div class="pub-row__actions">' +
              linkBtns +
              nonPublicBadge +
              '<button type="button" class="pub-btn" data-bibtex="' + p.slug + '">' + bibLabel + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  renderPublications();

  var pubFilterBar = document.getElementById('pub-filters');
  if (pubFilterBar) {
    pubFilterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeFilter = btn.getAttribute('data-filter');
      pubFilterBar.querySelectorAll('.filter-pill').forEach(function (el) {
        el.classList.toggle('active', el === btn);
      });
      renderPublications();
    });
  }

  /* --- 5. Smart YouTube Cinema Facade (Works on HTTP, HTTPS & file://) --- */
  function activateYouTubeFacade(facade) {
    if (!facade || facade.classList.contains('is-loaded')) return;
    var vid = facade.getAttribute('data-yt-id');
    var title = facade.getAttribute('data-yt-title') || 'YouTube video player';
    if (!vid) return;

    /* YouTube blocks all null-origin iframes on file:// with Error 153 -> open cleanly on YouTube */
    if (window.location.protocol === 'file:') {
      window.open('https://www.youtube.com/watch?v=' + encodeURIComponent(vid), '_blank', 'noopener');
      return;
    }

    facade.classList.add('is-loaded');
    var originParam = window.location.origin && window.location.origin !== 'null'
      ? '&origin=' + encodeURIComponent(window.location.origin)
      : '';
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&rel=0' + originParam;
    iframe.title = title;
    iframe.setAttribute('referrerpolicy', 'origin');
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('allowfullscreen', '');
    facade.innerHTML = '';
    facade.appendChild(iframe);
  }

  document.querySelectorAll('.yt-facade').forEach(function (el) {
    el.addEventListener('click', function () {
      activateYouTubeFacade(el);
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateYouTubeFacade(el);
      }
    });
  });

  /* --- 6. Blog Preview on Main Page --- */
  var blogPreviewGrid = document.getElementById('blog-preview-grid');
  function renderBlogPreview(posts) {
    if (!blogPreviewGrid || !posts) return;
    var featured = posts.slice(0, 3);
    blogPreviewGrid.innerHTML = featured.map(function (post) {
      var url = 'blog/post.html?slug=' + encodeURIComponent(post.slug);
      return (
        '<article class="blog-card">' +
          '<div>' +
            '<div class="blog-card__meta">' +
              '<span class="blog-cat">' + post.category + '</span>' +
              '<span class="blog-date">' + post.date + '</span>' +
            '</div>' +
            '<h3 class="blog-card__title"><a href="' + url + '">' + post.title + '</a></h3>' +
            '<p class="blog-card__excerpt">' + post.summary + '</p>' +
          '</div>' +
          '<div class="blog-card__footer">' +
            '<span class="blog-readtime">' + post.readTime + '</span>' +
            '<a class="blog-readmore" href="' + url + '">Read Article &rarr;</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  if (blogPreviewGrid) {
    if (window.BLOG_POSTS) {
      renderBlogPreview(window.BLOG_POSTS);
    } else {
      fetch('blog/posts.json')
        .then(function (r) { return r.json(); })
        .then(renderBlogPreview)
        .catch(function () {});
    }
  }

  /* --- 7. Teaching Filter Tabs --- */
  var teachingFilterBar = document.getElementById('teaching-filters');
  var teachingCards = document.querySelectorAll('#teaching-grid .teaching__card');
  if (teachingFilterBar && teachingCards.length) {
    teachingFilterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-topic]');
      if (!btn) return;
      var topic = btn.getAttribute('data-topic');
      teachingFilterBar.querySelectorAll('.filter-pill').forEach(function (el) {
        el.classList.toggle('active', el === btn);
      });
      teachingCards.forEach(function (card) {
        var match = false;
        if (topic === 'all') match = true;
        else if (topic === 'featured') match = card.getAttribute('data-featured') === 'true';
        else match = card.getAttribute('data-topic') === topic;
        card.classList.toggle('is-hidden', !match);
      });
    });
  }

  /* --- 8. BibTeX Modal & Copy --- */
  var bibModal = document.getElementById('bibtex-modal');
  var bibContent = document.getElementById('bibtex-content');
  var bibClose = document.getElementById('bibtex-close');
  var bibCopy = document.getElementById('bibtex-copy');

  function closeBibModal() {
    if (!bibModal) return;
    bibModal.classList.remove('open');
    bibModal.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', function (e) {
    var bibBtn = e.target.closest('[data-bibtex]');
    if (bibBtn && window.PAPERS && bibModal) {
      var slug = bibBtn.getAttribute('data-bibtex');
      var paper = window.PAPERS.find(function (item) { return item.slug === slug; });
      if (paper) {
        bibContent.textContent = paper.bibtexNote || '';
        bibModal.classList.add('open');
        bibModal.setAttribute('aria-hidden', 'false');
        if (bibCopy) bibCopy.textContent = 'Copy';
      }
      return;
    }

    if (e.target === bibModal) {
      closeBibModal();
    }

    var copyTrigger = e.target.closest('[data-copy-target]');
    if (copyTrigger) {
      var targetEl = document.getElementById(copyTrigger.getAttribute('data-copy-target'));
      if (targetEl && navigator.clipboard) {
        navigator.clipboard.writeText(targetEl.textContent.trim()).then(function () {
          var orig = copyTrigger.textContent;
          copyTrigger.textContent = 'Copied!';
          setTimeout(function () { copyTrigger.textContent = orig; }, 1600);
        });
      }
    }
  });

  if (bibClose) bibClose.addEventListener('click', closeBibModal);
  if (bibCopy) {
    bibCopy.addEventListener('click', function () {
      if (bibContent && navigator.clipboard) {
        navigator.clipboard.writeText(bibContent.textContent.trim()).then(function () {
          bibCopy.textContent = 'Copied!';
          setTimeout(function () { bibCopy.textContent = 'Copy'; }, 1600);
        });
      }
    });
  }

  /* --- 9. Image Lightbox --- */
  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.innerHTML =
    '<button class="lightbox__close" type="button" aria-label="Close">&times;</button>' +
    '<img class="lightbox__img" alt="Expanded figure">';
  document.body.appendChild(lightbox);
  var lightboxImg = lightbox.querySelector('.lightbox__img');

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', function (e) {
    var imgTrigger = e.target.closest('.figure-card img, [data-lightbox]');
    if (imgTrigger) {
      var src = imgTrigger.getAttribute('data-lightbox') || imgTrigger.getAttribute('src');
      if (src) {
        lightboxImg.src = src;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      }
      return;
    }
    if (e.target.closest('.lightbox')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeBibModal();
      closeLightbox();
    }
  });
})();
