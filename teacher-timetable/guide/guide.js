const dlg = document.querySelector('dialog');
const large = dlg.querySelector('img');
const closeButton = dlg.querySelector('button');
for (const shot of document.querySelectorAll('.shot')) {
  shot.addEventListener('click', () => {
    const img = shot.querySelector('img');
    if (!dlg.showModal) { window.location.assign(img.src); return; }
    large.src = img.src;
    large.alt = img.alt;
    document.querySelector('#screen-title').textContent = img.alt;
    dlg.showModal();
    dlg.scrollTop = 0;
  });
}
dlg.addEventListener('click', e => {
  if (e.target === dlg || e.target === closeButton) dlg.close();
});
const sections = [...document.querySelectorAll('.page')];
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('a')];
let selected = null;
function update() {
  const top = window.innerHeight * 0.38;
  const active = sections.reduce((found, page) =>
    page.getBoundingClientRect().top < top ? page.id : found, 'start');
  if (selected === active) return;
  selected = active;
  for (const a of links) {
    const current = a.hash === '#' + active;
    a.classList.toggle('active', current);
    if (current) {
      a.setAttribute('aria-current', 'location');
      nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.clientWidth)/2;
    } else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
update();

const copy = document.getElementById('copy');
const fallback = document.querySelector('.manual-copy');
const address = document.querySelector('link[rel=canonical]').href;
let restore;
copy.hidden = false;
copy.addEventListener('click', async () => {
  clearTimeout(restore);
  const caption = copy.querySelector('span');
  try {
    await navigator.clipboard.writeText(address);
    fallback.hidden = true;
    caption.textContent = '복사 완료';
    restore = setTimeout(() => { caption.textContent = '링크 복사'; }, 2300);
  } catch {
    caption.textContent = '링크 복사';
    fallback.hidden = false;
    const field = document.getElementById('page-url');
    field.value = address;
    field.focus();
    field.select();
  }
});
