import * as THREE from 'three';

/**
 * Interactive Landmark & Mechanical Assembly Selection System:
 * - Clean raycast click detection (ignores camera orbit drags > 5px)
 * - Elegant pulsing brass selection halo indicator
 * - Smooth camera focus & Return-to-Previous-View workflow
 * - Live contextual information card with real-time dynamic telemetry
 */
export function createInteractionSystem(camera, domElement, scene, cameraSystem, onSelectChange) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const selectables = [];
  const meshToEntry = new Map();

  let selectedEntry = null;
  let pointerDownPos = { x: 0, y: 0 };

  // Elegant pulsing golden brass selection ring halo (sits unobtrusively around selected landmark)
  const haloGroup = new THREE.Group();
  haloGroup.visible = false;
  const haloRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.0, 0.04, 10, 48),
    new THREE.MeshBasicMaterial({ color: '#ffd984', transparent: true, opacity: 0.85, depthTest: false })
  );
  haloRing1.rotation.x = Math.PI * 0.5;
  const haloRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.16, 0.018, 8, 48),
    new THREE.MeshBasicMaterial({ color: '#8af0ff', transparent: true, opacity: 0.55, depthTest: false })
  );
  haloRing2.rotation.x = Math.PI * 0.5;
  haloGroup.add(haloRing1, haloRing2);
  scene.add(haloGroup);

  function registerSelectable(entry) {
    selectables.push(entry);
    entry.object.traverse((child) => {
      if (child.isMesh) {
        meshToEntry.set(child, entry);
      }
    });
  }

  function refreshMeshIndex() {
    meshToEntry.clear();
    for (const entry of selectables) {
      entry.object.traverse((child) => {
        if (child.isMesh) meshToEntry.set(child, entry);
      });
    }
  }

  const tmpBox = new THREE.Box3();
  const tmpCenter = new THREE.Vector3();
  const tmpSize = new THREE.Vector3();

  function selectEntry(entry) {
    selectedEntry = entry;
    if (!entry) {
      haloGroup.visible = false;
      cameraSystem.clearSavedView();
      if (onSelectChange) onSelectChange(null);
      return;
    }

    // Compute world focus center & highlight radius
    const worldPos = new THREE.Vector3();
    entry.object.getWorldPosition(worldPos);
    const focusCenter = worldPos.clone().add(entry.targetOffset || new THREE.Vector3());

    tmpBox.setFromObject(entry.object);
    tmpBox.getSize(tmpSize);
    const radius = Math.max(2.6, Math.min(10.5, Math.max(tmpSize.x, tmpSize.z) * 0.55));
    haloGroup.scale.setScalar(radius);
    haloGroup.position.copy(focusCenter);
    haloGroup.visible = true;

    cameraSystem.focusOnObject(focusCenter, entry.cameraOffset, entry.isDynamic ? entry.object : null);
    if (onSelectChange) onSelectChange(entry);
  }

  function deselect(returnCamera = false) {
    selectedEntry = null;
    haloGroup.visible = false;
    if (returnCamera) {
      cameraSystem.returnToPreviousView();
    } else {
      cameraSystem.clearSavedView();
    }
    if (onSelectChange) onSelectChange(null);
  }

  function getHitEntry(clientX, clientY) {
    const rect = domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const targets = Array.from(meshToEntry.keys());
    const hits = raycaster.intersectObjects(targets, false);
    if (hits.length > 0) {
      return meshToEntry.get(hits[0].object) || null;
    }
    return null;
  }

  const onPointerDown = (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e) => {
    if (e.button !== 0) return;
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (dist > 5) return; // Ignore camera orbit drags
    const hit = getHitEntry(e.clientX, e.clientY);
    if (hit) {
      selectEntry(hit);
    }
  };

  let hoverThrottle = 0;
  const onPointerMove = (e) => {
    const now = performance.now();
    if (now - hoverThrottle < 75) return;
    hoverThrottle = now;
    const hit = getHitEntry(e.clientX, e.clientY);
    domElement.style.cursor = hit ? 'pointer' : 'grab';
  };

  domElement.addEventListener('pointerdown', onPointerDown);
  domElement.addEventListener('pointerup', onPointerUp);
  domElement.addEventListener('pointermove', onPointerMove);

  function update(timeSec) {
    if (selectedEntry && haloGroup.visible) {
      selectedEntry.object.getWorldPosition(tmpCenter);
      if (selectedEntry.targetOffset) tmpCenter.add(selectedEntry.targetOffset);
      haloGroup.position.copy(tmpCenter);
      haloRing1.rotation.z = timeSec * 0.7;
      haloRing2.rotation.z = -timeSec * 0.45;
      const pulse = 1.0 + Math.sin(timeSec * 3.0) * 0.045;
      haloRing1.scale.setScalar(pulse);
    }
  }

  function dispose() {
    domElement.removeEventListener('pointerdown', onPointerDown);
    domElement.removeEventListener('pointerup', onPointerUp);
    domElement.removeEventListener('pointermove', onPointerMove);
    haloRing1.geometry.dispose();
    haloRing1.material.dispose();
    haloRing2.geometry.dispose();
    haloRing2.material.dispose();
  }

  return {
    registerSelectable,
    refreshMeshIndex,
    selectEntry,
    deselect,
    getSelected: () => selectedEntry,
    update,
    dispose,
  };
}
