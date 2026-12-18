import { T, PI, D, S, C, V, R, group, flush, consolidate, tasks, sites, clamp, mix } from './atelier.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildTown } from './town.js';
import { island } from './island.js';
import { engine } from './engine.js';
import { details } from './details.js';
import { particles, sky, fleet } from './sky.js';
import { film } from './film.js';
import { sound } from './sound.js';
import { $, panel, notice, fmt } from './panel.js';
function boot() {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(37, 1, 0.058, 245);
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  });
  const canvas = renderer.domElement;
  document.body.append(canvas);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.883;
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.101;
  controls.minDistance = 1.22;
  controls.maxDistance = 190;
  controls.maxPolarAngle = PI - 0.038;
  controls.minPolarAngle = 0.022;
  const post = film(renderer, scene, camera);
  const audio = sound(),
    light = sky(scene, renderer);
  const world = group(scene);
  island(world);
  buildTown(world);
  engine(world);
  const letter = details(world);
  let ships = fleet(world);
  flush(world);
  consolidate(world);
  particles(scene, world);
  let defaults = {
    hour: 16.47,
    cycle: 0.38,
    wind: 0.97,
    motor: 0.8,
    speed: 1,
    volume: 0,
    light: 1,
    quality: 1,
    weather: 0,
    view: 'home',
    stats: false,
    open: false,
    split: false,
  };
  const o = { ...defaults, explode: 0, t: 0, air: 0, eng: 0, cloud: 0, rain: 0, snow: 0 };
  const home = () => [
    V(12.1, 13.4, 39.98)
      .sub(V(0, 1.53, 0))
      .multiplyScalar(Math.max(1, 1.32 / camera.aspect))
      .add(V(0, 1.53, 0)),
    V(0, 1.53, 0),
  ];
  const shot = (x, y, z, tx, ty, tz) => [V(x, y, z), V(tx, ty, tz)];
  function preset(k) {
    if (k === 'sky') return shot(3, 38 * Math.max(1, 1.37 / camera.aspect), 5, 0, 0, 0);
    if (k === 'street') return shot(-2.13, 1.66, 7.83, -1.13, 1.58, 3.46);
    if (k === 'engine') return shot(0.42, -6.11, 17.89, 0, -4.86, 6.95);
    return home();
  }
  function resize() {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min([0.89, 1.36, 2][o.quality], devicePixelRatio * (o.quality === 2 ? 1.37 : 1)));
    renderer.setSize(innerWidth, innerHeight);
    renderer.shadowMap.enabled = o.quality > 0;
    if (o.view === 'home' && !flight) place(home());
  }
  let flight = null,
    tour = null,
    focus = null,
    previous = null;
  const current = () => [camera.position.clone(), controls.target.clone()];
  function place([eye, at]) {
    camera.position.copy(eye);
    controls.target.copy(at);
    camera.lookAt(at);
  }
  function depart(dest, duration = 1.54) {
    let [a, b] = current(),
      [c, d] = dest;
    let f = a.clone().sub(b),
      t = c.clone().sub(d),
      q = new T.Quaternion().setFromUnitVectors(f.clone().normalize(), t.clone().normalize());
    flight = { a, b, c, d, f, t, q, time: 0, duration };
  }
  function animateFlight(dt) {
    if (!flight) return;
    let h = flight;
    h.time += dt;
    let t = clamp(h.time / h.duration, 0, 1),
      v = t * t * (3 - 2 * t),
      at = h.b.clone().lerp(h.d, v);
    let q = new T.Quaternion().slerp(h.q, v),
      radius = mix(h.f.length(), h.t.length(), v);
    let dir = h.f.clone().normalize().applyQuaternion(q);
    if (h.f.angleTo(h.t) > 1.3) radius += Math.sin(v * PI) * 6;
    place([at.clone().addScaledVector(dir, radius), at]);
    if (t === 1) {
      place([h.c, h.d]);
      flight = null;
    }
  }
  function fadeInfo() {
    focus = null;
    $('info').hidden = true;
    $('target').hidden = true;
  }
  function stopTour() {
    if (tour) {
      o.hour = tour.saved;
      tour = null;
      canvas.style.opacity = '1';
      $('notice').hidden = true;
    }
    flight = null;
  }
  function landmark(s, save = true) {
    if (save && focus === null) previous = { coords: current(), view: o.view };
    stopTour();
    focus = s;
    let k = s.kind === 'engine' || s.kind === 'fan';
    o.view = k ? 'engine' : s === sites.find((x) => x.name === '星轨钟楼') ? 'tower' : 'focus';
    if (s.kind !== 'engine') o.split = false;
    $('name').textContent = s.name;
    $('desc').textContent = s.desc;
    $('index').textContent = 'AERIS   /   ' + String(sites.indexOf(s) + 1).padStart(2, '0');
    $('info').hidden = false;
    $('engineTools').hidden = !k;
    $('turbo').textContent = s.kind === 'fan' ? '观察引擎' : '观察涡轮';
    depart([
      s.point.clone().add(s.offset.clone().multiplyScalar(Math.max(1, 0.965 / camera.aspect))),
      s.point.clone(),
    ]);
    if (o.volume && s.name === '星轨钟楼') audio.bell();
  }
  const find = (k) => sites.find((s) => s.kind === k || s.name === k);
  function view(k, instant = false) {
    hover = null;
    if (k === 'tower' || k === 'engine') {
      landmark(find(k === 'tower' ? '星轨钟楼' : 'engine'));
      return;
    }
    stopTour();
    fadeInfo();
    o.split = false;
    previous = null;
    o.view = k;
    instant ? place(preset(k)) : depart(preset(k));
  }
  let tourLabels = ['云海初见', '晨钟初响', '越过落云桥', '西风航线', '机械之心', '万家灯火'];
  function tourFrame(dt) {
    tour.time += dt;
    const j = Math.floor(tour.time / 8),
      u = tour.time / 8 - j;
    if (j >= 6) {
      view('home');
      return;
    }
    if (tour.index !== j) {
      tour.index = j;
      notice('0' + (j + 1) + '  /  ' + tourLabels[j], 2940);
    }
    const v = u * u * (3 - 2 * u),
      overlay = Math.min(1, u * 10, (1 - u) * 10);
    canvas.style.opacity = String(0.05 + 0.95 * overlay);
    let [a, b] = [
      [shot(19, 3, 51, 0, 1, 0), shot(8, 12, 32, 0, 2, 0)],
      [shot(-8, 9, 11, 0, 7, -1.3), shot(5, 9, 8, 0, 7, -1.3)],
      [shot(-4, 4, 12, -2.1, 2.27, 3.72), shot(-2.91, 2.1, 5.77, -1.9, 3.21, 1.5)],
      [shot(0, 0, 0, 0, 0, 0), shot(0, 0, 0, 0, 0, 0)],
      [shot(-1.55, -6.89, 19, 0.28, -4.83, 6.88), shot(1.64, -5.23, 15.65, 0.2, -4.94, 6.88)],
      [shot(24, 12, 24, 0, 2, 0), shot(13, 13, 40, 0, 1.64, 0)],
    ][j];
    o.hour = [6.37, 7.1, 12.4, 16.81, 17.21, 19.71][j] + v * [0.83, 1.05, 2.86, 0.64, 0.38, 2.08][j];
    if (j === 3) {
      let dest = ships[0].position.clone(),
        out = V(dest.x, 0, dest.z).normalize();
      place([
        dest
          .clone()
          .addScaledVector(out, 10.37)
          .add(V(-out.z, 0.13, out.x).multiplyScalar(4 - v * 8))
          .add(V(0, 1.53, 0)),
        dest,
      ]);
    } else place([a[0].lerp(b[0], v), a[1].lerp(b[1], v)]);
  }
  let ui = panel(o, go);
  function go(k) {
    if (k === 'mail') {
      let start = o.view !== 'mail';
      stopTour();
      fadeInfo();
      o.open = false;
      o.split = false;
      if (start) {
        o.view = 'mail';
        notice('邮航跟随 · 拖动退出');
      } else view('home');
    } else if (k === 'close') o.open = false;
    else if (k === 'time' || k === 'gear') {
      o.open = !o.open;
      $('notice').hidden = true;
    } else if (k === 'shot') {
      post.draw(o, controls.target);
      canvas.toBlob((b) => {
        let uri = URL.createObjectURL(b),
          a = document.createElement('a');
        a.href = uri;
        a.download = 'Aeris-' + Date.now() + '.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(uri), 3000);
      });
      notice('已导出无界面画面');
    } else if (k === 'sound') {
      o.volume = o.volume ? 0 : 0.44;
      audio.set(o.volume);
      if (o.volume) audio.bell();
    } else if (k === 'rangevolume') audio.set(o.volume);
    else if (k === 'rangehour' && tour) {
      let v = o.hour;
      stopTour();
      o.hour = v;
      o.view = 'free';
    } else if (k === 'perf') o.stats = !o.stats;
    else if (k === 'clear') {
      $('ui').hidden = !$('ui').hidden;
      if (!$('ui').hidden) notice('H 可隐藏界面');
    } else if (k === 'full') {
      (document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
      ).catch(() => notice('请使用浏览器全屏快捷键 F11'));
    } else if (k === 'reset') {
      $('notice').hidden = true;
      stopTour();
      Object.assign(o, defaults, { eng: 0, t: 0, air: 0, explode: 0, cloud: 0, rain: 0, snow: 0 });
      audio.set(0);
      resize();
      view('home', true);
    } else if (k === 'back') {
      stopTour();
      fadeInfo();
      o.split = false;
      if (previous) {
        o.view = previous.view;
        depart(previous.coords);
        previous = null;
      } else view('home');
    } else if (k === 'explode') {
      if (focus?.kind !== 'engine') landmark(find('engine'));
      o.split = !o.split;
      depart(o.split ? shot(8.96, -6.53, 17.08, 0, -4.94, 7.5) : preset('engine'), 1.27);
    } else if (k === 'turbo') landmark(find(focus?.kind === 'fan' ? 'engine' : 'fan'), false);
    else if (/^w\d$/.test(k)) o.weather = +k[1];
    else if (/^q\d$/.test(k)) {
      o.quality = +k[1];
      resize();
    } else if (k === 'tour') {
      if (tour) view('home');
      else {
        if (o.speed === 0) o.speed = 1;
        fadeInfo();
        o.split = false;
        o.open = false;
        o.view = 'tour';
        tour = { time: 0, index: -1, saved: o.hour };
        flight = null;
      }
    } else if (['tower', 'engine', 'sky', 'street', 'home'].includes(k)) {
      view(k);
      if (innerWidth < 900) o.open = false;
    }
    ui();
  }
  const pointer = new T.Vector2(),
    ray = new T.Raycaster();
  function hit(e) {
    pointer.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
    ray.setFromCamera(pointer, camera);
    let d = Infinity,
      found = null;
    for (let s of sites) {
      let center = s.point.clone().add(world.position);
      let pt = ray.ray.intersectSphere(new T.Sphere(center, s.r), V());
      if (!pt) continue;
      let dist = pt.distanceTo(camera.position);
      if (dist >= d) continue;
      if (camera.position.y > 2 && center.y < -2 && camera.position.z < 10) continue;
      found = s;
      d = dist;
    }
    return found;
  }
  let pressed, hover;
  canvas.addEventListener('pointerdown', (e) => {
    pressed = [e.clientX, e.clientY];
    o.open = false;
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!e.buttons) {
      hover = hit(e);
      canvas.style.cursor = hover ? 'pointer' : 'grab';
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    if (pressed && Math.hypot(e.clientX - pressed[0], e.clientY - pressed[1]) < 5 && e.button === 0) {
      let s = hit(e);
      if ($('ui').hidden) $('ui').hidden = false;
      else if (s) landmark(s);
      else if (focus) fadeInfo();
    }
    pressed = null;
  });
  controls.addEventListener('start', () => {
    stopTour();
    o.view = 'free';
    hover = null;
  });
  window.addEventListener(
    'wheel',
    (e) => {
      if (tour && !$('settings').contains(e.target)) {
        stopTour();
        o.view = 'free';
        ui();
      }
    },
    { capture: true, passive: true },
  );
  window.addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    let k = e.key.toLowerCase();
    if (k === 'escape') {
      if ($('ui').hidden) $('ui').hidden = false;
      else if (o.open) o.open = false;
      else if (tour) view('home');
      else if (focus) go('back');
      else view('home');
    }
    if (k === ' ') {
      e.preventDefault();
      o.speed = o.speed ? 0 : 1;
      notice(o.speed ? '继续运行' : '时间暂停');
    }
    let a = {
      l: 'mail',
      p: 'shot',
      m: 'sound',
      t: 'tour',
      e: 'explode',
      h: 'clear',
      r: 'reset',
      f: 'full',
      g: 'perf',
    }[k];
    if (a) go(a);
  });
  let prev = performance.now(),
    last = prev,
    count = 0,
    uiTime = 0;
  function frame(now) {
    let dt = Math.min(Math.max((now - prev) / 1e3, 0), 0.087);
    prev = now;
    let delta = dt * o.speed;
    o.t += delta;
    o.air += delta * o.wind;
    o.eng += delta * o.motor;
    if (!tour) o.hour = (o.hour + delta * o.cycle * 0.049) % 24;
    for (let key of ['rain', 'snow', 'cloud', 'explode']) {
      let target =
        key === 'rain'
          ? +(o.weather === 2)
          : key === 'snow'
            ? +(o.weather === 3)
            : key === 'cloud'
              ? [0, 0.76, 0.99, 0.67][o.weather]
              : +o.split;
      o[key] = T.MathUtils.damp(o[key], target, key === 'explode' ? 4.4 : 1.15, dt);
      if (Math.abs(o[key] - target) < 0.0001) o[key] = target;
    }
    world.position.y = S(o.t * 0.47) * 0.092;
    tasks.forEach((f) => f(o));
    if (o.view === 'mail') {
      canvas.style.opacity = '1';
      let v = letter.position.clone().add(world.position);
      let out = V(v.x, 0, v.z).normalize();
      place([
        v
          .clone()
          .addScaledVector(out, 5.26)
          .add(V(-out.z, 2.51, out.x).multiplyScalar(1.52)),
        v.clone().add(V(0, 1, 0)),
      ]);
    } else if (tour) tourFrame(delta);
    else {
      canvas.style.opacity = '1';
      animateFlight(dt);
    }
    controls.update();
    light(o, camera);
    audio.update(o, camera, ships[0]);
    post.draw(o, controls.target);
    if (now - uiTime > 92) {
      ui();
      uiTime = now;
    }
    let pin = hover && hover !== focus ? hover : null;
    if (pin && !tour && !$('ui').hidden) {
      let q = pin.point.clone().add(world.position).project(camera);
      $('target').hidden = q.z > 1 || q.z < -1;
      $('target').style.left = (q.x + 1) * 50 + '%';
      $('target').style.top = (1 - q.y) * 50 + '%';
    } else $('target').hidden = true;
    count++;
    if (now - last >= 750) {
      let fps = (count * 1000) / (now - last),
        { render: r, memory: m } = renderer.info,
        objs = 0;
      scene.traverseVisible((ob) => {
        if (ob.isMesh || ob.isPoints) objs++;
      });
      $('stats').textContent = [
        'FPS        ' + fps.toFixed(1),
        'FRAME      ' + (1000 / fps).toFixed(1) + ' ms',
        'DRAWS      ' + r.calls,
        'TRIANGLES  ' + r.triangles,
        'OBJECTS    ' + objs,
        'GEOMETRY   ' + m.geometries,
        'TEXTURES   ' + m.textures,
        'QUALITY    ' + ['流畅', '均衡', '电影'][o.quality],
      ].join('\n');
      count = 0;
      last = now;
    }
    if (!$('boot').hidden) $('boot').hidden = true;
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', resize);
  resize();
  place(home());
  controls.update();
  ui();
  requestAnimationFrame(frame);
  window.addEventListener('pagehide', (e) => {
    if (e.persisted) return;
    audio.close();
    controls.dispose();
    post.dispose();
    scene.traverse((m) => {
      m.geometry?.dispose();
      m.material?.dispose();
    });
    scene.environment?.dispose();
    renderer.dispose();
  });
}
try {
  boot();
} catch (e) {
  $('boot').textContent = '启动异常，请确认浏览器已启用 WebGL 2。' + e.message;
  console.error(e);
}
