import { T } from './atelier.js';
// Single full-screen resolve. Linear HDR mips provide soft highlights and far-field blur.
export function film(r, scene, camera) {
  const ok = r.extensions.has('EXT_color_buffer_float');
  const rt = new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
    samples: 4,
  });
  const depth = new T.DepthTexture(1, 1, T.UnsignedIntType);
  rt.depthTexture = depth;
  const pass = new T.Scene(),
    eye = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const u = {
    colorTex: { value: rt.texture },
    zTex: { value: depth },
    px: { value: new T.Vector2() },
    focusDist: { value: 34 },
    night: { value: 0 },
    cinema: { value: 0 },
  };
  const mat = new T.ShaderMaterial({
    uniforms: u,
    depthWrite: false,
    depthTest: false,
    vertexShader: `varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `uniform sampler2D colorTex,zTex;uniform vec2 px;uniform float focusDist,night,cinema;varying vec2 at;
 float z(vec2 p){float d=texture2D(zTex,p).r;return 14.21/(245.-d*244.942);}
 vec3 halo(float l){vec3 t=textureLod(colorTex,at,l).rgb;return max(vec3(0.),t-(1.14-night*.85));}
 void main(){
 float a=z(at);float blur=min(2.6,abs(a-focusDist)/max(a,1.)*1.76)*cinema;
 vec3 c=textureLod(colorTex,at,blur).rgb;
 if(a<100.){
 float occ=0.;vec2 dir=vec2(.81,.58);
 float range=clamp(.079/px.y/a,2.5,18.);
 for(int i=0;i<14;i++){
 dir=mat2(-.737,.676,-.676,-.737)*dir;float rad=range*(float(i)+1.)/14.;
 float delta=a-z(at+px*dir*rad);
 occ+=smoothstep(.019,.11,delta)*(1.-smoothstep(.24,1.27,delta));
 }
 c*=1.-.64*occ/14.;
 }
 c+=(halo(2.85)*.143+halo(4.62)*.117+halo(6.33)*.145)*(1.+night*.86);
 vec2 v=at-.5;c*=1.07-.53*dot(v,v);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  });
  pass.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  r.info.autoReset = false;
  return {
    draw(o, at) {
      r.info.reset();
      if (!ok || !o.quality) {
        r.render(scene, camera);
        return;
      }
      let w = r.domElement.width,
        h = r.domElement.height;
      if (rt.width !== w || rt.height !== h) {
        rt.setSize(w, h);
        u.px.value.set(1 / w, 1 / h);
      }
      u.night.value = o.night;
      u.focusDist.value = camera.position.distanceTo(at);
      u.cinema.value = o.quality === 2 ? 0.74 : 0.26;
      r.setRenderTarget(rt);
      r.render(scene, camera);
      r.setRenderTarget(null);
      r.render(pass, eye);
    },
    dispose() {
      rt.dispose();
      mat.dispose();
    },
  };
}
