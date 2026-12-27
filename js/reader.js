import * as pdfjsLib from '/assets/pdfjs/pdf.mjs';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/assets/pdfjs/pdf.worker.mjs';

const root = document.querySelector('.reader');
if (root) initReader(root);

function initReader(root) {
  const url = root.dataset.pdf;
  const pagesEl = root.querySelector('[data-pages]');
  const input = root.querySelector('.reader-input');
  const prevBtn = root.querySelector('[data-nav="prev"]');
  const nextBtn = root.querySelector('[data-nav="next"]');
  const statusEl = root.querySelector('[data-status]');
  const bar = root.querySelector('.reader-bar');
  const header = document.querySelector('.site-header');

  let doc = null;
  let total = 0;
  let holders = [];
  let current = 1;
  let seq = 0;
  const renderTasks = new Map();

  const headerOffset = () =>
    (header ? header.getBoundingClientRect().height : 0) + (bar ? bar.getBoundingClientRect().height : 0) + 14;

  function setStatus(text, isError) {
    statusEl.textContent = text;
    statusEl.hidden = !text;
    root.classList.toggle('is-error', Boolean(isError));
  }

  function setCurrent(n) {
    current = n;
    if (document.activeElement !== input) input.value = String(n);
    if (prevBtn) prevBtn.disabled = n <= 1;
    if (nextBtn) nextBtn.disabled = n >= total;
    if (location.hash !== '#p=' + n && (n > 1 || /^#p=/.test(location.hash))) {
      history.replaceState(null, '', '#p=' + n);
    }
  }

  function currentFromScroll() {
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      return total;
    }
    const marker = headerOffset() + Math.min(window.innerHeight * 0.25, 160);
    let cur = 1;
    let lo = 0;
    let hi = holders.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (holders[mid].getBoundingClientRect().top <= marker) {
        cur = mid + 1;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return cur;
  }

  function scrollToPage(n, smooth) {
    const holder = holders[n - 1];
    if (!holder) return;
    const top = holder.getBoundingClientRect().top + window.scrollY - headerOffset();
    window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'instant' });
  }

  async function renderPage(n) {
    const holder = holders[n - 1];
    if (!holder || holder.dataset.state === 'ready' || holder.dataset.state === 'rendering') return;
    const token = String(++seq);
    holder.dataset.token = token;
    holder.dataset.state = 'rendering';
    try {
      const page = await doc.getPage(n);
      if (holder.dataset.token !== token) return;
      const width = holder.clientWidth;
      if (!width) throw new Error('no page width');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const base = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: (width / base.width) * dpr });
      let canvas = holder.querySelector('canvas');
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.className = 'reader-canvas';
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', 'Сторінка ' + n);
        holder.appendChild(canvas);
      }
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const task = page.render({ canvasContext: ctx, viewport });
      renderTasks.set(n, task);
      await task.promise;
      if (holder.dataset.token === token) holder.dataset.state = 'ready';
    } catch (err) {
      if (holder.dataset.token === token) holder.dataset.state = '';
      if (err && err.name !== 'RenderingCancelledException') console.error('reader: page ' + n, err);
    } finally {
      if (holder.dataset.token === token) renderTasks.delete(n);
    }
  }

  function releasePage(n) {
    const holder = holders[n - 1];
    if (!holder || holder.dataset.state === '') return;
    const task = renderTasks.get(n);
    if (task) {
      try {
        task.cancel();
      } catch (err) {
        /* already finished */
      }
      renderTasks.delete(n);
    }
    holder.dataset.state = '';
    holder.dataset.token = '';
    const canvas = holder.querySelector('canvas');
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
      canvas.remove();
    }
  }

  function onScroll() {
    setCurrent(currentFromScroll());
  }

  let rafPending = false;
  window.addEventListener(
    'scroll',
    () => {
      if (rafPending || !doc) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        onScroll();
      });
    },
    { passive: true }
  );

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!doc) return;
      const cur = currentFromScroll();
      for (let i = 1; i <= total; i++) {
        const rect = holders[i - 1].getBoundingClientRect();
        const near = rect.bottom > -700 && rect.top < window.innerHeight + 700;
        if (near) {
          releasePage(i);
          renderPage(i);
        } else {
          releasePage(i);
        }
      }
      setCurrent(cur);
    }, 180);
  });

  if (prevBtn) prevBtn.addEventListener('click', () => scrollToPage(Math.max(1, current - 1), true));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollToPage(Math.min(total, current + 1), true));

  input.addEventListener('change', () => {
    const n = parseInt(input.value, 10);
    if (Number.isFinite(n)) {
      const page = Math.min(total, Math.max(1, n));
      scrollToPage(page, false);
      setCurrent(page);
    } else {
      input.value = String(current);
    }
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      input.blur();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!doc || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToPage(Math.max(1, current - 1), true);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToPage(Math.min(total, current + 1), true);
    }
  });

  async function load() {
    const task = pdfjsLib.getDocument({ url });
    task.onProgress = ({ loaded, total: size }) => {
      if (!doc && size) setStatus('Завантаження… ' + Math.min(100, Math.round((loaded / size) * 100)) + '%');
    };
    try {
      doc = await task.promise;
    } catch (err) {
      task.onProgress = null;
      console.error('reader: cannot load pdf', err);
      setStatus('Не вдалося завантажити PDF. Відкрийте файл у новій вкладці або завантажте його на пристрій.', true);
      return;
    }
    task.onProgress = null;
    total = doc.numPages;
    const totalEl = root.querySelector('[data-total]');
    if (totalEl) totalEl.textContent = String(total);
    input.max = String(total);
    root.dataset.total = String(total);

    const first = await doc.getPage(1);
    const base = first.getViewport({ scale: 1 });
    holders = [];
    const fragment = document.createDocumentFragment();
    for (let i = 1; i <= total; i++) {
      const holder = document.createElement('div');
      holder.className = 'reader-page';
      holder.dataset.page = String(i);
      holder.dataset.state = '';
      holder.style.aspectRatio = base.width + ' / ' + base.height;
      holders.push(holder);
      fragment.appendChild(holder);
    }
    pagesEl.appendChild(fragment);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const n = Number(entry.target.dataset.page);
          if (entry.isIntersecting) renderPage(n);
          else releasePage(n);
        }
      },
      { rootMargin: '700px 0px' }
    );
    for (const holder of holders) io.observe(holder);

    setStatus('');
    root.classList.add('is-ready');
    const start = /^#p=(\d+)$/.exec(location.hash);
    const startPage = start ? Math.min(total, Math.max(1, parseInt(start[1], 10))) : 1;
    setCurrent(startPage);
    if (startPage > 1) scrollToPage(startPage, false);
    else onScroll();
  }

  load();
}
