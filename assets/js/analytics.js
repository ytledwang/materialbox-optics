/* MaterialBox — GA4 (G-LNY30X65F6) + CTA / outbound click events */
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
gtag('js', new Date());
gtag('config', 'G-LNY30X65F6');
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('a') : null;
  if (!a) return;
  var href = a.href || '';
  var text = (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 100);
  if (a.classList && (a.classList.contains('btn') || a.classList.contains('card') || a.classList.contains('nav-cta'))) {
    gtag('event', 'cta_click', { link_url: href, link_text: text, page_path: location.pathname });
  }
  if (/gumroad\.com|pond5\.com/i.test(href)) {
    gtag('event', 'outbound_click', { link_url: href, link_text: text, page_path: location.pathname });
  }
  var sampleId = a.getAttribute('data-sample-download') || '';
  if (sampleId || /\/releases\/download\//i.test(href) || /\/l\/(2a-kinetic09-free-angle-psd|cmf-free-2-materials)/i.test(href)) {
    var isDirect = /\/releases\/download\//i.test(href);
    gtag('event', 'sample_download_click', {
      sample_id: sampleId || (/Optical_FreeSampler/i.test(href) ? 'optical-free-sampler' : (/CMF_2Balls|cmf-free-2-materials/i.test(href) ? 'cmf-free-2-materials' : '2a-kinetic09-hero-4x5')),
      placement: a.getAttribute('data-placement') || 'unknown',
      delivery_method: isDirect ? 'direct_download' : 'gumroad_checkout',
      file_name: isDirect ? (href.split('/').pop().split('?')[0] || '') : '',
      link_url: href,
      page_path: location.pathname
    });
  }
});
