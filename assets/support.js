(() => {
  'use strict';

  const origin = 'https://board.129-225-142-139.sslip.io';
  const locales = { en: 'en', ko: 'ko', ja: 'ja', 'zh-Hans': 'zh', 'zh-Hant': 'zh-TW', fr: 'fr', de: 'de', es: 'es' };
  const modal = document.querySelector('#fleo-dialog');
  const frame = modal.querySelector('iframe');
  const language = modal.querySelector('select');
  const close = modal.querySelector('button');
  const outside = modal.querySelector('a');
  const title = modal.querySelector('strong');
  const triggers = [...document.querySelectorAll('[data-board]')];
  const trigger = () => triggers.find(link => link.closest('[data-l]').dataset.l === LG.lang);
  const boardLang = () => locales[LG.lang] || 'en';

  function syncLanguage() {
    const link = trigger();
    language.value = LG.lang;
    language.setAttribute('aria-label', link.dataset.language);
    title.textContent = link.dataset.title;
    modal.querySelector('#fleo-hint').textContent = link.dataset.hint;
    close.setAttribute('aria-label', link.dataset.close);
    outside.textContent = link.dataset.external + ' ↗';
    outside.href = link.href;
    if (frame.hasAttribute('src') && frame.contentWindow) {
      frame.contentWindow.postMessage({type: 'fleo-board-lang', lang: boardLang()}, origin);
    }
  }

  function openBoard() {
    if (modal.open || !modal.showModal) return;
    modal.showModal();
    // Retain any unsent draft when the dialog is reopened.
    if (!frame.hasAttribute('src')) frame.src = trigger().href;
    close.focus();
  }

  function openRequestedBoard() {
    if (location.hash === '#board') openBoard();
  }

  for (const link of triggers) {
    link.addEventListener('click', event => {
      if (!modal.showModal || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      openBoard();
    });
  }
  close.addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    if (location.hash === '#board') {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    trigger().focus({preventScroll: true});
  });
  language.addEventListener('change', () => LG.setLang(language.value));
  document.addEventListener('lg:lang', syncLanguage);
  frame.addEventListener('load', syncLanguage);
  window.addEventListener('message', event => {
    if (event.origin !== origin || event.source !== frame.contentWindow ||
        event.data?.type !== 'fleo-board-lang') return;
    const code = Object.keys(locales).find(key => locales[key] === event.data.lang);
    if (code && code !== LG.lang) LG.setLang(code);
  });
  syncLanguage();
  window.addEventListener('hashchange', openRequestedBoard);
  openRequestedBoard();
})();
