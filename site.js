'use strict';

// The public demo is independent from the build shown in the gallery.
const CONFIG = {
  downloads: {
    win: {
      ko: 'https://drive.google.com/file/d/1Qw72RGt2gxG4fmfI6TdMe5U1BnAzlJgL/view?usp=drive_link',
      en: 'https://drive.google.com/file/d/1mvjt88Ix3ZJmZO9H3ddr_AzlX0kVAXqM/view?usp=drive_link'
    },
    mac: {
      ko: 'https://drive.google.com/file/d/1_ar0E_-bROEUL5wDoP1vf5JIfmsIQfoH/view?usp=drive_link',
      en: 'https://drive.google.com/file/d/13bdH2LWuRiDT3eepyheMNnqEuGHD7se7/view?usp=drive_link'
    }
  },
  trailers: {
    ko: 'https://youtu.be/GwQO9y3iRtM?si=JNkV48Lt3LqO5SFJ',
    en: 'https://youtu.be/0DkajkPeJTs?si=0vw9PeWblAMX9t8W'
  }
};

// New owner, neutral tenant support. Values from CapitalBook.Sign / CollectRent.
const leases = {
  raise: {
    first: 12000000, second: 5000000, votes: -3,
    ko: '제과점이 짐을 뺐다. 첫 달 수입은 늘었지만, 빈 가게 앞을 지날 때마다 인사하는 사람이 줄었다.',
    en: 'The baker moves out. You pocket more up front, but fewer people wave when you pass the empty shop.'
  },
  standard: {
    first: 9000000, second: 9000000, votes: 0,
    ko: '계약은 그대로. 제과점 문도, 장부도, 동네 표심도 어제와 같다.',
    en: 'The lease stays as it was. The bakery opens on time, the rent arrives and nobody changes their vote.'
  },
  relief: {
    first: 7500000, second: 7500000, votes: 1,
    ko: '첫 정산을 마치고 제과점에 불이 켜졌다. 다음 투표에서 제과점 주인이 덕배 편에 선다.',
    en: 'After the first payment the bakery lights up. The baker is in Earl’s corner for the next vote.'
  }
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const root = document.documentElement;
const text = (ko, en) => root.lang === 'ko' ? ko : en;
const pad = n => String(n).padStart(2, '0');
const wrap = (index, total) => ((index % total) + total) % total;
const viewer = $('#viewer');
const trailer = $('#trailer');
const menu = $('#menu');
const rail = $('.rail');
const scenes = $$('.scene', rail);
const buttons = $$('.shot', rail);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let selected = 0;
let plan = 'raise';
let copyTimeout;

function showPlan(key) {
  plan = key;
  const item = leases[key];
  const won = n => text((n / 10000).toLocaleString('ko-KR') + '만 원', '₩' + n.toLocaleString('en-US'));
  const difference = (item.votes > 0 ? '+' : '') + item.votes;
  for (const button of $$('[data-plan]')) {
    button.setAttribute('aria-pressed', String(button.dataset.plan === plan));
  }
  $('#month1').textContent = won(item.first);
  $('#month2').textContent = won(item.second);
  $('#total').textContent = won(item.first + item.second);
  $('#votes').textContent = difference + text('표', Math.abs(item.votes) === 1 ? ' vote' : ' votes');
  $('#votes').classList.toggle('positive', item.votes > 0);
  $('#consequence').textContent = item[root.lang];
}
for (const button of $$('[data-plan]')) button.onclick = () => showPlan(button.dataset.plan);

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = e => {
  const opening = menu.getAttribute('aria-expanded') !== 'true';
  setMenu(opening);
  if (opening && e.detail === 0) $('#navigation a').focus();
};
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.bar')) setMenu(false);
});
matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));

function syncHash() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('details')) target.open = true;
  if (target === trailer && !trailer.open) openFilm();
}
window.addEventListener('hashchange', syncHash);
$('footer a[href="#legal"]').addEventListener('click', () => { $('#legal').open = true; });

function count(node, index, length) {
  const total = document.createElement('span');
  total.textContent = '/ ' + pad(length);
  node.replaceChildren(pad(index + 1), total);
}
function railInfo() {
  const step = scenes[1].offsetLeft - scenes[0].offsetLeft;
  const limit = Math.max(0, scenes.length - Number(getComputedStyle(rail).getPropertyValue('--cols')));
  const index = Math.max(0, Math.min(limit, Math.round(rail.scrollLeft / step)));
  return { step, limit, index };
}
function markRail() {
  const { index, limit } = railInfo();
  const indicator = $('.showcase .count');
  if (indicator.dataset.value !== index + '/' + limit) {
    count(indicator, index, scenes.length);
    if (limit + 1 < scenes.length) {
      indicator.firstChild.textContent = pad(index + 1) + '–' + pad(index + scenes.length - limit);
    }
    indicator.dataset.value = index + '/' + limit;
  }
}
function moveRail(offset) {
  const { step, limit, index } = railInfo();
  const next = wrap(index + offset, limit + 1);
  rail.scrollTo({ left: step * next, behavior: motion.matches || Math.abs(next - index) > 1 ? 'instant' : 'smooth' });
}
rail.addEventListener('scroll', markRail, { passive:true });
new ResizeObserver(markRail).observe(rail);
for (const button of $$('.showcase [data-step]')) button.onclick = () => moveRail(Number(button.dataset.step));

