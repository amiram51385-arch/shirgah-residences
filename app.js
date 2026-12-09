(() => {
  const numerals = {5:'۵',7:'۷',9:'۹'};
  const tabs = [...document.querySelectorAll('[data-height]')];
  const panel = document.querySelector('#building-views');
  const dialog = document.querySelector('.lightbox');
  const fullImage = document.querySelector('#lightbox-image');
  let returnFocus;
  function chooseHeight(height, focus = false) {
    tabs.forEach(tab => {const active = tab.dataset.height === String(height); tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; if (active && focus) tab.focus();});
    panel.setAttribute('aria-labelledby', `tab-${height}`);
    document.querySelector('#selection-note').textContent = `ساختمان ${numerals[height]} طبقه`;
    for (const [view, label] of [['human','دید انسان'],['bird','دید پرنده']]) {
      const path = `assets/images/0${height}-${view}.webp`;
      const image = document.querySelector(`#${view}-image`);
      image.src = path; image.alt = `ساختمان ${numerals[height]} طبقه، ${label}`;
      image.width = height === 5 ? 1632 : 1484; image.height = height === 5 ? 964 : 1060;
      const button = document.querySelector(`#${view}-button`);
      button.dataset.full = path; button.dataset.caption = `ساختمان ${numerals[height]} طبقه · ${label}`;
    }
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => chooseHeight(Number(tab.dataset.height)));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowLeft') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowRight') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) {event.preventDefault(); chooseHeight(Number(tabs[next].dataset.height), true);}
    });
  });
  document.querySelectorAll('[data-full]').forEach(button => button.addEventListener('click', () => {
    returnFocus = button;
    fullImage.src = button.dataset.full; fullImage.alt = button.dataset.caption;
    document.querySelector('#lightbox-caption').textContent = button.dataset.caption;
    const download = document.querySelector('#download-image'); download.href = button.dataset.full; download.download = button.dataset.full.split('/').pop();
    dialog.showModal(); document.body.classList.add('modal-open');
  }));
  document.querySelector('.close-lightbox').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {document.body.classList.remove('modal-open'); returnFocus?.focus();});
})();
