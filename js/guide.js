function wrapStepText(selector) {

  document.querySelectorAll(selector).forEach((li) => {

    if (li.classList.contains('guide-steps-divider') || li.querySelector(':scope > .step-text')) {

      return;

    }



    const wrap = document.createElement('span');

    wrap.className = 'step-text';



    while (li.firstChild) {

      wrap.appendChild(li.firstChild);

    }



    li.appendChild(wrap);

  });

}



wrapStepText('.guide-steps li');

wrapStepText('.bios-steps li');



document.querySelectorAll('.nav-item[data-section]').forEach((btn) => {

  btn.addEventListener('click', () => {

    const id = btn.dataset.section;

    document.querySelectorAll('.nav-item').forEach((b) => b.classList.remove('active'));

    document.querySelectorAll('.guide-section').forEach((s) => s.classList.remove('active'));

    btn.classList.add('active');

    document.getElementById(id)?.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });

  });

});



document.querySelectorAll('[data-goto]').forEach((el) => {

  el.addEventListener('click', (e) => {

    e.preventDefault();

    const id = el.dataset.goto;

    document.querySelector(`.nav-item[data-section="${id}"]`)?.click();

  });

});



document.querySelectorAll('.guide-tabs-wrap').forEach((wrap) => {

  const tabs = wrap.querySelectorAll('.guide-tab');

  const panels = wrap.querySelectorAll('.guide-tab-panel');



  const setActivePanel = (id) => {

    tabs.forEach((t) => t.classList.toggle('active', t.dataset.tab === id));

    panels.forEach((p) => {

      const isActive = p.dataset.tabPanel === id;

      p.classList.toggle('active', isActive);

      p.toggleAttribute('hidden', !isActive);

    });

  };



  panels.forEach((p) => {

    p.toggleAttribute('hidden', !p.classList.contains('active'));

  });



  tabs.forEach((tab) => {

    tab.addEventListener('click', () => setActivePanel(tab.dataset.tab));

  });

});



document.querySelectorAll('.guide-accordion').forEach((accordion) => {

  accordion.querySelectorAll('.guide-accordion__trigger').forEach((trigger) => {

    trigger.addEventListener('click', () => {

      const item = trigger.closest('.guide-accordion__item');

      if (!item) return;

      const willOpen = !item.classList.contains('is-open');

      item.classList.toggle('is-open', willOpen);

      trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');

    });

  });

});


