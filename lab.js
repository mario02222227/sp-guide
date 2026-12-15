/* 摆阵。进来就是棋盘：选人、放下、看场上盟约和羁绊层数。
   不是海报的另一种画法。这一页自己的一图流只拍当前棋盘、备战、场上盟约和理论层数。
   层数只引用特质原文：写出的固定加层和「至多」上限按羁绊相加，按次数触发又没有上限的不编造次数。
   「获得时」在投资人激活后按 2 次计（100 层后 3 次）；有「至多」的仍受同一上限。铃兰会再触发身前干员的「获得时」。
   魔王给每个已激活核心盟约加层。塞雷娅复制身前「休整期结束时」特质后再按那份原文算。
   理论伤害另用一份可改的层数，按盟约原文里的加减乘除算白字；不改时用特质层数。
   技能只用当前选中的那条：写出的攻击加成、伤害倍率和连击次数算进去，没写数字的间隔变化不算。模组和敌方防御不补。
   「下次攻击」类一击技另估期望每秒：按 spCost 次普攻充能 + 1 次强化；迅捷按层数概率在技能结束时退技力。
   叠层上限：百分比先合并再乘原文「至多」（小数进 1），固定加层（薇薇安娜等）加在进一之后；都加在身前（或原文写的范围）那名干员自己的「至多」上。阿米娅这类「每次提升额外 +N」按身前每一次叠层触发计（有「至多」时次数≈有效上限÷每次加层；上限加成跟着抬），不受叠层上限影响。
   盟约策略（摆阵计算）：白名单 st01/st05/st11/st17/st27/st28/st43；需目标 st11/st27/st28/st43；需回合 st43。目标绑实例 uid，备战只标记不生效。
   坚雷：目标身上每条带「至多」的 grant +回合（自身及身后等对象各有一份上限副本时各加；与社区「触发次数×对象」口径一致），仍抬阿米娅额外次数。 */
