/* Import common progression once; never overwrite the legacy game's save. */
(() => {
  const old = 'scrap_kingdom_open_world_v3';
  const next = 'scrap_kingdom_open_world_v6_playground';
  try {
    if (localStorage.getItem(next) || localStorage.getItem(next + '_recovery') || localStorage.getItem(next + '_imported')) return;
    const raw = localStorage.getItem(old);
    if (!raw) return;
    const save = JSON.parse(raw);
    if (!save || ![3, 4, 5, 6].includes(save.schemaVersion) ||
        !Array.isArray(save.completedObjectives) || !Number.isFinite(save.score)) return;
    localStorage.setItem(next, raw);
    localStorage.setItem(next + '_imported', '1');
  } catch { /* no storage or unusable legacy record: leave it intact */ }
})();
