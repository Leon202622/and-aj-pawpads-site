const mats = AJ_PRODUCTS.filter(p => p.category === 'mat');
function catalog(includeMats) {
  return Object.entries(AJ_CATEGORIES).map(([key, category]) => {
    if (!includeMats && key === 'mat') return '';
    const cards = AJ_PRODUCTS.filter(p => p.category === key).map(p =>
      `<a href="${p.url}"><img loading="lazy" src="../../${p.img}" alt="">${p.color || p.name}<small>Creema ↗</small></a>`).join('');
    return `<article id="cat-${key}"><h3>${category.ja}</h3><div class="grid">${cards}</div></article>`;
  }).join('');
}
if (typeof document === 'undefined') {
  module.exports = catalog;
} else {
  document.querySelector('#items').innerHTML = catalog(false);
  const panel = document.querySelector('#mat');
  const tones = {パープル:'#b6a2cf',ミルキーピンク:'#edbfb9',ホワイト:'#fffefa',ルージュピンク:'#c96173'};
  const buttons = mats.map(p => {
    const button = document.createElement('button');
    button.style.setProperty('--tone', tones[p.color]);
    button.ariaLabel = p.color;
    button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
      panel.style.setProperty('--tone', tones[p.color]);
      const photo = panel.querySelector('img');
      if (photo.src.endsWith(p.img) === false && !matchMedia('(prefers-reduced-motion: reduce)').matches && photo.animate) {
        photo.animate([{opacity:.55,transform:'scale(.976)'},{opacity:1,transform:'scale(1)'}],{duration:440,easing:'ease-out'});
      }
      photo.src = '../../' + p.img;
      photo.alt = 'パールフリル カフェマット ' + p.color;
      panel.querySelector('output').textContent = p.color;
      panel.querySelector('a').href = p.url;
    };
    panel.querySelector('#colors').append(button);
    return button;
  });
  buttons[0].click();
  document.querySelector('#colors').hidden = false;
  document.querySelector('#jump').innerHTML = [...document.querySelectorAll('article')].map(el =>
    `<a href="#${el.id}">${el.querySelector('h3').textContent}</a>`).join('');
}

if (typeof document !== 'undefined' && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('seen');
      reveal.unobserve(entry.target);
    }
  }, {threshold:.08});
  document.querySelectorAll('.detail, #mat img, .grid a, #instagram em').forEach(el => reveal.observe(el));
}
