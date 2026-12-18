import * as THREE from 'three';

/**
 * Picking runs against a few dozen simple proxy volumes rather than the render meshes, and
 * checks the analytic island shape for occlusion, so hovering stays cheap at any detail level.
 */
export class Picker {
  constructor(ctx, camera, pipeline) {
    Object.assign(this, { ctx, camera, pipeline });
    this.items = ctx.selectables; this.ray = new THREE.Raycaster(); this.current = null; this.hover = null; this.level = 0; this.found = new Set(); this.parent = new THREE.Matrix4();
    const m = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), bx = new THREE.BoxGeometry(), cy = new THREE.CylinderGeometry(0.5, 0.5, 1, 28), rg = new THREE.CylinderGeometry(0.5, 0.5, 1, 36, 1, true);
    for (const it of this.items) it.meshes = it.proxy.map((p) => { const q = new THREE.Mesh(p.ring ? rg : p.cyl ? cy : bx, m); q.position.set(...p.c); q.scale.set(...p.s); q.updateMatrix(); return q; });
  }
  pick(nx, ny) {
    this.ray.setFromCamera({ x: nx, y: ny }, this.camera);
    let best = null, dist = 1e9;
    for (const it of this.items) {
      if (it.id === 'whale' && !it.parent.visible) continue;
      const P = (it.parent ?? this.ctx.root).matrixWorld;
      for (const m of it.meshes) { m.matrixWorld.multiplyMatrices(P, m.matrix); const h = this.ray.intersectObject(m, false); if (h.length && h[0].distance < dist) { dist = h[0].distance; best = it; } }
    }
    if (!best) return null;
    const { origin: o, direction: d } = this.ray.ray, y = this.ctx.root.position.y;
    for (let t = 0.5; t < dist - 1; t += 0.6) if (this.ctx.layout.isSolid(o.x + d.x * t, o.y + d.y * t - y, o.z + d.z * t, 0)) return null;
    return best;
  }
  select(it) { this.current = it; this.pipeline.selection = it ? it.objects : []; if (it) this.found.add(it.id); this.level = 0; }
  update(dt) { this.level += ((this.current ? 1 : 0) - this.level) * (1 - Math.exp(-4 * dt)); this.pipeline.selectionAmount = this.level; }
}
