import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Professional Cinematography & Camera Management System:
 * - Smooth damped OrbitControls with full 360-degree + underside exploration
 * - Smoothly interpolated camera modes (Orbit, Overview, Ground/Street, Underside Engine, Follow Airship)
 * - 6-Sequence Automatic Cinematic Tour with Catmull-Rom splines & quaternion gaze smoothing
 * - Immediate, clean user interruption back to manual control on any mouse/touch interaction
 * - Object-focus transitions & Return-to-Previous-View memory
 */
export function createCameraSystem(camera, domElement, heroAirship, onTourChange, onModeChange) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.75;
  controls.minDistance = 6.5;
  controls.maxDistance = 148;
  controls.minPolarAngle = 0.06;
  controls.maxPolarAngle = Math.PI * 0.96; // Unrestricted underside mechanical exploration!

  // Hero establishing initial framing (full Clock Tower spire, Satellite Observatory, Waterfall & Underside Engine peek!)
  const HERO_POS = new THREE.Vector3(50, 22, 64);
  const HERO_TARGET = new THREE.Vector3(4.5, 8.2, -3.5);

  const PRESETS = {
    orbit: { pos: HERO_POS.clone(), target: HERO_TARGET.clone() },
    overview: { pos: new THREE.Vector3(60, 52, 62), target: new THREE.Vector3(3, 4, -3) },
    ground: { pos: new THREE.Vector3(7.6, 4.3, 8.2), target: new THREE.Vector3(-0.2, 10.5, -2.0) },
    underside: { pos: new THREE.Vector3(6.5, -22.5, 39.5), target: new THREE.Vector3(0, -13.2, 0) },
  };

  camera.position.copy(HERO_POS);
  controls.target.copy(HERO_TARGET);
  controls.update();

  let currentMode = 'orbit';
  let followTarget = null;
  let followOffset = new THREE.Vector3(10, 4, 12);

  // Smooth transition state (position + lookAt target interpolation)
  let transition = null;
  let savedViewBeforeFocus = null;

  // ---- 6-Sequence Automatic Cinematic Tour ----
  const TOUR_SEQUENCES = [
    {
      name: 'Sequence 1/6 — Emerging Through the Clouds',
      duration: 9.0,
      posCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(54, -22, 64),
        new THREE.Vector3(50, 2, 58),
        new THREE.Vector3(44, 21, 48),
      ]),
      targetCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -8, 0),
        new THREE.Vector3(1, 5, -1),
        new THREE.Vector3(0, 11, -2),
      ]),
      suggestedHour: 6.3,
    },
    {
      name: 'Sequence 2/6 — The Grand Horologium at Sunrise',
      duration: 9.5,
      posCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(24, 19, 24),
        new THREE.Vector3(14, 24, 18),
        new THREE.Vector3(-12, 26, 20),
        new THREE.Vector3(-22, 21, 10),
      ]),
      targetCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 16, -2),
        new THREE.Vector3(0, 21, -2),
        new THREE.Vector3(0, 18, -2),
      ]),
      suggestedHour: 6.7,
    },
    {
      name: 'Sequence 3/6 — Across Terraced Lanes & River Viaduct',
      duration: 9.5,
      posCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(-12, 8.5, 16),
        new THREE.Vector3(4, 7.5, 17),
        new THREE.Vector3(21, 9.0, 11),
        new THREE.Vector3(29, 10.5, -12),
      ]),
      targetCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 6.5, 1),
        new THREE.Vector3(14, 3.5, 5),
        new THREE.Vector3(34, 11, -22),
      ]),
      suggestedHour: 9.5,
    },
    {
      name: 'Sequence 4/6 — Following an Airship Above the Waterfall',
      duration: 9.0,
      dynamicAirship: true,
      suggestedHour: 16.8,
    },
    {
      name: 'Sequence 5/6 — Descending Into the Mechanical Heart',
      duration: 10.5,
      posCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(32, -8, 28),
        new THREE.Vector3(6, -19.5, 31),
        new THREE.Vector3(-12, -20.0, 26),
        new THREE.Vector3(-28, -15.5, 6),
      ]),
      targetCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -8.5, 0),
        new THREE.Vector3(0, -10.0, 0),
        new THREE.Vector3(0, -9.2, 0),
      ]),
      suggestedHour: 18.2,
    },
    {
      name: 'Sequence 6/6 — Illuminated Sanctuary Beneath the Moon',
      duration: 10.0,
      posCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(-28, 12, 34),
        new THREE.Vector3(10, 24, 54),
        new THREE.Vector3(48, 26, 48),
      ]),
      targetCurve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 8, -2),
        new THREE.Vector3(0, 7, -2),
        new THREE.Vector3(1, 6, -2),
      ]),
      suggestedHour: 21.8,
    },
  ];

  let tourActive = false;
  let tourSeqIdx = 0;
  let tourSeqTime = 0;

  const tmpPos = new THREE.Vector3();
  const tmpTgt = new THREE.Vector3();
  const tmpMat = new THREE.Matrix4();
  const desiredQuat = new THREE.Quaternion();

  function stopTour(silent = false) {
    if (!tourActive) return;
    tourActive = false;
    if (!silent && onTourChange) onTourChange(false, -1);
  }

  function startTour() {
    transition = null;
    followTarget = null;
    tourActive = true;
    tourSeqIdx = 0;
    tourSeqTime = 0;
    if (onTourChange) onTourChange(true, 0);
  }

  function toggleTour() {
    if (tourActive) stopTour();
    else startTour();
    return tourActive;
  }

  // Interrupt tour & dynamic transitions immediately when the user grabs the camera
  const interruptByUser = () => {
    if (tourActive) stopTour();
    if (transition) transition = null;
    if (currentMode === 'airship') {
      currentMode = 'orbit';
      followTarget = null;
      if (onModeChange) onModeChange('orbit');
    }
  };
  domElement.addEventListener('pointerdown', interruptByUser);
  domElement.addEventListener('wheel', interruptByUser, { passive: true });

  function flyTo(destPos, destTarget, duration = 1.35) {
    stopTour();
    transition = {
      startPos: camera.position.clone(),
      startTarget: controls.target.clone(),
      endPos: destPos.clone(),
      endTarget: destTarget.clone(),
      elapsed: 0,
      duration,
    };
  }

  function setMode(mode) {
    stopTour();
    currentMode = mode;
    followTarget = null;
    if (mode === 'airship' && heroAirship) {
      followTarget = heroAirship;
      followOffset.set(10.5, 4.5, 11.5);
    } else if (PRESETS[mode]) {
      flyTo(PRESETS[mode].pos, PRESETS[mode].target, 1.4);
    }
    if (onModeChange) onModeChange(mode);
  }

  function focusOnObject(worldCenter, camOffset, isDynamicObj = null) {
    if (!savedViewBeforeFocus) {
      savedViewBeforeFocus = {
        pos: camera.position.clone(),
        target: controls.target.clone(),
        mode: currentMode,
      };
    }
    stopTour();
    if (isDynamicObj) {
      followTarget = isDynamicObj;
      followOffset.copy(camOffset);
      transition = null;
    } else {
      followTarget = null;
      flyTo(worldCenter.clone().add(camOffset), worldCenter, 1.25);
    }
  }

  function returnToPreviousView() {
    followTarget = null;
    if (savedViewBeforeFocus) {
      flyTo(savedViewBeforeFocus.pos, savedViewBeforeFocus.target, 1.15);
      currentMode = savedViewBeforeFocus.mode;
      if (onModeChange) onModeChange(currentMode);
      savedViewBeforeFocus = null;
    } else {
      reset();
    }
  }

  function clearSavedView() {
    savedViewBeforeFocus = null;
    if (followTarget && currentMode !== 'airship') {
      followTarget = null;
    }
  }

  function reset() {
    savedViewBeforeFocus = null;
    setMode('orbit');
  }

  function update(dt, state) {
    // 1) Automatic 6-Sequence Cinematic Tour
    if (tourActive) {
      const seq = TOUR_SEQUENCES[tourSeqIdx];
      tourSeqTime += dt;
      if (tourSeqTime >= seq.duration) {
        tourSeqTime = 0;
        tourSeqIdx = (tourSeqIdx + 1) % TOUR_SEQUENCES.length;
        if (onTourChange) onTourChange(true, tourSeqIdx);
      }
      const cur = TOUR_SEQUENCES[tourSeqIdx];
      const rawT = Math.min(1, tourSeqTime / cur.duration);
      // Smooth cubic ease in/out at sequence boundaries
      const t = rawT * rawT * (3 - 2 * rawT);

      // Gently guide time-of-day to showcase sunrise through moonlit night during the tour!
      if (state && typeof cur.suggestedHour === 'number') {
        let diff = cur.suggestedHour - state.timeOfDay;
        if (diff > 12) diff -= 24;
        if (diff < -12) diff += 24;
        state.timeOfDay = (state.timeOfDay + diff * Math.min(1, dt * 0.45) + 24) % 24;
      }

      if (cur.dynamicAirship && heroAirship) {
        heroAirship.getWorldPosition(tmpTgt);
        const shipBack = new THREE.Vector3(10, 4.5, 11);
        tmpPos.copy(tmpTgt).add(shipBack);
      } else {
        cur.posCurve.getPoint(t, tmpPos);
        cur.targetCurve.getPoint(t, tmpTgt);
      }

      // Smooth position damping + Quaternion SLERP gaze stabilization
      const alpha = 1 - Math.exp(-3.4 * dt);
      camera.position.lerp(tmpPos, alpha);
      controls.target.lerp(tmpTgt, alpha);
      tmpMat.lookAt(camera.position, controls.target, camera.up);
      desiredQuat.setFromRotationMatrix(tmpMat);
      camera.quaternion.slerp(desiredQuat, alpha);
      return;
    }

    // 2) Active Smooth Camera Flight Transition
    if (transition) {
      transition.elapsed += dt;
      const u = Math.min(1, transition.elapsed / transition.duration);
      const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      camera.position.lerpVectors(transition.startPos, transition.endPos, ease);
      controls.target.lerpVectors(transition.startTarget, transition.endTarget, ease);
      controls.update();
      if (u >= 1) transition = null;
      return;
    }

    // 3) Dynamic Follow Mode (Airship Chase / Selected Airship)
    if (followTarget) {
      followTarget.getWorldPosition(tmpTgt);
      tmpPos.copy(tmpTgt).add(followOffset);
      const alpha = 1 - Math.exp(-3.2 * dt);
      camera.position.lerp(tmpPos, alpha);
      controls.target.lerp(tmpTgt, alpha);
      controls.update();
      return;
    }

    // 4) Standard Damped OrbitControls
    controls.update();
  }

  function dispose() {
    domElement.removeEventListener('pointerdown', interruptByUser);
    domElement.removeEventListener('wheel', interruptByUser);
    controls.dispose();
  }

  return {
    controls,
    setMode,
    startTour,
    stopTour,
    toggleTour,
    isTourActive: () => tourActive,
    focusOnObject,
    returnToPreviousView,
    clearSavedView,
    reset,
    update,
    dispose,
  };
}