function showScene(index) {
  selected = wrap(index, scenes.length);
  const scene = scenes[selected];
  const photo = $('img', scene);
  const full = $('#full');
  full.src = photo.src;
  full.alt = photo.alt;
  full.classList.toggle('pixel', photo.src.endsWith('arcade.png'));
  $('#scene-name').textContent = $('h3 [lang="' + root.lang + '"]', scene).textContent;
  count($('.count', viewer), selected, scenes.length);
  if (!viewer.open) viewer.showModal();
}
buttons.forEach((button, i) => { button.onclick = () => showScene(i); });
for (const button of $$('[data-step]', viewer)) button.onclick = () => showScene(selected + Number(button.dataset.step));
let touch;
viewer.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive:true });
viewer.addEventListener('touchend', e => {
  if (!touch || e.touches.length) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.4)) showScene(selected + (dx < 0 ? 1 : -1));
  touch = null;
}, { passive:true });
document.addEventListener('keydown', e => {
  if (viewer.open && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    e.preventDefault();
    showScene(selected + (e.key === 'ArrowLeft' ? -1 : 1));
  } else if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// YouTube is only contacted when a visitor opens the trailer.
function openFilm() {
  if (trailer.open) return;
  const frame = document.createElement('iframe');
  frame.title = text('TOP GOAL 트레일러', 'TOP GOAL trailer');
  frame.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  const videoId = new URL(CONFIG.trailers[root.lang]).pathname.slice(1);
  frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId);
  $('.frame', trailer).replaceChildren(frame);
  trailer.showModal();
}
$('[data-film]').onclick = e => {
  if (!trailer.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  openFilm();
};
trailer.addEventListener('close', () => {
  $('.frame', trailer).replaceChildren();
  if (location.hash === '#trailer') {
    try { history.replaceState(null, '', location.href.split('#')[0]); } catch {}
  }
});
for (const dialog of $$('dialog')) {
  $('[data-close]', dialog).onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
}

const email = $('#mail-btn').textContent;
$('#copy-btn').onclick = async () => {
  clearTimeout(copyTimeout);
  try {
    await navigator.clipboard.writeText(email);
    $('#copied').textContent = text('주소를 복사했어요.', 'Address copied.');
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('#mail-btn'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copied').textContent = text('선택한 주소를 복사해 주세요.', 'Copy the selected address.');
  }
  copyTimeout = setTimeout(() => { $('#copied').textContent = ''; }, 3500);
};

function setLanguage(lang, save = false) {
  // Keep the section the visitor is reading in place when line lengths change.
  const anchor = save && ($('.download').contains(document.activeElement)
    ? $('#install')
    : $$('main > section').find(section => section.getBoundingClientRect().bottom > $('.mast').offsetHeight));
  const offset = anchor ? anchor.getBoundingClientRect().top : 0;
  root.lang = lang;
  document.title = text('TOP GOAL — 얌전히 살기에는 너무 늙었다.', 'TOP GOAL — Too Old to Behave.');
  $('meta[name="description"]').content = text(
    '일흔일곱 이덕배의 오픈월드 블랙 코미디. 톱골공원 장기판에서 새벽의 휠체어 경주와 국회까지. Windows와 Mac용 무료 데모를 만나보세요.',
    'A 77-year-old with a pension and political ambitions. Explore Bell Street in a single-player open-world black comedy. Free demo for Windows and Mac.'
  );
  for (const b of $$('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  $('[data-film]').href = $('.outside', trailer).href = CONFIG.trailers[lang];
  for (const link of $$('[data-os]')) link.href = CONFIG.downloads[link.dataset.os][lang];
  for (const photo of $$('.scene img')) {
    photo.alt = photo.dataset[lang];
    if (photo.dataset.localized) photo.src = './assets/shots/' + photo.dataset.localized + '_' + lang + '.jpg';
  }
  rail.ariaLabel = text('게임 스크린샷', 'Gameplay screenshots');
  $('.options').ariaLabel = text('서문 빌딩 임대 조건', 'West Building lease options');
  $('#mail-btn').href = 'mailto:' + email + '?subject=' + encodeURIComponent(text('[TOP GOAL] 문의', '[TOP GOAL] Feedback'));
  $('#copied').textContent = '';
  showPlan(plan);
  markRail();
  if (save) {
    try { localStorage.setItem('lang', lang); } catch {}
    if (/^https?:$/.test(location.protocol) || location.search) {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      try { history.replaceState(null, '', url); } catch {}
    }
    if (anchor) window.scrollBy({top:anchor.getBoundingClientRect().top - offset,behavior:'instant'});
  }
}
for (const button of $$('[data-lang]')) button.onclick = () => setLanguage(button.dataset.lang, true);
$('#swap').onclick = () => setLanguage(root.lang === 'ko' ? 'en' : 'ko', true);
setLanguage(root.lang);
syncHash();

