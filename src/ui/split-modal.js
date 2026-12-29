import { $, setDrawerOpen, showToast, state, t } from './state.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function maxGridForDim(dimPx) {
  return Math.min(10, Math.max(1, Math.floor((Number(dimPx) || 0) / 8)));
}

function makeSvgEl(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function buildUniformCuts(totalPx, count, marginPct) {
  const safeTotal = Math.max(8, Math.floor(Number(totalPx) || 8));
  const safeCount = clamp(Math.round(Number(count) || 1), 1, Math.max(1, Math.floor(safeTotal / 8)));
  const m = clamp(Number(marginPct) || 0, 0, 18) / 100;
  const start = clamp(Math.round(safeTotal * m), 0, Math.max(0, safeTotal - safeCount * 8));
  const end = clamp(Math.round(safeTotal * (1 - m)), Math.min(safeTotal, start + safeCount * 8), safeTotal);
  const out = [start];
  for (let i = 1; i < safeCount; i++) out.push(Math.round(start + ((end - start) * i) / safeCount));
  out.push(end);
  return out;
}

function getAutoProposal(analysis) {
  if (analysis?.detected) return analysis;
  if (analysis?.manualSuggestion && Array.isArray(analysis.manualSuggestion.colCuts) && Array.isArray(analysis.manualSuggestion.rowCuts)) {
    return analysis.manualSuggestion;
  }
  return null;
}

function computeItemCuts(item) {
  if (!item) return { colCuts: [0, 100], rowCuts: [0, 100] };
  const { width, height, rows, cols, marginPct, useAutoCuts, analysis, customColCuts, customRowCuts } = item;
  if (
    Array.isArray(customColCuts) &&
    customColCuts.length === cols + 1 &&
    Array.isArray(customRowCuts) &&
    customRowCuts.length === rows + 1
  ) {
    return { colCuts: customColCuts, rowCuts: customRowCuts };
  }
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

function getExcludedSet(item) {
  return item?.excludedCells instanceof Set ? item.excludedCells : new Set();
}

function estimateItemTiles(item) {
  if (!item) return 0;
  const cells = item.rows * item.cols;
  const excluded = getExcludedSet(item).size;
  if (excluded > 0) return Math.max(0, cells - excluded);
  const prop = getAutoProposal(item.analysis);
  if (!item.customColCuts && item.useAutoCuts && prop && item.rows === prop.rows && item.cols === prop.cols && item.skipEmpty) {
    return prop.nonEmptyCount || cells;
  }
  return cells;
}

function renderMiniOverlaySvg(svg, item) {
  const { width: w, height: h } = item;
  const { colCuts, rowCuts } = computeItemCuts(item);
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.innerHTML = '';

  const strokeW = Math.max(2, Math.max(w, h) * 0.014);
  const casingW = strokeW * 2;
  const x0 = colCuts[0];
  const x1 = colCuts[colCuts.length - 1];
  const y0 = rowCuts[0];
  const y1 = rowCuts[rowCuts.length - 1];
  const lineColor = item.selected ? '#ff6b35' : '#38bdf8';

  if (x0 > 0 || y0 > 0 || x1 < w || y1 < h) {
    const maskPath = `M0,0 H${w} V${h} H0 Z M${x0},${y0} V${y1} H${x1} V${y0} Z`;
    svg.appendChild(makeSvgEl('path', { d: maskPath, fill: 'rgba(10,12,18,0.44)', 'fill-rule': 'evenodd' }));
  }

  svg.appendChild(makeSvgEl('rect', { x: x0, y: y0, width: Math.max(1, x1 - x0), height: Math.max(1, y1 - y0), fill: 'none', stroke: 'rgba(0,0,0,0.6)', 'stroke-width': casingW }));
  svg.appendChild(makeSvgEl('rect', { x: x0, y: y0, width: Math.max(1, x1 - x0), height: Math.max(1, y1 - y0), fill: 'none', stroke: lineColor, 'stroke-width': strokeW }));

  for (let c = 1; c < colCuts.length - 1; c++) {
    const x = colCuts[c];
    svg.appendChild(makeSvgEl('line', { x1: x, y1: y0, x2: x, y2: y1, stroke: 'rgba(0,0,0,0.6)', 'stroke-width': casingW }));
    svg.appendChild(makeSvgEl('line', { x1: x, y1: y0, x2: x, y2: y1, stroke: lineColor, 'stroke-width': strokeW, 'stroke-dasharray': `${strokeW * 3} ${strokeW * 2}` }));
  }
  for (let r = 1; r < rowCuts.length - 1; r++) {
    const y = rowCuts[r];
    svg.appendChild(makeSvgEl('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: 'rgba(0,0,0,0.6)', 'stroke-width': casingW }));
    svg.appendChild(makeSvgEl('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: lineColor, 'stroke-width': strokeW, 'stroke-dasharray': `${strokeW * 3} ${strokeW * 2}` }));
  }

  const excluded = getExcludedSet(item);
  if (excluded.size > 0) {
    for (const key of excluded) {
      const [rr, cc] = key.split(',').map(Number);
      if (rr >= 0 && rr < item.rows && cc >= 0 && cc < item.cols) {
        const cx0 = colCuts[cc];
        const cx1 = colCuts[cc + 1];
        const cy0 = rowCuts[rr];
        const cy1 = rowCuts[rr + 1];
        svg.appendChild(makeSvgEl('rect', { x: cx0, y: cy0, width: Math.max(1, cx1 - cx0), height: Math.max(1, cy1 - cy0), fill: 'rgba(15,18,24,0.68)' }));
        svg.appendChild(makeSvgEl('line', { x1: cx0, y1: cy0, x2: cx1, y2: cy1, stroke: '#ef4444', 'stroke-width': strokeW }));
        svg.appendChild(makeSvgEl('line', { x1: cx1, y1: cy0, x2: cx0, y2: cy1, stroke: '#ef4444', 'stroke-width': strokeW }));
      }
    }
  }
}

export function createSplitModal({ callTool, refreshLibrary, uploadSingleOriginal }) {
  // Modes: 'closed' | 'single' | 'batch' | 'batch_tweak'
  let mode = 'closed';
  let active = null; // current item in 'single' or 'batch_tweak'
  let batchItems = []; // items shown in unified 'batch' checklist
  let tweakIndex = -1; // index inside batchItems when mode === 'batch_tweak'
  let busy = false;
  let busyText = '';
  let queuedUploads = [];
  let analyzeSeq = 0;
  let dragState = null; // { axis: 'col'|'row', index: number, pointerId: number }
  let activeDragHandlers = null; // { svg, onDragMove, finishDrag }

  function cancelActiveDrag() {
    const pid = dragState?.pointerId;
    dragState = null;
    if (activeDragHandlers) {
      const { svg, onDragMove, finishDrag } = activeDragHandlers;
      activeDragHandlers = null;
      try {
        if (pid !== undefined) svg?.releasePointerCapture?.(pid);
      } catch {}
      if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
        window.removeEventListener('pointermove', onDragMove);
        window.removeEventListener('pointerup', finishDrag);
        window.removeEventListener('pointercancel', finishDrag);
      }
    }
  }

  function isOpen() {
    return !$('splitDrawer').classList.contains('hidden');
  }

  function buildItem({ sourceKind, id = '', file = null, filename = 'sheet', previewDataUrl, analysis, tier = 'high' }) {
    const prop = getAutoProposal(analysis);
    const maxRows = maxGridForDim(analysis.height);
    const maxCols = maxGridForDim(analysis.width);
    return {
      sourceKind, // 'upload' | 'existing' | 'manual_file'
      id,
      file,
      filename,
      previewDataUrl,
      analysis,
      tier, // 'high' | 'uncertain'
      selected: tier === 'high',
      width: analysis.width,
      height: analysis.height,
      rows: clamp(prop ? prop.rows : 2, 1, maxRows),
      cols: clamp(prop ? prop.cols : 2, 1, maxCols),
      marginPct: 0,
      useAutoCuts: Boolean(prop),
      customColCuts: null,
      customRowCuts: null,
      excludedCells: new Set(),
      trimMargins: true,
      skipEmpty: true,
      deleteOriginal: false,
    };
  }

  function renderPreviewOverlay() {
    if (!active || (mode !== 'single' && mode !== 'batch_tweak')) return;
    const svg = $('splitOverlaySvg');
    const { width: w, height: h, rows, cols } = active;
    const { colCuts, rowCuts } = computeItemCuts(active);
    const excluded = getExcludedSet(active);

    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = '';

    // Scale stroke width, drag hit-zones & cell badge radius in real CSS pixels so 320px WeChat & 4K sheets both feel crisp!
    const rect = svg.getBoundingClientRect?.() || { width: 0, height: 0 };
    const dispW = rect.width > 40 ? rect.width : 340;
    const dispH = rect.height > 40 ? rect.height : Math.min(248, (dispW * h) / Math.max(1, w));
    const cssScale = Math.min(dispW / Math.max(1, w), dispH / Math.max(1, h));
    const pxToVb = cssScale > 0 ? 1 / cssScale : Math.max(w, h) / 340;

    const strokeW = clamp(1.5 * pxToVb, 1.2, Math.min(w, h) * 0.012);
    const casingW = strokeW * 2.1;
    const hitW = clamp(14 * pxToVb, 10, Math.min(w, h) * 0.08);
    const x0 = colCuts[0];
    const x1 = colCuts[colCuts.length - 1];
    const y0 = rowCuts[0];
    const y1 = rowCuts[rowCuts.length - 1];

    // 1. Dark outer crop mask when outer border lines are dragged inward or auto-trimmed (e.g. clipped half-rows!)
    if (x0 > 0 || y0 > 0 || x1 < w || y1 < h) {
      const maskPath = `M0,0 H${w} V${h} H0 Z M${x0},${y0} V${y1} H${x1} V${y0} Z`;
      svg.appendChild(makeSvgEl('path', { d: maskPath, fill: 'rgba(10,12,18,0.56)', 'fill-rule': 'evenodd', 'pointer-events': 'none' }));
    }

    // 2. Clickable cells (click any cell to toggle exclude / restore!)
    const minCell = Math.min((x1 - x0) / cols, (y1 - y0) / rows);
    const badgeR = clamp(7.2 * pxToVb, 4.5 * pxToVb, minCell * 0.21);
    const fontSize = Math.round(badgeR * 1.18);
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const key = `${r},${c}`;
        const isExcl = excluded.has(key);
        const cx0 = colCuts[c];
        const cx1 = colCuts[c + 1];
        const cy0 = rowCuts[r];
        const cy1 = rowCuts[r + 1];
        const cw = Math.max(1, cx1 - cx0);
        const ch = Math.max(1, cy1 - cy0);

        svg.appendChild(
          makeSvgEl('rect', {
            class: `split-cell-hit${isExcl ? ' is-excluded' : ''}`,
            'data-cell': key,
            x: cx0,
            y: cy0,
            width: cw,
            height: ch,
            fill: isExcl ? 'rgba(15,18,24,0.68)' : 'transparent',
          }),
        );

        const bx = cx0 + badgeR + strokeW * 1.4;
        const by = cy0 + badgeR + strokeW * 1.4;
        if (isExcl) {
          const pad = Math.min(cw, ch) * 0.16;
          svg.appendChild(makeSvgEl('line', { x1: cx0 + pad, y1: cy0 + pad, x2: cx1 - pad, y2: cy1 - pad, stroke: 'rgba(239,68,68,0.85)', 'stroke-width': strokeW * 1.1, 'pointer-events': 'none' }));
          svg.appendChild(makeSvgEl('line', { x1: cx1 - pad, y1: cy0 + pad, x2: cx0 + pad, y2: cy1 - pad, stroke: 'rgba(239,68,68,0.85)', 'stroke-width': strokeW * 1.1, 'pointer-events': 'none' }));
          svg.appendChild(makeSvgEl('circle', { cx: bx, cy: by, r: badgeR, fill: 'rgba(220,38,38,0.9)', stroke: 'rgba(255,255,255,0.85)', 'stroke-width': Math.max(0.8, strokeW * 0.5), 'pointer-events': 'none' }));
          const xTxt = makeSvgEl('text', { x: bx, y: by + fontSize * 0.36, 'text-anchor': 'middle', fill: '#fffdf9', 'font-size': fontSize, 'font-weight': 800, 'font-family': 'system-ui, -apple-system, sans-serif', 'pointer-events': 'none' });
          xTxt.textContent = '×';
          svg.appendChild(xTxt);
        } else {
          idx++;
          svg.appendChild(makeSvgEl('circle', { cx: bx, cy: by, r: badgeR, fill: 'rgba(24,24,27,0.78)', stroke: 'rgba(255,255,255,0.8)', 'stroke-width': Math.max(0.8, strokeW * 0.55), 'pointer-events': 'none' }));
          const txt = makeSvgEl('text', {
            x: bx,
            y: by + fontSize * 0.36,
            'text-anchor': 'middle',
            fill: '#fffdf9',
            'font-size': fontSize,
            'font-weight': 700,
            'font-family': 'system-ui, -apple-system, sans-serif',
            'pointer-events': 'none',
          });
          txt.textContent = String(idx);
          svg.appendChild(txt);
        }
      }
    }

    // 3. Visual grid outer border + inner cut lines (highlight dragged line in bright cyan!)
    const isLineActive = (axis, i) => Boolean(dragState && dragState.axis === axis && dragState.index === i);
    const drawLine = (xA, yA, xB, yB, axis, i, dashed) => {
      const act = isLineActive(axis, i);
      const col = act ? '#38bdf8' : '#ff6b35';
      const sw = act ? strokeW * 1.45 : strokeW;
      svg.appendChild(makeSvgEl('line', { x1: xA, y1: yA, x2: xB, y2: yB, stroke: 'rgba(0,0,0,0.65)', 'stroke-width': sw * 2, 'pointer-events': 'none' }));
      const attrs = { x1: xA, y1: yA, x2: xB, y2: yB, stroke: col, 'stroke-width': sw, 'pointer-events': 'none' };
      if (dashed && !act) attrs['stroke-dasharray'] = `${strokeW * 3.5} ${strokeW * 2}`;
      svg.appendChild(makeSvgEl('line', attrs));
    };

    for (let c = 0; c < colCuts.length; c++) {
      const x = colCuts[c];
      const isOuter = c === 0 || c === colCuts.length - 1;
      drawLine(x, y0, x, y1, 'col', c, !isOuter);
    }
    for (let r = 0; r < rowCuts.length; r++) {
      const y = rowCuts[r];
      const isOuter = r === 0 || r === rowCuts.length - 1;
      drawLine(x0, y, x1, y, 'row', r, !isOuter);
    }

    // 4. Wide interactive drag hit zones (painted first) + visible grip pills (painted on top, centered in an interior row/col so grips NEVER collide with orthogonal cut lines!)
    const gripThick = clamp(4.2 * pxToVb, 2.6, Math.min(w, h) * 0.03);
    const gripLong = clamp(16 * pxToVb, 10, Math.min(w, h) * 0.14);
    const midRowIdx = Math.floor((rows - 1) / 2);
    const midColIdx = Math.floor((cols - 1) / 2);
    const gripY = (rowCuts[midRowIdx] + rowCuts[midRowIdx + 1]) / 2;
    const gripX = (colCuts[midColIdx] + colCuts[midColIdx + 1]) / 2;
    const gripRowSpan = Math.max(6, rowCuts[midRowIdx + 1] - rowCuts[midRowIdx]);
    const gripColSpan = Math.max(6, colCuts[midColIdx + 1] - colCuts[midColIdx]);

    for (let c = 0; c < colCuts.length; c++) {
      const x = colCuts[c];
      svg.appendChild(
        makeSvgEl('line', {
          class: 'split-drag-line split-drag-col',
          'data-axis': 'col',
          'data-index': c,
          x1: x,
          y1: c === 0 || c === colCuts.length - 1 ? 0 : y0,
          x2: x,
          y2: c === 0 || c === colCuts.length - 1 ? h : y1,
          stroke: 'transparent',
          'stroke-width': hitW,
        }),
      );
    }

    for (let r = 0; r < rowCuts.length; r++) {
      const y = rowCuts[r];
      svg.appendChild(
        makeSvgEl('line', {
          class: 'split-drag-line split-drag-row',
          'data-axis': 'row',
          'data-index': r,
          x1: r === 0 || r === rowCuts.length - 1 ? 0 : x0,
          y1: y,
          x2: r === 0 || r === rowCuts.length - 1 ? w : x1,
          y2: y,
          stroke: 'transparent',
          'stroke-width': hitW,
        }),
      );
    }

    const vGripH = Math.min(gripLong, gripRowSpan * 0.52);
    for (let c = 0; c < colCuts.length; c++) {
      const x = colCuts[c];
      const act = isLineActive('col', c);
      const gx = clamp(x - gripThick / 2, 0, Math.max(0, w - gripThick));
      svg.appendChild(
        makeSvgEl('rect', {
          class: `split-grip split-drag-col${act ? ' is-dragging' : ''}`,
          'data-axis': 'col',
          'data-index': c,
          x: gx,
          y: clamp(gripY - vGripH / 2, 0, Math.max(0, h - vGripH)),
          width: gripThick,
          height: vGripH,
          rx: gripThick / 2,
          fill: act ? '#38bdf8' : '#fffdf9',
          stroke: act ? '#0369a1' : '#ff6b35',
          'stroke-width': Math.max(0.9, strokeW * 0.7),
        }),
      );
    }

    const hGripW = Math.min(gripLong, gripColSpan * 0.52);
    for (let r = 0; r < rowCuts.length; r++) {
      const y = rowCuts[r];
      const act = isLineActive('row', r);
      const gy = clamp(y - gripThick / 2, 0, Math.max(0, h - gripThick));
      svg.appendChild(
        makeSvgEl('rect', {
          class: `split-grip split-drag-row${act ? ' is-dragging' : ''}`,
          'data-axis': 'row',
          'data-index': r,
          x: clamp(gripX - hGripW / 2, 0, Math.max(0, w - hGripW)),
          y: gy,
          width: hGripW,
          height: gripThick,
          rx: gripThick / 2,
          fill: act ? '#38bdf8' : '#fffdf9',
          stroke: act ? '#0369a1' : '#ff6b35',
          'stroke-width': Math.max(0.9, strokeW * 0.7),
        }),
      );
    }
  }

  function renderBatchView() {
    const L = t();
    $('splitBatchView').classList.remove('hidden');
    $('splitSingleView').classList.add('hidden');

    $('txtSplitTitle').textContent = L.splitBatchTitle;
    const pill = $('splitDetectPill');
    pill.textContent = L.splitBatchBadge(batchItems.length);
    pill.className = 'status-pill ok';

    $('splitBatchHint').textContent = L.splitBatchHint;

    const highItems = batchItems.map((it, idx) => ({ it, idx })).filter((x) => x.it.tier === 'high');
    const uncItems = batchItems.map((it, idx) => ({ it, idx })).filter((x) => x.it.tier !== 'high');

    const btnHigh = $('btnSplitBatchHigh');
    const btnAll = $('btnSplitBatchAll');
    const btnNone = $('btnSplitBatchNone');
    btnHigh.textContent = L.splitBatchBtnHigh;
    btnAll.textContent = L.splitBatchBtnAll;
    btnNone.textContent = L.splitBatchBtnNone;
    btnHigh.classList.toggle('hidden', highItems.length === 0 || uncItems.length === 0);

    const selCount = batchItems.filter((it) => it.selected).length;
    const keepCount = batchItems.length - selCount;
    const estTotalTiles = batchItems.filter((it) => it.selected).reduce((s, it) => s + estimateItemTiles(it), 0);

    const isOnlyHigh = highItems.length > 0 && batchItems.every((it) => it.selected === (it.tier === 'high'));
    btnHigh.classList.toggle('active', isOnlyHigh && uncItems.length > 0);
    btnAll.classList.toggle('active', selCount === batchItems.length && batchItems.length > 0);
    btnNone.classList.toggle('active', selCount === 0);

    const container = $('splitBatchSections');
    container.innerHTML = '';

    const buildGroup = (title, sub, list) => {
      if (list.length === 0) return;
      const grp = document.createElement('div');
      grp.className = 'split-batch-group';
      const hd = document.createElement('div');
      hd.className = 'split-batch-group-hd';
      const hdTitle = document.createElement('span');
      hdTitle.textContent = `${title} (${list.length})`;
      const hdSub = document.createElement('span');
      hdSub.className = 'split-batch-group-sub';
      hdSub.textContent = sub;
      hd.appendChild(hdTitle);
      hd.appendChild(hdSub);
      grp.appendChild(hd);

      const grid = document.createElement('div');
      grid.className = 'split-batch-grid';
      for (const { it, idx } of list) {
        const card = document.createElement('div');
        card.className = `split-bcard${it.selected ? ' selected' : ''}`;
        card.dataset.idx = String(idx);

        const thumb = document.createElement('div');
        thumb.className = 'split-bcard-thumb';
        const inner = document.createElement('div');
        inner.className = 'split-bcard-inner';
        inner.style.aspectRatio = `${it.width} / ${it.height}`;
        const img = document.createElement('img');
        img.src = it.previewDataUrl;
        img.alt = it.filename;
        img.draggable = false;
        const ov = makeSvgEl('svg', { class: 'split-bcard-ov' });
        renderMiniOverlaySvg(ov, it);
        inner.appendChild(img);
        inner.appendChild(ov);
        thumb.appendChild(inner);

        const chk = document.createElement('span');
        chk.className = 'split-bcard-chk';
        chk.textContent = it.selected ? '✓' : '';
        thumb.appendChild(chk);
        card.appendChild(thumb);

        const meta = document.createElement('div');
        meta.className = 'split-bcard-meta';
        const info = document.createElement('div');
        info.className = 'split-bcard-info';
        const nameEl = document.createElement('div');
        nameEl.className = 'split-bcard-name';
        nameEl.textContent = it.filename;
        nameEl.title = it.filename;
        const subEl = document.createElement('div');
        subEl.className = 'split-bcard-sub';
        subEl.textContent = it.selected
          ? L.splitBatchCardSplit(it.rows, it.cols, estimateItemTiles(it))
          : L.splitBatchCardKeep(it.rows, it.cols);
        info.appendChild(nameEl);
        info.appendChild(subEl);

        const tweakBtn = document.createElement('button');
        tweakBtn.type = 'button';
        tweakBtn.className = 'split-bcard-edit';
        tweakBtn.textContent = L.splitBatchBtnTweak;
        tweakBtn.onclick = (e) => {
          e.stopPropagation();
          if (busy) return;
          enterBatchTweak(idx);
        };

        meta.appendChild(info);
        meta.appendChild(tweakBtn);
        card.appendChild(meta);

        card.onclick = () => {
          if (busy) return;
          it.selected = !it.selected;
          renderModal();
        };

        grid.appendChild(card);
      }
      grp.appendChild(grid);
      container.appendChild(grp);
    };

    buildGroup(L.splitBatchGroupHigh, L.splitBatchGroupHighSub, highItems);
    buildGroup(L.splitBatchGroupUncertain, L.splitBatchGroupUncertainSub, uncItems);

    $('btnSplitKeep').textContent = L.splitBatchKeepAllBtn;
    if (busy) {
      $('btnSplitConfirm').textContent = busyText || L.splitRunning;
    } else if (selCount > 0 && keepCount > 0) {
      $('btnSplitConfirm').textContent = L.splitBatchConfirmMixed(selCount, keepCount);
    } else if (selCount > 0) {
      $('btnSplitConfirm').textContent = L.splitBatchConfirmSplitOnly(selCount, estTotalTiles);
    } else {
      $('btnSplitConfirm').textContent = L.splitBatchConfirmKeepOnly(keepCount);
    }

    for (const ctrl of $('splitDrawer').querySelectorAll('button, input')) {
      ctrl.disabled = busy;
    }
  }

  function renderSingleView() {
    if (!active) return;
    const L = t();
    $('splitBatchView').classList.add('hidden');
    $('splitSingleView').classList.remove('hidden');

    const { analysis, rows, cols, marginPct, useAutoCuts, sourceKind } = active;
    const prop = getAutoProposal(analysis);
    const estCount = estimateItemTiles(active);

    $('txtSplitTitle').textContent = mode === 'batch_tweak' ? active.filename : L.splitTitle;

    const pill = $('splitDetectPill');
    const hasCustom = Boolean(active.customColCuts || active.customRowCuts || getExcludedSet(active).size > 0);
    if (hasCustom) {
      pill.textContent = L.splitCustomBadge(rows, cols, estCount);
      pill.className = 'status-pill ok';
    } else if (analysis?.detected) {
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
    autoChip.classList.toggle('active', Boolean(useAutoCuts && prop && !hasCustom));
    autoChip.textContent = prop ? `${L.splitPresetAuto} (${prop.rows}×${prop.cols})` : L.splitPresetAuto;

    const resetChip = $('btnSplitResetCustom');
    if (resetChip) {
      resetChip.classList.toggle('hidden', !hasCustom);
      resetChip.textContent = L.splitResetCustom;
    }

    for (const btn of $('splitPresetRow').querySelectorAll('[data-grid]')) {
      const [pr, pc] = btn.dataset.grid.split('x').map(Number);
      const isAct = (!useAutoCuts || !prop) && !hasCustom && rows === pr && cols === pc && marginPct === 0;
      btn.classList.toggle('active', isAct);
    }

    $('chkSplitTrim').checked = Boolean(active.trimMargins);
    $('chkSplitSkipEmpty').checked = Boolean(active.skipEmpty);
    const delRow = $('splitDeleteOrigRow');
    delRow.classList.toggle('hidden', sourceKind !== 'existing');
    $('chkSplitDeleteOrig').checked = Boolean(active.deleteOriginal);

    $('splitHint').textContent = analysis?.detected ? L.splitHintAuto : L.splitHintManual;
    if (mode === 'batch_tweak') {
      $('btnSplitKeep').textContent = L.splitBatchBackToList;
      $('btnSplitConfirm').textContent = L.splitBatchSaveAndBack;
    } else {
      $('btnSplitKeep').textContent = sourceKind === 'upload' ? L.btnSplitKeepOriginal : L.btnSplitCancel;
      $('btnSplitConfirm').textContent = busy ? L.splitRunning : L.btnSplitConfirm(estCount);
    }

    for (const ctrl of $('splitDrawer').querySelectorAll('button, input')) {
      ctrl.disabled = busy;
    }
    if (!busy) {
      const maxRows = maxGridForDim(active.height);
      const maxCols = maxGridForDim(active.width);
      const incR = $('btnSplitRowsInc');
      const incC = $('btnSplitColsInc');
      const decR = $('btnSplitRowsDec');
      const decC = $('btnSplitColsDec');
      if (incR) incR.disabled = rows >= maxRows;
      if (incC) incC.disabled = cols >= maxCols;
      if (decR) decR.disabled = rows <= 1 || (rows - 1) * cols < 2;
      if (decC) decC.disabled = cols <= 1 || rows * (cols - 1) < 2;
      for (const btn of $('splitPresetRow').querySelectorAll('[data-grid]')) {
        const [pr, pc] = btn.dataset.grid.split('x').map(Number);
        if (pr > maxRows || pc > maxCols) btn.disabled = true;
      }
      if ((mode === 'single' || mode === 'batch_tweak') && estCount <= 0) {
        $('btnSplitConfirm').disabled = true;
      }
    }

    renderPreviewOverlay();
  }

  function renderModal() {
    if (mode === 'batch') renderBatchView();
    else if (mode === 'single' || mode === 'batch_tweak') renderSingleView();
  }

  function showSingleItem(item, targetMode = 'single', { preserveToast = false } = {}) {
    active = item;
    mode = targetMode;
    const img = $('splitPreviewImg');
    img.src = item.previewDataUrl;
    $('splitStageInner').style.aspectRatio = `${item.width} / ${item.height}`;
    if (!preserveToast) $('toast')?.classList.add('hidden');
    setDrawerOpen('splitDrawer', true);
    renderModal();
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => renderPreviewOverlay());
    }
  }

  function enterBatchTweak(idx) {
    const orig = batchItems[idx];
    if (!orig) return;
    tweakIndex = idx;
    // Clone editable fields deeply so "Back to List" discards uncommitted edits cleanly
    const draft = {
      ...orig,
      customColCuts: Array.isArray(orig.customColCuts) ? [...orig.customColCuts] : null,
      customRowCuts: Array.isArray(orig.customRowCuts) ? [...orig.customRowCuts] : null,
      excludedCells: new Set(getExcludedSet(orig)),
    };
    showSingleItem(draft, 'batch_tweak', { preserveToast: true });
  }

  function openSheetItem({ sourceKind, id = '', file = null, filename = 'sheet', previewDataUrl, analysis }) {
    if (!analysis || !analysis.canSplit || !analysis.width || !analysis.height) {
      showToast(t().toastSplitUnsupported, 3000);
      return false;
    }
    analyzeSeq++;
    batchItems = [];
    tweakIndex = -1;
    const item = buildItem({ sourceKind, id, file, filename, previewDataUrl, analysis, tier: 'high' });
    showSingleItem(item, 'single');
    return true;
  }

  /**
   * Unified entry for dropped/uploaded candidates:
   * - Single high-confidence sheet -> opens full visual preview directly (1 click to split).
   * - Multiple candidates OR any uncertain collage/comic -> opens ONE unified grouped checklist modal
   *   (high-confidence pre-checked to split, uncertain unchecked to keep original — NEVER one-by-one popups!).
   */
  function openUploadQueue(items) {
    if (!Array.isArray(items) || items.length === 0) return;
    const built = items
      .filter((it) => it?.analysis?.canSplit && it.analysis.width && it.analysis.height)
      .map((it) =>
        buildItem({
          sourceKind: 'upload',
          file: it.file,
          filename: it.filename || it.file?.name || 'sheet',
          previewDataUrl: it.dataUrl,
          analysis: it.analysis,
          tier: it.tier || (it.analysis.detected ? 'high' : 'uncertain'),
        }),
      );
    if (built.length === 0) return;

    // Queue new uploads while busy OR while user is manually tweaking an existing/local single image
    if (busy || (mode === 'single' && active && active.sourceKind !== 'upload')) {
      queuedUploads.push(...built);
      return;
    }

    analyzeSeq++;

    // If batch modal (or batch_tweak) is already open, merge new items into the same checklist instead of interrupting
    if ((mode === 'batch' || mode === 'batch_tweak') && batchItems.length > 0) {
      batchItems.push(...built);
      if (mode === 'batch') renderModal();
      return;
    }

    // If a single dropped upload is open in preview, promote it into the unified batch checklist instead of discarding it
    if (mode === 'single' && active && active.sourceKind === 'upload') {
      cancelActiveDrag();
      const prev = active;
      active = null;
      tweakIndex = -1;
      batchItems = [{ ...prev, selected: true }, ...built];
      mode = 'batch';
      renderModal();
      return;
    }

    if (built.length === 1 && built[0].tier === 'high') {
      batchItems = [];
      tweakIndex = -1;
      showSingleItem(built[0], 'single');
      return;
    }

    active = null;
    tweakIndex = -1;
    batchItems = built;
    mode = 'batch';
    $('toast')?.classList.add('hidden');
    setDrawerOpen('splitDrawer', true);
    renderModal();
  }

  async function openForExistingSticker(id) {
    if (busy) return;
    const seq = ++analyzeSeq;
    const L = t();
    try {
      showToast(L.toastSplitAnalyzing, 4000);
      const sc = await callTool('ui_analyze_sheet', { id });
      if (seq !== analyzeSeq || busy || mode === 'batch' || mode === 'batch_tweak') return;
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
      if (seq !== analyzeSeq) return;
      showToast(L.toastSplitFail(err.message), 3200);
    }
  }

  async function openForLocalFile(file) {
    if (busy || !file) return;
    const seq = ++analyzeSeq;
    const L = t();
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image'));
        reader.readAsDataURL(file);
      });
      if (seq !== analyzeSeq || busy || mode === 'batch' || mode === 'batch_tweak') return;
      showToast(L.toastSplitAnalyzing, 4000);
      const sc = await callTool('ui_analyze_sheet', { data: dataUrl, filename: file.name });
      if (seq !== analyzeSeq || busy || mode === 'batch' || mode === 'batch_tweak') return;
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
      if (seq !== analyzeSeq) return;
      showToast(L.toastSplitFail(err.message), 3200);
    }
  }

  function closeAll() {
    if (busy) return;
    cancelActiveDrag();
    analyzeSeq++;
    mode = 'closed';
    active = null;
    batchItems = [];
    tweakIndex = -1;
    busyText = '';
    const batchSec = $('splitBatchSections');
    if (batchSec) batchSec.innerHTML = '';
    const prevImg = $('splitPreviewImg');
    if (prevImg) prevImg.removeAttribute('src');
    setDrawerOpen('splitDrawer', false);
    if (queuedUploads.length > 0) {
      const next = queuedUploads;
      queuedUploads = [];
      if (next.length === 1 && next[0].tier === 'high') {
        batchItems = [];
        tweakIndex = -1;
        showSingleItem(next[0], 'single', { preserveToast: true });
      } else {
        active = null;
        tweakIndex = -1;
        batchItems = next;
        mode = 'batch';
        setDrawerOpen('splitDrawer', true);
        renderModal();
      }
    }
  }

  async function runBatchExecution(forceKeepAll = false) {
    if (busy || batchItems.length === 0) return;
    const L = t();
    const toSplit = forceKeepAll ? [] : batchItems.filter((it) => it.selected && estimateItemTiles(it) > 0);
    const toKeep = forceKeepAll ? [...batchItems] : batchItems.filter((it) => !it.selected || estimateItemTiles(it) <= 0);
    const totalJobs = toSplit.length + (toKeep.length > 0 ? Math.ceil(toKeep.length / 8) : 0);
    let doneJobs = 0;

    busy = true;
    busyText = L.splitBatchRunning(0, Math.max(1, totalJobs));
    renderModal();

    let splitAdded = 0;
    let origAdded = 0;
    let totalDup = 0;
    const errs = [];

    try {
      for (const it of toSplit) {
        doneJobs++;
        busyText = L.splitBatchRunning(doneJobs, Math.max(1, totalJobs));
        renderModal();
        try {
          const cuts = computeItemCuts(it);
          const exclArr = Array.from(getExcludedSet(it));
          const sc = await callTool('ui_split_sheet', {
            rows: it.rows,
            cols: it.cols,
            marginPct: it.marginPct,
            trimMargins: it.trimMargins,
            skipEmpty: it.skipEmpty,
            colCuts: cuts.colCuts,
            rowCuts: cuts.rowCuts,
            ...(exclArr.length > 0 ? { excludedCells: exclArr } : {}),
            data: it.previewDataUrl,
            filename: it.filename,
          });
          splitAdded += sc?.added || 0;
          totalDup += sc?.duplicates || 0;
          if (Array.isArray(sc?.errors) && sc.errors.length > 0) {
            errs.push(...sc.errors.map((m) => `${it.filename}: ${m}`));
          }
        } catch (err) {
          errs.push(`${it.filename}: ${err?.message || String(err)}`);
        }
      }

      for (let i = 0; i < toKeep.length; i += 8) {
        doneJobs++;
        busyText = L.splitBatchRunning(doneJobs, Math.max(1, totalJobs));
        renderModal();
        const slice = toKeep.slice(i, i + 8);
        try {
          const sc = await callTool('ui_upload_files', {
            files: slice.map((it) => ({ filename: it.filename, data: it.previewDataUrl })),
          });
          origAdded += sc?.added || 0;
          totalDup += sc?.duplicates || 0;
          if (Array.isArray(sc?.errors) && sc.errors.length > 0) errs.push(...sc.errors);
        } catch (err) {
          errs.push(err?.message || String(err));
        }
      }

      await refreshLibrary();
      busy = false;
      busyText = '';
      closeAll();
      if (errs.length > 0 && splitAdded === 0 && origAdded === 0) {
        showToast(L.toastSplitFail(errs[0]), 4200);
      } else if (errs.length > 0) {
        showToast(L.toastSplitBatchPartial(splitAdded, origAdded, totalDup, errs.length, errs[0]), 5200);
      } else {
        showToast(L.toastSplitBatchDone(splitAdded, origAdded, totalDup), 4800);
      }
    } catch (err) {
      busy = false;
      busyText = '';
      renderModal();
      showToast(L.toastSplitFail(err?.message || String(err)), 3800);
    }
  }

  async function handleConfirmSplit() {
    if (busy) return;
    cancelActiveDrag();
    if (mode === 'batch') {
      await runBatchExecution(false);
      return;
    }
    if (mode === 'batch_tweak') {
      if (!active || estimateItemTiles(active) <= 0) return;
      if (tweakIndex >= 0 && batchItems[tweakIndex]) {
        batchItems[tweakIndex] = { ...active, selected: true };
      }
      active = null;
      tweakIndex = -1;
      mode = 'batch';
      renderModal();
      return;
    }
    if (!active || estimateItemTiles(active) <= 0) return;

    busy = true;
    renderModal();
    const L = t();
    try {
      // Always pass the exact previewed `colCuts / rowCuts` so confirmed cuts are 100% WYSIWYG!
      const cuts = computeItemCuts(active);
      const exclArr = Array.from(getExcludedSet(active));
      const payload = {
        rows: active.rows,
        cols: active.cols,
        marginPct: active.marginPct,
        trimMargins: active.trimMargins,
        skipEmpty: active.skipEmpty,
        colCuts: cuts.colCuts,
        rowCuts: cuts.rowCuts,
        ...(exclArr.length > 0 ? { excludedCells: exclArr } : {}),
        ...(active.sourceKind === 'existing'
          ? { id: active.id, deleteOriginal: active.deleteOriginal }
          : { data: active.previewDataUrl, filename: active.filename }),
      };
      const sc = await callTool('ui_split_sheet', payload);
      if (sc?.deletedOriginal && active.id) state.mediaCache.delete(active.id);
      await refreshLibrary();
      busy = false;
      closeAll();
      const scErrs = Array.isArray(sc?.errors) ? sc.errors : [];
      if (scErrs.length > 0 && (sc?.added || 0) === 0) {
        showToast(L.toastSplitFail(scErrs[0]), 4200);
      } else if (scErrs.length > 0) {
        showToast(L.toastSplitBatchPartial(sc?.added || 0, 0, sc?.duplicates || 0, scErrs.length, scErrs[0]), 5200);
      } else {
        showToast(L.toastSplitDone(sc?.added || 0, sc?.duplicates || 0, sc?.skippedEmpty || 0), 4600);
      }
    } catch (err) {
      busy = false;
      renderModal();
      showToast(L.toastSplitFail(err.message), 3600);
    }
  }

  async function handleKeepOrCancel() {
    if (busy) return;
    cancelActiveDrag();
    if (mode === 'batch') {
      await runBatchExecution(true);
      return;
    }
    if (mode === 'batch_tweak') {
      active = null;
      tweakIndex = -1;
      mode = 'batch';
      renderModal();
      return;
    }
    if (!active) return;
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
    closeAll();
  }

  function handleDismissCurrent() {
    if (busy) return;
    cancelActiveDrag();
    if (mode === 'batch_tweak') {
      active = null;
      tweakIndex = -1;
      mode = 'batch';
      renderModal();
      return;
    }
    const hadUpload = mode === 'batch' || active?.sourceKind === 'upload';
    closeAll();
    if (hadUpload) showToast(t().toastSplitUploadCancelled, 1800);
  }

  function bindSplitEvents() {
    $('btnSplitClose').onclick = $('splitDrawerBackdrop').onclick = handleDismissCurrent;
    $('btnSplitKeep').onclick = handleKeepOrCancel;
    $('btnSplitConfirm').onclick = handleConfirmSplit;

    $('btnSplitBatchHigh').onclick = () => {
      if (busy || mode !== 'batch') return;
      for (const it of batchItems) it.selected = it.tier === 'high';
      renderModal();
    };
    $('btnSplitBatchAll').onclick = () => {
      if (busy || mode !== 'batch') return;
      for (const it of batchItems) it.selected = true;
      renderModal();
    };
    $('btnSplitBatchNone').onclick = () => {
      if (busy || mode !== 'batch') return;
      for (const it of batchItems) it.selected = false;
      renderModal();
    };

    const clearCustom = (item) => {
      item.customColCuts = null;
      item.customRowCuts = null;
      item.excludedCells = new Set();
    };

    $('btnSplitPresetAuto').onclick = () => {
      const prop = getAutoProposal(active?.analysis);
      if (!active || !prop || busy) return;
      active.rows = prop.rows;
      active.cols = prop.cols;
      active.marginPct = 0;
      active.useAutoCuts = true;
      clearCustom(active);
      renderModal();
    };
    const resetBtn = $('btnSplitResetCustom');
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (!active || busy) return;
        const prop = getAutoProposal(active.analysis);
        clearCustom(active);
        if (prop && active.rows === prop.rows && active.cols === prop.cols && active.marginPct === 0) {
          active.useAutoCuts = true;
        }
        renderModal();
      };
    }
    for (const btn of $('splitPresetRow').querySelectorAll('[data-grid]')) {
      btn.onclick = () => {
        if (!active || busy) return;
        const [r, c] = btn.dataset.grid.split('x').map(Number);
        const maxRows = maxGridForDim(active.height);
        const maxCols = maxGridForDim(active.width);
        if (!r || !c || r > maxRows || c > maxCols || r * c < 2) return;
        active.rows = r;
        active.cols = c;
        active.marginPct = 0;
        active.useAutoCuts = false;
        clearCustom(active);
        renderModal();
      };
    }

    const step = (field, delta) => {
      if (!active || busy) return;
      const maxVal = maxGridForDim(field === 'rows' ? active.height : active.width);
      const next = clamp(active[field] + delta, 1, maxVal);
      const other = field === 'rows' ? active.cols : active.rows;
      if (next * other < 2 || next === active[field]) return;
      active[field] = next;
      active.useAutoCuts = false;
      clearCustom(active);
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
      clearCustom(active);
      renderModal();
    });

    // Interactive SVG cut-line dragging (outer borders + inner dividers) and cell click-to-exclude
    const svg = $('splitOverlaySvg');
    const updateDraggedCut = (clientX, clientY) => {
      if (!dragState || !active) return;
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height || !active.width || !active.height) return;
      const scale = Math.min(rect.width / active.width, rect.height / active.height);
      if (!(scale > 0)) return;
      const drawnW = active.width * scale;
      const drawnH = active.height * scale;
      const offX = (rect.width - drawnW) / 2;
      const offY = (rect.height - drawnH) / 2;
      if (dragState.axis === 'col') {
        const cuts = active.customColCuts;
        const i = dragState.index;
        const rawPx = Math.round(((clientX - rect.left - offX) / drawnW) * active.width);
        const minGap = Math.max(8, Math.min(14, Math.floor(active.width / (active.cols * 2))));
        const lo = i === 0 ? 0 : cuts[i - 1] + minGap;
        const hi = i === cuts.length - 1 ? active.width : cuts[i + 1] - minGap;
        cuts[i] = clamp(rawPx, lo, Math.max(lo, hi));
      } else {
        const cuts = active.customRowCuts;
        const i = dragState.index;
        const rawPx = Math.round(((clientY - rect.top - offY) / drawnH) * active.height);
        const minGap = Math.max(8, Math.min(14, Math.floor(active.height / (active.rows * 2))));
        const lo = i === 0 ? 0 : cuts[i - 1] + minGap;
        const hi = i === cuts.length - 1 ? active.height : cuts[i + 1] - minGap;
        cuts[i] = clamp(rawPx, lo, Math.max(lo, hi));
      }
      renderPreviewOverlay();
      const pill = $('splitDetectPill');
      if (pill) {
        pill.textContent = t().splitCustomBadge(active.rows, active.cols, estimateItemTiles(active));
        pill.className = 'status-pill ok';
      }
    };
    const onDragMove = (e) => {
      if (!dragState || (dragState.pointerId !== undefined && e.pointerId !== undefined && e.pointerId !== dragState.pointerId)) return;
      e.preventDefault();
      updateDraggedCut(e.clientX, e.clientY);
    };
    const finishDrag = () => {
      if (!dragState) return;
      cancelActiveDrag();
      renderModal();
    };
    if (svg && typeof svg.addEventListener === 'function') {
      svg.addEventListener('pointerdown', (e) => {
        if (busy || !active || (mode !== 'single' && mode !== 'batch_tweak')) return;
        if (e.button !== undefined && e.button !== 0) return;
        const lineEl = e.target?.closest?.('.split-drag-line, .split-grip');
        if (lineEl) {
          e.preventDefault();
          e.stopPropagation();
          cancelActiveDrag();
          const cur = computeItemCuts(active);
          active.customColCuts = [...cur.colCuts];
          active.customRowCuts = [...cur.rowCuts];
          active.useAutoCuts = false;
          dragState = {
            axis: lineEl.dataset.axis === 'row' ? 'row' : 'col',
            index: Number(lineEl.dataset.index) || 0,
            pointerId: e.pointerId,
          };
          activeDragHandlers = { svg, onDragMove, finishDrag };
          try { if (e.pointerId !== undefined) svg.setPointerCapture?.(e.pointerId); } catch {}
          if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('pointermove', onDragMove);
            window.addEventListener('pointerup', finishDrag);
            window.addEventListener('pointercancel', finishDrag);
          }
          renderPreviewOverlay();
          return;
        }
        const cellEl = e.target?.closest?.('.split-cell-hit');
        if (cellEl && cellEl.dataset.cell) {
          e.preventDefault();
          e.stopPropagation();
          if (!(active.excludedCells instanceof Set)) active.excludedCells = new Set();
          const key = cellEl.dataset.cell;
          if (active.excludedCells.has(key)) active.excludedCells.delete(key);
          else active.excludedCells.add(key);
          renderModal();
        }
      });
    }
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
