import { noiseVolume, clouds } from './clouds.js';
import {
  T,
  PI,
  D,
  S,
  C,
  V,
  R,
  pick,
  group,
  joint,
  local,
  box,
  bevel,
  orb,
  tor,
  cyl,
  tube,
  put,
  beam,
  shape,
  surface,
  ring,
  tasks,
  site,
  shared,
  jewel,
  amber,
  core,
  col,
  clamp,
  mix,
  smokestacks,
} from './atelier.js';
function liner(p, size, red) {
  let g = joint(p);
  g.scale.setScalar(size);
  let env = group(g);
  env.rotation.z = -PI * 0.5;
  for (let i = 0; i < 16; i++) {
    let rows = [];
    for (let j = 0; j <= 20; j++) {
      let t = (PI * j) / 20,
        r = S(t) * (0.94 + 0.126 * C(t));
      rows.push(
        [0, 0.5, 1].map((b) => {
          let a = ((i + b) * D) / 16;
          return [r * S(a), 2.44 * C(t), r * C(a)];
        }),
      );
    }
    surface(env, i % 4 === 0 ? (red ? 'red' : 'sea') : i % 2 ? 'ivory' : 'cream', rows, undefined, true);
    tube(
      env,
      'oak',
      rows.map((a) => a[0]),
      0.013,
      19,
    );
  }
  for (let j of [3, 5, 10, 15, 17]) {
    let t = (PI * j) / 20;
    tor(env, 'brass', 0, 2.44 * C(t), 0, S(t) * (0.94 + 0.126 * C(t)), 0.036);
  }
  for (let x of [-0.77, 0.77])
    for (let z of [-0.31, 0.31]) beam(g, 'dark', [x, -1.16, z], [x * 1.323, -0.411, z * 2.42], 0.023);
  bevel(g, 'wood', 0, -1.24, 0, 1.791, 0.409, 0.637, 0.115);
  box(g, 'gold', 0, -1.061, 0, 1.92, 0.064, 0.728);
  for (let j = -3; j <= 3; j++) box(g, 'lit', j * 0.211, -1.18, 0, 0.114, 0.129, 0.654);
  cyl(g, 'brass', 2.426, 0, 0, 0.158, 0.34, 0.063, 16, 0, 0, -PI / 2);
  for (let j of [-1, 1]) {
    box(g, red ? 'red' : 'sea', -1.968, 0.617 * j, 0, 0.72, 0.88, 0.101, 0, 0, 0.37 * j);
    box(g, 'brass', -2.144, 0.93 * j, 0, 0.501, 0.069, 0.129);
    box(g, red ? 'red' : 'sea', -1.85, 0, 0.78 * j, 0.626, 0.086, 0.799, 0, 0.26 * j);
  }
  let rotor = joint(g, -2.57, 0, 0);
  box(rotor, 'dark', 0, 0, 0, 0.08, 1.114, 0.094);
  tasks.push((o) => (rotor.rotation.x = -o.t * 10));
  return g;
}
export function fleet(root) {
  let ships = [liner(root, 1.32, true), liner(root, 0.821, false), liner(root, 0.55, true)];
  tasks.push((o) => {
    ships.forEach((g, i) => {
      let a = -1.77 + 2.73 * i + o.t * (0.036 + i * 0.008),
        r = i === 0 ? 16.44 : 19.48;
      g.position.set(r * S(a), 8.71 - i * 0.71 + 1.21 * S(2 * a + 0.55), r * 0.68 * C(a));
      g.rotation.y = Math.atan2(0.68 * S(a), C(a));
      g.rotation.z = S(o.t * 0.61 + i) * 0.042;
    });
  });
  for (let i = 0; i < 12; i++) {
    let b = joint(root),
      j = R(0, 2.9),
      r = R(10, 18),
      h = R(6.9, 11.1);
    b.scale.setScalar(0.69);
    let wings = [1, -1].map((k) => {
      let w = joint(b);
      beam(w, 'dark', [0, 0, 0], [0, 0.11, 0.268 * k], 0.045);
      beam(w, 'dark', [0, 0.11, 0.268 * k], [-0.104, 0.012, 0.47 * k], 0.028);
      return w;
    });
    tasks.push((o) => {
      let a = o.t * 0.137 + j + 0.31;
      b.position.set(S(a) * r, h + S(a * 3.17), C(a) * r);
      b.rotation.y = a;
      wings.forEach((w, d) => (w.rotation.x = (d ? 1 : -1) * (0.13 + 0.41 * S(o.t * 4 + j * 6))));
    });
  }
  return ships;
}
export function sky(scene, render) {
  const u = {
    vol: { value: noiseVolume() },
    drift: { value: 0 },
    overcast: { value: 0 },
    quality: { value: 1 },
    zen: { value: col(0) },
    hor: { value: col(0) },
    low: { value: col(0) },
    sun: { value: V() },
    sunc: { value: col(0) },
    night: shared.night,
    t: shared.t,
    wet: shared.wet,
  };
  const m = new T.ShaderMaterial({
    uniforms: u,
    side: T.BackSide,
    depthWrite: false,
    vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 dir; uniform vec3 zen,hor,low,sun,sunc;uniform float night,t,wet;
 ${clouds}
 float rnd(vec2 p){return fract(sin(dot(p,vec2(253.91,187.3)))*4522.137);}
 void main(){vec3 d=normalize(dir);float a=dot(sun,d);
 vec3 color=mix(hor,zen,smoothstep(-.55,.20,d.y));
 color=mix(color,low,smoothstep(.17,.85,-d.y));
 float halo=pow(max(a,0.),12.);color+=sunc*(.39*halo+pow(max(a,0.),256.)+3.*smoothstep(.9984,.9986,a))*(1.-wet*.76);
 vec2 cell=d.xz/(d.y+1.18)*296.;float k=rnd(floor(cell));
 color+=night*step(.988,k)*(1.-smoothstep(.02,.157,length(fract(cell)-.5)))*(1.35+.6*sin(t*2.+k*983.))*smoothstep(-.29,.125,d.y);
 color+=vec3(.65,.875,1.)*night*(smoothstep(.9992,.9994,-a)*1.65+pow(max(0.,-a),90.)*.176);
 gl_FragColor=vec4(vapor(d,color),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  });
  let skybox = new T.Mesh(new T.SphereGeometry(176, 32, 18), m);
  skybox.renderOrder = 99;
  scene.add(skybox);
  const light = new T.DirectionalLight(0xffeabf, 3.17),
    fill = new T.HemisphereLight(0xfffaff, 0xffc195, 1.69);
  scene.add(light, fill, light.target);
  const furnace = new T.PointLight(0xffaa60, 13, 8);
  furnace.position.set(0, -5.3, 10.1);
  scene.add(furnace);
  light.castShadow = true;
  Object.assign(light.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 0.5, far: 86 });
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.bias = -0.00028;
  light.shadow.normalBias = 0.024;
  light.shadow.radius = 2;
  const edge = new T.DirectionalLight(0xffd797, 1.6);
  edge.position.set(4, 6, -12);
  scene.add(edge);
  scene.fog = new T.FogExp2(0xffdcab, 0.009);
  // A small linear HDR sky strip with two elongated softboxes for metallic reflections
  let data = new Float32Array(128 * 64 * 4);
  for (let y = 0; y < 64; y++)
    for (let x = 0; x < 128; x++) {
      let k = (y * 128 + x) * 4,
        h = y / 64,
        b = 0.14 + Math.max(0, h - 0.33) * 1.65;
      if ((x % 64 < 8 && h > 0.45 && h < 0.77) || h > 0.89) b += 2.85;
      data.set([b * (h < 0.5 ? 1.51 : 0.94), b, b * (h < 0.5 ? 0.72 : 1.14), 1], k);
    }
  let tex = new T.DataTexture(data, 128, 64, T.RGBAFormat, T.FloatType);
  tex.mapping = T.EquirectangularReflectionMapping;
  tex.needsUpdate = true;
  scene.environment = tex;
  return (o, camera) => {
    skybox.position.copy(camera.position);
    u.drift.value = o.air;
    u.overcast.value = o.cloud;
    u.quality.value = [0, 0.66, 1][o.quality];
    let ang = ((o.hour - 6) * PI) / 12,
      el = S(ang),
      day = T.MathUtils.smoothstep(el, -0.2, 0.29),
      warm = 1 - T.MathUtils.smoothstep(Math.abs(el - 0.09), 0.04, 0.54),
      night = 1 - day;
    let w = o.cloud;
    shared.night.value = night;
    shared.wet.value = o.rain;
    shared.snow.value = o.snow;
    shared.t.value = o.t;
    shared.wind.value = o.wind;
    const skyColor = (key, a, b, c, d) =>
      u[key].value
        .copy(col(a))
        .lerp(col(b), day)
        .lerp(col(c), warm * 0.28)
        .lerp(col(d), w * day * 0.82);
    skyColor('zen', 0x050e31, 0x005fbc, 0x3e569c, 0x707e9d);
    skyColor('hor', 0x233760, 0x80d9ff, 0xffbc8d, 0xb4bfd1);
    skyColor('low', 0x101d42, 0x6381af, 0xa0769e, 0x8799ac);
    u.sun.value.set(C(ang), el, 0.44 * el + 0.26).normalize();
    u.sunc.value
      .copy(col(0x354b83))
      .lerp(col(0xffecd2), day)
      .lerp(col(0xffb15a), warm * 0.95)
      .multiplyScalar(1.55 - w * 0.89);
    light.position.copy(u.sun.value).multiplyScalar(42);
    if (night > 0.72) light.position.negate();
    light.color
      .copy(col(0x89b9ff))
      .lerp(col(0xfff2d9), day)
      .lerp(col(0xffae59), warm * 0.83);
    light.intensity = (day * 3.68 + night * 0.63) * o.light * (1 - w * 0.84);
    edge.intensity = (day * 1.42 + night * 0.37) * (1 - w * 0.58) * o.light;
    edge.color.copy(col(0x6593ff)).lerp(col(0xffca87), day);
    fill.intensity = (day * 1.43 + night * 0.63) * o.light;
    fill.color.copy(col(0x769aff)).lerp(col(0xe1f3ff), day);
    fill.groundColor.copy(col(0x694986)).lerp(col(0xffc6a1), day);
    scene.environmentIntensity = (0.19 + 0.32 * day) * o.light;
    scene.fog.color.copy(u.hor.value);
    scene.fog.density = (0.0033 + o.rain * 0.009 + o.snow * 0.007 + w * 0.001) * Math.min(1, camera.aspect);
    amber.emissiveIntensity = 0.17 + night * 2.39 + warm * 0.55;
    core.emissiveIntensity = 0.93 + night * 0.82;
    furnace.intensity = (7 + 31 * night) * o.light;
    o.night = night;
  };
}
export function particles(scene, p) {
  const dummy = new T.Object3D();
  let smoke = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 1),
    new T.MeshBasicMaterial({ color: 0xffeedf, transparent: true, depthWrite: false, opacity: 0.123 }),
    smokestacks.length * 7,
  );
  smoke.frustumCulled = false;
  p.add(smoke);
  let list = Array.from({ length: 1730 }, () => [R(-22, 22), R(-16, 19), R(-20, 20), R(0.66, 1.29)]);
  let snow = new T.InstancedMesh(
    new T.IcosahedronGeometry(0.045, 0),
    new T.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0xf4ffff }),
    list.length,
  );
  let rain = new T.InstancedMesh(
    new T.BoxGeometry(0.017, 0.552, 0.018),
    new T.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0xcfefff }),
    list.length,
  );
  let dew = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0xffde71 }),
    138,
  );
  let mist = new T.InstancedMesh(smoke.geometry, smoke.material, 28);
  for (let j of [snow, rain, dew, mist]) {
    j.frustumCulled = false;
    scene.add(j);
  }
  tasks.push((o) => {
    smokestacks.forEach((src, i) => {
      let v = typeof src === 'function' ? p.worldToLocal(src()) : src;
      for (let j = 0; j < 7; j++) {
        let t = (j * 0.143 + o.t * 0.48) % 1;
        dummy.position.set(v.x + o.wind * t * t * 1.12, v.y + t * 1.99, v.z + S(i + 6 * t) * t * 0.219);
        dummy.scale.setScalar(0.033 + 0.167 * S(PI * t));
        dummy.updateMatrix();
        smoke.setMatrixAt(i * 7 + j, dummy.matrix);
      }
    });
    smoke.instanceMatrix.needsUpdate = true;
    for (let [m, k] of [
      [rain, o.rain],
      [snow, o.snow],
      [dew, 0.5 + o.night * 0.5],
      [mist, 0.2],
    ]) {
      m.visible = k > 0.015;
      if (!m.visible) continue;
      if (m !== mist) m.material.opacity = k * (m === rain ? 0.58 : 0.92);
      for (let j = 0; j < m.count; j++) {
        let [x, y, z, s] = list[j];
        dummy.scale.setScalar(s);
        dummy.rotation.z = 0;
        if (m === dew) {
          dummy.position.set(
            x * 0.62 + S(o.t * s) * 0.6,
            1.82 + S(o.t * 0.55 * s + y) * 1.53,
            z * 0.58 + C(o.t * 0.389 + y),
          );
          dummy.scale.setScalar(0.019 * (1 + 0.77 * S(o.t * 2 + y)));
        } else if (m === mist) {
          let t = (j / m.count + o.t * 0.29) % 1;
          dummy.position.set(-3.55 + x * 0.086, -7.52 + t * 3 + y * 0.095, 10.96 + t * 1.37 + z * 0.03);
          dummy.scale.setScalar(0.66 * S(t * PI));
        } else {
          let h = 19 - ((19 - y + o.t * s * (m === rain ? 15.56 : 2)) % 35);
          dummy.position.set(x + S(o.air * s + y) * 1.41, h, z);
          if (m === rain) dummy.rotation.z = 0.123 * o.wind;
        }
        dummy.updateMatrix();
        m.setMatrixAt(j, dummy.matrix);
      }
      m.instanceMatrix.needsUpdate = true;
    }
  });
}
