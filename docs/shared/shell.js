/* ─────────────────────────────────────────────────────────────
   Claude Star Program — Advanced Labs Shell
   Nav, keyboard shortcuts, progress, copy buttons, and a
   per-lab step tracker (check off each step as you build).
   Adapted from site/shared/shell.js for the 4-lab mini-site.
───────────────────────────────────────────────────────────── */

(function () {
  'use strict';

  /* ─── Module manifest (4 hands-on labs) ──────────────────── */
  const MODULES = [
    { id: '01-skills',    num: '01', title: 'Skills',    pattern: 'lab', min: 30, section: 'labs' },
    { id: '02-mcp',       num: '02', title: 'MCP',       pattern: 'lab', min: 30, section: 'labs' },
    { id: '03-hooks',     num: '03', title: 'Hooks',     pattern: 'lab', min: 30, section: 'labs' },
    { id: '04-subagents', num: '04', title: 'Subagents', pattern: 'lab', min: 30, section: 'labs' },
  ];

  const SECTION_LABELS = {
    labs: 'Advanced Labs',
  };

  /* ─── Storage helpers (degrade silently on file://) ────── */
  const store = {
    get(key) {
      try { return JSON.parse(localStorage.getItem(key) || 'null'); }
      catch { return null; }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); return true; }
      catch { return false; }
    },
  };

  function getProgress() {
    return store.get('cs.lab.progress') || {};
  }

  function markComplete(moduleId) {
    const p = getProgress();
    if (p[moduleId]) return;
    p[moduleId] = 'complete';
    store.set('cs.lab.progress', p);
    refreshCompletionMarks();
  }

  function refreshCompletionMarks() {
    const p = getProgress();
    document.querySelectorAll('[data-module-ref]').forEach(el => {
      const id = el.getAttribute('data-module-ref');
      if (p[id]) el.classList.add('cs-complete');
      else el.classList.remove('cs-complete');
    });
  }

  /* ─── Render prev/next footer ────────────────────────────── */
  function renderBottomNav() {
    const currentId = document.body.getAttribute('data-module');
    if (!currentId) return;
    const idx = MODULES.findIndex(m => m.id === currentId);
    if (idx < 0) return;
    const prev = MODULES[idx - 1];
    const next = MODULES[idx + 1];
    const prevEl = document.querySelector('.cs-prev');
    const nextEl = document.querySelector('.cs-next');
    if (prevEl) {
      if (prev) {
        prevEl.textContent = `← ${prev.num} · ${prev.title}`;
        prevEl.href = `./${prev.id}.html`;
        prevEl.classList.remove('disabled');
      } else {
        prevEl.textContent = '← Hub';
        prevEl.href = '../index.html';
        prevEl.classList.remove('disabled');
      }
    }
    if (nextEl) {
      if (next) {
        nextEl.textContent = `${next.num} · ${next.title} →`;
        nextEl.href = `./${next.id}.html`;
        nextEl.classList.remove('disabled');
      } else {
        nextEl.textContent = 'Done — back to Hub →';
        nextEl.href = '../index.html';
        nextEl.classList.remove('disabled');
      }
    }
  }

  /* ─── Render TOC ─────────────────────────────────────────── */
  function renderTOC() {
    const tocEl = document.getElementById('cs-toc');
    if (!tocEl) return;
    const currentId = document.body.getAttribute('data-module');
    const sections = ['labs'];
    const progress = getProgress();
    const complete = Object.keys(progress).filter(k => progress[k] === 'complete').length;
    const total = MODULES.length;
    let html = '';
    sections.forEach(sec => {
      html += `<h3>${SECTION_LABELS[sec]}</h3><ol>`;
      MODULES.filter(m => m.section === sec).forEach(m => {
        const isCurrent = m.id === currentId;
        const isComplete = !!progress[m.id];
        const cls = [
          isCurrent ? 'cs-current' : '',
          isComplete ? 'cs-complete' : '',
        ].filter(Boolean).join(' ');
        html += `<li><a href="./${m.id}.html" class="${cls}" data-module-ref="${m.id}">
          <span><span class="cs-num">${m.num}</span> ${m.title}</span>
        </a></li>`;
      });
      html += '</ol>';
    });
    html += `<div class="cs-toc-meta">labs done: ${complete}/${total} · <a href="../index.html">» labs hub</a></div>`;
    tocEl.innerHTML = html;
  }

  /* ─── TOC toggle ─────────────────────────────────────────── */
  function setupTocToggle() {
    const btn = document.querySelector('.cs-toc-toggle');
    const toc = document.getElementById('cs-toc');
    if (!toc) return;
    const isDesktop = window.matchMedia('(min-width: 901px)').matches;
    const stored = store.get('cs.tocOpen');
    const shouldOpen = stored !== null ? stored : isDesktop;
    toc.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = toc.getAttribute('aria-hidden') === 'false';
      toc.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
      store.set('cs.tocOpen', !isOpen);
    });
  }

  /* ─── Keyboard shortcuts ─────────────────────────────────── */
  function setupKeyboard() {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;

      if (e.key === 'Escape') {
        const toc = document.getElementById('cs-toc');
        if (toc) toc.setAttribute('aria-hidden', 'true');
      } else if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
        e.preventDefault();
        document.querySelector('.cs-toc-toggle')?.click();
      } else if (e.key === 'ArrowLeft') {
        const prevEl = document.querySelector('.cs-prev:not(.disabled)');
        if (prevEl) window.location.href = prevEl.href;
      } else if (e.key === 'ArrowRight') {
        const nextEl = document.querySelector('.cs-next:not(.disabled)');
        if (nextEl) window.location.href = nextEl.href;
      }
    });
  }

  /* ─── Scroll completion + restoration ────────────────────── */
  function setupScroll() {
    const sections = document.querySelectorAll('.cs-section, .lab-section');
    if (sections.length) {
      const last = sections[sections.length - 1];
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setTimeout(() => {
              if (last.getBoundingClientRect().top < window.innerHeight) {
                const moduleId = document.body.getAttribute('data-module');
                if (moduleId) markComplete(moduleId);
              }
            }, 3000);
            io.disconnect();
          }
        });
      }, { threshold: 0.4 });
      io.observe(last);
    }

    const key = `cs.lab.scroll.${document.body.getAttribute('data-module')}`;
    const savedY = store.get(key);
    if (savedY) setTimeout(() => window.scrollTo(0, savedY), 50);
    let saveTimer;
    window.addEventListener('scroll', () => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => store.set(key, window.scrollY), 200);
    });
  }

  /* ─── Lab step tracker ───────────────────────────────────── */
  function setupLab() {
    const steps = document.querySelectorAll('.lab-step');
    if (!steps.length) return;
    const moduleId = document.body.getAttribute('data-module');
    const key = `cs.lab.steps.${moduleId}`;
    const done = store.get(key) || {};

    function refreshProgressBar() {
      const total = steps.length;
      let count = 0;
      steps.forEach(s => { if (s.classList.contains('checked')) count++; });
      document.querySelectorAll('[data-lab-progress]').forEach(el => {
        el.textContent = `${count} / ${total} steps`;
      });
      const fill = document.querySelector('[data-lab-fill]');
      if (fill) fill.style.width = `${total ? (count / total) * 100 : 0}%`;
      if (count === total) markComplete(moduleId);
    }

    steps.forEach((step, i) => {
      const id = step.getAttribute('data-step') || String(i + 1);
      if (done[id]) step.classList.add('checked');
      const toggle = step.querySelector('.lab-step-check');
      if (toggle) {
        toggle.addEventListener('click', () => {
          step.classList.toggle('checked');
          const map = store.get(key) || {};
          if (step.classList.contains('checked')) map[id] = 1; else delete map[id];
          store.set(key, map);
          refreshProgressBar();
        });
      }
    });
    refreshProgressBar();
  }

  /* ─── Copy-to-clipboard ──────────────────────────────────── */
  function setupCopyButtons() {
    document.querySelectorAll('.cs-copy').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const target = btn.getAttribute('data-copy-target');
        let text = '';
        if (target) {
          const el = document.querySelector(target);
          text = el?.innerText || el?.textContent || '';
        } else {
          const parent = btn.closest('.cs-copyable') || btn.parentElement;
          text = parent?.querySelector('pre, code, .cs-cmd')?.innerText || '';
        }
        try {
          await navigator.clipboard.writeText(text.trim());
        } catch {
          const range = document.createRange();
          const el = btn.previousElementSibling;
          if (el) { range.selectNodeContents(el); window.getSelection().addRange(range); }
        }
        btn.classList.add('copied');
        const orig = btn.textContent;
        btn.textContent = 'copied';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.textContent = orig;
        }, 1200);
      });
    });
  }

  /* ─── Expose API ─────────────────────────────────────────── */
  window.ClaudeStar = { MODULES, markComplete, getProgress };

  /* ─── Init ──────────────────────────────────────────────── */
  function init() {
    renderTOC();
    renderBottomNav();
    setupTocToggle();
    setupKeyboard();
    setupScroll();
    setupLab();
    setupCopyButtons();
    refreshCompletionMarks();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
