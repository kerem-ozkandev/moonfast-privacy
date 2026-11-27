// Toggles EN/TR articles; elements with data-en / data-tr get their text swapped.
function chooseLanguage(lang) {
  document.documentElement.lang = lang;
  document.getElementById('en').hidden = lang !== 'en';
  document.getElementById('tr').hidden = lang !== 'tr';
  document.getElementById('en-btn').setAttribute('aria-pressed', String(lang === 'en'));
  document.getElementById('tr-btn').setAttribute('aria-pressed', String(lang === 'tr'));
  document.querySelectorAll('[data-en]').forEach(function (el) { el.textContent = el.dataset[lang]; });
  if (document.body.dataset.titleEn) document.title = lang === 'en' ? document.body.dataset.titleEn : document.body.dataset.titleTr;
}
chooseLanguage(new URLSearchParams(location.search).get('lang') === 'tr' || (!location.search && navigator.language.startsWith('tr')) ? 'tr' : 'en');
