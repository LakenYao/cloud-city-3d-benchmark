import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export const CAMERA_PRESETS = {
  hero: {
    pos: new THREE.Vector3(60, 23, 72),
    target: new THREE.Vector3(3, 3.8, -2)
  },
  aerial: {
    pos: new THREE.Vector3(0, 76, 56),
    target: new THREE.Vector3(2, 0, -2)
  },
  clock: {
    pos: new THREE.Vector3(24, 24, 30),
    target: new THREE.Vector3(0, 19.2, -1)
  },
  street: {
    pos: new THREE.Vector3(12.5, 5.8, 17.5),
    target: new THREE.Vector3(-1.5, 6.2, -1)
  },
  engine: {
    pos: new THREE.Vector3(24, -12, 26),
    target: new THREE.Vector3(0, -11.5, 0)
  },
  underside: {
    pos: new THREE.Vector3(20, -32, 46),
    target: new THREE.Vector3(0, -15, 0)
  },
  observatory: {
    pos: new THREE.Vector3(62, 22, -8),
    target: new THREE.Vector3(44, 14.5, -24.5)
  }
};

export function createCameraController(camera, domElement, { airships, onTourChange }) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 7;
  controls.maxDistance = 165;
  controls.maxPolarAngle = Math.PI * 0.94;
  controls.minPolarAngle = 0.08;

  // Set initial hero framing immediately
  camera.position.copy(CAMERA_PRESETS.hero.pos);
  controls.target.copy(CAMERA_PRESETS.hero.target);
  controls.update();

  let transition = null;
  let savedView = null;
  let tourActive = false;
  let tourTime = 0;
  let lastSeqIdx = -1;

  const tourSequences = [
    {
      label: 'Sequence 1 / 6 — Emerging Through the Clouds',
      duration: 7.5,
      timeOfDay: 6.8,
      fn(u) {
        const e = u * u * (3 - 2 * u);
        return {
          pos: new THREE.Vector3(72 - e * 24, -10 + e * 32, 82 - e * 26),
          target: new THREE.Vector3(0, 6, 0)
        };
      }
    },
    {
      label: 'Sequence 2 / 6 — Grand Chronos Clock Tower at Sunrise',
      duration: 7.0,
      timeOfDay: 7.4,
      fn(u) {
        const ang = 0.65 + u * 0.95;
        return {
          pos: new THREE.Vector3(Math.cos(ang) * 23, 18 + Math.sin(u * Math.PI) * 5, Math.sin(ang) * 23),
          target: new THREE.Vector3(0, 17, -1)
        };
      }
    },
    {
      label: 'Sequence 3 / 6 — Gliding Across Plaza & Stone Bridge',
      duration: 7.5,
      timeOfDay: 14.2,
      fn(u) {
        return {
          pos: new THREE.Vector3(18 - u * 34, 8.5 + Math.sin(u * Math.PI) * 2.5, 16 - u * 8),
          target: new THREE.Vector3(-4 + u * 3, 5.5, 2)
        };
      }
    },
    {
      label: 'Sequence 4 / 6 — Following Royal Mail Brig "Helios"',
      duration: 8.0,
      timeOfDay: 17.1,
      fn() {
        const shipPos = airships[0].ship.position.clone();
        return {
          pos: shipPos.clone().add(new THREE.Vector3(13, 5.5, 13)),
          target: shipPos.clone().add(new THREE.Vector3(0, 1.5, 0))
        };
      }
    },
    {
      label: 'Sequence 5 / 6 — Revealing the Mechanical Heart',
      duration: 8.5,
      timeOfDay: 18.2,
      explodeHint: 0.45,
      fn(u) {
        const ang = 0.3 + u * 1.9;
        return {
          pos: new THREE.Vector3(Math.cos(ang) * 26, -12 - Math.sin(u * Math.PI) * 7, Math.sin(ang) * 26),
          target: new THREE.Vector3(0, -12.5, 0)
        };
      }
    },
    {
      label: 'Sequence 6 / 6 — Illuminated Aurelia at Night',
      duration: 8.5,
      timeOfDay: 21.6,
      explodeHint: 0.0,
      fn(u) {
        const e = u * u * (3 - 2 * u);
        return {
          pos: new THREE.Vector3(34 + e * 24, 14 + e * 18, 42 + e * 28),
          target: new THREE.Vector3(2, 4, 0)
        };
      }
    }
  ];

  const totalTourDuration = tourSequences.reduce((acc, s) => acc + s.duration, 0);

  function transitionTo(pos, target, duration = 1.25) {
    transition = {
      startPos: camera.position.clone(),
      startTarget: controls.target.clone(),
      endPos: pos.clone(),
      endTarget: target.clone(),
      elapsed: 0,
      duration
    };
  }

  function goToPreset(name, duration = 1.15) {
    stopTour();
    const p = CAMERA_PRESETS[name] || CAMERA_PRESETS.hero;
    transitionTo(p.pos, p.target, duration);
  }

  function focusOnEntry(entry) {
    stopTour();
    if (!savedView) {
      savedView = { pos: camera.position.clone(), target: controls.target.clone() };
    }
    const worldPos = new THREE.Vector3();
    entry.object.getWorldPosition(worldPos);
    const target = worldPos.clone().add(entry.focusTargetOffset || new THREE.Vector3(0, 2, 0));
    const camPos = worldPos.clone().add(entry.focusOffset || new THREE.Vector3(14, 8, 16));
    transitionTo(camPos, target, 1.1);
  }

  function returnFromSelection() {
    if (savedView) {
      transitionTo(savedView.pos, savedView.target, 1.0);
      savedView = null;
    }
  }

  function startTour() {
    tourActive = true;
    tourTime = 0;
    lastSeqIdx = -1;
    transition = null;
    if (onTourChange) onTourChange(true, tourSequences[0].label, 0);
  }

  function stopTour() {
    if (!tourActive) return;
    tourActive = false;
    lastSeqIdx = -1;
    if (onTourChange) onTourChange(false, '', -1);
  }

  // Interrupt tour & transitions cleanly whenever user grabs the camera
  const interrupt = () => {
    if (tourActive) stopTour();
    transition = null;
  };
  domElement.addEventListener('pointerdown', interrupt, { passive: true });
  domElement.addEventListener('wheel', interrupt, { passive: true });

  function update(dt, state) {
    if (tourActive) {
      tourTime = (tourTime + dt) % totalTourDuration;
      let acc = 0;
      let seqIdx = 0;
      let localU = 0;
      for (let i = 0; i < tourSequences.length; i++) {
        if (tourTime < acc + tourSequences[i].duration) {
          seqIdx = i;
          localU = (tourTime - acc) / tourSequences[i].duration;
          break;
        }
        acc += tourSequences[i].duration;
      }
      const seq = tourSequences[seqIdx];
      if (seqIdx !== lastSeqIdx) {
        lastSeqIdx = seqIdx;
        if (onTourChange) onTourChange(true, seq.label, seqIdx);
        if (typeof seq.explodeHint === 'number') {
          state.explodeTarget = seq.explodeHint;
        }
      }
      // Smoothly drift world clock toward sequence mood
      state.timeOfDay += (seq.timeOfDay - state.timeOfDay) * Math.min(1, dt * 1.1);

      const { pos, target } = seq.fn(localU);
      camera.position.lerp(pos, Math.min(1, dt * 2.4));
      controls.target.lerp(target, Math.min(1, dt * 2.6));
      controls.update();
      return;
    }

    if (transition) {
      transition.elapsed += dt;
      const t = Math.min(1, transition.elapsed / transition.duration);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      camera.position.lerpVectors(transition.startPos, transition.endPos, ease);
      controls.target.lerpVectors(transition.startTarget, transition.endTarget, ease);
      if (t >= 1) transition = null;
    }

    controls.update();
  }

  function dispose() {
    domElement.removeEventListener('pointerdown', interrupt);
    domElement.removeEventListener('wheel', interrupt);
    controls.dispose();
  }

  return {
    controls,
    goToPreset,
    focusOnEntry,
    returnFromSelection,
    startTour,
    stopTour,
    isTourActive: () => tourActive,
    update,
    dispose
  };
}
