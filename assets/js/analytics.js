/* MaterialBox — GA4 (G-LNY30X65F6) + Microsoft Clarity + Deep Interaction & Post-Download Events */
var CLARITY_ID = '100yl6hrk4h';

(function () {
  if (CLARITY_ID) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }
})();

window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
gtag('js', new Date());
gtag('config', 'G-LNY30X65F6');

(function () {
  var pdLoading = false;
  var pdQueue = [];

  function openPostDownload(sampleId, downloadUrl) {
    if (typeof window.__mbOpenPostDownloadModal === 'function') {
      window.__mbOpenPostDownloadModal(sampleId, downloadUrl);
      return;
    }
    pdQueue.push([sampleId, downloadUrl]);
    if (pdLoading) return;
    pdLoading = true;
    var s = document.createElement('script');
    s.src = '/assets/js/post-download.js';
    s.async = true;
    s.onload = function () {
      pdLoading = false;
      while (pdQueue.length) {
        var args = pdQueue.shift();
        if (typeof window.__mbOpenPostDownloadModal === 'function') {
          window.__mbOpenPostDownloadModal(args[0], args[1]);
        }
      }
    };
    s.onerror = function () { pdLoading = false; pdQueue = []; };
    document.head.appendChild(s);
  }

  function findPlacement(el) {
    if (!el || !el.closest) return 'page_body';
    var p = el.getAttribute('data-placement');
    if (p) return p;
    var owner = el.closest('[data-placement]');
    if (owner) return owner.getAttribute('data-placement');
    var sec = el.closest('section[id], article[id], main[id], footer, header, nav');
    if (sec) return sec.id || sec.tagName.toLowerCase();
    return 'page_body';
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (a) {
      var href = a.href || '';
      var text = (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 100);
      var placement = findPlacement(a);
      if (a.classList && (a.classList.contains('btn') || a.classList.contains('card') || a.classList.contains('nav-cta'))) {
        gtag('event', 'cta_click', { link_url: href, link_text: text, placement: placement, page_path: location.pathname });
      }
      if (/gumroad\.com|pond5\.com/i.test(href)) {
        gtag('event', 'outbound_click', { link_url: href, link_text: text, placement: placement, page_path: location.pathname });
      }
      var sampleId = a.getAttribute('data-sample-download') || '';
      if (sampleId || /\/releases\/download\//i.test(href) || /\/l\/(2a-kinetic09-free-angle-psd|cmf-free-2-materials)/i.test(href)) {
        var isDirect = /\/releases\/download\//i.test(href);
        var resolvedId = sampleId || (/Optical_FreeSampler/i.test(href) ? 'optical-free-sampler' : (/CMF_2Balls|cmf-free-2-materials/i.test(href) ? 'cmf-free-2-materials' : '2a-kinetic09-hero-4x5'));
        gtag('event', 'sample_download_click', {
          sample_id: resolvedId,
          placement: placement,
          delivery_method: isDirect ? 'direct_download' : 'gumroad_checkout',
          file_name: isDirect ? (href.split('/').pop().split('?')[0] || '') : '',
          link_url: href,
          page_path: location.pathname
        });
        if (isDirect) {
          openPostDownload(resolvedId, href);
        }
      }
    }

    var ctrl = e.target && e.target.closest
      ? e.target.closest('.cw-tab, #labelToggle, .pass-tab, #bypassBtn, button[data-copy], .rf-chip, .hero-mode-btn, .lt-seg-btn')
      : null;
    if (ctrl) {
      var cType = ctrl.matches('button[data-copy]') ? 'copy_recipe'
        : ctrl.matches('.rf-chip') ? 'rf_chip'
        : ctrl.matches('.cw-tab') ? 'cw_tab'
        : ctrl.matches('#labelToggle') ? 'label_toggle'
        : ctrl.matches('.pass-tab') ? 'pass_tab'
        : ctrl.matches('#bypassBtn') ? 'bypass_toggle'
        : ctrl.matches('.hero-mode-btn') ? 'hero_mode'
        : 'license_seg';
      gtag('event', 'workbench_interact', {
        control_type: cType,
        control_id: ctrl.id || (ctrl.textContent || '').trim().slice(0, 40),
        page_path: location.pathname
      });
    }
  });

  document.addEventListener('change', function (e) {
    var sel = e.target && e.target.closest ? e.target.closest('.rf-select') : null;
    if (sel) {
      gtag('event', 'workbench_interact', {
        control_type: 'rf_select',
        control_id: sel.id || sel.name || 'select',
        page_path: location.pathname
      });
    }
  });

  var rangeTimers = {};
  document.addEventListener('input', function (e) {
    var rng = e.target && e.target.closest ? e.target.closest('.blend-opacity-slider, .proof-range, input[type="range"]') : null;
    if (!rng) return;
    var key = rng.id || rng.className || 'range';
    clearTimeout(rangeTimers[key]);
    rangeTimers[key] = setTimeout(function () {
      gtag('event', 'workbench_interact', {
        control_type: rng.matches('.blend-opacity-slider') ? 'live_blend_slider' : 'range_slider',
        control_id: key.slice(0, 40),
        page_path: location.pathname
      });
    }, 250);
  });

  var milestones = { 50: false, 75: false };
  function checkScroll() {
    var doc = document.documentElement;
    var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    var pct = Math.round((window.scrollY / maxScroll) * 100);
    [50, 75].forEach(function (m) {
      if (!milestones[m] && pct >= m) {
        milestones[m] = true;
        gtag('event', 'scroll_milestone', { percent: m, page_path: location.pathname });
      }
    });
  }
  window.addEventListener('scroll', checkScroll, { passive: true });
})();
