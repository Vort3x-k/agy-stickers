import { $, setDrawerOpen, showToast, state, t } from './state.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function makeSvgEl(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function buildUniformCuts(totalPx, count, marginPct) {
  const m = clamp(Number(marginPct) || 0, 0, 18) / 100;
  const start = Math.round(totalPx * m);
  const end = Math.max(start + count * 8, Math.round(totalPx * (1 - m)));
  const out = [start];
  for (let i = 1; i < count; i++) out.push(Math.round(start + ((end - start) * i) / count));
  out.push(end);
  return out;
}

export function createSplitModal({ callTool, refreshLibrary, uploadSingleOriginal }) {
  const queue = [];
  let active = null;
  let busy = false;

  function isOpen() {
    return !$('splitDrawer').classList.contains('hidden');
  }

  function getAutoProposal(analysis) {
    if (analysis?.detected) return analysis;
    if (analysis?.manualSuggestion && Array.isArray(analysis.manualSuggestion.colCuts) && Array.isArray(analysis.manualSuggestion.rowCuts)) {
      return analysis.manualSuggestion;
    }
    return null;
  }

  function currentCuts() {
    if (!active) return { colCuts: [0, 100], rowCuts: [0, 100] };
    const { width, height, rows, cols, marginPct, useAutoCuts, analysis } = active;
    const prop = getAutoProposal(analysis);
    if (
      useAutoCuts &&
      prop &&
      rows === prop.rows &&
      cols === prop.cols &&
      marginPct === 0 &&
      Array.isArray(prop.colCuts) &&
      Array.isArray(prop.rowCuts)
    ) {
      return { colCuts: prop.colCuts, rowCuts: prop.rowCuts };
    }
    return {
      colCuts: buildUniformCuts(width, cols, marginPct),
      rowCuts: buildUniformCuts(height, rows, marginPct),
    };
  }

  function renderPreviewOverlay() {
    if (!active) return;
    const svg = $('splitOverlaySvg');
    const { width: w, height: h, rows, cols } = active;
    const { colCuts, rowCuts } = currentCuts();

    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = '';

    // Scale stroke width & cell badge radius in real CSS pixels so 3x7 / 4K sheets stay crisp and readable!
    const rect = svg.getBoundingClientRect?.() || { width: 0, height: 0 };
    const dispW = rect.width > 40 ? rect.width : 340;
    const dispH = rect.height > 40 ? rect.height : Math.min(248, (dispW * h) / Math.max(1, w));
    const cssScale = Math.min(dispW / Math.max(1, w), dispH / Math.max(1, h));
    const pxToVb = cssScale > 0 ? 1 / cssScale : Math.max(w, h) / 340;

    const strokeW = clamp(1.5 * pxToVb, 1.5, Math.min(w, h) * 0.012);
    const casingW = strokeW * 2.1;
    const x0 = colCuts[0];
    const x1 = colCuts[colCuts.length - 1];
    const y0 = rowCuts[0];
    const y1 = rowCuts[rowCuts.length - 1];

    // Dim outer trimmed margin if inset > 0
    if (x0 > 0 || y0 > 0 || x1 < w || y1 < h) {
      const maskPath = `M0,0 H${w} V${h} H0 Z M${x0},${y0} V${y1} H${x1} V${y0} Z`;
      svg.appendChild(makeSvgEl('path', { d: maskPath, fill: 'rgba(10,12,18,0.44)', 'fill-rule': 'evenodd' }));
    }

    // Outer crop frame
    svg.appendChild(
      makeSvgEl('rect', {
        x: x0,
        y: y0,
        width: Math.max(1, x1 - x0),
        height: Math.max(1, y1 - y0),
        fill: 'none',
        stroke: 'rgba(0,0,0,0.55)',
        'stroke-width': casingW,
      }),
    );
    svg.appendChild(
      makeSvgEl('rect', {
        x: x0,
        y: y0,
        width: Math.max(1, x1 - x0),
        height: Math.max(1, y1 - y0),
        fill: 'none',
        stroke: '#ff7a45',
        'stroke-width': strokeW,
      }),
    );

    // Internal cut lines (dual-stroke for high contrast on both pure-white and pure-black sheets)
    for (let c = 1; c < colCuts.length - 1; c++) {
      const x = colCuts[c];
      svg.appendChild(makeSvgEl('line', { x1: x, y1: y0, x2: x, y2: y1, stroke: 'rgba(0,0,0,0.6)', 'stroke-width': casingW }));
      svg.appendChild(makeSvgEl('line', { x1: x, y1: y0, x2: x, y2: y1, stroke: '#ff6b35', 'stroke-width': strokeW, 'stroke-dasharray': `${strokeW * 3.5} ${strokeW * 2}` }));
    }
    for (let r = 1; r < rowCuts.length - 1; r++) {
      const y = rowCuts[r];
      svg.appendChild(makeSvgEl('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: 'rgba(0,0,0,0.6)', 'stroke-width': casingW }));
      svg.appendChild(makeSvgEl('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: '#ff6b35', 'stroke-width': strokeW, 'stroke-dasharray': `${strokeW * 3.5} ${strokeW * 2}` }));
    }

    // Compact cell index badges (1..N) scaled in CSS pixels (~6.5-8.5 CSS px) so high-density 3x7/6x4 grids stay legible!
    const minCell = Math.min((x1 - x0) / cols, (y1 - y0) / rows);
    const badgeR = clamp(7.2 * pxToVb, 5 * pxToVb, minCell * 0.19);
    const fontSize = Math.round(badgeR * 1.18);
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        idx++;
        const bx = colCuts[c] + badgeR + strokeW * 1.5;
        const by = rowCuts[r] + badgeR + strokeW * 1.5;
        svg.appendChild(makeSvgEl('circle', { cx: bx, cy: by, r: badgeR, fill: 'rgba(24,24,27,0.78)', stroke: 'rgba(255,255,255,0.8)', 'stroke-width': Math.max(1, strokeW * 0.55) }));
        const txt = makeSvgEl('text', {
          x: bx,
          y: by + fontSize * 0.36,
          'text-anchor': 'middle',
          fill: '#fffdf9',
          'font-size': fontSize,
          'font-weight': 700,
          'font-family': 'system-ui, -apple-system, sans-serif',
        });
        txt.textContent = String(idx);
        svg.appendChild(txt);
      }
    }
  }

  function renderModal() {
    if (!active) return;
    const L = t();
    const { analysis, rows, cols, marginPct, useAutoCuts, sourceKind, totalInQueue, queuePos } = active;
    const prop = getAutoProposal(analysis);
    const cells = rows * cols;
    const estCount =
      useAutoCuts && prop && rows === prop.rows && cols === prop.cols && active.skipEmpty
        ? prop.nonEmptyCount || cells
        : cells;

    $('txtSplitTitle').textContent =
      totalInQueue > 1 ? `${L.splitTitle} (${queuePos}/${totalInQueue})` : L.splitTitle;

    const pill = $('splitDetectPill');
    if (analysis?.detected) {
      pill.textContent = L.splitDetectedBadge(analysis.rows, analysis.cols, analysis.nonEmptyCount || analysis.totalCells);
      pill.className = 'status-pill ok';
    } else if (prop) {
      pill.textContent = L.splitManualSnapBadge(prop.rows, prop.cols, prop.nonEmptyCount || prop.totalCells);
      pill.className = 'status-pill ok';
    } else {
      pill.textContent = L.splitManualBadge(active.width, active.height);
      pill.className = 'status-pill';
    }

    $('splitRowsVal').textContent = String(rows);
    $('splitColsVal').textContent = String(cols);
    $('splitMarginRange').value = String(marginPct);
    $('splitMarginVal').textContent = `${marginPct}%`;

    const autoChip = $('btnSplitPresetAuto');
    autoChip.classList.toggle('hidden', !prop);
    autoChip.classList.toggle('active', Boolean(useAutoCuts && prop));
    autoChip.textContent = prop ? `${L.splitPresetAuto} (${prop.rows}×${prop.cols})` : L.splitPresetAuto;

    for (const btn of $('splitPresetRow').querySelectorAll('[data-grid]')) {
      const [pr, pc] = btn.dataset.grid.split('x').map(Number);
      const isAct = (!useAutoCuts || !prop) && rows === pr && cols === pc && marginPct === 0;
      btn.classList.toggle('active', isAct);
    }

    $('chkSplitTrim').checked = Boolean(active.trimMargins);
    $('chkSplitSkipEmpty').checked = Boolean(active.skipEmpty);
    const delRow = $('splitDeleteOrigRow');
    delRow.classList.toggle('hidden', sourceKind !== 'existing');
    $('chkSplitDeleteOrig').checked = Boolean(active.deleteOriginal);

    $('splitHint').textContent = analysis?.detected ? L.splitHintAuto : L.splitHintManual;
    $('btnSplitKeep').textContent = sourceKind === 'upload' ? L.btnSplitKeepOriginal : L.btnSplitCancel;
    $('btnSplitConfirm').textContent = busy ? L.splitRunning : L.btnSplitConfirm(estCount);

    for (const ctrl of $('splitDrawer').querySelectorAll('button, input')) {
      ctrl.disabled = busy;
    }

    renderPreviewOverlay();
  }

  function showNextInQueue({ preserveToast = false } = {}) {
    if (queue.length === 0) {
      active = null;
      busy = false;
      setDrawerOpen('splitDrawer', false);
      return;
    }
    const next = queue.shift();
    active = next;
    const img = $('splitPreviewImg');
    img.src = next.previewDataUrl;
    $('splitStageInner').style.aspectRatio = `${next.width} / ${next.height}`;
    if (!preserveToast) $('toast')?.classList.add('hidden');
    setDrawerOpen('splitDrawer', true);
    renderModal();
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => renderPreviewOverlay());
    }
  }

  function openSheetItem({ sourceKind, id = '', file = null, filename = 'sheet', previewDataUrl, analysis, totalInQueue = 1, queuePos = 1 }) {
    if (!analysis || !analysis.canSplit || !analysis.width || !analysis.height) {
      showToast(t().toastSplitUnsupported, 3000);
      return false;
    }
    const prop = getAutoProposal(analysis);
    const item = {
      sourceKind, // 'upload' | 'existing' | 'manual_file'
      id,
      file,
      filename,
      previewDataUrl,
      analysis,
      width: analysis.width,
      height: analysis.height,
      rows: prop ? prop.rows : 2,
      cols: prop ? prop.cols : 2,
      marginPct: 0,
      useAutoCuts: Boolean(prop),
      trimMargins: true,
      skipEmpty: true,
      deleteOriginal: sourceKind === 'existing',
      totalInQueue,
      queuePos,
    };
    if (active) {
      queue.push(item);
    } else {
      queue.unshift(item);
      showNextInQueue();
    }
    return true;
  }

  function openUploadQueue(items) {
    if (!Array.isArray(items) || items.length === 0) return;
    const total = items.length;
    items.forEach((it, idx) => {
      openSheetItem({
        sourceKind: 'upload',
        file: it.file,
        filename: it.file.name,
        previewDataUrl: it.dataUrl,
        analysis: it.analysis,
        totalInQueue: total,
        queuePos: idx + 1,
      });
    });
  }

  async function openForExistingSticker(id) {
    const L = t();
    try {
      showToast(L.toastSplitAnalyzing, 4000);
      const sc = await callTool('ui_analyze_sheet', { id });
      if (!sc || !sc.canSplit) {
        return void showToast(sc?.isAnimated ? L.toastSplitNoGif : L.toastSplitUnsupported, 3200);
      }
      setDrawerOpen('drawer', false);
      state.editingId = null;
      state.manualQueueMode = false;
      openSheetItem({
        sourceKind: 'existing',
        id: sc.id || id,
        filename: sc.filename || 'sheet',
        previewDataUrl: sc.previewDataUrl,
        analysis: sc,
      });
    } catch (err) {
      showToast(L.toastSplitFail(err.message), 3200);
    }
  }

  async function openForLocalFile(file) {
    if (!file) return;
    const L = t();
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image'));
        reader.readAsDataURL(file);
      });
      showToast(L.toastSplitAnalyzing, 4000);
      const sc = await callTool('ui_analyze_sheet', { data: dataUrl, filename: file.name });
      if (!sc || !sc.canSplit) {
        return void showToast(sc?.isAnimated ? L.toastSplitNoGif : L.toastSplitUnsupported, 3200);
      }
      openSheetItem({
        sourceKind: 'manual_file',
        file,
        filename: file.name,
        previewDataUrl: dataUrl,
        analysis: sc,
      });
    } catch (err) {
      showToast(L.toastSplitFail(err.message), 3200);
    }
  }

  async function handleConfirmSplit() {
    if (!active || busy) return;
    busy = true;
    renderModal();
    const L = t();
    try {
      // Always pass the exact previewed `colCuts / rowCuts` so confirmed cuts are 100% WYSIWYG!
      const cuts = currentCuts();
      const payload = {
        rows: active.rows,
        cols: active.cols,
        marginPct: active.marginPct,
        trimMargins: active.trimMargins,
        skipEmpty: active.skipEmpty,
        colCuts: cuts.colCuts,
        rowCuts: cuts.rowCuts,
        ...(active.sourceKind === 'existing'
          ? { id: active.id, deleteOriginal: active.deleteOriginal }
          : { data: active.previewDataUrl, filename: active.filename }),
      };
      const sc = await callTool('ui_split_sheet', payload);
      if (sc?.deletedOriginal && active.id) state.mediaCache.delete(active.id);
      await refreshLibrary();
      showToast(L.toastSplitDone(sc?.added || 0, sc?.duplicates || 0, sc?.skippedEmpty || 0), 4600);
      busy = false;
      showNextInQueue({ preserveToast: true });
    } catch (err) {
      busy = false;
      renderModal();
      showToast(L.toastSplitFail(err.message), 3600);
    }
  }

  async function handleKeepOrCancel() {
    if (!active || busy) return;
    const cur = active;
    if (cur.sourceKind === 'upload' && cur.file && typeof uploadSingleOriginal === 'function') {
      busy = true;
      renderModal();
      try {
        await uploadSingleOriginal(cur.file, cur.previewDataUrl);
      } finally {
        busy = false;
      }
    }
    showNextInQueue();
  }

  function closeAll() {
    if (busy) return;
    queue.length = 0;
    active = null;
    setDrawerOpen('splitDrawer', false);
  }

  function handleDismissCurrent() {
    if (!active || busy) return;
    if (active.sourceKind === 'upload') {
      showToast(t().btnSplitCancel, 1800);
    }
    showNextInQueue({ preserveToast: active.sourceKind === 'upload' });
  }

  function bindSplitEvents() {
    $('btnSplitClose').onclick = $('splitDrawerBackdrop').onclick = handleDismissCurrent;
    $('btnSplitKeep').onclick = handleKeepOrCancel;
    $('btnSplitConfirm').onclick = handleConfirmSplit;

    $('btnSplitPresetAuto').onclick = () => {
      const prop = getAutoProposal(active?.analysis);
      if (!active || !prop || busy) return;
      active.rows = prop.rows;
      active.cols = prop.cols;
      active.marginPct = 0;
      active.useAutoCuts = true;
      renderModal();
    };
    for (const btn of $('splitPresetRow').querySelectorAll('[data-grid]')) {
      btn.onclick = () => {
        if (!active || busy) return;
        const [r, c] = btn.dataset.grid.split('x').map(Number);
        active.rows = r;
        active.cols = c;
        active.marginPct = 0;
        active.useAutoCuts = false;
        renderModal();
      };
    }

    const step = (field, delta) => {
      if (!active || busy) return;
      const next = clamp(active[field] + delta, 1, 10);
      const other = field === 'rows' ? active.cols : active.rows;
      if (next * other < 2) return;
      active[field] = next;
      active.useAutoCuts = false;
      renderModal();
    };
    $('btnSplitRowsDec').onclick = () => step('rows', -1);
    $('btnSplitRowsInc').onclick = () => step('rows', 1);
    $('btnSplitColsDec').onclick = () => step('cols', -1);
    $('btnSplitColsInc').onclick = () => step('cols', 1);

    $('splitMarginRange').addEventListener('input', (e) => {
      if (!active || busy) return;
      active.marginPct = clamp(Number(e.target.value) || 0, 0, 12);
      active.useAutoCuts = false;
      renderModal();
    });
    $('chkSplitTrim').addEventListener('change', (e) => {
      if (!active) return;
      active.trimMargins = e.target.checked;
      renderModal();
    });
    $('chkSplitSkipEmpty').addEventListener('change', (e) => {
      if (!active) return;
      active.skipEmpty = e.target.checked;
      renderModal();
    });
    $('chkSplitDeleteOrig').addEventListener('change', (e) => {
      if (!active) return;
      active.deleteOriginal = e.target.checked;
    });
  }

  return {
    isOpen,
    openUploadQueue,
    openForExistingSticker,
    openForLocalFile,
    renderModal,
    closeAll,
    bindSplitEvents,
  };
}
