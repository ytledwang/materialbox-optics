/* MaterialBox — Lazy-Loaded Post-Download Onboarding & Upgrade Modal */
(function () {
  var NEWSLETTER_ENDPOINT = '';

  var SAMPLE_CONFIG = {
    '2a-kinetic09-hero-4x5': {
      title: '2A Kinetic 09 Free PSD is downloading',
      subtitle: 'Hero 4:5 · 4000×5000px · 4 physical colorways (149 MB ZIP)',
      steps: [
        'Unzip the archive and open the Hero 4:5 .psd file in Photoshop CC 2022–2026+.',
        'Double-click the top shared label Smart Object, place your artwork, press Save, and close the tab.',
        'Toggle the 4 physical colorway groups (Cobalt, Obsidian, Cloud Dancer, Raw Aluminum) and export.'
      ],
      kicker: 'UPGRADE · FULL 6-ANGLE KIT',
      ctaTitle: 'Unlock 6-Angle Kit ($19 Early Access · Regular $49)',
      ctaDesc: 'One shared Smart Object updates all 6 hero, duo, macro, and top-down angles with baked condensation and stainless tray caustics.',
      ctaUrl: 'https://materialbox.gumroad.com/l/2a-kinetic09-psd-mockup-kit?utm_source=site&utm_medium=post_download&utm_campaign=2a-kinetic09-hero-4x5',
      ctaBtn: 'Unlock 6-Angle Kit — $19 →'
    },
    'cmf-free-2-materials': {
      title: 'CMF Free 2-Material Sample is downloading',
      subtitle: 'Blender 4.2+ Asset Browser · Brushed Satin Metal + Roman Travertine (4.5 MB ZIP)',
      steps: [
        'Unzip and keep the full folder intact (textures and blender_assets.cats.txt stay together).',
        'In Blender 4.2+, open Edit → Preferences → File Paths → Asset Libraries and add the unzipped folder.',
        'Switch Color Management to AgX (Medium High Contrast), drag onto your mesh, and tune the 8 exposed shader knobs.'
      ],
      kicker: 'UPGRADE · ALL 84 CALIBRATED SHADERS',
      ctaTitle: 'Get 84-Material Bundle ($7.79 with FOUNDER40 · 40% off $12.99)',
      ctaDesc: 'Stone, terrazzo, marble, concrete, wood, woven fabrics, leather, anodized metals, and grip polymers pre-calibrated for metric scale and AgX.',
      ctaUrl: 'https://materialbox.gumroad.com/l/cmf-series-01-complete-bundle/FOUNDER40?utm_source=site&utm_medium=post_download&utm_campaign=cmf-free-2-materials',
      ctaBtn: 'Get 84-Material Bundle — $7.79 (40% Off) →'
    },
    'optical-free-sampler': {
      title: 'Optical Studio Free Sampler is downloading',
      subtitle: '4× 5K Stills (5120×2880) + 1× 4K 6s Seamless Loop (26 MB ZIP)',
      steps: [
        'Unzip and place your chosen 5K still or 4K loop above your hero, UI card, or product render.',
        'Set Water Caustics & Prism leaks to SCREEN (or Linear Dodge); set Window Shadows to MULTIPLY.',
        'Lower layer opacity to 35%–70% and mask away headline text for instant physical depth with zero render wait.'
      ],
      kicker: 'UPGRADE · 92× 5K + 28× 4K ASSETS',
      ctaTitle: 'Get Complete Optical Bundle ($39 · Save $18)',
      ctaDesc: 'Includes Reeded Optics, Obsidian Silk, and Cinema Optics Overlays — 120 raytraced plates and seamless 4K loops ready for web, motion, and print.',
      ctaUrl: 'https://materialbox.gumroad.com/l/optical-studio-complete-bundle?utm_source=site&utm_medium=post_download&utm_campaign=optical-free-sampler',
      ctaBtn: 'Get Complete Bundle — $39 →'
    }
  };

  var modalEl = null;
  var lastFocused = null;
  var activeSampleId = '';

  function sendEvent(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
  }

  function closeModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.classList.remove('mb-modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      try { lastFocused.focus(); } catch (e) {}
    }
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.id = 'mbPostDownloadModal';
    modalEl.className = 'mb-pd-backdrop';
    modalEl.hidden = true;
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-labelledby', 'mbPdTitle');
    modalEl.innerHTML = [
      '<div class="mb-pd-dialog" role="document">',
      '  <button type="button" class="mb-pd-close" data-pd-close aria-label="Close download guide">&times;</button>',
      '  <span class="mono mb-pd-kicker" id="mbPdStatus">DOWNLOAD STARTED</span>',
      '  <h2 class="mb-pd-title" id="mbPdTitle"></h2>',
      '  <p class="mb-pd-sub" id="mbPdSub"></p>',
      '  <p class="mb-pd-fallback">Didn\'t start? <a id="mbPdFallback" href="#" download>Click here to retry download</a></p>',
      '  <div class="mb-pd-steps-box">',
      '    <div class="mono mb-pd-section-label">3-Step Quick Start</div>',
      '    <ol class="mb-pd-steps" id="mbPdSteps"></ol>',
      '  </div>',
      '  <div class="mb-pd-upgrade">',
      '    <span class="mono mb-pd-up-kicker" id="mbPdUpKicker"></span>',
      '    <h3 class="mb-pd-up-title" id="mbPdUpTitle"></h3>',
      '    <p class="mb-pd-up-desc" id="mbPdUpDesc"></p>',
      '    <a class="mb-pd-up-btn" id="mbPdUpBtn" href="#" target="_blank" rel="noopener"></a>',
      '  </div>',
      '  <div class="mb-pd-footer">',
      '    <a class="mb-pd-follow" href="https://materialbox.gumroad.com?utm_source=site&utm_medium=post_download&utm_campaign=follow_gumroad" target="_blank" rel="noopener">Follow MaterialBox on Gumroad for new free packs ↗</a>',
      '    <button type="button" class="mb-pd-dismiss" data-pd-close>Continue browsing</button>',
      '  </div>',
      '</div>'
    ].join('');

    if (NEWSLETTER_ENDPOINT) {
      var slot = modalEl.querySelector('.mb-pd-footer');
      if (slot) {
        slot.setAttribute('data-newsletter-endpoint', NEWSLETTER_ENDPOINT);
      }
    }

    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', function (ev) {
      if (ev.target === modalEl || (ev.target.closest && ev.target.closest('[data-pd-close]'))) {
        closeModal();
        return;
      }
      var up = ev.target.closest && ev.target.closest('#mbPdUpBtn');
      if (up) {
        sendEvent('post_download_upgrade_click', {
          sample_id: activeSampleId,
          link_url: up.href,
          page_path: location.pathname
        });
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && modalEl && !modalEl.hidden) {
        closeModal();
      }
    });

    return modalEl;
  }

  window.__mbOpenPostDownloadModal = function (sampleId, downloadUrl) {
    var cfg = SAMPLE_CONFIG[sampleId] || SAMPLE_CONFIG['optical-free-sampler'];
    var el = ensureModal();
    activeSampleId = SAMPLE_CONFIG[sampleId] ? sampleId : 'optical-free-sampler';
    lastFocused = document.activeElement;

    el.querySelector('#mbPdTitle').textContent = cfg.title;
    el.querySelector('#mbPdSub').textContent = cfg.subtitle;
    var fb = el.querySelector('#mbPdFallback');
    fb.href = downloadUrl || '#';

    var stepsEl = el.querySelector('#mbPdSteps');
    stepsEl.innerHTML = '';
    cfg.steps.forEach(function (step) {
      var li = document.createElement('li');
      li.textContent = step;
      stepsEl.appendChild(li);
    });

    el.querySelector('#mbPdUpKicker').textContent = cfg.kicker;
    el.querySelector('#mbPdUpTitle').textContent = cfg.ctaTitle;
    el.querySelector('#mbPdUpDesc').textContent = cfg.ctaDesc;
    var btn = el.querySelector('#mbPdUpBtn');
    btn.href = cfg.ctaUrl;
    btn.textContent = cfg.ctaBtn;

    el.hidden = false;
    document.body.classList.add('mb-modal-open');
    sendEvent('post_download_modal_view', {
      sample_id: activeSampleId,
      page_path: location.pathname
    });

    var closeBtn = el.querySelector('[data-pd-close]');
    if (closeBtn) {
      try { closeBtn.focus(); } catch (e) {}
    }
  };
})();
