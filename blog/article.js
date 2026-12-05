(() => {
  'use strict';

  const contents = document.querySelector('.blog-post .toc-box');
  if (contents) {
    const desktop = matchMedia('(min-width: 981px)');
    const items = Array.from(contents.querySelectorAll('.toc > ul > li'));
    const sections = items.map(item => {
      const link = item.querySelector(':scope > a');
      return { item, link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) };
    }).filter(section => section.heading);

    function setContentsMode() {
      contents.open = desktop.matches;
    }

    let scheduled = false;
    function updateContents() {
      scheduled = false;
      if (!sections.length) return;
      let active = sections[0];
      const header = document.querySelector('.header');
      const threshold = (header ? header.offsetHeight : 0) + 35;
      for (const section of sections) {
        if (section.heading.getBoundingClientRect().top <= threshold) active = section;
      }
      for (const section of sections) {
        section.item.classList.toggle('is-current', section === active);
        if (section === active) section.link.setAttribute('aria-current', 'location');
        else section.link.removeAttribute('aria-current');
      }
    }

    function scheduleContents() {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(updateContents);
    }

    contents.dataset.enhanced = '';
    setContentsMode();
    updateContents();
    desktop.addEventListener('change', setContentsMode);
    window.addEventListener('scroll', scheduleContents, { passive: true });
    window.addEventListener('resize', scheduleContents);
    contents.addEventListener('click', event => {
      if (!desktop.matches && event.target.closest('a[href^="#"]')) contents.open = false;
    });
  }

  const evidence = document.querySelector('.rf-evidence-controls');
  if (evidence) {
    const figure = evidence.closest('figure');
    const select = evidence.querySelector('select');
    const insight = evidence.querySelector('.rf-evidence-insight');
    const rows = Array.from(figure.querySelectorAll('[data-claim]'));
    const feedback = {
      performance: 'If the matched baseline shows a gain, report the improvement in the tested setting. The gain alone leaves the mechanism open.',
      mechanism: 'If the only result is a performance gain, describe the gain and present the mechanism as a hypothesis. Add a targeted control to test the explanation.',
      transfer: 'If the evidence comes from one setting, state the finding for that setting. Test meaningfully different settings before claiming transfer.'
    };
    evidence.hidden = false;
    select.addEventListener('change', () => {
      for (const row of rows) row.classList.toggle('is-evidence-selected', select.value === row.dataset.claim);
      insight.textContent = feedback[select.value] || '';
    });
  }

  const copy = document.querySelector('.blog-copy-brief');
  if (copy && navigator.clipboard) {
    const feedback = document.getElementById('brief-copy-feedback');
    const fields = document.getElementById('project-brief-fields');
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const lines = Array.from(fields.children, (item, index) => (index + 1) + '. ' + item.textContent.trim());
      try {
        await navigator.clipboard.writeText(['Research project brief', '', ...lines].join(String.fromCharCode(10)));
        feedback.textContent = 'Project brief copied.';
      } catch {
        feedback.textContent = 'Copy failed. You can select and copy the worksheet text.';
      }
    });
  }
  for (const templateCopy of document.querySelectorAll('.blog-post [data-copy]')) {
    if (!navigator.clipboard) break;
    const template = document.getElementById(templateCopy.dataset.copy);
    const feedback = templateCopy.nextElementSibling;
    if (!template) continue;
    templateCopy.hidden = false;
    templateCopy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(template.textContent);
        if (feedback) feedback.textContent = 'Template copied to clipboard.';
      } catch {
        if (feedback) feedback.textContent = 'Select the template text to copy it.';
      }
    });
  }
})();
