// Language navigation works without JavaScript; keep the current section when enabled.
(() => {
  function updateLanguageLinks() {
    const id = window.location.hash.slice(1);
    const section = document.getElementById(id);
    const hash = section?.classList.contains('section') ? `#${id}` : '#home';
    document.querySelectorAll('.language-switch [data-language]').forEach(link => {
      link.href = (link.dataset.language === 'fr' ? 'fr.html' : './') + hash;
    });
  }
  // Existing page navigation uses pushState, which does not emit hashchange.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) queueMicrotask(updateLanguageLinks);
  });
  window.addEventListener('hashchange', updateLanguageLinks);
  window.addEventListener('popstate', updateLanguageLinks);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateLanguageLinks);
  } else {
    updateLanguageLinks();
  }
})();
