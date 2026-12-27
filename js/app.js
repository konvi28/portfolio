(function () {
  'use strict';

  var data = window.PORTFOLIO;
  var projects = data.projects;
  var categories = data.categories;

  var grid = document.getElementById('projectGrid');
  var filtersEl = document.getElementById('filters');
  var modal = document.getElementById('modal');
  var modalMedia = document.getElementById('modalMedia');
  var modalBody = document.getElementById('modalBody');
  var modalPanel = modal.querySelector('.modal-panel');
  var state = { filter: 'all', current: null, galleryIndex: 0, lastFocus: null };

  var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var ICON_DOWNLOAD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>';

  function dlIcon(name) {
    if (name === 'play') return ICON_PLAY;
    if (name === 'link') return ICON_ARROW;
    return ICON_DOWNLOAD;
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function countFor(catId) {
    if (catId === 'all') return projects.length;
    return projects.filter(function (p) { return p.categories.indexOf(catId) !== -1; }).length;
  }

  function coverHTML(project, big) {
    var c = project.cover;
    var cls = 'cover' + (big ? ' cover-big' : '');
    if (c.type === 'image') {
      return (
        '<div class="' + cls + ' cover-image">' +
          '<img class="cover-img" src="' + esc(c.src) + '" alt="' + esc(project.title) + '" style="object-position:' + esc(c.pos || 'center') + '">' +
          '<span class="badge">' + esc(project.badge) + '</span>' +
        '</div>'
      );
    }
    return (
      '<div class="' + cls + ' cover-art" style="--g1:' + esc(c.g1) + ';--g2:' + esc(c.g2) + ';--glow:' + esc(c.glow) + ';--len:' + String(c.ghost).length + '">' +
        '<span class="art-ghost" aria-hidden="true">' + esc(c.ghost) + '</span>' +
        '<span class="art-ring" aria-hidden="true"></span>' +
        '<img class="art-icon" src="' + esc(c.icon) + '" alt="">' +
        '<span class="badge">' + esc(project.badge) + '</span>' +
      '</div>'
    );
  }

  function techChipsHTML(tech, limit) {
    var shown = limit ? tech.slice(0, limit) : tech;
    var html = shown.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('');
    if (limit && tech.length > limit) {
      html += '<span class="chip chip-more">+' + (tech.length - limit) + '</span>';
    }
    return html;
  }

  function cardActionHTML(project) {
    var first = project.downloads && project.downloads[0];
    if (!first) return '<span class="card-more">Детальніше</span>';
    return (
      '<a class="card-dl" href="' + esc(first.href) + '" target="_blank" rel="noopener"' +
        ' aria-label="' + esc(first.label + ' — ' + project.title) + '">' +
        dlIcon(first.icon) + '<span>' + esc(first.short || first.label) + '</span>' +
      '</a>'
    );
  }

  function cardHTML(project, index) {
    return (
      '<article class="card" role="button" tabindex="0" data-id="' + esc(project.id) + '"' +
        ' style="--accent:' + esc(project.accent) + ';--i:' + index + '"' +
        ' aria-label="Детальніше про проєкт ' + esc(project.title) + '">' +
        coverHTML(project, false) +
        '<div class="card-body">' +
          '<div class="card-title-row">' +
            '<h3>' + esc(project.title) + '</h3>' +
            '<span class="card-arrow" aria-hidden="true">' + ICON_ARROW + '</span>' +
          '</div>' +
          '<p class="card-tagline">' + esc(project.tagline) + '</p>' +
          '<p class="card-desc">' + esc(project.description) + '</p>' +
          '<div class="chips">' + techChipsHTML(project.tech, 4) + '</div>' +
          '<div class="card-foot">' +
            '<span class="status" data-tone="' + esc(project.status.tone) + '"><i class="status-dot" aria-hidden="true"></i>' + esc(project.status.label) + '</span>' +
            cardActionHTML(project) +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderFilters() {
    filtersEl.innerHTML = categories.map(function (cat) {
      var active = cat.id === state.filter;
      return (
        '<button type="button" class="filter' + (active ? ' is-active' : '') + '" data-filter="' + esc(cat.id) + '" aria-pressed="' + active + '">' +
          esc(cat.label) + '<span class="count">' + countFor(cat.id) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderGrid() {
    var list = projects.filter(function (p) {
      return state.filter === 'all' || p.categories.indexOf(state.filter) !== -1;
    });
    grid.innerHTML = list.map(cardHTML).join('');
    grid.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('click', function (event) {
        if (event.target.closest('a')) return;
        openModal(card.getAttribute('data-id'));
      });
      card.addEventListener('keydown', function (event) {
        if (event.target.closest('a')) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openModal(card.getAttribute('data-id'));
        }
      });
    });
  }

  function renderModalMedia(project) {
    var items = project.gallery && project.gallery.length ? project.gallery : null;
    modalMedia.innerHTML = '';

    if (!items) {
      var holder = document.createElement('div');
      holder.innerHTML = coverHTML(project, true);
      modalMedia.appendChild(holder.firstChild);
      return;
    }

    var main = document.createElement('div');
    main.className = 'gallery-main';
    main.style.setProperty('--bg', 'url("' + new URL(items[0].src, location.href).href + '")');
    main.innerHTML = '<img id="galleryImg" src="' + esc(items[0].src) + '" alt="' + esc(items[0].caption) + '">';
    modalMedia.appendChild(main);

    var caption = document.createElement('p');
    caption.className = 'gallery-caption';
    caption.id = 'galleryCaption';
    caption.textContent = items[0].caption;
    modalMedia.appendChild(caption);

    if (items.length > 1) {
      var thumbs = document.createElement('div');
      thumbs.className = 'thumbs';
      thumbs.id = 'galleryThumbs';
      items.forEach(function (item, index) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'thumb' + (index === 0 ? ' is-active' : '');
        btn.setAttribute('data-index', String(index));
        btn.setAttribute('aria-label', item.caption);
        btn.innerHTML = '<img src="' + esc(item.src) + '" alt="">';
        btn.addEventListener('click', function () { selectGallery(index); });
        thumbs.appendChild(btn);
      });
      modalMedia.appendChild(thumbs);
    }
  }

  function selectGallery(index) {
    var project = state.current;
    if (!project || !project.gallery || !project.gallery.length) return;
    var items = project.gallery;
    index = (index + items.length) % items.length;
    state.galleryIndex = index;
    var img = document.getElementById('galleryImg');
    var caption = document.getElementById('galleryCaption');
    if (img) {
      img.src = items[index].src;
      img.alt = items[index].caption;
    }
    var galleryMain = modalMedia.querySelector('.gallery-main');
    if (galleryMain) galleryMain.style.setProperty('--bg', 'url("' + new URL(items[index].src, location.href).href + '")');
    if (caption) caption.textContent = items[index].caption;
    modalMedia.querySelectorAll('.thumb').forEach(function (thumb, i) {
      thumb.classList.toggle('is-active', i === index);
      thumb.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }

  function renderModalContent(project) {
    modal.style.setProperty('--accent', project.accent);
    document.getElementById('modalKicker').textContent = project.badge;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalTagline').textContent = project.tagline;
    document.getElementById('modalDesc').textContent = project.description;

    var downloadsEl = document.getElementById('modalDownloads');
    var downloads = project.downloads || [];
    downloadsEl.hidden = !downloads.length;
    downloadsEl.innerHTML = downloads.map(function (item, index) {
      return (
        '<div class="modal-dl-item">' +
          '<a class="btn ' + (index === 0 ? 'btn-primary' : 'btn-ghost') + '" href="' + esc(item.href) + '" target="_blank" rel="noopener">' +
            dlIcon(item.icon) + esc(item.label) +
          '</a>' +
          (item.note ? '<span class="modal-dl-note">' + esc(item.note) + '</span>' : '') +
        '</div>'
      );
    }).join('');

    document.getElementById('modalFeatures').innerHTML = project.features.map(function (feature) {
      return '<li>' + ICON_CHECK + '<span>' + esc(feature) + '</span></li>';
    }).join('');

    document.getElementById('modalTech').innerHTML = project.tech.map(function (t) {
      return '<span class="chip">' + esc(t) + '</span>';
    }).join('');

    var meta = [
      ['Платформа', project.meta.platform],
      ['Статус', project.meta.status],
      ['Версія', project.meta.version],
      ['Рік', project.meta.year]
    ];
    document.getElementById('modalMeta').innerHTML = meta.map(function (pair) {
      return '<div class="meta-item"><span>' + esc(pair[0]) + '</span><strong>' + esc(pair[1]) + '</strong></div>';
    }).join('');
    modalBody.scrollTop = 0;
  }

  function openModal(id) {
    var project = projects.filter(function (p) { return p.id === id; })[0];
    if (!project) return;
    state.current = project;
    state.galleryIndex = 0;
    state.lastFocus = document.activeElement;

    renderModalMedia(project);
    renderModalContent(project);

    modal.hidden = false;
    document.body.classList.add('modal-open');
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    state.current = null;
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
      state.lastFocus.focus();
    }
  }

  function trapFocus(event) {
    if (event.key !== 'Tab') return;
    var focusable = modalPanel.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
    var nodes = Array.prototype.filter.call(focusable, function (el) {
      return el.offsetParent !== null;
    });
    if (!nodes.length) return;
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  filtersEl.addEventListener('click', function (event) {
    var btn = event.target.closest('.filter');
    if (!btn) return;
    state.filter = btn.getAttribute('data-filter');
    renderFilters();
    renderGrid();
    var activeBtn = filtersEl.querySelector('.filter.is-active');
    if (activeBtn) activeBtn.focus();
  });

  modal.addEventListener('click', function (event) {
    if (event.target.closest('[data-close]')) closeModal();
  });

  modal.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      if (state.current && state.current.gallery && state.current.gallery.length > 1) {
        selectGallery(state.galleryIndex + (event.key === 'ArrowRight' ? 1 : -1));
      }
    }
    trapFocus(event);
  });

  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function initBookCarousel() {
    var carousel = document.getElementById('bookCarousel');
    if (!carousel) return;
    var track = carousel.querySelector('[data-carousel-track]');
    if (!track) return;
    var slides = Array.prototype.slice.call(track.querySelectorAll('.book-slide'));
    if (!slides.length) return;
    var dots = Array.prototype.slice.call(carousel.querySelectorAll('.carousel-dot'));
    var reducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var index = 0;
    var target = null;
    var targetTimer = 0;
    var frame = 0;
    var resizeTimer = 0;

    function apply(next) {
      index = next;
      slides.forEach(function (slide, i) {
        if (i === index) {
          slide.removeAttribute('inert');
          slide.removeAttribute('aria-hidden');
        } else {
          if (slide.contains(document.activeElement)) track.focus({ preventScroll: true });
          slide.setAttribute('inert', '');
          slide.setAttribute('aria-hidden', 'true');
        }
      });
      dots.forEach(function (dot, i) {
        var active = i === index;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }

    function sync() {
      if (target !== null) {
        if (Math.abs(track.scrollLeft - target) > 1) return;
        target = null;
        window.clearTimeout(targetTimer);
      }
      var width = track.clientWidth;
      if (!width) return;
      var next = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / width)));
      if (next !== index) apply(next);
    }

    function go(value) {
      var count = slides.length;
      var next = ((value % count) + count) % count;
      if (next === index) return;
      var left = next * track.clientWidth;
      apply(next);
      target = left;
      window.clearTimeout(targetTimer);
      targetTimer = window.setTimeout(function () {
        target = null;
        sync();
      }, 700);
      track.scrollTo({
        left: left,
        behavior: reducedMotion && reducedMotion.matches ? 'instant' : 'smooth'
      });
    }

    carousel.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-carousel]');
      if (!btn) return;
      var value = btn.getAttribute('data-carousel');
      if (value === 'prev') go(index - 1);
      else if (value === 'next') go(index + 1);
      else go(parseInt(value, 10));
    });

    track.addEventListener('scroll', function () {
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        frame = 0;
        sync();
      });
    }, { passive: true });

    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        target = null;
        window.clearTimeout(targetTimer);
        track.scrollTo({ left: index * track.clientWidth, behavior: 'instant' });
        sync();
      }, 120);
    });

    apply(0);
  }

  document.getElementById('modalClose').innerHTML = ICON_CLOSE;

  renderFilters();
  renderGrid();
  initBookCarousel();
})();
