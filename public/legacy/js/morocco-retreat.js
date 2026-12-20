(function () {
  function closeAccordionItem(item) {
    if (!item) return;
    var panel = item.querySelector('.mor-accordion__panel');
    var trigger = item.querySelector('.mor-accordion__trigger');
    item.classList.remove('is-open');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (panel) panel.setAttribute('aria-hidden', 'true');
  }

  function openAccordionItem(item) {
    if (!item) return;
    var panel = item.querySelector('.mor-accordion__panel');
    var trigger = item.querySelector('.mor-accordion__trigger');
    item.classList.add('is-open');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    if (panel) panel.setAttribute('aria-hidden', 'false');
  }

  function initProgramAccordion() {
    var root = document.querySelector('[data-mor-program-accordion]');
    if (!root) return;
    var items = root.querySelectorAll('.mor-accordion-item');
    items.forEach(function (item) {
      var trigger = item.querySelector('.mor-accordion__trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var wasOpen = item.classList.contains('is-open');
        items.forEach(closeAccordionItem);
        if (!wasOpen) openAccordionItem(item);
      });
    });
  }

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    initProgramAccordion();
  });
})();