import { state } from './state.js';

/**
 * Batched media loader: packs up to 12 visible stickers into 1 single MCP RPC.
 */
export function createMediaLoader(callTool) {
  const pendingTargets = new Map();
  const inflightTargets = new Map();
  let batchFlushTimer = null;
  let activeBatches = 0;

  function applyMediaUrlToDom(id, url, extraImgs = []) {
    for (const img of extraImgs) {
      if (img.isConnected && (!img.dataset.id || img.dataset.id === id) && img.getAttribute('src') !== url) img.src = url;
    }
    for (const img of document.querySelectorAll('img[data-id]')) {
      if (img.dataset.id === id && img.getAttribute('src') !== url) img.src = url;
    }
  }

  function pumpMediaQueue() {
    while (activeBatches < 3 && pendingTargets.size > 0) {
      const ids = [];
      for (const [id, set] of pendingTargets) {
        const alive = new Set([...set].filter((img) => img.isConnected && (!img.dataset.id || img.dataset.id === id)));
        pendingTargets.delete(id);
        if (alive.size === 0) continue;
        if (state.mediaCache.has(id)) {
          applyMediaUrlToDom(id, state.mediaCache.get(id), alive);
          continue;
        }
        if (inflightTargets.has(id)) {
          for (const img of alive) inflightTargets.get(id).add(img);
          continue;
        }
        inflightTargets.set(id, alive);
        ids.push(id);
        if (ids.length >= 12) break;
      }
      if (ids.length === 0) break;

      activeBatches++;
      callTool('ui_media_batch', { ids })
        .then((sc) => {
          const map = sc?.items || {};
          const liveIds = new Set(state.stickers.map((s) => s.id));
          for (const id of ids) {
            if (!map[id] || !liveIds.has(id)) continue;
            if (state.mediaCache.has(id)) state.mediaCache.delete(id);
            while (state.mediaCache.size >= 512) {
              const oldest = state.mediaCache.keys().next().value;
              if (oldest === undefined) break;
              state.mediaCache.delete(oldest);
            }
            state.mediaCache.set(id, map[id]);
            applyMediaUrlToDom(id, map[id], inflightTargets.get(id) || []);
          }
        })
        .catch(() => {})
        .finally(() => {
          for (const id of ids) inflightTargets.delete(id);
          activeBatches--;
          pumpMediaQueue();
        });
    }
  }

  function enqueueMedia(id, imgEl) {
    imgEl.dataset.id = id;
    if (state.mediaCache.has(id)) return void (imgEl.src = state.mediaCache.get(id));
    if (inflightTargets.has(id)) return void inflightTargets.get(id).add(imgEl);
    if (!pendingTargets.has(id)) pendingTargets.set(id, new Set());
    pendingTargets.get(id).add(imgEl);
    if (!batchFlushTimer) {
      batchFlushTimer = setTimeout(() => {
        batchFlushTimer = null;
        pumpMediaQueue();
      }, 12);
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const img = entry.target;
        observer.unobserve(img);
        if (img.dataset.id) enqueueMedia(img.dataset.id, img);
      }
    },
    { rootMargin: '140px' },
  );

  return {
    enqueueMedia,
    clearPending: () => {
      for (const [id, set] of pendingTargets) {
        const keep = new Set([...set].filter((img) => img.isConnected && img.closest?.('#drawer, #ctxCard')));
        if (keep.size > 0) pendingTargets.set(id, keep);
        else pendingTargets.delete(id);
      }
    },
    observeImg: (img) => observer.observe(img),
  };
}
