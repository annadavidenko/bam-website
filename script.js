/* =========================================
   BAM | Biophilic Anchor Method
   Master Script
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Mobile Nav Toggle */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  const closeMenu = () => {
    if (!navToggle || !navLinks) return;
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !navLinks.classList.contains('open');
      navToggle.classList.toggle('open', willOpen);
      navLinks.classList.toggle('open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
      document.body.style.overflow = willOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMenu();
        navToggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (!navLinks.classList.contains('open')) return;
      if (!navLinks.contains(e.target) && !navToggle.contains(e.target) && !(navLinks.nextElementSibling && navLinks.nextElementSibling.contains(e.target))) {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1280 && navLinks.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  /* 2. Fade-up on Scroll (Tall-Section Safe) */
  const fadeEls = document.querySelectorAll('.fade-up');

  if (fadeEls.length) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      fadeEls.forEach(el => el.classList.add('visible'));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '0px 0px 0px 0px' });

      fadeEls.forEach(el => observer.observe(el));
    }
  }

});


/* =========================================
   Accessibility + Language panel
   ========================================= */
(function () {
  const KEY = 'bam-a11y';
  const defaults = { size: 0, contrast: false, readable: false, links: false, motion: false, spacing: false };
  let st;
  try { st = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { st = Object.assign({}, defaults); }
  const root = document.documentElement;
  const apply = () => {
    root.style.fontSize = (100 + st.size * 12.5) + '%';
    root.classList.toggle('a11y-contrast', st.contrast);
    root.classList.toggle('a11y-readable', st.readable);
    root.classList.toggle('a11y-links', st.links);
    root.classList.toggle('a11y-motion', st.motion);
    root.classList.toggle('a11y-spacing', st.spacing);
    if (st.readable && !document.getElementById('a11y-font')) {
      const l = document.createElement('link');
      l.id = 'a11y-font'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap';
      document.head.appendChild(l);
    }
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    document.querySelectorAll('.a11y-panel [data-t]').forEach(b => b.setAttribute('aria-pressed', String(!!st[b.dataset.t])));
    const lvl = document.querySelector('.a11y-size-val');
    if (lvl) lvl.textContent = (100 + st.size * 12.5) + '%';
  };
  apply();

  const LANGS = [['en','English'],['fr','Français'],['es','Español'],['pt','Português'],['it','Italiano'],['de','Deutsch'],['uk','Українська'],['ru','Русский'],['pl','Polski'],['ar','العربية'],['fa','فارسی'],['ur','اردو'],['hi','हिन्दी'],['pa','ਪੰਜਾਬੀ'],['ta','தமிழ்'],['tl','Tagalog'],['vi','Tiếng Việt'],['zh-CN','中文 (简体)'],['zh-TW','中文 (繁體)'],['ko','한국어'],['ja','日本語'],['so','Soomaali'],['iu','ᐃᓄᒃᑎᑐᑦ Inuktitut']];
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  const curLang = m ? decodeURIComponent(m[1]) : 'en';
  const setLang = (code) => {
    const host = location.hostname;
    const doms = ['', host, '.' + host];
    const parts = host.split('.');
    if (parts.length > 2) doms.push('.' + parts.slice(-2).join('.'));
    doms.forEach(d => {
      const dm = d ? '; domain=' + d : '';
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + dm;
      if (code !== 'en') document.cookie = 'googtrans=/en/' + code + '; path=/' + dm;
    });
    location.reload();
  };

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.createElement('button');
    btn.className = 'a11y-btn';
    btn.setAttribute('aria-label', 'Accessibility and language options');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.5" r="1.8"/><path d="M4 8.5l8 1.5 8-1.5"/><path d="M12 10v5"/><path d="M8.5 21l3.5-6 3.5 6"/></svg>';

    const panel = document.createElement('div');
    panel.className = 'a11y-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Accessibility and language');
    panel.hidden = true;
    const tog = (t, label) => '<button type="button" class="a11y-tog" data-t="' + t + '" aria-pressed="false">' + label + '</button>';
    panel.innerHTML =
      '<div class="a11y-head"><strong>Accessibility</strong><button type="button" class="a11y-close" aria-label="Close">&times;</button></div>' +
      '<div class="a11y-row"><span>Text size</span><div class="a11y-size"><button type="button" data-s="-1" aria-label="Smaller text">A&minus;</button><span class="a11y-size-val">100%</span><button type="button" data-s="1" aria-label="Larger text">A+</button></div></div>' +
      '<div class="a11y-grid">' + tog('contrast', 'High contrast') + tog('readable', 'Readable font') + tog('spacing', 'Wider spacing') + tog('links', 'Underline links') + tog('motion', 'Stop motion') + '</div>' +
      '<div class="a11y-head a11y-head-2"><strong>Language</strong></div>' +
      '<label class="a11y-lang-label" for="a11y-lang">Translate this site</label>' +
      '<select id="a11y-lang" class="a11y-lang">' + LANGS.map(l => '<option value="' + l[0] + '"' + (l[0] === curLang ? ' selected' : '') + '>' + l[1] + '</option>').join('') + '</select>' +
      '<div id="google_translate_element" aria-hidden="true"></div>' +
      '<p class="a11y-note">Machine translation by Google. Your phone\'s own zoom, screen reader and text-size settings also work on this site.</p>' +
      '<button type="button" class="a11y-reset">Reset all</button>';

    document.body.appendChild(btn);
    document.body.appendChild(panel);
    apply();

    let gtLoaded = false;
    const loadGT = () => {
      if (gtLoaded) return; gtLoaded = true;
      window.bamGT = () => new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
      const sc = document.createElement('script');
      sc.src = 'https://translate.google.com/translate_a/element.js?cb=bamGT';
      document.body.appendChild(sc);
    };
    if (curLang !== 'en') loadGT();
    panel.querySelector('#a11y-lang').addEventListener('change', (e) => setLang(e.target.value));

    const open = (v) => {
      panel.hidden = !v;
      btn.setAttribute('aria-expanded', String(v));
      if (v) { panel.querySelector('.a11y-close').focus(); }
    };
    btn.addEventListener('click', (e) => { e.stopPropagation(); open(panel.hidden); });
    panel.addEventListener('click', (e) => {
      e.stopPropagation();
      const t = e.target.closest('button'); if (!t) return;
      if (t.classList.contains('a11y-close')) { open(false); btn.focus(); return; }
      if (t.dataset.s) { st.size = Math.max(-1, Math.min(4, st.size + Number(t.dataset.s))); }
      else if (t.dataset.t) { st[t.dataset.t] = !st[t.dataset.t]; }
      else if (t.classList.contains('a11y-reset')) { st = Object.assign({}, defaults); if (curLang !== 'en') { apply(); setLang('en'); return; } }
      apply();
    });
    document.addEventListener('click', () => { if (!panel.hidden) open(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
  });
})();
