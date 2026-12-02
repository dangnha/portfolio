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
    function setMenuOpen(open) {
      navLinks.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    }

    navToggle.addEventListener('click', function () {
      var open = !navLinks.classList.contains('open');
      setMenuOpen(open);
      if (open) navLinks.querySelector('a').focus();
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (!navLinks.classList.contains('open')) return;
        setMenuOpen(false);
        var section = link.hash && link.getAttribute('href').startsWith('#')
          ? document.getElementById(link.hash.slice(1)) : null;
        if (section) section.focus({ preventScroll: true });
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* --- 3. Active Section Highlighting --- */
  var sections = document.querySelectorAll('section[id]');
  var navItems = document.querySelectorAll('.nav__links a[href^="#"]');
  if (sections.length && navItems.length) {
    var header = document.querySelector('.header');
    function updateActiveSection() {
      var currentId = sections[0].id;
      var marker = (header ? header.offsetHeight : 0) + 32;
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= marker) currentId = section.id;
      });
      navItems.forEach(function (link) {
        var active = link.hash === '#' + currentId;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('pageshow', updateActiveSection);
  }

  /* --- 4. Publications Renderer & Filter --- */
  var pubGrid = document.getElementById('publications-grid');
  var activeFilter = 'all';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  reduceMotion.addEventListener('change', renderPublications);

  function renderPublications() {
    if (!pubGrid || !window.PAPERS) return;

    var list = window.PAPERS.filter(function (p) {
      return activeFilter === 'all' || (p.category && p.category.indexOf(activeFilter) !== -1);
    });

    pubGrid.innerHTML = list.map(function (p) {
      var posterAttr = p.poster ? ' poster="' + p.poster + '"' : '';
      var mediaContent = p.video && !reduceMotion.matches
        ? '<video src="' + p.video + '"' + posterAttr + ' autoplay loop muted playsinline preload="metadata"></video>'
        : (p.poster ? '<img src="' + p.poster + '" alt="" loading="lazy">' : '');

      var mediaWrapper = p.hasWebpage
        ? '<a class="pub-row__media" href="' + p.page + '" aria-labelledby="paper-' + p.slug + '">' + mediaContent + '</a>'
        : '<div class="pub-row__media">' + mediaContent + '</div>';

      var titleHtml = p.hasWebpage
        ? '<a href="' + p.page + '">' + p.title + '</a>'
        : p.title;

      var linkBtns = (p.links || []).map(function (l) {
        var cls = l.primary ? 'pub-btn pub-btn--primary' : 'pub-btn';
        var target = l.internal ? '' : ' target="_blank" rel="noopener"';
        return '<a class="' + cls + '" href="' + l.url + '"' + target + '>' + l.label + '</a>';
      }).join('');

      return (
        '<article class="pub-row">' +
          mediaWrapper +
          '<div class="pub-row__body">' +
            '<div>' +
              '<div class="pub-row__meta">' +
                '<span class="pub-venue-tag">' + p.venue + '</span>' +
                '<span class="pub-row__status pub-row__status--' + p.statusClass + '">' + p.status + '</span>' +
              '</div>' +
              '<h3 class="pub-row__title" id="paper-' + p.slug + '">' + titleHtml + '</h3>' +
              '<p class="pub-row__authors">' + p.authors + '</p>' +
              '<p class="pub-row__tldr">' + p.summary + '</p>' +
            '</div>' +
            '<div class="pub-row__actions">' +
              linkBtns +
              '<button type="button" class="pub-btn" data-bibtex="' + p.slug + '">BibTeX</button>' +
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
        el.setAttribute('aria-pressed', String(el === btn));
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
        el.setAttribute('aria-pressed', String(el === btn));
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
  var lightbox = document.createElement('dialog');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('aria-label', 'Expanded figure');
  lightbox.innerHTML =
    '<button class="lightbox__close" type="button" aria-label="Close figure" autofocus>&times;</button>' +
    '<img class="lightbox__img" alt="">';
  document.body.appendChild(lightbox);
  var lightboxImg = lightbox.querySelector('.lightbox__img');

  document.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target.closest('.lightbox__close')) {
      lightbox.close();
      return;
    }

    var trigger = e.target.closest('[data-lightbox]') || e.target.closest('.figure-card img');
    if (!trigger || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var source = trigger.getAttribute('data-lightbox') || trigger.getAttribute('src');
    if (!source) return;
    e.preventDefault();
    var image = trigger.matches('img') ? trigger : trigger.querySelector('img');
    lightboxImg.src = source;
    lightboxImg.alt = image ? image.alt : '';
    lightbox.showModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeBibModal();
  });
})();
