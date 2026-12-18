export const $ = (s) => document.getElementById(s);
const paths = {
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  moon: 'M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z',
  cloud: 'M6 18a4 4 0 1 1 0-8 6 6 0 0 1 11.6-1A4.5 4.5 0 0 1 18 18Z',
  rain: 'M5 14a3.5 3.5 0 1 1 1-7 6 6 0 0 1 11.5 0 4 4 0 1 1 1 8M9 13l-2 5m6-4-3 7m7-8-2 6',
  snow: 'M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-.4L6.7 6M17.3 18 16 14.4l4-.4M4 14l4 .4L6.7 18M17.3 6 16 9.6l4 .4',
  sound: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
  mute: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6',
  shot: 'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  full: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  settings: 'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4v4h4V4zM14 10v4h4v-4zM6 16v4h4v-4z',
  home: 'M2 9l10-6 10 6-10 6zM3 13l9 5 9-5M4 17l8 5 8-5',
  tower: 'M7 21V7l5-5 5 5v14M5 21h14M6 7h12m-3.5 4.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M12 17v4',
  street: 'M3 10l3-6h12l3 6M3 10q3 5 6 0 3 5 6 0 3 5 6 0M5 12v8h14v-8M10 20v-5h4v5',
  sky: 'M12 3v18M3 12h18M18.8 12a6.8 6.8 0 1 1-13.6 0 6.8 6.8 0 1 1 13.6 0',
  engine:
    'M9 3h6l.5 3 2 1 2.5-1 2 5-2.6 1.5-.4 2.5 1.7 2-4 4-2.2-1.8h-4L8 21l-4-4 1.7-2-.4-2.5L2 11l2-5 2.5 1 2-1zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  play: 'M6 3.5 20 12 6 20.5z',
  stop: 'M6 6h12v12H6z',
  close: 'M5 5l14 14M5 19 19 5',
};
export const icon = (k) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + paths[k] + '"/></svg>';
let nt;
export function notice(s, ms = 2300) {
  clearTimeout(nt);
  $('notice').textContent = s;
  $('notice').hidden = false;
  nt = setTimeout(() => ($('notice').hidden = true), ms);
}
export const fmt = (h) => [Math.floor(h) % 24, Math.floor(h * 60) % 60].map((x) => ('0' + x).slice(-2)).join(':');
const values = [
  ['hour', '时间', 0, 23.99, 0.01, fmt],
  ['cycle', '昼夜速度', 0, 6, 0.1, (v) => (v === 0 ? '静止' : v.toFixed(1) + '×')],
  ['wind', '风力', 0, 2, 0.05],
  ['motor', '引擎转速', 0, 3, 0.05],
  ['speed', '动画速度', 0, 3, 0.1],
  ['light', '环境光', 0.3, 1.8, 0.05],
  ['volume', '音量', 0, 1, 0.01, (v) => Math.round(v * 100) + '%'],
];
let names = ['晴空', '多云', '雨雾', '飘雪'],
  icons = ['sun', 'cloud', 'rain', 'snow'];
export function panel(o, go) {
  function button(to, id, k, name, label = true) {
    let b = document.createElement('button');
    b.id = id;
    b.innerHTML = (k ? icon(k) : '') + (label ? name : '');
    b.title = name;
    b.setAttribute('aria-label', name);
    if (!label) b.className = 'round glass';
    $(to).appendChild(b);
    b.onclick = () => go(id);
    return b;
  }
  for (let [id, k, n] of [
    ['sound', 'mute', '环境音 M'],
    ['shot', 'shot', '保存画面 P'],
    ['full', 'full', '全屏'],
    ['gear', 'settings', '环境与控制'],
  ])
    button('actions', id, k, n, false);
  for (let [id, k, n] of [
    ['home', 'home', '全景'],
    ['tower', 'tower', '钟楼'],
    ['street', 'street', '街巷'],
    ['sky', 'sky', '俯瞰'],
    ['engine', 'engine', '引擎'],
    ['tour', 'play', '巡游'],
  ]) {
    if (id === 'tour') $('views').appendChild(document.createElement('i'));
    button('views', id, k, n);
  }
  names.forEach((s, i) => button('weather', 'w' + i, icons[i], s));
  ['流畅', '均衡', '电影'].forEach((s, i) => button('quality', 'q' + i, '', s));
  for (let [key, label, a, b, step, fn] of values) {
    let l = document.createElement('label');
    l.innerHTML =
      label +
      '<input aria-label="' +
      label +
      '" type="range" min="' +
      a +
      '" max="' +
      b +
      '" step="' +
      step +
      '" id="r' +
      key +
      '"><output id="o' +
      key +
      '"></output>';
    $('sliders').appendChild(l);
    $('r' + key).oninput = (e) => {
      o[key] = +e.target.value;
      go('range' + key);
    };
  }
  $('close').innerHTML = icon('close');
  for (let k of ['mail', 'close', 'time', 'back', 'explode', 'turbo', 'perf', 'clear', 'reset'])
    $(k).onclick = () => go(k);
  let last;
  return () => {
    let stamp = fmt(o.hour);
    $('hour').textContent = stamp;
    for (let [key, , , , , fn] of values) {
      let v = o[key];
      $('o' + key).textContent = fn ? fn(v) : +v.toFixed(2) + '×';
      if (document.activeElement !== $('r' + key) || key === 'hour') $('r' + key).value = v;
    }
    let st = [o.view, o.weather, o.quality, o.volume > 0, o.open, o.night > 0.5, o.split, o.stats].join();
    if (st === last) return;
    last = st;
    for (let b of document.querySelectorAll('#views button')) b.classList.toggle('active', b.id === o.view);
    $('tour').innerHTML = o.view === 'tour' ? icon('stop') + '结束' : icon('play') + '巡游';
    $('mail').textContent = o.view === 'mail' ? '结束邮航跟随' : '跟随纸飞机 · L';
    $('gear').classList.toggle('on', o.open);
    $('settings').hidden = !o.open;
    $('stats').hidden = !o.stats;
    $('perf').classList.toggle('on', o.stats);
    $('sound').innerHTML = icon(o.volume ? 'sound' : 'mute');
    $('explode').textContent = o.split ? '合拢引擎' : '分解引擎';
    $('weatherIcon').innerHTML = icon(o.weather === 0 && o.night > 0.5 ? 'moon' : icons[o.weather]);
    $('condition').textContent = names[o.weather] + ' · ' + (o.night > 0.5 ? '夜间' : '日间');
    for (let j = 0; j < 4; j++) $('w' + j).classList.toggle('on', j === o.weather);
    for (let j = 0; j < 3; j++) $('q' + j).classList.toggle('on', j === o.quality);
  };
}
