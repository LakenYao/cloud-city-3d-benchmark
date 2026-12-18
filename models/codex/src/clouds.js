import { T } from './atelier.js';
// Seamless trilinear noise for a stratified, wind-driven cloud volume.
export function noiseVolume() {
  let data = new Uint8Array(64 ** 3),
    s = 987;
  for (let i = 0; i < data.length; i++) {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    data[i] = s >>> 24;
  }
  let volume = new T.Data3DTexture(data, 64, 64, 64);
  volume.wrapS = volume.wrapT = volume.wrapR = T.RepeatWrapping;
  volume.format = T.RedFormat;
  volume.minFilter = volume.magFilter = T.LinearFilter;
  volume.needsUpdate = true;
  return volume;
}
export const clouds = `
uniform highp sampler3D vol;
uniform float drift,overcast,quality;
float fb(vec3 p){
 vec3 a=p/64.;
 return texture(vol,a).r*.563+texture(vol,a*2.13+vec3(.28)).r*.264+
 texture(vol,a*4.45).r*.127+texture(vol,a*9.18).r*.068;
}
float density(vec3 p){
 vec3 b=p*vec3(.048,.069,.048);
 float cloud=fb(b)+.018*sin(p.y*1.57+p.x*.85+3.*texture(vol,b*.08).r);
 return cloud-.405+overcast*.14-abs(p.y+19.)*.022;
}
vec3 vapor(vec3 d,vec3 sky){
 vec3 start=cameraPosition-vec3(drift*.74,0.,drift*.17);
 vec3 lightDir=normalize(vec3(sun.x,max(.38,abs(sun.y)),sun.z));
 vec3 ambient=mix(low,zen,.41)*.73;
 vec3 warm=sunc*1.44+hor*.38;
 vec3 haze=sky;
 // High ribbons of cirrus at a second independent wind speed
 vec3 l=d/(max(.19,d.y+.46))*1.65+vec3(drift*.013,0.,0.);
 float wisp=smoothstep(.505,.75,fb(l*vec3(.66,1.3,1.87)));
 haze=mix(haze,hor*.84+sunc*.43,(.134+.28*overcast)*wisp);
 if((d.y>.01&&start.y>1.)||(d.y<0.&&start.y< -37.))return haze;
 float t0=0.;
 if(start.y>1.)t0=max(0.,(start.y-1.)/max(.001,-d.y));
 if(start.y< -37.)t0=max(0.,(-37.-start.y)/max(.001,d.y));
 if(t0>191.)return haze;
 float stepLen=mix(2.65,1.04,quality);
 float s=t0+stepLen*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 vec4 acc=vec4(0.);
 for(int i=0;i<47;i++){
   vec3 p=start+d*s;
   if(acc.a>.992||s>194.||p.y< -39.||p.y>3.)break;
   float rho=density(p);
   if(rho>.002){
    float rim=max(0.,rho-density(p+lightDir*3.1));
    float lighting=clamp(.15+rim*2.5+(p.y+18.)*.042-rho*.86,.04,1.);
    vec3 tint=mix(ambient,warm,lighting);
    tint=mix(tint,haze,smoothstep(42.,153.,s)*.96);
    float a=1.-exp(-rho*stepLen*1.23);
    acc+=vec4(tint*a,a)*(1.-acc.a);
   }
   s+=stepLen*(1.+.009*s)*mix(1.,1.94,smoothstep(.0,.27,-rho));
 }
 return haze*(1.-acc.a)+acc.rgb;
}`;
