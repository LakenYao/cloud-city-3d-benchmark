import './ui/style.css';
import { App } from './core/App.js';
import { UI } from './ui/UI.js';
import { PRESETS } from './render/Pipeline.js';
import { tr, applyPage } from './ui/i18n.js';

const q = new URLSearchParams(location.search), load = document.getElementById('load'), line = load.querySelector('p'), bar = load.querySelector('i');
const fail = (title, text) => { load.classList.remove('done'); load.querySelector('h1').textContent = tr(title); line.textContent = tr(text); bar.parentElement.hidden = true; };

async function main() {
  applyPage();
  const probe = document.createElement('canvas').getContext('webgl2');
  if (!probe) return fail('This browser cannot draw the city', 'It needs WebGL 2. Update the browser, or turn on hardware acceleration in its settings.');
  probe.getExtension('WEBGL_lose_context')?.loseContext();
  const app = new App(document.getElementById('view'), { seed: Math.max(1, Math.floor(+q.get('seed') || 1887)), quality: PRESETS[q.get('quality')] ? q.get('quality') : undefined });
  window.__city = app; // handle for the inspection scripts and the browser console
  await app.build((p, text) => { bar.style.width = `${p * 100}%`; line.textContent = tr(text); });
  const host = document.getElementById('ui'), ui = (app.ui = new UI(app, host));
  app.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); app.running = false; fail('The lamps went out', 'The graphics driver stopped the picture. Reload the page to light them again.'); });
  app.start();
  load.classList.add('done'); host.style.opacity = '';
  ui.toast('Drag to look. Click a landmark to visit it.');
  app.ready = true;
}
main().catch((e) => { console.error(e); fail('Something jammed', ''); line.textContent = `${tr('The city could not be built:')} ${e.message}`; });
if (import.meta.hot) import.meta.hot.dispose(() => window.__city?.dispose());
