// Registry of interactive landmarks and mechanical assemblies

export function createSelectableRegistry() {
  const entries = [];
  const meshToEntry = new Map();

  function register({ id, object, title, category, description, specs = {}, focusOffset, focusTargetOffset, isMechanical = false }) {
    const entry = {
      id,
      object,
      title,
      category,
      description,
      specs,
      focusOffset,
      focusTargetOffset,
      isMechanical
    };
    entries.push(entry);
    object.traverse((child) => {
      if (child.isMesh) {
        meshToEntry.set(child, entry);
      }
    });
    return entry;
  }

  function findFromMesh(mesh) {
    let cur = mesh;
    while (cur) {
      if (meshToEntry.has(cur)) return meshToEntry.get(cur);
      cur = cur.parent;
    }
    return null;
  }

  function getPickables() {
    return Array.from(meshToEntry.keys());
  }

  return { entries, register, findFromMesh, getPickables };
}