(() => {
  'use strict';

  const KEY = 'sp-lab-board-v1';
  const FOLD_KEY = 'sp-lab-calc-fold-v1';
  const COLS = 9;
  const ROWS = 4;
  const BENCH = 10;
  const STRATEGY_CALC = new Set(['st01', 'st05', 'st11', 'st17', 'st27', 'st28', 'st43']);
  const STRATEGY_NEEDS_TARGET = new Set(['st11', 'st27', 'st28', 'st43']);
  const STRATEGY_NEEDS_ROUND = new Set(['st43']);
  const BLUE_COL = 0;
  const RED_COL = 8;
  const TIER_ORDER = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  const TIER_COLOR = { I: '#8b919c', II: '#2f9e62', III: '#2f74d0', IV: '#7d4ec4', V: '#e0862a', VI: '#d23b3b' };
  const TRAIT_KINDS = ['持续叠加', '单次叠加', '作战能力', '整备能力', '特异化'];
  const KIND_CLASS = { '持续叠加': 'k-stack', '单次叠加': 'k-once', '作战能力': 'k-battle', '整备能力': 'k-prep', '特异化': 'k-special' };
  const TRIGGER_DEFS = [
    { id: 'battle', label: '战斗中', re: /战斗中/ },
    { id: 'obtain', label: '获得时', re: /获得时/ },
    { id: 'battle-start', label: '战斗开始时', re: /战斗开始时/ },
    { id: 'skill', label: '开启技能时', re: /开启技能时/ },
    { id: 'rest', label: '休整期', re: /休整期/ },
    { id: 'sell', label: '售出时', re: /售出时/ },
    { id: 'battle-end', label: '战斗结束时', re: /战斗结束时/ },
    { id: 'refresh', label: '刷新时', re: /刷新时/ },
    { id: 'deploy', label: '部署时', re: /部署时/ },
    { id: 'knock', label: '被击倒时', re: /被击倒/ },
    { id: 'damage', label: '造成伤害时', re: /造成伤害时/ },
    { id: 'buy', label: '购买相关', re: /购买/ }
  ];
  const CORE_BONDS = new Set(['yan', 'sargon', 'victoria', 'kjerag', 'egir', 'siracusa', 'kazimierz', 'ursus', 'iberia', 'lethania']);
  const BENCH_ACTIVATES = new Set(['visi', 'miracle', 'invest']);
  const FACE_NEXT = { right: 'down', down: 'left', left: 'up', up: 'right' };
  const PH = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#e8eaee"/><text x="40" y="48" text-anchor="middle" font-size="28" fill="#98a2b3" font-family="sans-serif">?</text></svg>');

  const data = window.GUIDE_DATA || {};
  const operators = data.operators || {};
  const bondLibrary = data.bondLibrary || {};
  const maps = (window.SP_MAPS && window.SP_MAPS.maps) || [];
  const list = Object.values(operators).filter((o) => o && o.name && o.id);

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const showText = (s) => esc(s).replace(/&lt;([^&]{1,48})&gt;/g, '<span class="timing">$1</span>');
  const tierKey = (o) => String(o?.tier || '').replace(/阶$/, '');
  const tierColor = (o) => TIER_COLOR[tierKey(o)] || '#98a2b3';
  const op = (id) => operators[id] || null;
  const bondOf = (id) => bondLibrary[id] || null;
  const bondByName = {};
  for (const [id, b] of Object.entries(bondLibrary)) {
    if (b && b.name && !bondByName[b.name]) bondByName[b.name] = id;
  }
  const isCore = (id) => CORE_BONDS.has(id);
  const traitBlob = (o) => [o?.trait, o?.eliteTrait].filter(Boolean).join('\n');
  const triggersOf = (o) => TRIGGER_DEFS.filter((t) => t.re.test(traitBlob(o))).map((t) => t.id);
  const kindsOf = (o) => {
    const found = [o?.trait, o?.eliteTrait].map((t) => TRAIT_KINDS.find((k) => String(t || '').trim().startsWith(k))).filter(Boolean);
    return [...new Set(found)];
  };
  const avatar = (o) => {
    const key = o?.avatar || '';
    if (/^(data:|https?:|assets\/)/.test(key)) return key;
    return 'assets/avatars/' + (o?.id || '') + '.webp';
  };
  const bondIcon = (id) => 'assets/bonds/' + id + '.webp';
  const img = (src, alt) => '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" draggable="false" onerror="if(/\\.webp/.test(this.src)){this.src=this.src.replace(/\\.webp/,\'.png\')}else{this.onerror=null;this.src=\'' + PH + '\'}" />';
  const skillImg = (iconId) => iconId
    ? '<img src="' + esc('assets/skills/' + iconId + '.webp') + '" alt="" draggable="false" onerror="if(/\\.webp/.test(this.src)){this.src=this.src.replace(/\\.webp/,\'.png\')}else{this.onerror=null;this.style.visibility=\'hidden\'}" />'
    : '';

  let mapId = maps[0]?.id || '01';
  let field = 0;
  let placements = [];
  let bench = Array.from({ length: BENCH }, () => null);
  let useElite = false;
  let picks = {};
  let layerSet = {};
  let labStrategyId = '';
  let labStrategyTarget = '';
  let labRound = 8;
  let labStrategyQuery = '';
  let uidSeq = 0;
  const LAYER_MAX = 999;
  const calcFold = { strategy: false, bonds: false, layers: false, hurt: false };
  try {
    const savedFold = JSON.parse(localStorage.getItem(FOLD_KEY) || '{}');
    for (const id of Object.keys(calcFold)) if (typeof savedFold[id] === 'boolean') calcFold[id] = savedFold[id];
  } catch (_) {}
  const saveCalcFold = () => {
    try { localStorage.setItem(FOLD_KEY, JSON.stringify(calcFold)); } catch (_) {}
  };
  let selected = '';
  let rangeAt = null; // { col, row }：当前点亮攻击范围的那一格
  let listScroll = 0;
  let sheetReason = '';
  let sheetDetail = 'full';
  let sheetMain = '';
  let sheetAlts = [];
  let sheetStrategyQuery = '';
  let sheetEquipOpen = '';
  const sheetEquip = {};
  const sheetCore = new Set();
  const EQUIP_ITEMS = [
    ['multi_supplement', '多功能补剂'], ['originium_solvent', '源石溶剂'], ['pegasus_glory', '天马之耀'],
    ['kjerag_ice', '谢拉格不融冰'], ['swift_ration', '迅捷作战粮'], ['reliable_watch', '可靠怀表'],
    ['arcane_array', '奥术法阵'], ['steadfast_shield', '坚守盾牌'], ['m3_carapace', 'M3 茧甲'],
    ['dual_arm', '双模机械臂'], ['egir_blade', '阿戈尔重刃'], ['agile_gloves', '灵巧涡轮手套'],
    ['snow_robe', '雪祀之衣'], ['precision_scope', '精准狙击镜'], ['unfallen_system', '不退者卫护系统'],
    ['doctor_projection', '博士投影']
  ].sort((a, b) => a[1].localeCompare(b[1], 'zh'));
  let shownDetail = '';
  let shownRange = '';
  let boardCells = new Set();
  let leavingDetail = false;
  let leaveTimer = 0;
  let drag = null; // { id, from: 'pool'|'board'|'bench'|'strategy', col?, row?, bench? }
  let suppressClick = 0;
  let stratDragOrigin = null; // { x, y } viewport coords
  let stratDragArrow = null;
  let stratDragGhost = null;
  const filter = { q: '', tier: new Set(), kind: new Set(), trigger: new Set(), bond: new Set() };
  let filtersOpen = true;
  const history = [];
  let cursor = -1;
  let toastTimer = 0;
  const tileBook = {};
  const HIGH_PROFESSIONS = new Set(['狙击', '术师', '医疗', '辅助']);
  /* 先锋/特种里也能上高台的分支；和职业表一起判，别只看四大远程职业。 */
  const HIGH_SUB_PROFESSIONS = new Set(['战术家', '陷阱师', '炼金师']);

  function toast(text) {
    const el = $('toast');
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 1600);
  }

  function gateKind(col, row) {
    col = Number(col);
    row = Number(row);
    if (col === BLUE_COL && row === ROWS - 1) return 'blue';
    if (col === RED_COL && (row === 0 || row === ROWS - 1)) return 'red';
    return '';
  }
  function isGate(col, row) { return !!gateKind(col, row); }
  function at(col, row) {
    return placements.find((p) => p.col === col && p.row === row) || null;
  }
  function placed(id) { return placements.find((p) => p.operatorId === id) || null; }
  function newUid() {
    uidSeq += 1;
    return 'u' + Date.now().toString(36) + uidSeq.toString(36) + Math.random().toString(36).slice(2, 6);
  }
  function benchOpId(entry) {
    if (!entry) return '';
    return typeof entry === 'string' ? entry : String(entry.operatorId || '');
  }
  function benchEntry(operatorId, uid) {
    return { uid: uid || newUid(), operatorId };
  }
  function onBench(id) {
    return bench.some((e) => benchOpId(e) === id);
  }
  function findByUid(uid) {
    if (!uid) return null;
    for (const p of placements) if (p.uid === uid) return { kind: 'board', place: p };
    for (let i = 0; i < bench.length; i++) {
      const e = bench[i];
      if (e && e.uid === uid) return { kind: 'bench', index: i, entry: e };
    }
    return null;
  }
  function strategyTargetInfo() {
    const hit = findByUid(labStrategyTarget);
    if (!hit) return null;
    if (hit.kind === 'board') {
      const o = op(hit.place.operatorId);
      if (!o) return null;
      return { o, place: hit.place, key: instanceKey(o, hit.place), onBoard: true, uid: hit.place.uid };
    }
    const o = op(benchOpId(hit.entry));
    if (!o) return null;
    return { o, place: null, benchIndex: hit.index, key: instanceKey(o, null, hit.index), onBoard: false, uid: hit.entry.uid };
  }
  function clearStrategyTarget() { labStrategyTarget = ''; }
  function clearStrategy() {
    labStrategyId = '';
    clearStrategyTarget();
  }
  function clampRound(n) {
    const v = Math.floor(Number(n));
    if (!Number.isFinite(v)) return 8;
    return Math.max(1, Math.min(15, v));
  }
  function sanitizeLabStrategy() {
    if (labStrategyId && !(data.strategyLibrary || {})[labStrategyId]) labStrategyId = '';
    labRound = clampRound(labRound);
    if (!STRATEGY_NEEDS_TARGET.has(labStrategyId)) clearStrategyTarget();
    else if (labStrategyTarget && !findByUid(labStrategyTarget)) clearStrategyTarget();
  }
  function liveStrategyEffect(override) {
    if (override === null) return null;
    if (override) return override;
    if (!STRATEGY_CALC.has(labStrategyId)) return null;
    const info = STRATEGY_NEEDS_TARGET.has(labStrategyId) ? strategyTargetInfo() : null;
    if (STRATEGY_NEEDS_TARGET.has(labStrategyId) && (!info || !info.onBoard)) {
      return { id: labStrategyId, targetKey: '', round: labRound, onBoard: false };
    }
    return {
      id: labStrategyId,
      targetKey: info ? info.key : '',
      round: labRound,
      onBoard: !STRATEGY_NEEDS_TARGET.has(labStrategyId) || !!(info && info.onBoard)
    };
  }
  function cellKey(col, row) { return Number(col) + ',' + Number(row); }
  function sameCell(a, col, row) { return a && Number(a.col) === Number(col) && Number(a.row) === Number(row); }
  function instanceKey(o, place, benchIndex) {
    if (place) return o.id + '@' + cellKey(place.col, place.row);
    if (benchIndex != null && benchIndex >= 0) return o.id + '@b' + benchIndex;
    return o.id + '@loose';
  }
  function clearRange() { rangeAt = null; }
  function setRange(col, row) { rangeAt = { col: Number(col), row: Number(row) }; }

  function snapshot() {
    return JSON.stringify({ placements, bench, mapId, field, picks, labStrategyId, labStrategyTarget, labRound });
  }
  function restore(raw) {
    const data = JSON.parse(raw);
    placements = (data.placements || []).map((p) => ({
      uid: p.uid || newUid(),
      operatorId: p.operatorId,
      col: p.col,
      row: p.row,
      facing: FACE_NEXT[p.facing] ? p.facing : 'right'
    }));
    bench = Array.from({ length: BENCH }, () => null);
    (data.bench || []).forEach((entry, i) => {
      if (i >= BENCH) return;
      if (!entry) return;
      if (typeof entry === 'string') {
        if (op(entry)) bench[i] = benchEntry(entry);
        return;
      }
      if (op(entry.operatorId)) bench[i] = benchEntry(entry.operatorId, entry.uid);
    });
    picks = sanitizePicks(data.picks);
    if (maps.some((m) => m.id === data.mapId)) mapId = data.mapId;
    if (data.field === 0 || data.field === 1) field = data.field;
    labStrategyId = data.labStrategyId || '';
    labStrategyTarget = data.labStrategyTarget || '';
    labRound = clampRound(data.labRound);
    sanitizeLabStrategy();
  }
  function commit(opt) {
    const snap = snapshot();
    if (history[cursor] === snap) { save(); paint(opt); return; }
    history.splice(cursor + 1);
    history.push(snap);
    if (history.length > 80) { history.shift(); }
    cursor = history.length - 1;
    save();
    paint(opt);
  }
  function undo() {
    if (cursor <= 0) return;
    cursor -= 1;
    restore(history[cursor]);
    save();
    paint();
  }
  function redo() {
    if (cursor >= history.length - 1) return;
    cursor += 1;
    restore(history[cursor]);
    save();
    paint();
  }

  function save() {
    try {
      sanitizeLabStrategy();
      localStorage.setItem(KEY, JSON.stringify({
        mapId, field, fieldRev: 2, placements, bench, useElite, picks, layerSet,
        labStrategyId, labStrategyTarget, labRound
      }));
    } catch (e) { /* 隐私模式 */ }
  }
  function load() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { raw = null; }
    if (!raw || typeof raw !== 'object') return;
    if (maps.some((m) => m.id === raw.mapId)) mapId = raw.mapId;
    field = raw.fieldRev === 2 ? (Number(raw.field) === 1 ? 1 : 0) : (Number(raw.field) === 2 ? 1 : 0);
    useElite = !!raw.useElite;
    picks = sanitizePicks(raw.picks);
    layerSet = {};
    if (raw.layerSet && typeof raw.layerSet === 'object') {
      for (const [id, n] of Object.entries(raw.layerSet)) {
        const v = Number(n);
        if (!bondOf(id) || !Number.isSafeInteger(v) || v < 0) continue;
        layerSet[id] = Math.min(LAYER_MAX, v);
      }
    }
    const cells = new Set();
    const seenUid = new Set();
    placements = [];
    for (const p of (raw.placements || [])) {
      if (!p || !op(p.operatorId)) continue;
      const col = Number(p.col);
      const row = Number(p.row);
      if (!Number.isInteger(col) || !Number.isInteger(row)) continue;
      if (col < 0 || col >= COLS || row < 0 || row >= ROWS || isGate(col, row)) continue;
      const key = cellKey(col, row);
      if (cells.has(key)) continue;
      cells.add(key);
      const facing = FACE_NEXT[p.facing] ? p.facing : 'right';
      let uid = typeof p.uid === 'string' && p.uid ? p.uid : newUid();
      if (seenUid.has(uid)) uid = newUid();
      seenUid.add(uid);
      placements.push({ uid, operatorId: p.operatorId, col, row, facing });
    }
    bench = Array.from({ length: BENCH }, () => null);
    let i = 0;
    for (const entry of (raw.bench || [])) {
      if (i >= BENCH) break;
      const id = benchOpId(entry);
      if (!op(id)) continue;
      let uid = (entry && typeof entry === 'object' && entry.uid) ? String(entry.uid) : newUid();
      if (seenUid.has(uid)) uid = newUid();
      seenUid.add(uid);
      bench[i++] = benchEntry(id, uid);
    }
    labStrategyId = typeof raw.labStrategyId === 'string' ? raw.labStrategyId : '';
    labStrategyTarget = typeof raw.labStrategyTarget === 'string' ? raw.labStrategyTarget : '';
    labRound = clampRound(raw.labRound);
    sanitizeLabStrategy();
  }

  function rotateRange(x, y, facing) {
    if (facing === 'right') return [y, x];
    if (facing === 'down') return [-x, y];
    if (facing === 'left') return [-y, -x];
    return [x, -y];
  }
  function rangeCellsAt(col, row) {
    const p = at(col, row);
    const o = p ? op(p.operatorId) : null;
    const grid = Array.isArray(o?.rangeGrid) ? o.rangeGrid : [];
    if (!o || !p || !grid.length) return [];
    const out = [];
    for (const pair of grid) {
      const x = Number(pair[0]);
      const y = Number(pair[1]);
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      const [dc, dr] = rotateRange(x, y, p.facing);
      const c = p.col + dc;
      const r = p.row + dr;
      if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
      if (dc === 0 && dr === 0) continue;
      out.push(cellKey(c, r));
    }
    return out;
  }

  /* from: pool 新放一份；board 挪这一格；bench 从指定备战格上场。同名可以并存。uid 跟着实例走。 */
  function dropOnBoard(src, col, row) {
    if (src?.from === 'strategy') {
      const cell = at(col, row);
      if (!cell || !STRATEGY_NEEDS_TARGET.has(labStrategyId)) return;
      assignStrategyTarget(cell.uid);
      return;
    }
    const id = src?.id;
    const o = op(id);
    if (!o) return;
    const why = denyDeploy(o, col, row);
    if (why) { toast(why); return; }
    const occ = at(col, row);
    if (src.from === 'board' && sameCell(src, col, row)) return;

    if (src.from === 'board') {
      const prev = at(src.col, src.row);
      if (!prev || prev.operatorId !== id) return;
      if (occ) {
        const back = denyDeploy(op(occ.operatorId), prev.col, prev.row);
        if (back) { toast(back); return; }
        const a = prev.col; const b = prev.row;
        prev.col = occ.col; prev.row = occ.row;
        occ.col = a; occ.row = b;
        setRange(col, row);
        commit();
        return;
      }
      prev.col = col; prev.row = row;
      setRange(col, row);
      commit();
      return;
    }

    if (src.from === 'bench') {
      const slot = Number(src.bench);
      const entry = bench[slot];
      if (!(slot >= 0) || benchOpId(entry) !== id) return;
      if (occ) {
        bench[slot] = benchEntry(occ.operatorId, occ.uid);
        placements = placements.filter((p) => p !== occ);
        placements.push({ uid: entry.uid || newUid(), operatorId: id, col, row, facing: 'right' });
        setRange(col, row);
        commit();
        return;
      }
      bench[slot] = null;
      placements.push({ uid: entry.uid || newUid(), operatorId: id, col, row, facing: 'right' });
      setRange(col, row);
      commit();
      return;
    }

    if (occ) { toast('这个格子有人'); return; }
    placements.push({ uid: newUid(), operatorId: id, col, row, facing: 'right' });
    setRange(col, row);
    // 放下只改位置。详情只在点干员库、点备战、点棋盘上的 i 时打开。
    commit();
  }
  function toBenchFirst(id) {
    const o = op(id);
    if (!o) return;
    const slot = bench.findIndex((e) => !e);
    if (slot < 0) { toast('备战区满了'); return; }
    bench[slot] = benchEntry(id);
    selected = id;
    clearRange();
    commit();
  }
  function rotateAt(col, row) {
    const p = at(col, row);
    if (!p) return;
    p.facing = FACE_NEXT[p.facing] || 'right';
    setRange(col, row);
    // 转向只改朝向。右边正在看的内容留在原地，不因这次点击跳回顶部。
    commit();
  }
  function removeAt(col, row) {
    const p = at(col, row);
    if (!p) return;
    const id = p.operatorId;
    if (p.uid && p.uid === labStrategyTarget) clearStrategyTarget();
    placements = placements.filter((x) => x !== p);
    if (sameCell(rangeAt, col, row)) clearRange();
    if (selected === id && !placed(id) && !onBench(id)) selected = '';
    commit();
  }
  function removeBench(index) {
    const entry = bench[index];
    const id = benchOpId(entry);
    if (!id) return;
    if (entry && entry.uid === labStrategyTarget) clearStrategyTarget();
    bench[index] = null;
    if (selected === id && !placed(id) && !onBench(id)) selected = '';
    commit();
  }
  function removeOne(id) {
    const p = placed(id);
    if (p) { removeAt(p.col, p.row); return; }
    const i = bench.findIndex((e) => benchOpId(e) === id);
    if (i >= 0) removeBench(i);
  }
  function dropOnBench(src, index) {
    if (src?.from === 'strategy') {
      const entry = bench[index];
      if (!entry || !STRATEGY_NEEDS_TARGET.has(labStrategyId)) return;
      assignStrategyTarget(entry.uid);
      return;
    }
    const id = src?.id;
    if (!op(id) || !(index >= 0) || index >= BENCH) return;
    const slot = bench[index];

    if (src.from === 'bench') {
      const from = Number(src.bench);
      const fromEntry = bench[from];
      if (!(from >= 0) || benchOpId(fromEntry) !== id) return;
      if (from === index) return;
      bench[from] = slot;
      bench[index] = fromEntry;
      commit();
      return;
    }

    if (src.from === 'board') {
      const prev = at(src.col, src.row);
      if (!prev || prev.operatorId !== id) return;
      if (slot) {
        const why = denyDeploy(op(benchOpId(slot)), prev.col, prev.row);
        if (why) { toast(why); return; }
        const boardUid = prev.uid;
        const boardId = prev.operatorId;
        prev.operatorId = benchOpId(slot);
        prev.uid = slot.uid || newUid();
        prev.facing = 'right';
        bench[index] = benchEntry(boardId, boardUid);
        if (sameCell(rangeAt, src.col, src.row)) setRange(src.col, src.row);
        commit();
        return;
      }
      bench[index] = benchEntry(prev.operatorId, prev.uid);
      placements = placements.filter((p) => p !== prev);
      if (sameCell(rangeAt, src.col, src.row)) clearRange();
      commit();
      return;
    }

    if (slot) { toast('这个备战位有人'); return; }
    bench[index] = benchEntry(id);
    clearRange();
    commit();
  }
  function clearBoard() {
    if (!placements.length) { toast('棋盘已经是空的'); return; }
    if (labStrategyTarget && placements.some((p) => p.uid === labStrategyTarget)) clearStrategyTarget();
    placements = [];
    clearRange();
    commit();
  }

  function matchesQuery(o, q) {
    if (!q) return true;
    const py = window.OP_PINYIN?.[o.name] || {};
    return o.name.toLowerCase().includes(q) ||
      String(py.full || '').includes(q) ||
      String(py.initials || '').includes(q);
  }
  function opSort(a, b) {
    const d = TIER_ORDER.indexOf(tierKey(b)) - TIER_ORDER.indexOf(tierKey(a));
    return d || a.name.localeCompare(b.name, 'zh');
  }
  function queriedOps() {
    const q = filter.q.trim().toLowerCase();
    return list.filter((o) => matchesQuery(o, q));
  }
  /* 每个选中的条件单独成一区。选了不止一条时，最上面再放一区，只收每条都符合的人。 */
  function selectedFilters() {
    const out = [];
    for (const t of TIER_ORDER) if (filter.tier.has(t)) out.push({ label: '等阶 ' + t, test: (o) => tierKey(o) === t });
    for (const k of [...filter.kind].sort(labelOrder)) out.push({ label: k, test: (o) => kindsOf(o).includes(k) });
    for (const t of TRIGGER_DEFS.filter((item) => filter.trigger.has(item.id)).sort((a, b) => labelOrder(a.label, b.label))) {
      out.push({ label: t.label, test: (o) => triggersOf(o).includes(t.id) });
    }
    for (const id of [...filter.bond].filter((bondId) => bondOf(bondId)).sort(bondLabelOrder)) {
      out.push({ label: bondOf(id).name, test: (o) => (o.bonds || []).includes(id) });
    }
    return out;
  }

  function bondEntries() {
    const used = new Set();
    for (const o of list) for (const id of (o.bonds || [])) if (bondOf(id)) used.add(id);
    return [...used];
  }
  /* 筛选项按字数从短到长，同一字数再按这个词的拼音。字数用按钮上的名字，协防干员按四字算。
     拼音按词的读音，不用单字默认音：调和是 tiáo，不是 diào。 */
  const LABEL_PINYIN = {
    炎: 'yan',
    阿戈尔: 'ageer',
    萨尔贡: 'saergong',
    乌萨斯: 'wusasi',
    谢拉格: 'xielage',
    叙拉古: 'xulagu',
    卡西米尔: 'kaximier',
    莱塔尼亚: 'laitaniya',
    维多利亚: 'weiduoliya',
    伊比利亚: 'yibiliya',
    奥术: 'aoshu',
    不屈: 'buqu',
    调和: 'tiaohe',
    独行: 'duxing',
    坚守: 'jianshou',
    精准: 'jingzhun',
    聚合: 'juhe',
    灵巧: 'lingqiao',
    奇迹: 'qiji',
    突袭: 'tuxi',
    迅捷: 'xunjie',
    远见: 'yuanjian',
    助力: 'zhuli',
    投资人: 'touziren',
    协防干员: 'xiefangganyuan',
    绝技: 'jueji',
    拉特兰: 'latelan',
    特异化: 'teyihua',
    持续叠加: 'chixudiejia',
    单次叠加: 'dancidiejia',
    整备能力: 'zhengbeinengli',
    作战能力: 'zuozhannengli',
    部署时: 'bushushi',
    获得时: 'huodeshi',
    售出时: 'shouchushi',
    刷新时: 'shuaxinshi',
    休整期: 'xiuzhengqi',
    战斗中: 'zhandouzhong',
    被击倒时: 'beijidaoshi',
    购买相关: 'goumaixiangguan',
    开启技能时: 'kaiqijinengshi',
    造成伤害时: 'zaochengshanghaishi',
    战斗结束时: 'zhandoujieshushi',
    战斗开始时: 'zhandoukaishishi'
  };
  function labelOrder(a, b) {
    const pa = LABEL_PINYIN[a] || a;
    const pb = LABEL_PINYIN[b] || b;
    return a.length - b.length || pa.localeCompare(pb) || a.localeCompare(b, 'zh');
  }
  function bondLabelOrder(a, b) {
    return labelOrder(bondOf(a)?.name || '', bondOf(b)?.name || '');
  }

  function chip(group, value, label, on, icon) {
    return '<button class="chip' + (on ? ' on' : '') + (icon ? ' bond' : '') + '" type="button" data-filter="' + group + '" data-value="' + esc(value) + '">' +
      (icon ? img(icon, '') : '') + esc(label) + '</button>';
  }
  function paintFilters() {
    const box = $('filters');
    if (!box) return;
    box.hidden = !filtersOpen;
    $('filterBtn').textContent = filtersOpen ? '收起筛选' : '筛选';
    $('filterBtn').setAttribute('aria-expanded', filtersOpen ? 'true' : 'false');
    const top = box.scrollTop;
    const tiers = TIER_ORDER.filter((t) => list.some((o) => tierKey(o) === t));
    const kinds = TRAIT_KINDS.filter((k) => list.some((o) => kindsOf(o).includes(k))).sort(labelOrder);
    const triggers = TRIGGER_DEFS.filter((t) => list.some((o) => triggersOf(o).includes(t.id))).sort((a, b) => labelOrder(a.label, b.label));
    const bonds = bondEntries();
    const group = (label, html) => '<div class="filter-group"><div class="filter-label">' + label + '</div><div class="chips">' + html + '</div></div>';
    const active = [];
    for (const t of filter.tier) active.push(['tier', t, '等阶 ' + t]);
    for (const k of filter.kind) active.push(['kind', k, k]);
    for (const t of filter.trigger) {
      const def = TRIGGER_DEFS.find((x) => x.id === t);
      if (def) active.push(['trigger', t, def.label]);
    }
    for (const id of filter.bond) active.push(['bond', id, bondOf(id)?.name || id]);
    box.innerHTML =
      group('等阶', chip('tier', '', '全部', filter.tier.size === 0) + tiers.map((t) => chip('tier', t, t, filter.tier.has(t))).join('')) +
      group('特质', chip('kind', '', '全部', filter.kind.size === 0) + kinds.map((k) => chip('kind', k, k, filter.kind.has(k))).join('')) +
      group('触发', chip('trigger', '', '全部', filter.trigger.size === 0) + triggers.map((t) => chip('trigger', t.id, t.label, filter.trigger.has(t.id))).join('')) +
      group('核心盟约', bonds.filter(isCore).sort(bondLabelOrder).map((id) => chip('bond', id, bondOf(id).name, filter.bond.has(id), bondIcon(id))).join('')) +
      group('附加盟约', bonds.filter((id) => !isCore(id)).sort(bondLabelOrder).map((id) => chip('bond', id, bondOf(id).name, filter.bond.has(id), bondIcon(id))).join('')) +
      (active.length
        ? '<div class="active-row">' +
          active.map((a) => '<button class="chip on" type="button" data-filter="' + a[0] + '" data-value="' + esc(a[1]) + '">' + esc(a[2]) + ' <b>×</b></button>').join('') +
          '<button class="chip" type="button" data-filter-clear>清除</button></div>'
        : '');
    box.scrollTop = top;
  }

  function traitHtml(o, which) {
    const raw = String((which === 'elite' ? o.eliteTrait : o.trait) || '').trim();
    if (!raw) {
      if (which === 'elite') return '';
      return '<div class="trait">资料库未收录基础特质</div>';
    }
    const kind = TRAIT_KINDS.find((k) => raw.startsWith(k)) || '';
    const body = kind ? raw.slice(kind.length).trim() : raw;
    const shown = esc(body).replace(/&lt;([^&]{1,16})&gt;/g, '<span class="timing">$1</span>');
    return '<div class="trait">' +
      (kind ? '<span class="kind ' + (KIND_CLASS[kind] || '') + '">' + esc(kind) + '</span>' : '') +
      shown + '</div>';
  }
  function paintRoster() {
    const box = $('roster');
    const top = box.scrollTop;
    const base = queriedOps();
    const chosen = selectedFilters();
    const button = (o) => {
      const nBoard = placements.filter((p) => p.operatorId === o.id).length;
      const nBench = bench.filter((x) => benchOpId(x) === o.id).length;
      const where = [
        nBoard ? ('场上' + (nBoard > 1 ? '×' + nBoard : '')) : '',
        nBench ? ('备战' + (nBench > 1 ? '×' + nBench : '')) : ''
      ].filter(Boolean).join(' · ');
      const bonds = (o.bonds || []).filter(bondOf);
      const ordered = bonds.filter(isCore).concat(bonds.filter((id) => !isCore(id)));
      return '<button class="op' + (selected === o.id ? ' selected' : '') + '" type="button" draggable="true" data-id="' + esc(o.id) + '" data-from="pool" style="--tier:' + tierColor(o) + '" title="拖到棋盘或备战区，双击再放一份进备战区">' +
        img(avatar(o), o.name).replace('<img ', '<img class="avatar" ') +
        '<span class="op-main"><span class="op-top"><span class="op-name">' + esc(o.name) + '</span>' +
          (tierKey(o) ? '<span class="tag">' + esc(tierKey(o)) + '</span>' : '') +
          (where ? '<span class="tag where">' + where + '</span>' : '') +
          (o.inPool === false ? '<span class="tag out">不在当期</span>' : '') +
          ordered.map((id) => '<span class="bond-pill' + (isCore(id) ? ' core' : '') + '">' + img(bondIcon(id), '') + '<span>' + esc(bondOf(id).name) + '</span></span>').join('') +
        '</span>' + traitHtml(o) + '</span></button>';
    };
    let unique = 0;
    let html = '';
    if (!chosen.length) {
      const ops = base.slice().sort(opSort);
      unique = ops.length;
      html = ops.length ? ops.map(button).join('') : '<div class="empty">没有符合条件的干员</div>';
    } else {
      const seen = new Set();
      const groups = [];
      if (chosen.length > 1) {
        const shared = base.filter((o) => chosen.every((sel) => sel.test(o))).sort(opSort);
        if (shared.length) {
          for (const o of shared) seen.add(o.id);
          groups.push({ label: chosen.map((sel) => sel.label).join(' · '), ops: shared, shared: true });
        }
      }
      for (const sel of chosen) {
        const ops = base.filter(sel.test).sort(opSort);
        if (!ops.length) continue;
        for (const o of ops) seen.add(o.id);
        groups.push({ label: sel.label, ops });
      }
      unique = seen.size;
      html = groups.length
        ? groups.map((g) => '<section class="roster-group' + (g.shared ? ' shared' : '') + '"><div class="roster-group-head"><b>' + esc(g.label) + '</b><span>' + g.ops.length + ' 人</span></div>' + g.ops.map(button).join('') + '</section>').join('')
        : '<div class="empty">没有符合条件的干员</div>';
    }
    box.innerHTML = html;
    box.scrollTop = top;
    $('libMeta').textContent = (chosen.length || filter.q ? '筛选 ' + unique + ' / ' + list.length : '全部 ' + list.length) + ' 位';
  }

  function currentMap() {
    return maps.find((m) => m.id === mapId) || maps[0] || null;
  }
  function fieldLabel(i) {
    const labels = window.SP_MAPS?.fieldLabels || [];
    return labels[i] || ('场地 ' + (i + 1));
  }
  let mapToken = 0;
  function mapSrc(file) { return file ? ('assets/maps/' + file) : ''; }
  function preloadMaps() {
    for (const m of maps) for (const file of (m.fields || [])) {
      const im = new Image();
      im.decoding = 'async';
      im.src = mapSrc(file);
    }
  }
  function showMapImage(src) {
    const imgEl = $('mapImg');
    const shot = imgEl.parentElement;
    if (!src) { imgEl.removeAttribute('src'); return; }
    if (imgEl.getAttribute('src') === src && imgEl.complete && imgEl.naturalWidth > 0) {
      shot.classList.remove('is-loading', 'is-broken');
      return;
    }
    const token = ++mapToken;
    shot.classList.add('is-loading');
    shot.classList.remove('is-broken');
    const finish = (ok, url) => {
      if (token !== mapToken) return;
      shot.classList.remove('is-loading');
      shot.classList.toggle('is-broken', !ok);
      if (ok) imgEl.src = url;
    };
    const load = (url, retry) => {
      const pre = new Image();
      pre.onload = () => finish(true, url);
      pre.onerror = () => {
        if (token !== mapToken) return;
        if (!retry) load(src + '?retry=1', true);
        else finish(false);
      };
      pre.src = url;
    };
    load(src, false);
  }
  function paintMap() {
    const map = currentMap();
    const bar = $('mapbar');
    const ids = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
    const tabs = ids.map((id) => {
      const m = maps.find((x) => x.id === id);
      if (!m) return '<button class="map-tab" type="button" disabled>' + id + '</button>';
      return '<button class="map-tab' + (m.id === map?.id ? ' on' : '') + '" type="button" data-map="' + m.id + '">' + esc(String(m.label || m.id).replace(/^#/, '')) + '</button>';
    }).join('');
    const fields = (map?.fields || []).map((_, i) =>
      '<button class="field-tab' + (i === field ? ' on' : '') + '" type="button" data-field="' + i + '">' + esc(fieldLabel(i)) + '</button>').join('');
    bar.innerHTML = tabs + '<span class="field-tabs">' + fields + '</span>';
    const file = map?.fields?.[field] || map?.fields?.[0];
    const imgEl = $('mapImg');
    showMapImage(mapSrc(file));
    imgEl.alt = map ? ('战场 ' + (map.label || map.id) + ' ' + fieldLabel(field)) : '';
    imgEl.parentElement.dataset.field = String(field);
  }

  const MARK_LABEL = { ground: '地面', high: '高台', block: '不能放', blue: '蓝门', red: '红门' };
  function isHighGround(o) {
    if (HIGH_PROFESSIONS.has(o?.profession)) return true;
    const sub = o?.subProfession || o?.subProfessionName || '';
    return HIGH_SUB_PROFESSIONS.has(sub);
  }
  function gridOf() {
    if (!tileBook[mapId]) tileBook[mapId] = { cells: {} };
    return tileBook[mapId];
  }
  function tileKind(col, row) {
    if (isGate(col, row)) return 'gate';
    return gridOf().cells[col + ',' + row] || '';
  }
  function denyDeploy(o, col, row) {
    const tile = tileKind(col, row);
    if (tile === 'gate') return '门列不能部署';
    if (tile === 'high' && !isHighGround(o)) return '地面干员不能放上高台';
    if (tile === 'ground' || tile === 'high') return '';
    return '这里不能放';
  }
  function canDrop(src, col, row) {
    if (src?.from === 'strategy') return !!at(col, row);
    const id = src?.id;
    const o = op(id);
    if (!o || denyDeploy(o, col, row)) return false;
    const occ = at(col, row);
    if (!occ) return true;
    if (src.from === 'board') {
      if (sameCell(src, col, row)) return true;
      return !denyDeploy(op(occ.operatorId), src.col, src.row);
    }
    if (src.from === 'bench') return true;
    return false;
  }
  function assignStrategyTarget(uid) {
    if (!STRATEGY_NEEDS_TARGET.has(labStrategyId) || !uid || !findByUid(uid)) return false;
    if (labStrategyTarget === uid) return true;
    labStrategyTarget = uid;
    commit();
    return true;
  }
  function ensureStratDragArrow() {
    if (stratDragArrow) return stratDragArrow;
    const el = document.createElement('div');
    el.id = 'stratDragArrow';
    el.className = 'strat-drag-arrow';
    el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' +
      '<defs><marker id="stratArrowHead" viewBox="0 0 10 7" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">' +
      '<polygon points="0 0, 10 3.5, 0 7" fill="#c45c26"></polygon></marker></defs>' +
      '<path class="strat-drag-line" fill="none" stroke="#c45c26" stroke-width="2.5" stroke-linecap="round" ' +
      'stroke-dasharray="7 5" marker-end="url(#stratArrowHead)"></path>' +
      '<circle class="strat-drag-dot" r="4.5" fill="#c45c26"></circle></svg>';
    document.body.appendChild(el);
    stratDragArrow = el;
    return el;
  }
  function clearStratDragFx() {
    stratDragOrigin = null;
    document.body.classList.remove('is-strategy-drag');
    document.querySelectorAll('.strat-drop').forEach((el) => el.classList.remove('strat-drop'));
    if (stratDragArrow) stratDragArrow.hidden = true;
    if (stratDragGhost) {
      stratDragGhost.remove();
      stratDragGhost = null;
    }
  }
  function updateStratDragArrow(clientX, clientY, targetEl) {
    if (!stratDragOrigin || drag?.from !== 'strategy') return;
    const layer = ensureStratDragArrow();
    const svg = layer.querySelector('svg');
    const path = layer.querySelector('.strat-drag-line');
    const dot = layer.querySelector('.strat-drag-dot');
    if (!svg || !path || !dot) return;
    let x2 = clientX;
    let y2 = clientY;
    if (targetEl) {
      const r = targetEl.getBoundingClientRect();
      x2 = r.left + r.width / 2;
      y2 = r.top + r.height / 2;
    }
    const x1 = stratDragOrigin.x;
    const y1 = stratDragOrigin.y;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const mx = (x1 + x2) / 2 - dy * 0.12;
    const my = (y1 + y2) / 2 + dx * 0.08;
    const w = window.innerWidth;
    const h = window.innerHeight;
    svg.setAttribute('width', String(w));
    svg.setAttribute('height', String(h));
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    path.setAttribute('d', 'M ' + x1 + ' ' + y1 + ' Q ' + mx + ' ' + my + ' ' + x2 + ' ' + y2);
    dot.setAttribute('cx', String(x1));
    dot.setAttribute('cy', String(y1));
    layer.classList.toggle('has-target', !!targetEl);
    layer.hidden = false;
  }
  function beginStratDrag(fromEl, e) {
    const rect = fromEl.getBoundingClientRect();
    stratDragOrigin = { x: rect.left + Math.min(28, rect.width * 0.2), y: rect.top + rect.height / 2 };
    document.body.classList.add('is-strategy-drag');
    const s = strategyOf(labStrategyId);
    const ghost = document.createElement('div');
    ghost.className = 'strat-drag-ghost';
    ghost.innerHTML = '<span class="strat-drag-ghost-arrow" aria-hidden="true">➔</span><b>' + esc(s?.name || '策略') + '</b>';
    document.body.appendChild(ghost);
    stratDragGhost = ghost;
    try { e.dataTransfer.setDragImage(ghost, 16, 16); } catch (_) { /* 旧内核 */ }
    updateStratDragArrow(e.clientX || stratDragOrigin.x + 40, e.clientY || stratDragOrigin.y, null);
  }
  function pullIllegal() {
    const dropped = [];
    const keep = [];
    for (const p of placements) {
      if (denyDeploy(op(p.operatorId), p.col, p.row)) dropped.push(p);
      else keep.push(p);
    }
    if (!dropped.length) return false;
    placements = keep;
    for (const p of dropped) {
      const slot = bench.findIndex((e) => !e);
      if (slot >= 0) bench[slot] = benchEntry(p.operatorId, p.uid);
    }
    if (labStrategyTarget && dropped.some((p) => p.uid === labStrategyTarget) && !findByUid(labStrategyTarget)) clearStrategyTarget();
    if (rangeAt && !at(rangeAt.col, rangeAt.row)) clearRange();
    return true;
  }
  function adoptCells(key, g) {
    if (!/^\d{2}$/.test(key) || !g || typeof g !== 'object') return;
    const cells = {};
    for (const [id, kind] of Object.entries(g.cells || {})) {
      const m = /^(\d),(\d)$/.exec(id);
      if (!m) continue;
      const col = Number(m[1]);
      const row = Number(m[2]);
      if (isGate(col, row) || col < 0 || col >= COLS || row < 0 || row >= ROWS) continue;
      if (kind === 'ground' || kind === 'high' || kind === 'block') cells[id] = kind;
    }
    tileBook[key] = { cells };
  }
  function loadTiles() {
    const book = window.SP_LAB_TILES && window.SP_LAB_TILES.rev === 3 && window.SP_LAB_TILES.maps;
    if (!book || typeof book !== 'object') return;
    for (const [key, g] of Object.entries(book)) adoptCells(key, g);
  }

  const SKILL_NUM = ['Ⅰ', 'Ⅱ', 'Ⅲ'];
  function moduleList(o) {
    const ids = (window.SP_OPERATOR_MODULES || {})[o?.id] || [];
    return ids.map((id) => window.SP_MODULES?.[id]).filter(Boolean);
  }
  function sanitizePicks(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object') return out;
    for (const [id, pick] of Object.entries(raw)) {
      const o = op(id);
      if (!o || !pick || typeof pick !== 'object') continue;
      const next = {};
      const skills = o.skills || [];
      const skill = Number(pick.skill);
      if (skills.length && Number.isInteger(skill) && skill >= 0 && skill < skills.length) next.skill = skill;
      const mods = moduleList(o);
      if (pick.module && mods.some((m) => m.id === pick.module)) next.module = pick.module;
      if (next.skill != null || next.module) out[id] = next;
    }
    return out;
  }
  function skillIndex(o) {
    const skills = o?.skills || [];
    const picked = Number(picks[o?.id]?.skill);
    const idx = Number.isInteger(picked) ? picked : (Number(o?.skillIdx) || 0);
    if (!skills.length) return 0;
    return Math.max(0, Math.min(skills.length - 1, idx));
  }
  function skillOf(o) {
    return (o?.skills || [])[skillIndex(o)] || null;
  }
  function moduleOf(o) {
    const list = moduleList(o);
    const picked = picks[o?.id]?.module;
    const entry = list.find((m) => m.id === picked) || list.find((m) => m.id === (window.SP_MODULE_BY_OPERATOR || {})[o?.id]) || list[0] || null;
    if (entry) return { id: entry.id, name: entry.name || o.module?.name || '', type: entry.type || o.module?.type || '', levels: entry.levels || [] };
    if (o?.module?.name || o?.module?.type) return { name: o.module.name || '', type: o.module.type || '', levels: [] };
    return null;
  }
  function formatSeconds(v) {
    return (Number.isInteger(v) ? v.toFixed(1) : String(Number(v.toFixed(2)))) + 's';
  }
  /* bat 是强袭表里的秒数。补录干员把同一秒数写在 aspd，如 "1.25s"。
     aspd 为 100 且没有秒单位时是攻击速度百分比，不当成间隔。 */
  function attackInterval(st) {
    const bat = Number(st?.bat);
    if (Number.isFinite(bat) && bat > 0) return formatSeconds(bat);
    const raw = String(st?.aspd ?? '').trim();
    const m = raw.match(/^([0-9]+(?:\.[0-9]+)?)\s*(s|秒)?$/i);
    if (!m) return '';
    const v = Number(m[1]);
    if (!(v > 0) || (!m[2] && v === 100)) return '';
    return formatSeconds(v);
  }
  function moduleLetter(o) {
    return String(moduleOf(o)?.type || '').split('-').pop();
  }
  function kitHtml(o) {
    const s = skillOf(o);
    const mod = moduleOf(o);
    const letter = moduleLetter(o);
    const num = SKILL_NUM[skillIndex(o)] || 'Ⅰ';
    const skillTitle = s ? ('技能 ' + num + '：' + (s.name || '')) : '未配置技能';
    const badge = letter
      ? '<span class="module-type" title="' + esc('模组 ' + letter + '：' + (mod?.name || '')) + '">' + esc(letter) + '</span>'
      : '<span class="module-type empty" title="无模组">—</span>';
    return '<div class="board-loadout"><span class="loadout-item" title="' + esc(skillTitle) + '">' +
      skillImg(s && s.iconId) +
      '<b>' + (s ? num : '—') + '</b></span>' + badge + '</div>';
  }

  function boardCellsHtml(forSheet) {
    const rangeKey = rangeAt ? cellKey(rangeAt.col, rangeAt.row) : '';
    const range = (!forSheet && rangeAt) ? new Set(rangeCellsAt(rangeAt.col, rangeAt.row)) : new Set();
    const origin = (!forSheet && rangeAt) ? at(rangeAt.col, rangeAt.row) : null;
    const flashRange = !forSheet && !!(rangeKey && rangeKey !== shownRange);
    const arrived = new Set();
    if (!forSheet) {
      shownRange = rangeKey;
      for (const p of placements) {
        const key = cellKey(p.col, p.row);
        if (!boardCells.has(key)) arrived.add(key);
      }
      boardCells = new Set(placements.map((p) => cellKey(p.col, p.row)));
    }
    let html = '';
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const kind = gateKind(col, row);
        const tile = kind ? '' : (gridOf().cells[col + ',' + row] || 'block');
        const cls = ['cell'];
        if (kind) cls.push('gate', kind);
        else cls.push('mk-' + tile);
        if (range.has(cellKey(col, row))) cls.push(flashRange ? 'range range-in' : 'range');
        if (origin && origin.col === col && origin.row === row) cls.push('origin');
        const p = at(col, row);
        const o = p ? op(p.operatorId) : null;
        let inner = '';
        if (o) {
          const faceLabel = { right: '朝右', down: '朝下', left: '朝左', up: '朝上' }[p.facing] || '';
          const here = cellKey(col, row);
          const tools = forSheet ? '' : '<div class="tools">' +
            '<button class="info" type="button" data-detail="' + esc(o.id) + '" data-col="' + col + '" data-row="' + row + '" aria-label="详情" title="详情">i</button>' +
            '<button class="x" type="button" data-off-col="' + col + '" data-off-row="' + row + '" aria-label="移出" title="移出">×</button></div>';
          const stratOn = !forSheet && p.uid && p.uid === labStrategyTarget;
          if (stratOn) cls.push('strategy-on');
          inner = tools +
            '<div class="unit' + (!forSheet && selected === o.id ? ' picked' : '') + (!forSheet && arrived.has(here) ? ' arrive' : '') + (stratOn ? ' strategy-on' : '') + '"' +
            (forSheet ? '' : ' draggable="true" data-id="' + esc(o.id) + '" data-uid="' + esc(p.uid || '') + '" data-from="board" data-col="' + col + '" data-row="' + row + '"') + ' style="--tier:' + tierColor(o) + '">' +
            img(avatar(o), o.name) +
            (stratOn ? '<i class="strategy-mark" title="策略目标">策</i>' : '') +
            '</div>' +
            '<div class="under"><span class="dir" data-dir="' + esc(p.facing) + '" title="' + esc(faceLabel) + '"></span>' + kitHtml(o) + '</div>';
        }
        if (o) cls.push('has');
        const label = o ? o.name : (kind ? MARK_LABEL[kind] : (MARK_LABEL[tile] || '不能放'));
        html += '<div class="' + cls.join(' ') + '" data-col="' + col + '" data-row="' + row + '"' + (p && p.uid ? ' data-uid="' + esc(p.uid) + '"' : '') + ' role="gridcell" aria-label="' + esc(label) + '"' +
          (!forSheet && o ? ' draggable="true" data-id="' + esc(o.id) + '" data-from="board"' : '') + '>' + inner + '</div>';
      }
    }
    return html;
  }
  function benchSlotsHtml(forSheet) {
    return bench.map((entry, i) => {
      const id = benchOpId(entry);
      const o = id ? op(id) : null;
      if (!o) return '<div class="bench-slot" data-bench="' + i + '" role="listitem" aria-label="备战空位"></div>';
      const stratOn = !forSheet && entry.uid && entry.uid === labStrategyTarget;
      return '<div class="bench-slot on' + (!forSheet && selected === o.id ? ' picked' : '') + (stratOn ? ' strategy-on strategy-pending' : '') + '" data-bench="' + i + '"' +
        (entry.uid ? ' data-uid="' + esc(entry.uid) + '"' : '') + ' role="listitem" aria-label="' + esc(o.name) + '"' +
        (forSheet ? '' : ' draggable="true" data-id="' + esc(o.id) + '" data-uid="' + esc(entry.uid || '') + '" data-from="bench"') + ' style="--tier:' + tierColor(o) + '">' +
        img(avatar(o), o.name) +
        (stratOn ? '<i class="strategy-mark pending" title="策略目标（备战未生效）">待</i>' : '') +
        (forSheet ? '' : '<button class="x" type="button" data-off-bench="' + i + '" aria-label="移出备战">×</button>') + '</div>';
    }).join('');
  }
  function paintBoard() {
    $('board').innerHTML = boardCellsHtml(false);
    $('bench').innerHTML = '<div class="bench-label">备战区</div>' + benchSlotsHtml(false);
    $('count').textContent = '场上 ' + placements.length;
    $('undoBtn').disabled = cursor <= 0;
    $('redoBtn').disabled = cursor >= history.length - 1;
  }

  function faceOf(o) {
    if (!window.SP_TRAIT) return null;
    const model = o.traitModel || SP_TRAIT.model(o);
    return SP_TRAIT.side(model, useElite);
  }
  function layerMarks(b) {
    const set = new Set();
    const blob = [b?.summary, ...(b?.effects || []).map((e) => String(e.need || '') + ' ' + String(e.text || ''))].join('\n');
    const re = /(?:首次)?(?:达到|到达)\s*(\d+)\s*层|(\d+)\s*层后/g;
    let m;
    while ((m = re.exec(blob))) set.add(Number(m[1] || m[2]));
    return [...set].filter((n) => n > 0).sort((a, c) => a - c);
  }
  function milestoneSentence(b, n) {
    const blob = [b.summary, ...(b.effects || []).map((e) => e.text)].filter(Boolean).join('\n');
    const re = new RegExp('(?:达到|到达)\\s*' + n + '\\s*层|' + n + '\\s*层后');
    const hit = blob.split(/[。\n]/).find((line) => re.test(line));
    return (hit || '').replace(/^[\s，、]+/, '').trim();
  }
  function peopleNeeds(b) {
    const marks = new Set(layerMarks(b));
    const fromThresholds = (b.thresholds || []).map(Number).filter((n) => n > 0 && !marks.has(n));
    if (fromThresholds.length) return fromThresholds.sort((a, c) => a - c);
    const fromEffects = [];
    for (const e of (b.effects || [])) {
      for (const raw of String(e.need ?? '').match(/\d+/g) || []) {
        const n = Number(raw);
        if (n > 0 && !marks.has(n)) fromEffects.push(n);
      }
    }
    return [...new Set(fromEffects)].sort((a, c) => a - c);
  }
  function bondActivated(id, counts) {
    const needs = peopleNeeds(bondOf(id) || {});
    if (!needs.length) return (counts[id] || 0) > 0;
    return (counts[id] || 0) >= needs[0];
  }
  function facingStep(facing) {
    if (facing === 'left') return [-1, 0];
    if (facing === 'down') return [0, 1];
    if (facing === 'up') return [0, -1];
    return [1, 0];
  }
  function placementAt(col, row) {
    if (col < 0 || row < 0 || col >= COLS || row >= ROWS) return null;
    return placements.find((p) => p.col === col && p.row === row) || null;
  }
  function operatorAt(col, row) {
    const hit = placementAt(col, row);
    return hit ? op(hit.operatorId) : null;
  }
  function clauseRecipients(o, place, clause, selfKey) {
    const front = /身前/.test(clause);
    const behind = /身后/.test(clause);
    const selfWord = /自身/.test(clause);
    const selfMeansNeighbor = front && /身前[^。]*自身/.test(clause) && !/自身[^。]*身前/.test(clause);
    const out = [];
    const seen = new Set();
    const add = (person, key) => {
      if (!person || !key || seen.has(key)) return;
      seen.add(key);
      out.push({ person, key });
    };
    if ((selfWord && !selfMeansNeighbor) || (!selfWord && !front && !behind)) add(o, selfKey);
    if (place && (front || behind)) {
      const [dc, dr] = facingStep(place.facing);
      const steps = /两格/.test(clause) ? 2 : 1;
      for (let i = 1; i <= steps; i++) {
        const take = (c, r) => {
          const hit = placementAt(c, r);
          if (!hit) return;
          const person = op(hit.operatorId);
          if (person) add(person, instanceKey(person, hit));
        };
        if (front) take(place.col + dc * i, place.row + dr * i);
        if (behind) take(place.col - dc * i, place.row - dr * i);
      }
    }
    return out;
  }
  function clauseAmount(plus, around) {
    const tick = Number(plus) || 0;
    const cap = String(around || '').match(/至多叠加\s*(\d+)\s*层/);
    if (cap) return { n: Number(cap[1]), tick: tick || 1, capped: true, skip: false };
    if (/临时层数/.test(around || '')) return { n: 0, tick: 0, capped: false, skip: true, temporary: true };
    if (/每有|每名|每次|每消耗|每获得|击倒|被击倒|等同于|根据/.test(around || '')) return { n: 0, tick: 0, capped: false, skip: true };
    return { n: tick, tick, capped: false, skip: false };
  }
  function timingAt(raw, index) {
    /* 匹配常从句首开始，<获得时> 落在 match 内部，不能只看 index 之前。 */
    const text = String(raw || '');
    const slice = text.slice(0, Math.min(text.length, Math.max(0, index) + 96));
    const clauseStart = Math.max(slice.lastIndexOf('；') + 1, slice.lastIndexOf('。') + 1, 0);
    const clause = slice.slice(clauseStart);
    let last = '';
    const re = /<([^<>]{1,24})>/g;
    let m;
    while ((m = re.exec(clause))) last = m[1];
    return last;
  }
  function obtainRetriggerSteps(raw) {
    const m = String(raw || '').match(/触发身前([一两])格的其他干员的[“"‘']获得时[”"’']类效果/);
    if (!m) return 0;
    return m[1] === '两' ? 2 : 1;
  }
  /* 塞雷娅：身前一格若是指定时机特质，本干员按那份原文叠层。 */
  function resolveTraitRaw(o, place) {
    const face = faceOf(o);
    const raw = face?.raw || '';
    if (!raw) return { raw: '', who: o?.name || '', note: '' };
    const copy = raw.match(/身前一格干员若为[“"‘']([^”"’']+)[”"’']特质，本干员的特质与其相同/);
    if (!copy) return { raw, who: o.name, note: '' };
    if (!place) return { raw: '', who: o.name, note: o.name + '：复制特质需要放在棋盘上并面向目标' };
    const want = copy[1];
    const [dc, dr] = facingStep(place.facing);
    const hit = placementAt(place.col + dc, place.row + dr);
    if (!hit) return { raw: '', who: o.name, note: o.name + '：身前没有干员，无法复制“' + want + '”特质' };
    const other = op(hit.operatorId);
    const otherFace = faceOf(other);
    const otherRaw = otherFace?.raw || '';
    const ok = otherRaw && (otherFace.timing === want || otherRaw.indexOf('<' + want + '>') >= 0);
    if (!ok) return { raw: '', who: o.name, note: o.name + '：身前的' + (other?.name || '干员') + '不是“' + want + '”特质' };
    return { raw: otherRaw, who: o.name + '（同' + other.name + '）', note: '' };
  }
  function investTriggerTimes(counts) {
    if (!bondActivated('invest', counts)) return 1;
    if (Object.prototype.hasOwnProperty.call(layerSet, 'invest') && layerSet.invest >= 100) return 3;
    return 2;
  }
  function bondLayerState(counts, investTimes, strategyOverride) {
    if (!(investTimes > 0)) investTimes = investTriggerTimes(counts);
    const strategy = liveStrategyEffect(strategyOverride);
    const totals = {};
    const lines = {};
    const notes = {};
    const loose = [];
    const deferred = [];
    const cappedObtain = new Set();
    const add = (id, n, line) => {
      if (!bondOf(id) || !(n > 0)) return;
      totals[id] = (totals[id] || 0) + n;
      (lines[id] = lines[id] || []).push(line);
      return true;
    };
    const gain = (who, n, capped, target) => who + '加了 ' + n + (capped ? '（至多）' : '') + (target ? '，给' + target : '');
    const note = (id, text) => {
      if (!text) return;
      if (!id || !bondOf(id)) {
        if (!loose.includes(text)) loose.push(text);
        return;
      }
      const list = notes[id] = notes[id] || [];
      if (!list.includes(text)) list.push(text);
    };
    const scaleObtain = (amount, isObtain) => {
      if (!isObtain || !(investTimes > 1) || amount.capped) return { n: amount.n, tag: '' };
      return { n: amount.n * investTimes, tag: '（投资人×' + investTimes + '）' };
    };
    const sources = [];
    for (const p of placements) {
      const o = op(p.operatorId);
      if (o) sources.push({ o, place: p, key: instanceKey(o, p) });
    }
    for (let i = 0; i < bench.length; i++) {
      const id = benchOpId(bench[i]);
      const o = op(id);
      if (!o) continue;
      const face = faceOf(o);
      if (face && /整备区也生效|备战区也生效/.test(face.raw || '')) sources.push({ o, place: null, key: instanceKey(o, null, i) });
    }
    const grants = [];
    const capMods = [];
    const extras = [];
    const applyObtainish = (o, place, key, opts) => {
      const onlyObtain = !!opts?.onlyObtain;
      const onlyTiming = opts?.onlyTiming || '';
      const skipCapped = !!opts?.skipCapped;
      const via = opts?.via || '';
      let raw = opts?.raw || '';
      let who = opts?.who || o.name;
      if (!raw && !opts?.rawLocked) {
        const resolved = resolveTraitRaw(o, place);
        if (resolved.note) note('', resolved.note);
        raw = resolved.raw;
        who = resolved.who || o.name;
      }
      if (via) who = via + '触发的' + o.name;
      if (!raw) return 0;
      let applied = 0;
      const named = /([^。；]{0,80}?)((?:【[^【】]{1,12}】\s*)+)层数\s*[+＋]\s*(\d+)\s*([^。；【]*)/g;
      let m;
      while ((m = named.exec(raw))) {
        const timing = timingAt(raw, m.index);
        const isObtain = timing === '获得时';
        if (onlyObtain && !isObtain) continue;
        if (onlyTiming && timing !== onlyTiming) continue;
        const around = m[1] + m[2] + m[4];
        const amount = clauseAmount(m[3], around);
        const names = [];
        const br = /【([^【】]{1,12})】/g;
        let b;
        while ((b = br.exec(m[2]))) if (b[1] !== '盟约' && !names.includes(b[1])) names.push(b[1]);
        if (skipCapped && amount.capped) continue;
        if (amount.skip || /临时层数/.test(around)) {
          if (!onlyObtain && !onlyTiming) {
            const why = amount.temporary || /临时层数/.test(around) ? '写的是临时层数，没有算进固定层数' : '按触发次数叠层，原文没有写出可计入的固定层数';
            for (const name of names) note(bondByName[name], o.name + '：' + why);
          }
          continue;
        }
        const scaled = scaleObtain(amount, isObtain);
        for (const name of names) {
          const id = bondByName[name];
          if (!id) continue;
          if (amount.capped && isObtain) {
            const mark = key + '>' + id;
            if (cappedObtain.has(mark)) continue;
            cappedObtain.add(mark);
          }
          const label = gain(who, scaled.n, amount.capped, '自身') + scaled.tag;
          if (add(id, scaled.n, label)) {
            grants.push({ id, n: scaled.n, tick: amount.tick || amount.n || 1, capped: !!amount.capped, sourceKey: key, ownerKey: key, where: '自身', obtain: isObtain });
            applied += 1;
          }
        }
      }
      const generic = /([^。；]{0,80}?)(核心)?盟约层数\s*[+＋]\s*(\d+)\s*([^。；【]*)/g;
      while ((m = generic.exec(raw))) {
        const timing = timingAt(raw, m.index);
        const isObtain = timing === '获得时';
        if (onlyObtain && !isObtain) continue;
        if (onlyTiming && timing !== onlyTiming) continue;
        const prefix = m[1] || '';
        const around = prefix + (m[4] || '');
        const amount = clauseAmount(m[3], around);
        if (/层数最多/.test(prefix)) {
          if (onlyObtain || onlyTiming) continue;
          if (!amount.skip) deferred.push({ o, key, n: amount.n, tick: amount.tick || amount.n || 1, capped: amount.capped, obtain: isObtain });
          else note('', o.name + '：层数最多的盟约按触发次数叠层，原文没有写出可计入的固定层数');
          continue;
        }
        if (skipCapped && amount.capped) continue;
        if (amount.skip || /临时层数/.test(around)) {
          if (!onlyObtain && !onlyTiming) {
            const why = amount.temporary || /临时层数/.test(around) ? '写的是临时层数，没有算进固定层数' : '按触发次数叠层，原文没有写出可计入的固定层数';
            note('', o.name + '：' + why);
          }
          continue;
        }
        const coreOnly = !!m[2] || /核心盟约/.test(prefix);
        const needActive = !/无需激活盟约/.test(around);
        const scaled = scaleObtain(amount, isObtain);
        /* 魔王：使已激活的核心盟约层数 +N → 给场上每个已激活的核心盟约各加 N，不是看自己带了哪些盟约。 */
        const globalCore = coreOnly && /已激活的/.test(prefix) && !/自身|身前|身后/.test(prefix);
        if (globalCore) {
          const bonds = [...CORE_BONDS].filter((id) => bondOf(id) && bondActivated(id, counts));
          if (!bonds.length) {
            if (!onlyObtain) note('', o.name + '：目前没有已激活的核心盟约');
            continue;
          }
          for (const id of bonds) {
            const label = gain(who, scaled.n, amount.capped, '已激活的核心盟约') + scaled.tag;
            if (add(id, scaled.n, label)) {
              grants.push({ id, n: scaled.n, tick: amount.tick || amount.n || 1, capped: !!amount.capped, sourceKey: key, ownerKey: key, where: '已激活的核心盟约', obtain: isObtain });
              applied += 1;
            }
          }
          continue;
        }
        const people = clauseRecipients(o, place, prefix, key);
        for (const { person, key: personKey } of people) {
          const where = personKey === key ? '自身' : (/身前/.test(prefix) ? '身前的' + person.name : (/身后/.test(prefix) ? '身后的' + person.name : person.name));
          const bonds = (person.bonds || []).filter((id) => bondOf(id) && (!coreOnly || isCore(id)) && (!needActive || bondActivated(id, counts)));
          if (!bonds.length) {
            if (!onlyObtain) note('', o.name + '：' + (needActive ? '已激活的' : '') + (coreOnly ? '核心' : '') + '盟约目前没有可计入的对象');
            continue;
          }
          for (const id of bonds) {
            if (amount.capped && isObtain) {
              const mark = personKey + '>' + id;
              if (cappedObtain.has(mark)) continue;
              cappedObtain.add(mark);
            }
            const label = gain(who, scaled.n, amount.capped, where) + scaled.tag;
            if (add(id, scaled.n, label)) {
              grants.push({ id, n: scaled.n, tick: amount.tick || amount.n || 1, capped: !!amount.capped, sourceKey: key, ownerKey: /获得特质/.test(prefix) ? personKey : key, where, obtain: isObtain });
              applied += 1;
            }
          }
        }
      }
      return applied;
    };
    for (const { o, place, key } of sources) {
      const resolved = resolveTraitRaw(o, place);
      if (resolved.note) note('', resolved.note);
      const raw = resolved.raw || '';
      if (!raw) continue;
      const extra = raw.match(/身前一格干员提升盟约层数时，每次提升的层数额外\s*[+＋]\s*(\d+)/);
      if (extra) extras.push({ o, place, key, n: Number(extra[1]) });
      const capUp = raw.match(/(身前(?:一格|两格)?|周围八格|场上其他与自身拥有相同盟约的)((?:【[^【】]{1,12}】\s*)*)干员[^。；]*?叠层上限\s*[+＋]\s*(\d+)\s*(%)?/);
      if (capUp) {
        const names = [];
        const br = /【([^【】]{1,12})】/g;
        let b;
        while ((b = br.exec(capUp[2] || ''))) if (b[1] !== '盟约' && !names.includes(b[1])) names.push(b[1]);
        const where = capUp[1].indexOf('身前') === 0 ? 'front' : (capUp[1].indexOf('周围') === 0 ? 'around' : 'allies');
        capMods.push({ o, place, key, where, names, n: Number(capUp[3]), pct: capUp[4] === '%' });
      }
      applyObtainish(o, place, key, { raw, who: resolved.who || o.name, rawLocked: true });
    }
    /* 铃兰：进入休整期时，再触发身前干员的「获得时」。投资人激活时，这次触发也按 2/3 次计。有「至多」的获得时仍受同一上限，不因再触发而叠满两遍。 */
    for (const { o, place, key } of sources) {
      if (!place) continue;
      const steps = obtainRetriggerSteps(faceOf(o)?.raw || '');
      if (!steps) continue;
      const [dc, dr] = facingStep(place.facing);
      let hit = 0;
      for (let i = 1; i <= steps; i++) {
        const cell = placementAt(place.col + dc * i, place.row + dr * i);
        if (!cell || (cell.col === place.col && cell.row === place.row)) continue;
        const other = op(cell.operatorId);
        if (!other) continue;
        hit += 1;
        applyObtainish(other, cell, instanceKey(other, cell), { onlyObtain: true, via: o.name });
      }
      if (!hit) note('', o.name + '：身前没有可触发“获得时”的干员');
    }
    /* 策略再触发：铃兰 st27=获得时；苏苏洛 st28=休整期结束时（有「至多」的已按上限计，额外触发不再加）。 */
    if (strategy && strategy.onBoard && strategy.targetKey && (strategy.id === 'st27' || strategy.id === 'st28')) {
      const targetPlace = placements.find((p) => {
        const person = op(p.operatorId);
        return person && instanceKey(person, p) === strategy.targetKey;
      });
      const targetOp = targetPlace ? op(targetPlace.operatorId) : null;
      if (targetOp) {
        if (strategy.id === 'st27') {
          const n = applyObtainish(targetOp, targetPlace, strategy.targetKey, { onlyObtain: true, via: '铃兰策略' });
          if (!n) note('', '铃兰策略：' + targetOp.name + '没有可额外计入的固定「获得时」叠层（有至多的仍受同一上限）');
        } else {
          const n = applyObtainish(targetOp, targetPlace, strategy.targetKey, {
            onlyTiming: '休整期结束时',
            skipCapped: true,
            via: '苏苏洛'
          });
          if (!n) note('', '苏苏洛：' + targetOp.name + '没有可额外计入的固定「休整期结束时」叠层（有至多的已按上限计）');
        }
      }
    }
    for (const item of deferred) {
      const active = Object.keys(bondLibrary).filter((id) => bondActivated(id, counts));
      let max = -1;
      let winners = [];
      for (const id of active) {
        const n = totals[id] || 0;
        if (n > max) { max = n; winners = [id]; }
        else if (n === max) winners.push(id);
      }
      const scaled = scaleObtain({ n: item.n, capped: item.capped }, !!item.obtain);
      const label = gain(item.o.name, scaled.n, item.capped, '当前层数最多的盟约') + scaled.tag;
      if (winners.length === 1 && add(winners[0], scaled.n, label)) {
        grants.push({ id: winners[0], n: scaled.n, tick: item.tick || item.n || 1, capped: !!item.capped, sourceKey: item.key, ownerKey: item.key, where: '当前层数最多的盟约', obtain: !!item.obtain });
      } else if (winners.length !== 1) note('', item.o.name + '：写的是层数最多的盟约，当前不止一个盟约同为 ' + (max < 0 ? 0 : max) + ' 层，这 ' + scaled.n + ' 层没有算进某一个盟约');
    }
    const spotOf = (ex, person) => ex.where === 'front' ? '身前的' + person.name : (ex.where === 'around' ? '周围的' + person.name : person.name);
    const targetsOf = (ex) => {
      if (!ex.place) return [];
      const list = [];
      const seen = new Set();
      const pushPlace = (hit) => {
        if (!hit) return;
        const person = op(hit.operatorId);
        const key = person ? instanceKey(person, hit) : '';
        if (!person || !key || seen.has(key)) return;
        if (ex.names.length && !ex.names.some((name) => bondByName[name] && (person.bonds || []).includes(bondByName[name]))) return;
        seen.add(key);
        list.push({ person, key });
      };
      if (ex.where === 'front') {
        const [dc, dr] = facingStep(ex.place.facing);
        pushPlace(placementAt(ex.place.col + dc, ex.place.row + dr));
      } else if (ex.where === 'around') {
        for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) if (r || c) pushPlace(placementAt(ex.place.col + c, ex.place.row + r));
      } else {
        const mine = new Set(ex.o.bonds || []);
        const self = cellKey(ex.place.col, ex.place.row);
        for (const p of placements) {
          if (cellKey(p.col, p.row) === self) continue;
          const person = op(p.operatorId);
          if (!person) continue;
          if ((person.bonds || []).some((id) => mine.has(id))) pushPlace(p);
        }
      }
      return list;
    };
    /* 卫戍：百分比加成合并后 × 原文上限，小数进 1；固定 +N 加在进一结果上。不是每个百分比各自 floor 再加。 */
    const capBoost = [];
    const pctByGrant = [];
    const flatByGrant = [];
    for (const ex of capMods) {
      for (const target of targetsOf(ex)) {
        for (let i = 0; i < grants.length; i++) {
          const hit = grants[i];
          if (!hit.capped || hit.ownerKey !== target.key) continue;
          const spot = spotOf(ex, target.person);
          const whereLabel = hit.where && hit.where !== '自身' ? spot + '（' + hit.where + '）' : spot;
          if (ex.pct) {
            const bag = pctByGrant[i] || (pctByGrant[i] = { sum: 0, who: [], whereLabel });
            bag.sum += ex.n;
            bag.who.push(ex.o.name + '+' + ex.n + '%');
          } else {
            (flatByGrant[i] || (flatByGrant[i] = [])).push({ n: ex.n, name: ex.o.name, whereLabel });
          }
        }
      }
    }
    /* 坚雷：目标实例上带「至多」的 grant 再 +回合；挂在现有 flat cap 之后，仍参与阿米娅额外次数。
       「自身及身后」会拆成多份 grant，每份都加——对应社区算法里「触发次数 × 对象人数」。 */
    if (strategy && strategy.id === 'st43' && strategy.onBoard && strategy.targetKey && strategy.round > 0) {
      let targetName = '';
      const targetPlace = placements.find((p) => {
        const person = op(p.operatorId);
        return person && instanceKey(person, p) === strategy.targetKey;
      });
      if (targetPlace) targetName = op(targetPlace.operatorId)?.name || '';
      for (let i = 0; i < grants.length; i++) {
        const hit = grants[i];
        if (!hit.capped || hit.ownerKey !== strategy.targetKey) continue;
        const whereLabel = hit.where && hit.where !== '自身' ? hit.where : (targetName || '自身');
        (flatByGrant[i] || (flatByGrant[i] = [])).push({ n: strategy.round, name: '坚雷', whereLabel });
      }
    }
    for (let i = 0; i < grants.length; i++) {
      const hit = grants[i];
      if (!hit.capped) continue;
      let boost = 0;
      const pct = pctByGrant[i];
      if (pct && pct.sum > 0) {
        const addN = Math.ceil(hit.n * (1 + pct.sum / 100)) - hit.n;
        if (addN > 0) {
          boost += addN;
          add(hit.id, addN, gain(pct.who.join('、'), addN, false, pct.whereLabel));
        }
      }
      for (const flat of (flatByGrant[i] || [])) {
        if (!(flat.n > 0)) continue;
        boost += flat.n;
        add(hit.id, flat.n, gain(flat.name, flat.n, false, flat.whereLabel));
      }
      if (boost > 0) capBoost[i] = boost;
    }
    for (const ex of extras) {
      if (!ex.place) continue;
      const [dc, dr] = facingStep(ex.place.facing);
      const frontHit = placementAt(ex.place.col + dc, ex.place.row + dr);
      const front = frontHit ? op(frontHit.operatorId) : null;
      if (!front || !frontHit) continue;
      const frontKey = instanceKey(front, frontHit);
      for (let i = 0; i < grants.length; i++) {
        const hit = grants[i];
        if (hit.ownerKey !== frontKey) continue;
        // 每次提升额外 +N：有「至多」时按有效上限÷每次加层计次数；无上限的固定加层只算一次提升。
        const tick = hit.tick > 0 ? hit.tick : 1;
        const effective = hit.n + (hit.capped ? (capBoost[i] || 0) : 0);
        const times = hit.capped ? Math.floor(effective / tick) : 1;
        const addN = times * ex.n;
        if (!(addN > 0)) continue;
        const spot = '身前的' + front.name + (hit.where && hit.where !== '自身' ? '（' + hit.where + '）' : '');
        add(hit.id, addN, gain(ex.o.name, addN, false, spot));
      }
    }
    /* 但书：用 1 次，目标所属已激活盟约各 +9；不触发获得时 / 阿米娅额外。 */
    if (strategy && strategy.id === 'st11' && strategy.onBoard && strategy.targetKey) {
      const targetPlace = placements.find((p) => {
        const person = op(p.operatorId);
        return person && instanceKey(person, p) === strategy.targetKey;
      });
      const targetOp = targetPlace ? op(targetPlace.operatorId) : null;
      if (targetOp) {
        const seen = new Set();
        for (const id of (targetOp.bonds || [])) {
          if (!id || seen.has(id) || !bondOf(id) || !bondActivated(id, counts)) continue;
          seen.add(id);
          add(id, 9, '但书加了 9，给' + targetOp.name + '的' + (bondOf(id)?.name || id));
        }
      }
    }
    return { totals, lines, notes, loose };
  }
  function sumLayerTotals(totals) {
    let n = 0;
    for (const v of Object.values(totals || {})) n += v || 0;
    return n;
  }
  /* 坚雷试算：无坚雷为基线，只排场上；纯函数，不写目标。 */
  function jianleiRank(counts) {
    const investTimes = investTriggerTimes(counts);
    const base = bondLayerState(counts, investTimes, null);
    const baseSum = sumLayerTotals(base.totals);
    const rows = [];
    for (const p of placements) {
      const o = op(p.operatorId);
      if (!o) continue;
      const key = instanceKey(o, p);
      const withCap = bondLayerState(counts, investTimes, {
        id: 'st43',
        targetKey: key,
        round: labRound,
        onBoard: true
      });
      rows.push({ o, place: p, delta: sumLayerTotals(withCap.totals) - baseSum });
    }
    rows.sort((a, b) => b.delta - a.delta || a.o.name.localeCompare(b.o.name, 'zh'));
    return rows;
  }
  function strategyAtkMods(counts) {
    const out = { atkPct: 0, aspd: 0, label: '', note: '' };
    if (labStrategyId === 'st01') {
      let kinds = 0;
      for (const id of Object.keys(bondLibrary || {})) if (bondActivated(id, counts)) kinds += 1;
      let pct = 0;
      if (kinds >= 5) pct = 40;
      else if (kinds >= 4) pct = 30;
      else if (kinds >= 3) pct = 20;
      if (pct) {
        out.atkPct = pct;
        out.label = '阿米娅策略（' + kinds + ' 种盟约）';
      }
      return out;
    }
    if (labStrategyId === 'st05') {
      out.note = '伊奥莱塔按全员精锐估算；生命未计入';
      if (useElite) {
        const n = placements.filter((p) => op(p.operatorId)).length;
        if (n) {
          out.atkPct = n * 10;
          out.label = '伊奥莱塔（' + n + ' 人×10%）';
        }
      }
      return out;
    }
    if (labStrategyId === 'st17') {
      out.note = '陈部分计入（弱点伤害未估）；按全员精锐估算';
      if (useElite) {
        out.atkPct = 16;
        out.aspd = 16;
        out.label = '陈（部分计入）';
      }
      return out;
    }
    return out;
  }
  function effectPieces(b) {
    const marks = new Set(layerMarks(b));
    const people = [];
    const layers = [];
    let combined = null;
    for (const e of (b.effects || [])) {
      const nums = String(e.need ?? '').match(/\d+/g);
      if (!nums) { if (!combined) combined = e; continue; }
      if (nums.length > 1) { combined = e; continue; }
      const n = Number(nums[0]);
      if (marks.has(n)) layers.push({ need: n, text: e.text });
      else people.push({ need: n, text: e.text });
    }
    for (const n of marks) {
      if (layers.some((e) => e.need === n)) continue;
      const text = milestoneSentence(b, n);
      if (text) layers.push({ need: n, text });
    }
    people.sort((a, c) => a.need - c.need);
    layers.sort((a, c) => a.need - c.need);
    return { people, layers, combined };
  }
  function layerLines(id, got) {
    const b = bondOf(id);
    if (!b) return '';
    return effectPieces(b).layers.map((e) => {
      const cls = got >= e.need ? 'effect' : 'effect next';
      return '<p class="' + cls + '"><b>' + e.need + '</b> ' + showText(e.text) + '</p>';
    }).join('');
  }
  function boardContext() {
    const people = placements.map((p) => op(p.operatorId)).filter(Boolean);
    const counts = {};
    const who = {};
    /* 盟约激活人数只计不同干员：六个复奏仍是 1 人，凑不齐叙拉古。 */
    const counted = new Set();
    for (const o of people) {
      if (counted.has(o.id)) continue;
      counted.add(o.id);
      const seen = new Set();
      for (const id of (o.bonds || [])) {
        if (!id || seen.has(id) || !bondOf(id)) continue;
        seen.add(id);
        counts[id] = (counts[id] || 0) + 1;
        (who[id] = who[id] || []).push(o);
      }
    }
    const waiting = {};
    const benchCounted = new Set();
    for (const entry of bench) {
      const o = op(benchOpId(entry));
      if (!o || counted.has(o.id) || benchCounted.has(o.id)) continue;
      benchCounted.add(o.id);
      const seen = new Set();
      for (const bondId of (o.bonds || [])) {
        if (!bondId || seen.has(bondId) || !bondOf(bondId)) continue;
        seen.add(bondId);
        if (BENCH_ACTIVATES.has(bondId)) {
          counts[bondId] = (counts[bondId] || 0) + 1;
          (who[bondId] = who[bondId] || []).push(o);
        } else {
          (waiting[bondId] = waiting[bondId] || []).push(o);
        }
      }
    }
    /* 调和激活后，每条核心盟约人数 +1，并把在场的调和干员记进这些盟约。备战区不算，多名调和也只 +1。 */
    const maniPeople = [];
    const maniSeen = new Set();
    for (const o of people) {
      if (!o || maniSeen.has(o.id) || !(o.bonds || []).includes('mani')) continue;
      maniSeen.add(o.id);
      maniPeople.push(o);
    }
    if (maniPeople.length) {
      for (const id of CORE_BONDS) {
        counts[id] = (counts[id] || 0) + 1;
        const bucket = who[id] = who[id] || [];
        for (const o of maniPeople) if (!bucket.some((x) => x.id === o.id)) bucket.push(o);
      }
    }
    let investTimes = investTriggerTimes(counts);
    let layerState = bondLayerState(counts, investTimes);
    /* 投资人 100 层后改为触发 3 次：先按 2 次算出层数，若因此到 100 再重算一遍。 */
    if (investTimes === 2 && (layerState.totals.invest || 0) >= 100) {
      investTimes = 3;
      layerState = bondLayerState(counts, investTimes);
    }
    return { people, counts, who, waiting, layerState };
  }
  function layersNow(id, layerState) {
    if (Object.prototype.hasOwnProperty.call(layerSet, id)) return Math.min(LAYER_MAX, layerSet[id]);
    return layerState.totals[id] || 0;
  }
  function trimNum(n) {
    const v = Math.round(Number(n) * 10) / 10;
    if (!Number.isFinite(v)) return '0';
    return Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1);
  }
  function fmtInt(n) { return Math.round(n).toLocaleString('zh-CN'); }
  function fmtPct(n) { return trimNum(n) + '%'; }
  function fmtMul(x) {
    const v = Math.round(x * 1000) / 1000;
    return '×' + (Number.isInteger(v) ? v.toFixed(2) : String(v));
  }
  function intervalSeconds(st) {
    const bat = Number(st?.bat);
    if (Number.isFinite(bat) && bat > 0) return bat;
    const raw = String(st?.aspd ?? '').trim();
    const m = raw.match(/^([0-9]+(?:\.[0-9]+)?)\s*(s|秒)?$/i);
    if (!m) return 0;
    const v = Number(m[1]);
    if (!(v > 0) || (!m[2] && v === 100)) return 0;
    return v;
  }
  function isRangedDeploy(o) {
    return isHighGround(o);
  }
  function enjoys(o, bondId, counts) {
    if ((o.bonds || []).includes(bondId)) return true;
    if (!(o.bonds || []).includes('mani') || !CORE_BONDS.has(bondId)) return false;
    return bondActivated('mani', counts) && bondActivated(bondId, counts);
  }
  function inSkillfulAura(place, reach) {
    for (const other of placements) {
      const who = op(other.operatorId);
      if (!who || !(who.bonds || []).includes('skillful')) continue;
      const dc = Math.abs(other.col - place.col);
      const dr = Math.abs(other.row - place.row);
      if (!dc && !dr) continue;
      if (reach >= 8) { if (dc <= 1 && dr <= 1) return true; }
      else if ((dc === 1 && dr === 0) || (dr === 1 && dc === 0)) return true;
    }
    return false;
  }
  /* 作战能力「【盟约】每叠加 N 层…本干员攻击力 +X%」：所列盟约层数相加后按 N 整除。部署时/持续秒数/基础攻击力固定值不算。 */
  function traitStackAtk(o, layerState) {
    const raw = faceOf(o)?.raw || '';
    if (!raw || !/攻击力\s*[+＋]\s*\d+(?:\.\d+)?\s*%/.test(raw)) return [];
    const out = [];
    const re = /((?:【[^【】]{1,12}】\s*)+)每叠加\s*(\d+)\s*层([^。；\n]{0,80}?)攻击力\s*[+＋]\s*(\d+(?:\.\d+)?)\s*%/g;
    let m;
    while ((m = re.exec(raw))) {
      const clause = m[0] + (m[3] || '');
      if (/部署时|持续\s*\d+|基础攻击力|周围/.test(clause)) continue;
      const step = Number(m[2]);
      const pct = Number(m[4]);
      if (!(step > 0) || !(pct > 0)) continue;
      const names = [];
      const br = /【([^【】]{1,12})】/g;
      let b;
      while ((b = br.exec(m[1]))) if (b[1] !== '盟约' && !names.includes(b[1])) names.push(b[1]);
      if (!names.length) continue;
      let layers = 0;
      const used = [];
      for (const name of names) {
        const id = bondByName[name];
        if (!id) continue;
        const n = layersNow(id, layerState);
        layers += n;
        used.push(name + n);
      }
      const stacks = Math.floor(layers / step);
      if (!(stacks > 0)) continue;
      out.push({ label: '特质' + names.join(''), pct: stacks * pct, detail: used.join('+') + '/' + step });
    }
    return out;
  }
  const CN_HIT = { 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  function cnCount(raw) {
    if (CN_HIT[raw]) return CN_HIT[raw];
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  }
  /* 只取技能原文里写明的数字。治疗句跳过；「提高至攻击力 N%」是条件上限，不当成每次普攻倍率。 */
  function parseSkillText(desc) {
    const text = String(desc || '').replace(/\\n/g, '\n');
    const out = { atkPct: 0, ammo: 0, aspd: 0, scale: 0, hits: 1, perSec: 0, flatPerSec: 0, oneShot: false, stopped: false, vague: false, targets: 0, fragile: 0, scaleHigh: false };
    if (!text.trim()) return out;
    if (/停止(?:主动)?攻击/.test(text)) out.stopped = true;
    const ammo = text.match(/攻击力额外\s*[+＋]\s*(\d+(?:\.\d+)?)\s*%\s*[（(]最多\s*(\d+)\s*层/);
    if (ammo) out.ammo = Number(ammo[1]) * Number(ammo[2]);
    let attackHits = 0;
    let attackScale = 0;
    let attackHigh = false;
    let burstHits = 0;
    let burstScale = 0;
    let burstHigh = false;
    for (const c of text.split(/[。；;\n]/).map((s) => s.trim()).filter(Boolean)) {
      const allyAt = c.search(/友方单位攻击力|我方单位攻击力/);
      const atk = c.match(/攻击力(?:和防御力)?\s*[+＋]\s*(\d+(?:\.\d+)?)\s*%/);
      if (atk && (allyAt < 0 || c.indexOf(atk[0]) < allyAt)) out.atkPct += Number(atk[1]);
      const spd = c.match(/攻击速度\s*[+＋]\s*(\d+(?:\.\d+)?)(?!\s*%)/);
      if (spd && (allyAt < 0 || c.indexOf(spd[0]) < allyAt)) out.aspd += Number(spd[1]);
      if (/攻击间隔/.test(c) && /缩短|增大|延长|降低|提高|提升/.test(c) && !/\d+(?:\.\d+)?\s*(?:s|秒)/.test(c)) out.vague = true;
      /* 治疗、屏障、鼓舞不拿来当伤害。同一句里的攻击力加成立刻仍要留下。 */
      const healClause = /恢复|治疗|屏障|鼓舞/.test(c) && !/伤害/.test(c);
      let scale = 0;
      let scaleHigh = false;
      const up = c.match(/攻击力(?:提高|提升)至\s*(\d+(?:\.\d+)?)\s*%/);
      if (up && !/狼群|召唤物/.test(c)) scale = Number(up[1]) / 100;
      if (!scale && !healClause) {
        const hi = c.match(/最高\s*(\d+(?:\.\d+)?)\s*%\s*攻击力/);
        const scaleRes = [
          /受到\s*(\d+(?:\.\d+)?)\s*%\s*攻击力/,
          /造成(?:[^%，。；\n%伤害]{0,8}?)(\d+(?:\.\d+)?)\s*%\s*攻击力/,
          /攻击力的\s*(\d+(?:\.\d+)?)\s*%/,
          /相当于(?:[^%，。；\n%]{0,16}?)(\d+(?:\.\d+)?)\s*%\s*攻击力/,
          /相当于(?:[^%，。；\n]{0,16})?攻击力\s*(\d+(?:\.\d+)?)\s*%/,
          /造成(?:[^%，。；\n%]{0,12}?)攻击力\s*(\d+(?:\.\d+)?)\s*%/,
          /造成\s*(\d+(?:\.\d+)?)\s*%\s*攻击力/,
          /攻击力\s*(\d+(?:\.\d+)?)\s*%\s*的(?:[^，。；\n]{0,8})?(?:伤害|斩击|箭矢|攻击)/,
          /每秒(?:[^%，。；\n]{0,24})?攻击力\s*(\d+(?:\.\d+)?)\s*%/,
          /受到攻击力\s*(\d+(?:\.\d+)?)\s*%/
        ];
        if (hi) { scale = Number(hi[1]) / 100; scaleHigh = true; }
        else {
          for (const re of scaleRes) {
            const m = c.match(re);
            if (m) { scale = Number(m[1]) / 100; break; }
          }
        }
      }
      let hits = 0;
      const hitRes = [
        /(\d+)\s*连(?:射|击|发)/,
        /([二三两四五六七八九])\s*连(?:射|击|发)/,
        /连续攻击\s*(\d+|[二三两])\s*次/,
        /造成\s*(\d+|[二三两])\s*次/,
        /(\d+)\s*次攻击/,
        /发射\s*(\d+|[二三两四五六七八九])\s*支/
      ];
      for (const re of hitRes) {
        const m = c.match(re);
        if (m) { hits = cnCount(m[1]); break; }
      }
      if (/额外攻击一次/.test(c)) hits = Math.max(hits, 1) + 1;
      const tg = c.match(/(?:同时攻击|对(?:前方|周围)?(?:至多)?)\s*(\d+|[两三四五六七八九])\s*(?:个|名)/);
      if (tg) out.targets = cnCount(tg[1]);
      const frag = c.match(/(\d+(?:\.\d+)?)\s*%\s*的?脆弱/);
      if (frag) out.fragile = Number(frag[1]);
      const flat = c.match(/每秒(?:受到)?\s*(\d+)\s*的(?:物理|法术|真实|元素)?伤害/);
      if (flat && !/攻击力|%/.test(c)) out.flatPerSec += Number(flat[1]);
      const every = c.match(/每\s*(\d+(?:\.\d+)?)\s*秒/);
      if (scale && (every || /每秒/.test(c))) {
        const step = every ? Number(every[1]) : 1;
        if (step > 0) out.perSec += scale * (hits || 1) / step;
      } else if (/下次攻击|下一次|立即/.test(c) && (scale || hits > 1)) {
        if (scale) { burstScale = scale; burstHigh = scaleHigh; }
        burstHits = Math.max(burstHits, hits || 1);
      } else if (scale || hits > 1) {
        if (scale) { attackScale = scale; attackHigh = scaleHigh; }
        if (hits > 1) attackHits = hits;
      }
    }
    if (attackScale || attackHits > 1) {
      out.scale = attackScale;
      out.hits = attackHits || 1;
      out.scaleHigh = attackHigh;
    } else if (burstScale || burstHits > 1) {
      out.scale = burstScale;
      out.hits = burstHits || 1;
      out.oneShot = true;
      out.scaleHigh = burstHigh;
    }
    out.atkPct += out.ammo;
    const charges = text.match(/可充能\s*(\d+)\s*次/);
    if (charges && /对应次数|最大充能|消耗所有充能/.test(text)) {
      out.hits *= Number(charges[1]);
      out.oneShot = true;
    }
    return out;
  }
  /* 迅捷：技能结束时按概率退技力。迅捷干员基础 +12；40 层起全体再 +15（同概率）。 */
  function swiftSkillRefund(o, counts, layerState) {
    if (!bondActivated('swift', counts)) return { p: 0, refund: 0, layers: 0, isSwift: false };
    const layers = layersNow('swift', layerState);
    const p = Math.min(1, (20 + 0.35 * layers) / 100);
    const isSwift = (o.bonds || []).includes('swift');
    let refund = 0;
    if (isSwift) refund += 12;
    if (layers >= 40) refund += 15;
    if (!refund) return { p: 0, refund: 0, layers, isSwift };
    return { p, refund, layers, isSwift };
  }
  /* 「下次攻击」一击技：每击回 1 技力，耗 C 点约 C 次普攻后再打强化；退技力 ≥ C 时按几何期望连打强化。 */
  function oneShotCycleDps(plainHit, powerHit, interval, spCost, swift) {
    const C = Number(spCost);
    if (!(C > 0) || !(interval > 0) || !(powerHit > 0)) return null;
    const p = Math.max(0, Math.min(1, Number(swift?.p) || 0));
    const R = Math.max(0, Number(swift?.refund) || 0);
    let powers = 1;
    let normals = C;
    if (R >= C && p > 0) {
      if (p >= 1) return powerHit / interval;
      powers = 1 / (1 - p);
      normals = C;
    } else if (R > 0 && p > 0) {
      normals = p * Math.max(0, C - R) + (1 - p) * C;
    }
    return (powers * powerHit + normals * plainHit) / ((powers + normals) * interval);
  }
  /* 攻击力加算，伤害提升相乘，攻速改间隔。附加伤害另列，不并进每秒。数字都来自盟约和技能原文。 */
  function combatReport(counts, layerState, layerIds, forSheet) {
    const notes = ['攻击力先加算，含技能里写出的攻击加成；再乘盟约的「伤害提升至」和技能倍率，连击按同一目标连乘。攻速按间隔×100/(100+攻速)。0 防御白字。没写数字的攻击间隔变化、模组和敌方减伤不算。'];
    let victoria = false;
    let kaz = false;
    let sargon = false;
    let egir = false;
    let rangedPrecision = false;
    let medic = false;
    let oneShotCycle = false;
    const cards = [];
    for (const p of placements) {
      const o = op(p.operatorId);
      if (!o) continue;
      if (o.profession === '医疗') medic = true;
      const base = Number(o.stats?.atk);
      const hasAtk = Number.isFinite(base) && base > 0;
      const baseIv = intervalSeconds(o.stats);
      let atkPct = 0;
      const atkParts = [];
      const addAtk = (name, pct) => {
        atkPct += pct;
        atkParts.push(name + ' +' + fmtPct(pct));
      };
      if (bondActivated('precision', counts)) {
        const member = (o.bonds || []).includes('precision');
        const ranged = (counts.precision || 0) >= 3 && isRangedDeploy(o);
        if (member || ranged) {
          if (ranged && !member) rangedPrecision = true;
          addAtk('精准', 10 + 1.2 * layersNow('precision', layerState));
        }
      }
      if (bondActivated('ursus', counts) && enjoys(o, 'ursus', counts)) addAtk('乌萨斯', 35 + 0.75 * layersNow('ursus', layerState));
      if (bondActivated('yan', counts) && enjoys(o, 'yan', counts)) addAtk('炎', 23 + 0.9 * layersNow('yan', layerState));
      if (bondActivated('lethania', counts) && enjoys(o, 'lethania', counts)) addAtk('莱塔尼亚', 30 + layersNow('lethania', layerState));
      if (bondActivated('kazimierz', counts) && enjoys(o, 'kazimierz', counts)) {
        addAtk('卡西米尔叠满', 50 + layersNow('kazimierz', layerState));
        kaz = true;
      }
      for (const hit of traitStackAtk(o, layerState)) {
        addAtk(hit.label + (hit.detail ? '（' + hit.detail + '）' : ''), hit.pct);
      }
      const stratAtk = strategyAtkMods(counts);
      if (stratAtk.atkPct) addAtk(stratAtk.label || '策略', stratAtk.atkPct);
      if (stratAtk.note && !notes.includes(stratAtk.note)) notes.push(stratAtk.note);
      let scale = 1;
      const scales = [];
      let cold = null;
      if (bondActivated('kjerag', counts) && enjoys(o, 'kjerag', counts)) {
        scale *= 1.25;
        scales.push('谢拉格 ×1.25');
        cold = 1.35 + 0.01 * layersNow('kjerag', layerState);
      }
      if (bondActivated('victoria', counts) && enjoys(o, 'victoria', counts)) {
        const m = (125 + 0.8 * layersNow('victoria', layerState)) / 100;
        scale *= m;
        scales.push('维多利亚 ' + fmtMul(m));
        victoria = true;
      }
      if (bondActivated('empty', counts) && (o.bonds || []).includes('empty')) {
        const m = useElite ? 1.4 : 1.2;
        scale *= m;
        scales.push((useElite ? '精锐协防 ' : '协防 ') + fmtMul(m));
      }
      let aspd = 0;
      const aspdParts = [];
      if (bondActivated('skillful', counts)) {
        const layers = layersNow('skillful', layerState);
        if ((o.bonds || []).includes('skillful') || inSkillfulAura(p, layers >= 40 ? 8 : 4)) {
          const pts = 10 + layers;
          aspd += pts;
          aspdParts.push('灵巧 +' + trimNum(pts));
        }
      }
      if (bondActivated('siracusa', counts) && enjoys(o, 'siracusa', counts)) {
        const layers = layersNow('siracusa', layerState);
        const pts = 25 + 0.8 * layers;
        aspd += pts;
        aspdParts.push('叙拉古 +' + trimNum(pts) + '（' + trimNum(32 + 0.4 * layers) + '秒）');
      }
      if (bondActivated('lethania', counts) && (counts.lethania || 0) >= 6 && enjoys(o, 'lethania', counts)) {
        aspd += 20;
        aspdParts.push('莱塔尼亚 +20');
      }
      if (stratAtk.aspd) {
        aspd += stratAtk.aspd;
        aspdParts.push((stratAtk.label || '策略') + ' +' + trimNum(stratAtk.aspd));
      }
      if (bondActivated('sargon', counts)) sargon = true;
      if (bondActivated('egir', counts)) egir = true;
      const bondPct = atkPct;
      const bondAspd = aspd;
      const skill = skillOf(o);
      const sk = parseSkillText(skill?.desc || '');
      if (sk.atkPct > sk.ammo) addAtk('技能', sk.atkPct - sk.ammo);
      if (sk.ammo) addAtk('弹药叠满', sk.ammo);
      if (sk.aspd) {
        aspd += sk.aspd;
        aspdParts.push('技能 +' + trimNum(sk.aspd));
      }
      const durNum = Number(skill?.duration);
      if (skill && sk.scale && !sk.oneShot && !sk.perSec && durNum === 0 && !/攻击变为|连(?:射|击|发)|攻击间隔|攻击速度/.test(skill.desc || '')) sk.oneShot = true;
      const skillScale = sk.scale || 1;
      const skillHits = sk.stopped && !sk.scale && sk.hits <= 1 ? 0 : (sk.hits || 1);
      const swing = skillHits * skillScale;
      const finalAtk = hasAtk ? base * (1 + atkPct / 100) : 0;
      const interval = baseIv > 0 ? baseIv * 100 / (100 + aspd) : 0;
      const plainAtk = hasAtk ? base * (1 + bondPct / 100) : 0;
      const plainIv = baseIv > 0 ? baseIv * 100 / (100 + bondAspd) : 0;
      const cycle = finalAtk * scale * swing;
      const tick = finalAtk * scale * sk.perSec;
      const flatTick = (sk.flatPerSec || 0) * scale;
      const once = cycle;
      const nextAtkShot = !!(sk.oneShot && skill && /下次攻击|下一次攻击/.test(skill.desc || '') && !/可充能/.test(skill.desc || ''));
      const spCost = Number(skill?.spCost);
      const plainHit = hasAtk ? finalAtk * scale : 0;
      const swift = nextAtkShot ? swiftSkillRefund(o, counts, layerState) : { p: 0, refund: 0, layers: 0, isSwift: false };
      const shotDps = nextAtkShot && hasAtk && interval > 0 && spCost > 0
        ? oneShotCycleDps(plainHit, once, interval, spCost, swift)
        : null;
      if (shotDps != null) oneShotCycle = true;
      const dps = sk.oneShot ? shotDps : (interval > 0 ? cycle / interval + tick + flatTick : (tick + flatTick || null));
      const extras = [];
      if (hasAtk && cold != null) {
        const coldScale = scale / 1.25 * cold;
        const coldCycle = finalAtk * coldScale * swing;
        const coldTick = finalAtk * coldScale * sk.perSec;
        const coldShot = nextAtkShot && interval > 0 && spCost > 0
          ? oneShotCycleDps(finalAtk * coldScale, coldCycle, interval, spCost, swift)
          : null;
        const coldText = coldShot != null
          ? '每秒 ' + fmtInt(coldShot) + '（一击 ' + fmtInt(coldCycle) + '）'
          : (sk.oneShot
            ? '一击 ' + fmtInt(coldCycle)
            : (interval > 0 ? '每秒 ' + fmtInt(coldCycle / interval + coldTick) : '每次 ' + fmtInt(coldCycle)));
        extras.push('对寒冷、冻结 ' + coldText + '（' + fmtMul(cold) + '）');
      }
      if (hasAtk && bondActivated('arcane', counts) && (o.bonds || []).includes('arcane')) {
        const extra = finalAtk * (20 + 0.4 * layersNow('arcane', layerState)) / 100;
        const times = skillHits || 1;
        extras.push('奥术每次另附 ' + fmtInt(extra) + ' 法术' + (times > 1 ? '，一轮 ' + fmtInt(extra * times) : '') + (interval > 0 && !sk.oneShot ? '，约每秒 ' + fmtInt(extra * times / interval) : '') + '，不乘伤害提升');
      }
      if (hasAtk && bondActivated('iberia', counts) && enjoys(o, 'iberia', counts)) {
        let per = 10 * finalAtk * (11 + 0.06 * layersNow('iberia', layerState)) / 100;
        if ((counts.iberia || 0) >= 6) per *= 2;
        extras.push('伊比利亚满 10 层每秒 ' + fmtInt(per) + ' 法术');
      }
      if (hasAtk && bondActivated('kazimierz', counts) && (counts.kazimierz || 0) >= 6 && enjoys(o, 'kazimierz', counts)) {
        const extra = finalAtk * 0.55;
        extras.push('卡西米尔另附每次 ' + fmtInt(extra) + ' 真实' + (interval > 0 ? '，约每秒 ' + fmtInt(extra / interval) : '') + '，不乘伤害提升');
      }
      if (hasAtk && bondActivated('yan', counts) && (counts.yan || 0) >= 6 && enjoys(o, 'yan', counts)) {
        extras.push('炎每次另附 ' + fmtInt(finalAtk * 0.2) + ' 元素，不乘伤害提升');
      }
      if (hasAtk && bondActivated('ursus', counts) && (counts.ursus || 0) >= 6 && enjoys(o, 'ursus', counts)) {
        const pct = 50 + 0.25 * layersNow('ursus', layerState);
        extras.push('乌萨斯阻挡期间每秒 ' + fmtInt(finalAtk * pct / 100) + ' 法术');
      }
      const lines = [];
      if (hasAtk) {
        let atkLine = '攻击 ' + fmtInt(base);
        if (atkParts.length) atkLine += ' → ' + fmtInt(finalAtk) + '（' + atkParts.join('、') + '）';
        lines.push(atkLine);
        if (scales.length) lines.push('伤害 ' + scales.join('、'));
        if (baseIv > 0) {
          let iv = '间隔 ' + formatSeconds(baseIv);
          if (aspdParts.length) iv += ' → ' + formatSeconds(interval) + '（' + aspdParts.join('、') + '）';
          lines.push(iv);
        }
        if (skill) {
          const bits = [];
          if (sk.atkPct > sk.ammo) bits.push('攻击+' + fmtPct(sk.atkPct - sk.ammo));
          if (sk.ammo) bits.push('弹药叠满+' + fmtPct(sk.ammo));
          if (sk.scale) bits.push((sk.scaleHigh ? '最高倍率 ' : '倍率 ') + fmtPct(sk.scale * 100));
          if (sk.hits > 1) bits.push(sk.hits + ' 次');
          if (sk.perSec) bits.push('每秒 ' + fmtPct(sk.perSec * 100));
          if (sk.fragile) bits.push('脆弱 ' + fmtPct(sk.fragile));
          if (sk.aspd) bits.push('攻速+' + trimNum(sk.aspd));
          if (sk.stopped && !swing && !sk.perSec) bits.push('期间不攻击');
          lines.push('技能 ' + (SKILL_NUM[skillIndex(o)] || '') + ' ' + (skill.name || '') + '：' + (bits.length ? bits.join('，') : '没有写出可计入的伤害数字'));
          if (sk.vague) lines.push('技能写了攻击间隔变化，但没有数字，仍用原来的间隔');
          const plainDps = plainIv > 0 ? plainAtk * scale / plainIv : null;
          if (plainDps != null && (sk.atkPct || sk.aspd || sk.scale || sk.hits > 1 || sk.perSec || sk.stopped)) {
            lines.push('不算技能时每秒 ' + fmtInt(plainDps));
          }
        }
      }
      const dur = Number(skill?.duration) || 0;
      if (hasAtk && dur > 0 && dps != null) extras.push('持续 ' + trimNum(dur) + ' 秒约 ' + fmtInt(dps * dur) + '，按不停手算');
      if (sk.targets > 1) extras.push('同时攻击 ' + sk.targets + ' 个目标，上面的数按一个目标算');
      if (sk.flatPerSec) extras.push('每秒另附 ' + fmtInt(sk.flatPerSec) + ' 点');
      if (hasAtk && shotDps != null) {
        lines.push('一击 ' + fmtInt(once) + '；按 spCost ' + spCost + ' 次普攻充能估算');
        if (bondActivated('swift', counts) && swift.refund > 0) {
          extras.push('迅捷 ' + swift.layers + ' 层，约 ' + fmtPct(swift.p * 100) + ' 在技能结束时退 ' + swift.refund + ' 技力' +
            (swift.isSwift ? '' : '（非迅捷干员，仅 40 层全体额外）'));
        } else if (bondActivated('swift', counts)) {
          extras.push('迅捷已激活但未满 40 层，非迅捷干员不退技力');
        }
      }
      let figureLabel = '暂无数据';
      let figureValue = '';
      if (hasAtk && sk.stopped && !swing && !sk.perSec) figureLabel = '技能期间不攻击';
      else if (hasAtk && dps != null) { figureLabel = '每秒'; figureValue = fmtInt(dps); }
      else if (hasAtk && sk.oneShot) { figureLabel = '一击'; figureValue = fmtInt(once); }
      else if (hasAtk) { figureLabel = '每次'; figureValue = fmtInt(cycle); }
      if (hasAtk && sk.oneShot && shotDps == null) lines.push('一击是当前技能打出的一下；无可用 spCost/间隔时不估每秒');
      const figure = figureValue
        ? '<em>' + esc(figureLabel) + '</em><b>' + esc(figureValue) + '</b>'
        : esc(figureLabel);
      const numLine = (line) => esc(line).replace(/\d[\d,]*(?:\.\d+)?%?/g, (n) => '<span class="n">' + n + '</span>');
      cards.push('<article class="hurt-card"><header>' + img(avatar(o), o.name) + '<b>' + esc(o.name) + '</b><span class="cap-num">' + figure + '</span></header>' +
        lines.map((line) => '<p class="hurt-line">' + numLine(line) + '</p>').join('') +
        extras.map((line) => '<p class="hurt-extra">' + numLine(line) + '</p>').join('') + '</article>');
    }
    if (victoria) notes.push('维多利亚按已经带着装备；六人时每件装备另加的攻击没有件数，没算。');
    if (kaz) notes.push('卡西米尔的攻击按每次部署叠到原文上限。');
    if (sargon) notes.push('萨尔贡的攻速按开技能次数叠，没算进每秒。');
    if (egir) notes.push('阿戈尔吞到的攻击要看身前是谁，没算。');
    if (rangedPrecision) notes.push('精准扩到远程时，高台职业及战术家/陷阱师/炼金师按远程位算。');
    if (medic) notes.push('医疗这列仍按攻击白字算，实战里多半是治疗。');
    if (oneShotCycle) notes.push('「下次攻击」一击技的每秒按攻击回技力估算：耗 C 点约 C 次普攻再打一击；迅捷按原文概率退技力。立即释放、可充能类仍只报一击。');
    const chips = layerIds.map((id) => {
      const b = bondOf(id);
      if (!b) return '';
      const got = layerState.totals[id] || 0;
      const typed = Object.prototype.hasOwnProperty.call(layerSet, id);
      const value = layersNow(id, layerState);
      const on = bondActivated(id, counts);
      const state = on ? '已激活' : '未激活';
      if (forSheet) return '<span class="' + (on ? 'on' : 'off') + '">' + esc(b.name) + ' ' + value + (typed && value !== got ? '（特质 ' + got + '）' : '') + ' ' + state + '</span>';
      return '<label class="' + (on ? 'on' : 'off') + '"><b>' + esc(b.name) + '</b><input type="number" min="0" max="' + LAYER_MAX + '" step="1" inputmode="numeric" data-layer="' + esc(id) + '"' +
        (typed ? ' value="' + value + '"' : '') + ' placeholder="' + got + '" /><span class="trait">特质 ' + got + '</span><i>' + state + '</i></label>';
    }).join('');
    return {
      html: cards.join(''),
      note: notes.join(''),
      inputs: chips ? '<div class="layer-inputs">' + chips + '</div>' : ''
    };
  }
  function calcMarkup(forSheet) {
    const { people, counts, who, waiting, layerState } = boardContext();
    const shownOrder = (a, b, score) => {
      const act = Number(bondActivated(b, counts)) - Number(bondActivated(a, counts));
      const core = Number(isCore(b)) - Number(isCore(a));
      return act || core || ((score(b) || 0) - (score(a) || 0)) || (bondOf(a)?.name || '').localeCompare(bondOf(b)?.name || '', 'zh');
    };
    const bondIds = Object.keys(counts).filter((id) => !forSheet || bondActivated(id, counts)).sort((a, b) => shownOrder(a, b, (id) => counts[id]));
    const bondHtml = bondIds.length ? bondIds.map((id) => {
      const b = bondOf(id);
      const count = counts[id];
      const pieces = effectPieces(b);
      const got = layerState.totals[id] || 0;
      const tiers = pieces.people.length ? pieces.people.map((e) => e.need) : peopleNeeds(b);
      const hit = tiers.filter((n) => count >= n);
      const denom = hit.length ? hit[hit.length - 1] : tiers[0];
      const status = denom ? count + '/' + denom : count + ' 人';
      const brief = forSheet && sheetDetail !== 'full';
      let body = '';
      if (brief) {
        body = '';
      } else if (pieces.people.length) {
        const reached = pieces.people.filter((e) => count >= e.need);
        const next = pieces.people.find((e) => count < e.need) || null;
        body = reached.map((e) => '<p class="effect">' + showText(e.text) + '</p>').join('') +
          (next ? '<p class="effect next">' + showText(next.text) + '</p>' : '');
      } else if (pieces.combined) {
        const text = pieces.combined.text || b.summary || '';
        body += text ? '<p class="effect' + (hit.length ? '' : ' next') + '">' + showText(text) + '</p>' : '<p class="effect next">资料库没有这档效果</p>';
      } else if (b.summary) {
        body = '<p class="effect">' + showText(b.summary) + '</p>';
      }
      if (!brief) body += layerLines(id, got);
      const face = (o, dim) => {
        const tag = img(avatar(o), o.name);
        return dim ? tag.replace('<img ', '<img class="dim" ') : tag;
      };
      const activeIds = new Set((who[id] || []).map((o) => o.id));
      const benchIds = new Set((waiting[id] || []).map((o) => o.id));
      const nativeHere = (who[id] || []).some((o) => (o.bonds || []).includes(id)) || (waiting[id] || []).some((o) => (o.bonds || []).includes(id));
      const library = nativeHere ? list.filter((o) => (o.bonds || []).includes(id) && !activeIds.has(o.id) && !benchIds.has(o.id)) : [];
      const faces = (who[id] || []).map((o) => face(o, false)).join('') +
        (waiting[id] || []).map((o) => face(o, true)).join('') +
        (forSheet ? '' : library.map((o) => face(o, true)).join(''));
      const on = bondActivated(id, counts);
      return '<article class="bond-card' + (on ? ' on' : '') + '"><header>' + img(bondIcon(id), '') + '<b>' + esc(b.name) + '</b>' +
        (on ? '<i class="live">已激活</i>' : '') +
        '<span class="num">' + status + '</span></header>' +
        '<div class="who">' + faces + '</div>' + body + '</article>';
    }).join('') : '<p class="quiet">棋盘上还没有干员。</p>';

    const layerIds = [...new Set([...Object.keys(counts), ...Object.keys(layerState.totals)])].filter((id) => !forSheet || bondActivated(id, counts)).sort((a, b) => shownOrder(a, b, (id) => layerState.totals[id]));
    const layerHtml = layerIds.length ? layerIds.map((id) => {
      const b = bondOf(id);
      const got = layerState.totals[id] || 0;
      const src = layerState.lines[id] || [];
      const extra = (layerState.notes[id] || []).join('；');
      const on = bondActivated(id, counts);
      const detail = (forSheet && sheetDetail !== 'full') ? '' :
        (src.length ? '<ul class="ledger">' + src.map((line) => '<li>' + esc(line) + '</li>').join('') + '</ul>' : '<p>特质里没有写出可计入的固定层数</p>') +
        (extra ? '<p class="raw">' + esc(extra) + '</p>' : '') +
        layerLines(id, got);
      return '<article class="layer-card' + (on ? ' on' : '') + '"><header>' + img(bondIcon(id), '') + '<b>' + esc(b.name) + '</b>' +
        (on ? '<i class="live">已激活</i>' : '') +
        '<span class="cap-num">' + got + ' 层</span></header>' + detail + '</article>';
    }).join('') + (layerState.loose.length ? '<p class="quiet">' + esc(layerState.loose.join('；')) + '</p>' : '') : (people.length ? '<p class="quiet">场上这些干员的特质里没有可计入的羁绊层数。</p>' : '');

    const elite = forSheet
      ? '<span class="sheet-mode">' + (useElite ? '精锐' : '普通') + '</span>'
      : '<span class="seg"><button type="button" data-elite="0"' + (useElite ? '' : ' class="on"') + '>普通</button>' +
        '<button type="button" data-elite="1"' + (useElite ? ' class="on"' : '') + '>精锐</button></span>';
    const calcSection = (id, title, extraHead, body) => {
      const folded = !forSheet && !!calcFold[id];
      return '<section class="calc-sec calc-' + id + (folded ? ' is-fold' : '') + '">' +
        '<h2><button type="button" class="calc-fold" data-calc-fold="' + id + '" aria-expanded="' + (folded ? 'false' : 'true') + '"' +
        (forSheet ? ' tabindex="-1"' : '') + '><span class="chev" aria-hidden="true"></span><span>' + title + '</span></button>' +
        (extraHead || '') + '</h2><div class="calc-sec-body">' + body + '</div></section>';
    };
    let strategyBlock = '';
    if (!forSheet) {
      const s = strategyOf(labStrategyId);
      const target = strategyTargetInfo();
      const needsTarget = STRATEGY_NEEDS_TARGET.has(labStrategyId);
      const needsRound = STRATEGY_NEEDS_ROUND.has(labStrategyId);
      let chosen = '';
      if (s) {
        const tag = strategyCalcTag(s.id);
        const note = strategyCalcNote(s.id);
        const targetLine = needsTarget
          ? (target
            ? '<p class="strat-target' + (target.onBoard ? '' : ' pending') + '">目标：' + esc(target.o.name) + (target.onBoard ? '' : '（备战未生效）') +
              ' <button type="button" data-lab-strategy-target-off aria-label="清除目标">×</button></p>'
            : '<p class="strat-target wait">拖到干员或点干员激活</p>')
          : '';
        const roundLine = needsRound
          ? '<label class="strat-round">回合 <input type="number" min="1" max="15" step="1" inputmode="numeric" data-lab-round value="' + labRound + '" /></label>'
          : '';
        chosen = '<div class="strat-active' + (needsTarget ? ' can-drag' : '') + '"' +
          (needsTarget ? ' draggable="true" data-from="strategy" data-strategy-id="' + esc(s.id) + '"' : '') + '>' +
          '<div class="strat-active-head"><b>' + esc(s.name) + '</b><em>' + strategyKindLabel(s) + ' · ' + esc(tag) + '</em>' +
          '<button type="button" data-lab-strategy-off aria-label="取消策略">×</button></div>' +
          '<p class="strat-effect">' + esc(s.effect || '暂无数据') + '</p>' +
          (note ? '<p class="quiet">' + esc(note) + '</p>' : '') +
          roundLine + targetLine + '</div>';
      }
      let rankHtml = '';
      if (labStrategyId === 'st43') {
        const rows = jianleiRank(counts).slice(0, 8);
        rankHtml = rows.length
          ? '<div class="strat-rank"><p class="quiet">挂谁叠层收益（相对无坚雷）</p><ul>' +
            rows.map((row) => '<li' + (target && target.uid === row.place.uid ? ' class="on"' : '') + '>' +
              esc(row.o.name) + ' <b>' + (row.delta >= 0 ? '+' : '') + row.delta + '</b></li>').join('') +
            '</ul></div>'
          : '<p class="quiet">场上还没有可试算的干员</p>';
      }
      const options = labStrategyChoices().map((item) => {
        const on = item.id === labStrategyId;
        return '<button type="button" class="strat-opt' + (on ? ' on' : '') + '" data-lab-strategy="' + esc(item.id) + '">' +
          '<span class="strat-line"><b>' + esc(item.name) + '</b><em>' + strategyKindLabel(item) + ' · ' + esc(strategyCalcTag(item.id)) + '</em></span>' +
          '<p>' + esc(item.effect || '暂无数据') + '</p></button>';
      }).join('') || '<p class="quiet">没有匹配的策略</p>';
      const body = (chosen || '<p class="quiet">还没有选择盟约策略</p>') + rankHtml +
        '<div class="sheet-catalog lab-strat-catalog"><input data-lab-strategy-q placeholder="搜索策略名称 / 效果" value="' + esc(labStrategyQuery) + '" />' +
        '<div class="strat-options" id="labStrategyOptions">' + options + '</div></div>';
      strategyBlock = calcSection('strategy', '盟约策略', '', body);
    }
    const bondBlock = (!forSheet || bondIds.length) ? calcSection('bonds', '场上盟约', '', bondHtml) : '';
    const layerBlock = (!forSheet || layerIds.length) ? calcSection('layers', '理论层数', elite, layerHtml) : '';
    const detailBar = forSheet && (bondIds.length || layerIds.length)
      ? '<div class="sheet-detail"><span>盟约详略</span><span class="seg"><button type="button" data-sheet-detail="brief"' + (sheetDetail === 'brief' ? ' class="on"' : '') + '>简要</button><button type="button" data-sheet-detail="full"' + (sheetDetail === 'full' ? ' class="on"' : '') + '>详细</button></span></div>'
      : '';
    const combat = people.length ? combatReport(counts, layerState, layerIds, forSheet) : null;
    const hurtBlock = combat
      ? calcSection('hurt', '理论伤害', '', '<p class="quiet">' + esc(combat.note) + '</p>' + combat.inputs + '<div' + (forSheet ? '' : ' id="hurt"') + '>' + combat.html + '</div>')
      : '';
    return detailBar + strategyBlock + bondBlock + layerBlock + hurtBlock;
  }
  function paintCalc() {
    const box = $('calc');
    const top = box.querySelector('.detail') ? listScroll : box.scrollTop;
    box.innerHTML = calcMarkup(false);
    box.scrollTop = top;
  }

  function paintDetail(enter) {
    const o = op(selected);
    const box = $('calc');
    if (!o) { paintCalc(); return; }
    if (!box.querySelector('.detail')) listScroll = box.scrollTop;
    const top = enter ? 0 : box.scrollTop;
    const chosenSkill = skillIndex(o);
    const skills = (o.skills || []).map((s, i) => {
      const on = i === chosenSkill;
      const face = skillImg(s.iconId);
      return '<button class="skill' + (on ? ' on' : '') + '" type="button" data-skill="' + i + '">' +
        (face || '<span class="skill-ph">技</span>') +
        '<div><b>' + (SKILL_NUM[i] || '') + ' · ' + esc(s.name || '未命名') + '</b>' +
        '<span>SP ' + esc(s.spCost ?? '—') + ' / 初动 ' + esc(s.initSp ?? '—') + (Number(s.duration) > 0 ? ' / ' + esc(s.duration) + 's' : '') + '</span>' +
        (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') +
        '</div></button>';
    }).join('');
    const mods = moduleList(o);
    const chosenMod = moduleOf(o);
    let modHtml = '<p class="quiet">暂无数据</p>';
    if (mods.length) {
      const picksHtml = mods.map((entry) => {
        const letter = String(entry.type || '').split('-').pop() || '—';
        const on = chosenMod && entry.id === chosenMod.id;
        return '<button class="mod-pick' + (on ? ' on' : '') + '" type="button" data-mod="' + esc(entry.id) + '">' +
          '<span class="mod-badge">' + esc(letter) + '</span><b>' + esc(entry.name || '暂无数据') + '</b></button>';
      }).join('');
      const levels = (chosenMod?.levels || []).slice().sort((a, b) => (a.lv || 0) - (b.lv || 0));
      const lv = levels[levels.length - 1];
      modHtml = '<div class="mod-picks">' + picksHtml + '</div>' +
        (lv && lv.effect ? '<p class="mod-effect">' + esc(lv.effect) + '</p>' : '');
    } else if (chosenMod && (chosenMod.name || chosenMod.type)) {
      const letter = String(chosenMod.type || '').split('-').pop();
      modHtml = '<div class="mod-row"><span class="mod-badge">' + esc(letter || '—') + '</span><div><b>' + esc(chosenMod.name || '暂无数据') + '</b></div></div>';
    }
    const st = o.stats || {};
    const interval = attackInterval(st);
    const stat = (label, value) => '<div><span>' + label + '</span><b>' + esc(value === 0 || value ? value : '暂无数据') + '</b></div>';
    const face = img(avatar(o), o.name).replace('<img ', '<img class="detail-avatar" style="border-color:' + tierColor(o) + '" ');
    box.innerHTML = '<article class="detail' + (enter ? ' enter' : '') + '">' +
      '<header class="detail-hero">' + face +
        '<div><h2>' + esc(o.name) + '</h2><p>' + esc([tierKey(o), o.profession].filter(Boolean).join(' · ') || '暂无数据') + '</p></div></header>' +
      '<div class="stat-row">' + stat('生命', st.maxHp) + stat('攻击', st.atk) + stat('防御', st.def) + stat('法抗', st.res) + stat('攻击间隔', interval) + '</div>' +
      '<h3>技能</h3>' + (skills || '<p class="quiet">暂无数据</p>') +
      '<h3>模组</h3>' + modHtml +
      '<h3>特质</h3>' + traitHtml(o) +
      (String(o.eliteTrait || '').trim() ? '<h3>精锐特质</h3>' + traitHtml(o, 'elite') : '') +
      '</article>';
    box.scrollTop = top;
  }

  function paintSide() {
    const next = selected && op(selected) ? selected : '';
    const box = $('calc');
    const article = box.querySelector('.detail');
    if (next) {
      if (leavingDetail) {
        leavingDetail = false;
        clearTimeout(leaveTimer);
      }
      const enter = next !== shownDetail;
      shownDetail = next;
      paintDetail(enter);
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (shownDetail && article && !leavingDetail && !reduce) {
      leavingDetail = true;
      article.classList.remove('enter');
      article.classList.add('leave');
      const finish = () => {
        if (!leavingDetail) return;
        leavingDetail = false;
        shownDetail = '';
        paintCalc();
      };
      article.addEventListener('animationend', (e) => {
        if (e.target === article && e.animationName === 'rise-out') finish();
      });
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(finish, 280);
      return;
    }
    if (leavingDetail) return;
    shownDetail = '';
    paintCalc();
  }

  function paint(opt) {
    const part = opt || { filters: true, roster: true, map: true, board: true, side: true };
    if (part.filters) paintFilters();
    if (part.roster) paintRoster();
    if (part.map) paintMap();
    if (part.board) paintBoard();
    if (part.side) paintSide();
  }

  function sheetTitle() {
    const map = currentMap();
    const name = map ? String(map.label || map.id).replace(/^#/, '') : '未选地图';
    return name + ' ' + fieldLabel(field);
  }
  function rememberSheetText() {
    const node = $('sheet');
    if (!node) return;
    const reason = node.querySelector('[data-sheet-reason]');
    if (reason) sheetReason = reason.value;
  }
  function strategyOf(id) {
    return (data.strategyLibrary || {})[id] || null;
  }
  function strategyKindLabel(s) {
    if (s?.kind === 'both') return '双';
    return s?.kind === 'active' ? '主动' : '被动';
  }
  function strategyCalcTag(id) {
    if (!STRATEGY_CALC.has(id)) return '不计入';
    if (id === 'st17') return '部分计入 · 按全员精锐估算';
    if (id === 'st05') return '按全员精锐估算';
    return '计入';
  }
  function strategyCalcNote(id) {
    if (!id) return '';
    if (!STRATEGY_CALC.has(id)) return '这条不改层数/战力估算';
    if (id === 'st05') return '按全员精锐估算；生命未计入';
    if (id === 'st17') return '部分计入（弱点伤害未估）；按全员精锐估算';
    if (id === 'st11') return '需拖到或点选干员；备战只标记不生效';
    if (id === 'st27') return '需拖到或点选干员；再触发一次「获得时」';
    if (id === 'st28') return '需拖到或点选干员；再触发一次「休整期结束时」';
    if (id === 'st43') return '需拖到或点选干员；叠层上限 + 当前回合';
    if (id === 'st01') return '按已激活盟约种数加全员攻击力';
    return '';
  }
  function labStrategyChoices() {
    const q = labStrategyQuery.trim().toLowerCase();
    return Object.values(data.strategyLibrary || {})
      .filter((s) => s && s.id && s.name)
      .filter((s) => !q || (s.name + ' ' + (s.effect || '')).toLowerCase().includes(q))
      .sort((a, b) => Number(STRATEGY_CALC.has(b.id)) - Number(STRATEGY_CALC.has(a.id)) || a.name.localeCompare(b.name, 'zh'));
  }
  function strategyChoices() {
    const q = sheetStrategyQuery.trim().toLowerCase();
    return Object.values(data.strategyLibrary || {})
      .filter((s) => s && s.name && (!q || (s.name + ' ' + (s.effect || '')).toLowerCase().includes(q)))
      .sort((a, b) => a.name.localeCompare(b.name, 'zh'));
  }
  function strategyCard(id, role) {
    const s = strategyOf(id);
    if (!s) return '';
    const icon = s.icon ? '<img src="' + esc(s.icon) + '" alt="" />' : '';
    return '<article class="strat ' + role + '">' + icon +
      '<div><b>' + esc(s.name) + '</b><em>' + (role === 'main' ? '主策略' : '次选') + ' · ' + strategyKindLabel(s) + ' · HP ' + esc(s.initialHp ?? '—') + '</em>' +
      '<p>' + esc(s.effect || '暂无数据') + '</p></div>' +
      '<button type="button" data-sheet-strategy-off="' + esc(id) + '" aria-label="移出">×</button></article>';
  }
  function strategyOption(s) {
    const role = s.id === sheetMain ? '主策略' : (sheetAlts.includes(s.id) ? '次选' : '');
    return '<button type="button" class="strat-opt' + (role ? ' on' : '') + '" data-sheet-strategy="' + esc(s.id) + '"><span class="strat-line"><b>' + esc(s.name) + '</b><em>' +
      strategyKindLabel(s) + ' · HP ' + esc(s.initialHp ?? '—') + (role ? ' · ' + role : '') + '</em></span><p>' + esc(s.effect || '暂无数据') + '</p></button>';
  }
  function strategyHtml() {
    const chosen = (sheetMain ? strategyCard(sheetMain, 'main') : '') + sheetAlts.map((id) => strategyCard(id, 'alt')).join('');
    const options = strategyChoices().map(strategyOption).join('') || '<p class="quiet">没有匹配的策略</p>';
    return (chosen ? '<div class="strat-chosen">' + chosen + '</div>' : '<p class="quiet">还没有选择盟约策略</p>') +
      '<div class="sheet-catalog"><input data-sheet-strategy-q placeholder="搜索策略名称 / 效果" value="' + esc(sheetStrategyQuery) + '" />' +
      '<div class="strat-options" id="sheetStrategyOptions">' + options + '</div></div>';
  }
  function equipName(key) {
    return EQUIP_ITEMS.find((row) => row[0] === key)?.[1] || '';
  }
  function equipSrc(key) {
    return 'assets/items/' + key + '.webp';
  }
  function equipEffect(key) {
    const eff = data.equipmentEffects?.[key] || {};
    return { base: eff.base || '', advanced: eff.advanced || '' };
  }
  function equipText(key) {
    const fx = equipEffect(key);
    const base = fx.base ? '<em>' + esc(fx.base) + '</em>' : '<em>暂无数据</em>';
    const advanced = fx.advanced ? '<em>进阶 ' + esc(fx.advanced) + '</em>' : '';
    return '<img src="' + esc(equipSrc(key)) + '" alt="">' +
      '<span><b>' + esc(equipName(key)) + '</b>' + base + advanced + '</span>';
  }
  function equipHtml(id) {
    const picked = sheetEquip[id] || [];
    const chips = picked.map((key) => '<span class="equip-chip">' + equipText(key) +
      '<button type="button" data-sheet-equip-off="' + esc(id) + '" data-equip="' + esc(key) + '" aria-label="卸下">×</button></span>').join('');
    const add = picked.length < 2 ? '<button type="button" data-sheet-equip-add="' + esc(id) + '">选装备</button>' : '';
    const open = sheetEquipOpen === id;
    const menu = open ? '<div class="equip-menu">' + EQUIP_ITEMS.map(([key]) =>
      '<button type="button" class="equip-opt" data-sheet-equip="' + esc(key) + '" data-op="' + esc(id) + '"' + (picked.includes(key) ? ' disabled' : '') + '>' + equipText(key) + '</button>'
    ).join('') + '</div>' : '';
    return '<div class="cast-gear">' + chips + add + menu + '</div>';
  }
  function sheetRoster() {
    const seen = new Set();
    const rows = [];
    for (const p of placements) {
      if (!op(p.operatorId) || seen.has(p.operatorId)) continue;
      seen.add(p.operatorId);
      rows.push({ id: p.operatorId, bench: false });
    }
    for (const entry of bench) {
      const id = benchOpId(entry);
      if (!op(id) || seen.has(id)) continue;
      seen.add(id);
      rows.push({ id, bench: true });
    }
    rows.sort((a, b) => opSort(op(a.id), op(b.id)) || Number(a.bench) - Number(b.bench));
    return rows;
  }
  function castHtml() {
    const rows = sheetRoster();
    if (!rows.length) return '<p class="quiet">棋盘和备战区都没有干员。</p>';
    return rows.map((row) => {
      const o = op(row.id);
      const on = sheetCore.has(row.id);
      return '<article class="cast' + (on ? ' on' : '') + '" style="--tier:' + tierColor(o) + '">' +
        '<button type="button" class="cast-main" data-sheet-core="' + esc(row.id) + '">' +
        img(avatar(o), o.name) +
        '<span><b>' + esc(o.name) + '</b><em>' + esc([tierKey(o), o.profession, row.bench ? '备战' : ''].filter(Boolean).join(' · ')) + '</em></span>' +
        (on ? '<i>核心</i>' : '') + '</button>' + equipHtml(row.id) + '</article>';
    }).join('');
  }
  function openSheet() {
    sheetEquipOpen = '';
    if (!sheetMain && labStrategyId && strategyOf(labStrategyId)) sheetMain = labStrategyId;
    const map = currentMap();
    const file = map?.fields?.[field] || map?.fields?.[0];
    const src = file ? 'assets/maps/' + file : '';
    $('sheet').innerHTML =
      '<header class="sheet-head"><div><p>卫戍协议 · 摆阵</p><h1>' + esc(sheetTitle()) + '</h1></div>' +
        '<p class="count">场上 ' + placements.length + '</p></header>' +
      '<div class="sheet-cols"><div class="sheet-left"><div class="sheet-stage">' +
        '<div class="mapshot" data-field="' + field + '"><img src="' + esc(src) + '" alt="' + esc(sheetTitle()) + '"></div>' +
        '<div class="board-wrap"><div class="board" role="img" aria-label="部署棋盘">' + boardCellsHtml(true) + '</div></div>' +
        '<div class="bench" aria-label="备战区"><div class="bench-label">备战区</div>' + benchSlotsHtml(true) + '</div>' +
      '</div>' +
      '<section class="sheet-cast"><h2>阵容 <span class="sheet-hint">按等阶从高到低。点头像设为核心，最多 6 人。每人最多 2 件装备</span></h2><div id="sheetCast">' + castHtml() + '</div></section></div>' +
      '<div class="sheet-side"><section class="sheet-strategy"><h2>盟约策略 <span class="sheet-hint">先点的是主策略，之后最多两个次选</span></h2><div id="sheetStrategy">' + strategyHtml() + '</div></section>' +
        '<label class="sheet-reason">理由<textarea data-sheet-reason rows="4" placeholder="为什么这样选">' + esc(sheetReason) + '</textarea><p class="sheet-reason-out"></p></label>' +
        '<aside class="calc">' + calcMarkup(true) + '</aside></div></div>' +
      '<p class="sheet-foot">非官方 · 非盈利 · 按当前棋盘和' + (useElite ? '精锐' : '普通') + '特质整理</p>';
    $('sheetLayer').hidden = false;
  }
  function closeSheet() {
    rememberSheetText();
    $('sheetLayer').hidden = true;
    $('sheet').innerHTML = '';
  }
  async function exportSheet() {
    const node = $('sheet');
    const btn = $('sheetSave');
    if (!node || !window.htmlToImage) { toast('导出库未加载'); return; }
    if (btn) btn.disabled = true;
    const reason = node.querySelector('[data-sheet-reason]');
    const reasonOut = node.querySelector('.sheet-reason-out');
    if (reason && reasonOut) reasonOut.textContent = reason.value;
    node.classList.add('is-exporting');
    try {
      if (document.fonts?.ready) await document.fonts.ready;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const dataUrl = await window.htmlToImage.toPng(node, {
        pixelRatio: 2,
        backgroundColor: '#f3f5f8',
        width: node.offsetWidth,
        height: node.scrollHeight,
        style: { margin: '0' }
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = ('卫戍协议-摆阵-' + sheetTitle()).replace(/[\\/:*?"<>|]/g, '-') + '.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast('已导出摆阵一图流');
    } catch (err) {
      toast('导出失败');
    } finally {
      node.classList.remove('is-exporting');
      if (btn) btn.disabled = false;
    }
  }

  function toggleFilter(group, value) {
    const set = filter[group];
    if (!set) return;
    if (!value) { set.clear(); return; }
    if (set.has(value)) set.delete(value);
    else set.add(value);
  }

  $('filterBtn').addEventListener('click', () => {
    filtersOpen = !filtersOpen;
    paintFilters();
  });
  $('search').addEventListener('input', () => {
    filter.q = $('search').value;
    paintRoster();
  });
  $('filters').addEventListener('click', (e) => {
    if (e.target.closest('[data-filter-clear]')) {
      filter.tier.clear(); filter.kind.clear(); filter.trigger.clear(); filter.bond.clear();
      paintFilters(); paintRoster();
      return;
    }
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    toggleFilter(btn.dataset.filter, btn.dataset.value || '');
    paintFilters();
    paintRoster();
  });
  $('roster').addEventListener('click', (e) => {
    if (Date.now() < suppressClick) return;
    const item = e.target.closest('[data-id]');
    if (!item) return;
    selected = item.dataset.id;
    const first = placed(selected);
    if (first) setRange(first.col, first.row);
    else clearRange();
    document.querySelectorAll('.op.selected').forEach((el) => el.classList.remove('selected'));
    item.classList.add('selected');
    paintBoard();
    paintSide();
  });
  $('roster').addEventListener('dblclick', (e) => {
    const item = e.target.closest('[data-id]');
    if (!item) return;
    toBenchFirst(item.dataset.id);
  });

  $('mapbar').addEventListener('click', (e) => {
    const mapBtn = e.target.closest('[data-map]');
    if (mapBtn) {
      if (mapBtn.dataset.map === mapId && field === 0) return;
      mapId = mapBtn.dataset.map;
      field = 0;
      const moved = pullIllegal();
      // 换图只重画地图和棋盘。干员库有几百张头像，整表重画会把这次加载拖住。
      commit(moved
        ? { map: true, board: true, roster: true, side: true }
        : { map: true, board: true });
      if (moved) toast('换图后站不住的干员已放到备战区');
      return;
    }
    const fieldBtn = e.target.closest('[data-field]');
    if (!fieldBtn) return;
    field = Number(fieldBtn.dataset.field) || 0;
    save();
    paintMap();
  });

  $('board').addEventListener('click', (e) => {
    if (Date.now() < suppressClick) return;
    const off = e.target.closest('[data-off-col]');
    if (off) {
      removeAt(Number(off.dataset.offCol), Number(off.dataset.offRow));
      return;
    }
    const info = e.target.closest('[data-detail]');
    if (info) {
      selected = info.dataset.detail;
      if (info.dataset.col != null && info.dataset.row != null) setRange(Number(info.dataset.col), Number(info.dataset.row));
      else {
        const first = placed(selected);
        if (first) setRange(first.col, first.row);
        else clearRange();
      }
      paint();
      return;
    }
    const cell = e.target.closest('.cell');
    if (!cell) return;
    const unit = cell.querySelector('.unit');
    if (!unit) return;
    if (STRATEGY_NEEDS_TARGET.has(labStrategyId)) {
      const p = at(Number(cell.dataset.col), Number(cell.dataset.row));
      if (p && assignStrategyTarget(p.uid)) return;
    }
    // 点头像是转向和看范围。详情用头像上方的 i，或从干员库、备战区打开。
    selected = '';
    rotateAt(Number(cell.dataset.col), Number(cell.dataset.row));
  });
  $('bench').addEventListener('click', (e) => {
    if (Date.now() < suppressClick) return;
    const off = e.target.closest('[data-off-bench]');
    if (off) { removeBench(Number(off.dataset.offBench)); return; }
    const slot = e.target.closest('[data-bench]');
    if (!slot) return;
    const index = Number(slot.dataset.bench);
    const entry = bench[index];
    const id = benchOpId(entry);
    if (!id) return;
    if (STRATEGY_NEEDS_TARGET.has(labStrategyId) && entry?.uid && assignStrategyTarget(entry.uid)) return;
    selected = id;
    clearRange();
    paint();
  });

  function readDrag(el) {
    if (!el) return null;
    if (el.dataset.from === 'strategy') return { from: 'strategy', id: el.dataset.strategyId || labStrategyId };
    const id = el.dataset.id;
    if (!id) return null;
    const from = el.dataset.from || 'pool';
    if (from === 'board') {
      const cell = el.closest('.cell') || el;
      return { id, from, col: Number(cell.dataset.col), row: Number(cell.dataset.row), uid: el.dataset.uid || cell.dataset.uid };
    }
    if (from === 'bench') {
      const slot = el.closest('[data-bench]') || el;
      return { id, from, bench: Number(slot.dataset.bench), uid: el.dataset.uid || slot.dataset.uid };
    }
    return { id, from: 'pool' };
  }
  document.addEventListener('dragstart', (e) => {
    const strat = e.target.closest('[data-from="strategy"]');
    if (strat && strat.getAttribute('draggable') === 'true') {
      drag = { from: 'strategy', id: strat.dataset.strategyId || labStrategyId };
      suppressClick = Date.now() + 400;
      e.dataTransfer.setData('text/plain', drag.id || 'strategy');
      e.dataTransfer.effectAllowed = 'copy';
      beginStratDrag(strat, e);
      return;
    }
    clearStratDragFx();
    if (e.target.closest('button') && !e.target.closest('button.op')) { e.preventDefault(); return; }
    const el = e.target.closest('[data-id]');
    if (!el || el.getAttribute('draggable') !== 'true') return;
    drag = readDrag(el);
    // 松手后浏览器还会补一次 click。拖动一开始就挡住它，避免刚放下又打开详情。
    suppressClick = Date.now() + 400;
    e.dataTransfer.setData('text/plain', drag?.id || '');
    e.dataTransfer.effectAllowed = 'move';
  });
  document.addEventListener('dragend', () => {
    drag = null;
    suppressClick = Date.now() + 400;
    document.querySelectorAll('.over').forEach((el) => el.classList.remove('over'));
    clearStratDragFx();
  });
  document.addEventListener('dragover', (e) => {
    if (drag?.from !== 'strategy') return;
    const cell = e.target.closest?.('.board .cell.has, .bench-slot.on');
    const ok = cell && (cell.classList.contains('has') || cell.classList.contains('on'));
    if (ok) e.preventDefault();
    document.querySelectorAll('.strat-drop').forEach((el) => { if (el !== cell) el.classList.remove('strat-drop'); });
    if (ok) cell.classList.add('strat-drop');
    updateStratDragArrow(e.clientX, e.clientY, ok ? cell : null);
  });
  $('board').addEventListener('dragover', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell || !drag) return;
    e.preventDefault();
    document.querySelectorAll('.board .over').forEach((el) => el.classList.remove('over'));
    if (canDrop(drag, Number(cell.dataset.col), Number(cell.dataset.row))) cell.classList.add('over');
  });
  $('board').addEventListener('drop', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell || !drag) return;
    e.preventDefault();
    const src = drag;
    drag = null;
    clearStratDragFx();
    dropOnBoard(src, Number(cell.dataset.col), Number(cell.dataset.row));
  });
  $('bench').addEventListener('dragover', (e) => {
    const slot = e.target.closest('[data-bench]');
    if (!slot || !drag) return;
    if (drag.from === 'strategy' && !bench[Number(slot.dataset.bench)]) return;
    e.preventDefault();
    document.querySelectorAll('.bench .over').forEach((el) => el.classList.remove('over'));
    slot.classList.add('over');
  });
  $('bench').addEventListener('drop', (e) => {
    const slot = e.target.closest('[data-bench]');
    if (!slot || !drag) return;
    e.preventDefault();
    const src = drag;
    clearStratDragFx();
    drag = null;
    dropOnBench(src, Number(slot.dataset.bench));
  });

  document.addEventListener('click', (e) => {
    if (Date.now() < suppressClick) return;
    const path = e.composedPath();
    if (path.some((n) => n && n.nodeType === 1 && (n.id === 'calc' || n.id === 'sheetLayer' || n.hasAttribute('data-id') || n.hasAttribute('data-off') || n.hasAttribute('data-off-col') || n.hasAttribute('data-off-bench')))) return;
    if (!selected && !rangeAt) return;
    selected = '';
    clearRange();
    paint();
  });
  $('calc').addEventListener('input', (e) => {
    if (e.target.matches('[data-lab-strategy-q]')) {
      labStrategyQuery = e.target.value;
      const box = $('labStrategyOptions');
      if (box) {
        box.innerHTML = labStrategyChoices().map((item) => {
          const on = item.id === labStrategyId;
          return '<button type="button" class="strat-opt' + (on ? ' on' : '') + '" data-lab-strategy="' + esc(item.id) + '">' +
            '<span class="strat-line"><b>' + esc(item.name) + '</b><em>' + strategyKindLabel(item) + ' · ' + esc(strategyCalcTag(item.id)) + '</em></span>' +
            '<p>' + esc(item.effect || '暂无数据') + '</p></button>';
        }).join('') || '<p class="quiet">没有匹配的策略</p>';
      }
      return;
    }
    if (e.target.matches('[data-lab-round]')) {
      const next = clampRound(e.target.value);
      e.target.value = String(next);
      if (next === labRound) return;
      labRound = next;
      commit();
      return;
    }
    const input = e.target.closest('input[data-layer]');
    if (!input || !bondOf(input.dataset.layer)) return;
    const id = input.dataset.layer;
    const raw = input.value.trim();
    if (raw === '') delete layerSet[id];
    else {
      const n = Number(raw);
      if (!Number.isFinite(n) || n < 0) return;
      const floored = Math.floor(n);
      if (!Number.isSafeInteger(floored)) return;
      const capped = Math.min(LAYER_MAX, floored);
      if (capped !== floored) input.value = String(capped);
      layerSet[id] = capped;
    }
    save();
    const box = $('hurt');
    if (!box) return;
    const ctx = boardContext();
    const ids = [...new Set([...Object.keys(ctx.counts), ...Object.keys(ctx.layerState.totals)])];
    box.innerHTML = combatReport(ctx.counts, ctx.layerState, ids, false).html;
  });
  $('calc').addEventListener('click', (e) => {
    const foldBtn = e.target.closest('[data-calc-fold]');
    if (foldBtn && !foldBtn.closest('.sheet')) {
      const id = foldBtn.dataset.calcFold;
      if (Object.prototype.hasOwnProperty.call(calcFold, id)) {
        calcFold[id] = !calcFold[id];
        saveCalcFold();
        const sec = foldBtn.closest('.calc-sec');
        if (sec) {
          sec.classList.toggle('is-fold', !!calcFold[id]);
          foldBtn.setAttribute('aria-expanded', calcFold[id] ? 'false' : 'true');
        }
      }
      return;
    }
    if (e.target.closest('[data-lab-strategy-off]')) {
      clearStrategy();
      selected = '';
      clearRange();
      commit();
      return;
    }
    if (e.target.closest('[data-lab-strategy-target-off]')) {
      clearStrategyTarget();
      commit();
      return;
    }
    const pickLab = e.target.closest('[data-lab-strategy]');
    if (pickLab) {
      const id = pickLab.dataset.labStrategy;
      if (!strategyOf(id)) return;
      if (labStrategyId === id) clearStrategy();
      else {
        labStrategyId = id;
        clearStrategyTarget();
      }
      selected = '';
      clearRange();
      commit();
      return;
    }
    const elite = e.target.closest('[data-elite]');
    if (elite) {
      useElite = elite.dataset.elite === '1';
      save();
      paintCalc();
      return;
    }
    if (!selected || !op(selected)) return;
    const skillBtn = e.target.closest('[data-skill]');
    if (skillBtn) {
      const idx = Number(skillBtn.dataset.skill);
      picks[selected] = Object.assign({}, picks[selected], { skill: idx });
      commit();
      return;
    }
    const modBtn = e.target.closest('[data-mod]');
    if (!modBtn) return;
    picks[selected] = Object.assign({}, picks[selected], { module: modBtn.dataset.mod });
    commit();
  });
  $('sheetBtn').addEventListener('click', openSheet);
  $('sheetClose').addEventListener('click', closeSheet);
  $('sheetSave').addEventListener('click', exportSheet);
  $('sheetLayer').addEventListener('click', (e) => {
    if (e.target === $('sheetLayer') || e.target === $('sheetScroll')) closeSheet();
  });
  $('sheet').addEventListener('input', (e) => {
    if (!e.target.matches('[data-sheet-strategy-q]')) return;
    sheetStrategyQuery = e.target.value;
    const box = $('sheetStrategyOptions');
    if (!box) return;
    box.innerHTML = strategyChoices().map(strategyOption).join('') || '<p class="quiet">没有匹配的策略</p>';
  });
  $('sheet').addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-sheet-detail]');
    if (detailBtn) {
      sheetDetail = detailBtn.dataset.sheetDetail === 'brief' ? 'brief' : 'full';
      const calc = document.querySelector('#sheet .calc');
      if (calc) calc.innerHTML = calcMarkup(true);
      return;
    }
    const offStrategy = e.target.closest('[data-sheet-strategy-off]');
    const pickStrategy = e.target.closest('[data-sheet-strategy]');
    if (offStrategy || pickStrategy) {
      const id = (offStrategy || pickStrategy).dataset.sheetStrategyOff || (offStrategy || pickStrategy).dataset.sheetStrategy;
      if (offStrategy || sheetMain === id || sheetAlts.includes(id)) {
        if (sheetMain === id) sheetMain = sheetAlts.shift() || '';
        else sheetAlts = sheetAlts.filter((x) => x !== id);
      } else if (!sheetMain) sheetMain = id;
      else if (sheetAlts.length >= 2) { toast('次选最多 2 个'); return; }
      else sheetAlts.push(id);
      const box = $('sheetStrategy');
      if (box) box.innerHTML = strategyHtml();
      return;
    }
    const equipOff = e.target.closest('[data-sheet-equip-off]');
    if (equipOff) {
      const id = equipOff.dataset.sheetEquipOff;
      sheetEquip[id] = (sheetEquip[id] || []).filter((key) => key !== equipOff.dataset.equip);
      const box = $('sheetCast');
      if (box) box.innerHTML = castHtml();
      return;
    }
    const equipAdd = e.target.closest('[data-sheet-equip-add]');
    if (equipAdd) {
      sheetEquipOpen = sheetEquipOpen === equipAdd.dataset.sheetEquipAdd ? '' : equipAdd.dataset.sheetEquipAdd;
      const box = $('sheetCast');
      if (box) box.innerHTML = castHtml();
      return;
    }
    const equip = e.target.closest('[data-sheet-equip]');
    if (equip) {
      const id = equip.dataset.op;
      const list = sheetEquip[id] || [];
      if (list.length >= 2) { toast('每名干员最多 2 件装备'); return; }
      sheetEquip[id] = list.concat(equip.dataset.sheetEquip);
      sheetEquipOpen = '';
      const box = $('sheetCast');
      if (box) box.innerHTML = castHtml();
      return;
    }
    const btn = e.target.closest('[data-sheet-core]');
    if (!btn) return;
    const id = btn.dataset.sheetCore;
    if (sheetCore.has(id)) sheetCore.delete(id);
    else if (sheetCore.size >= 6) { toast('阵容核心最多 6 人'); return; }
    else sheetCore.add(id);
    const box = $('sheetCast');
    if (box) box.innerHTML = castHtml();
  });
  $('undoBtn').addEventListener('click', undo);
  $('redoBtn').addEventListener('click', redo);
  $('clearBtn').addEventListener('click', clearBoard);
  document.addEventListener('keydown', (e) => {
    const typing = e.target && (e.target.matches('input, textarea') || e.target.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) {
      e.preventDefault();
      if (e.shiftKey) redo(); else undo();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y' && !typing) {
      e.preventDefault();
      redo();
    } else if (e.key === 'Escape') {
      if (!$('sheetLayer').hidden) { closeSheet(); return; }
      selected = '';
      clearRange();
      paint();
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && !typing) {
      if (rangeAt && at(rangeAt.col, rangeAt.row)) {
        e.preventDefault();
        removeAt(rangeAt.col, rangeAt.row);
      } else if (selected) {
        e.preventDefault();
        removeOne(selected);
      }
    }
  });

  if (!list.length) {
    $('roster').innerHTML = '<div class="empty">干员库没有加载。请确认和 lab.html 放在同一层打开。</div>';
    return;
  }
  load();
  loadTiles();
  if (pullIllegal()) save();
  const map = currentMap();
  if (map && field >= (map.fields || []).length) field = 0;
  history.push(snapshot());
  cursor = 0;
  paint();
  preloadMaps();
})();
