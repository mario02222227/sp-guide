/* 摆阵。进来就是棋盘：选人、放下、看场上盟约和羁绊层数。
   不是海报的另一种画法。这一页自己的一图流只拍当前棋盘、备战、场上盟约和理论层数。
   层数只引用特质原文：写出的固定加层和「至多」上限按羁绊相加，按次数触发又没有上限的不编造次数。
   叠层上限百分比、固定加层加在身前（或原文写的范围）那名干员自己的「至多」上。阿米娅这类「每次提升额外 +N」跟每一次提升走，不受叠层上限影响。 */
(() => {
  'use strict';

  const KEY = 'sp-lab-board-v1';
  const COLS = 9;
  const ROWS = 4;
  const BENCH = 10;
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

  let mapId = maps[0]?.id || '01';
  let field = 0;
  let placements = [];
  let bench = Array.from({ length: BENCH }, () => '');
  let useElite = false;
  let picks = {};
  let selected = '';
  let rangeId = '';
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
  let boardIds = new Set();
  let leavingDetail = false;
  let leaveTimer = 0;
  let dragId = '';
  let suppressClick = 0;
  const filter = { q: '', tier: new Set(), kind: new Set(), trigger: new Set(), bond: new Set() };
  let filtersOpen = true;
  const history = [];
  let cursor = -1;
  let toastTimer = 0;
  const tileBook = {};
  const HIGH_PROFESSIONS = new Set(['狙击', '术师', '医疗', '辅助']);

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
  function onBench(id) { return bench.includes(id); }

  function snapshot() {
    return JSON.stringify({ placements, bench, mapId, field, picks });
  }
  function restore(raw) {
    const data = JSON.parse(raw);
    placements = data.placements || [];
    bench = data.bench || Array.from({ length: BENCH }, () => '');
    picks = sanitizePicks(data.picks);
    if (maps.some((m) => m.id === data.mapId)) mapId = data.mapId;
    if (data.field === 0 || data.field === 1) field = data.field;
  }
  function commit() {
    const snap = snapshot();
    if (history[cursor] === snap) { save(); paint(); return; }
    history.splice(cursor + 1);
    history.push(snap);
    if (history.length > 80) { history.shift(); }
    cursor = history.length - 1;
    save();
    paint();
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
      localStorage.setItem(KEY, JSON.stringify({ mapId, field, fieldRev: 2, placements, bench, useElite, picks }));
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
    const seen = new Set();
    const cells = new Set();
    placements = [];
    for (const p of (raw.placements || [])) {
      if (!p || !op(p.operatorId) || seen.has(p.operatorId)) continue;
      const col = Number(p.col);
      const row = Number(p.row);
      if (!Number.isInteger(col) || !Number.isInteger(row)) continue;
      if (col < 0 || col >= COLS || row < 0 || row >= ROWS || isGate(col, row)) continue;
      const key = col + ',' + row;
      if (cells.has(key)) continue;
      seen.add(p.operatorId);
      cells.add(key);
      const facing = FACE_NEXT[p.facing] ? p.facing : 'right';
      placements.push({ operatorId: p.operatorId, col, row, facing });
    }
    bench = Array.from({ length: BENCH }, () => '');
    let i = 0;
    for (const id of (raw.bench || [])) {
      if (i >= BENCH) break;
      if (!op(id) || seen.has(id)) continue;
      seen.add(id);
      bench[i++] = id;
    }
  }

  function rotateRange(x, y, facing) {
    if (facing === 'right') return [y, x];
    if (facing === 'down') return [-x, y];
    if (facing === 'left') return [-y, -x];
    return [x, -y];
  }
  function rangeCells(id) {
    const o = op(id);
    const p = placed(id);
    const grid = Array.isArray(o?.rangeGrid) ? o.rangeGrid : [];
    if (!o || !p || !grid.length) return [];
    const out = [];
    for (const pair of grid) {
      const x = Number(pair[0]);
      const y = Number(pair[1]);
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      const [dc, dr] = rotateRange(x, y, p.facing);
      const col = p.col + dc;
      const row = p.row + dr;
      if (col < 0 || col >= COLS || row < 0 || row >= ROWS) continue;
      if (dc === 0 && dr === 0) continue;
      out.push(col + ',' + row);
    }
    return out;
  }

  function put(id, col, row) {
    const o = op(id);
    if (!o) return;
    const why = denyDeploy(o, col, row);
    if (why) { toast(why); return; }
    const prev = placed(id);
    const occ = at(col, row);
    if (occ && occ.operatorId !== id) { toast('这个格子有人'); return; }
    if (prev && prev.col === col && prev.row === row) return;
    placements = placements.filter((p) => p.operatorId !== id);
    bench = bench.map((x) => x === id ? '' : x);
    placements.push({ operatorId: id, col, row, facing: prev ? prev.facing : 'right' });
    rangeId = id;
    // 棋盘上换格子只改位置。右边正在看的盟约或详情留在原地，不因这次移动跳回顶部。
    if (!prev) selected = id;
    commit();
  }
  function toBenchFirst(id) {
    const o = op(id);
    if (!o) return;
    if (bench.includes(id)) { selected = id; rangeId = ''; paint(); toast('已经在备战区'); return; }
    if (placed(id)) { selected = id; rangeId = id; paint(); toast('已经在棋盘上'); return; }
    const slot = bench.indexOf('');
    if (slot < 0) { toast('备战区满了'); return; }
    bench[slot] = id;
    selected = id;
    rangeId = '';
    commit();
  }
  function moveOrSwap(id, col, row) {
    const o = op(id);
    if (!o) return;
    const why = denyDeploy(o, col, row);
    if (why) { toast(why); return; }
    const prev = placed(id);
    const occ = at(col, row);
    if (occ && occ.operatorId !== id) {
      if (!prev) { toast('这个格子有人'); return; }
      const back = denyDeploy(op(occ.operatorId), prev.col, prev.row);
      if (back) { toast(back); return; }
      const a = prev.col; const b = prev.row;
      prev.col = occ.col; prev.row = occ.row;
      occ.col = a; occ.row = b;
      rangeId = id;
      commit();
      return;
    }
    put(id, col, row);
  }
  function rotate(id) {
    const p = placed(id);
    if (!p) return;
    p.facing = FACE_NEXT[p.facing] || 'right';
    rangeId = id;
    // 转向只改朝向。右边正在看的内容留在原地，不因这次点击跳回顶部。
    commit();
  }
  function removeId(id) {
    const before = snapshot();
    placements = placements.filter((p) => p.operatorId !== id);
    bench = bench.map((x) => x === id ? '' : x);
    if (rangeId === id) rangeId = '';
    if (selected === id) selected = '';
    if (snapshot() === before) return;
    commit();
  }
  function toBench(id, index) {
    if (!op(id)) return;
    const slot = bench[index];
    const prev = placed(id);
    const fromBench = bench.indexOf(id);
    if (slot && slot !== id && !prev && fromBench < 0) { toast('这个备战位有人'); return; }
    if (slot && slot !== id && prev) {
      const face = prev.facing;
      const col = prev.col;
      const row = prev.row;
      placements = placements.filter((p) => p.operatorId !== id && p.operatorId !== slot);
      placements.push({ operatorId: slot, col, row, facing: face });
      bench = bench.map((x) => x === id ? '' : x);
      bench[index] = id;
      if (rangeId === id) rangeId = slot;
      commit();
      return;
    }
    if (fromBench >= 0 && slot === id) return;
    if (fromBench >= 0 && !slot) {
      bench[fromBench] = '';
      bench[index] = id;
      commit();
      return;
    }
    if (fromBench >= 0 && slot) {
      bench[fromBench] = slot;
      bench[index] = id;
      commit();
      return;
    }
    placements = placements.filter((p) => p.operatorId !== id);
    bench = bench.map((x) => x === id ? '' : x);
    bench[index] = id;
    if (rangeId === id) rangeId = '';
    commit();
  }
  function clearBoard() {
    if (!placements.length) { toast('棋盘已经是空的'); return; }
    placements = [];
    rangeId = '';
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

  function traitHtml(o) {
    const raw = String(o.trait || '').trim();
    if (!raw) return '<div class="trait">资料库未收录基础特质</div>';
    const kind = TRAIT_KINDS.find((k) => raw.startsWith(k)) || '';
    const body = kind ? raw.slice(kind.length).trim() : raw;
    const shown = esc(body).replace(/&lt;([^&]{1,16})&gt;/g, '<span class="timing">$1</span>');
    return '<div class="trait" title="' + esc(raw) + '">' +
      (kind ? '<span class="kind ' + (KIND_CLASS[kind] || '') + '">' + esc(kind) + '</span>' : '') +
      shown + '</div>';
  }
  function paintRoster() {
    const box = $('roster');
    const top = box.scrollTop;
    const base = queriedOps();
    const chosen = selectedFilters();
    const button = (o) => {
      const where = placed(o.id) ? '场上' : (onBench(o.id) ? '备战' : '');
      const bonds = (o.bonds || []).filter(bondOf);
      const ordered = bonds.filter(isCore).concat(bonds.filter((id) => !isCore(id)));
      return '<button class="op' + (selected === o.id ? ' selected' : '') + '" type="button" draggable="true" data-id="' + esc(o.id) + '" style="--tier:' + tierColor(o) + '" title="双击放入备战区，再拖到棋盘">' +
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
    const src = file ? ('assets/maps/' + file) : '';
    if (imgEl.getAttribute('src') !== src) imgEl.src = src;
    imgEl.alt = map ? ('战场 ' + (map.label || map.id) + ' ' + fieldLabel(field)) : '';
    imgEl.parentElement.dataset.field = String(field);
  }

  const MARK_LABEL = { ground: '地面', high: '高台', block: '不能放', blue: '蓝门', red: '红门' };
  function isHighGround(o) { return HIGH_PROFESSIONS.has(o?.profession); }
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
  function canDrop(id, col, row) {
    const o = op(id);
    if (!o || denyDeploy(o, col, row)) return false;
    const occ = at(col, row);
    if (!occ || occ.operatorId === id) return true;
    const prev = placed(id);
    return !!(prev && !denyDeploy(op(occ.operatorId), prev.col, prev.row));
  }
  function pullIllegal() {
    const dropped = [];
    const keep = [];
    for (const p of placements) {
      if (denyDeploy(op(p.operatorId), p.col, p.row)) dropped.push(p.operatorId);
      else keep.push(p);
    }
    if (!dropped.length) return false;
    placements = keep;
    for (const id of dropped) {
      if (bench.includes(id)) continue;
      const slot = bench.indexOf('');
      if (slot >= 0) bench[slot] = id;
    }
    if (dropped.includes(rangeId)) rangeId = '';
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
    const icon = s?.iconId ? 'assets/skills/' + s.iconId + '.webp' : '';
    const num = SKILL_NUM[skillIndex(o)] || 'Ⅰ';
    const skillTitle = s ? ('技能 ' + num + '：' + (s.name || '')) : '未配置技能';
    const badge = letter
      ? '<span class="module-type" title="' + esc('模组 ' + letter + '：' + (mod?.name || '')) + '">' + esc(letter) + '</span>'
      : '<span class="module-type empty" title="无模组">—</span>';
    return '<div class="board-loadout"><span class="loadout-item" title="' + esc(skillTitle) + '">' +
      (icon ? '<img src="' + esc(icon) + '" alt="" />' : '') +
      '<b>' + (s ? num : '—') + '</b></span>' + badge + '</div>';
  }

  function boardCellsHtml(forSheet) {
    const range = (!forSheet && rangeId) ? new Set(rangeCells(rangeId)) : new Set();
    const origin = forSheet ? null : placed(rangeId);
    const flashRange = !forSheet && !!(rangeId && rangeId !== shownRange);
    const arrived = new Set();
    if (!forSheet) {
      shownRange = rangeId || '';
      for (const p of placements) if (!boardIds.has(p.operatorId)) arrived.add(p.operatorId);
      boardIds = new Set(placements.map((p) => p.operatorId));
    }
    let html = '';
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const kind = gateKind(col, row);
        const tile = kind ? '' : (gridOf().cells[col + ',' + row] || 'block');
        const cls = ['cell'];
        if (kind) cls.push('gate', kind);
        else cls.push('mk-' + tile);
        if (range.has(col + ',' + row)) cls.push(flashRange ? 'range range-in' : 'range');
        if (origin && origin.col === col && origin.row === row) cls.push('origin');
        const p = at(col, row);
        const o = p ? op(p.operatorId) : null;
        let inner = '';
        if (o) {
          const faceLabel = { right: '朝右', down: '朝下', left: '朝左', up: '朝上' }[p.facing] || '';
          const tools = forSheet ? '' : '<div class="tools">' +
            '<button class="info" type="button" data-detail="' + esc(o.id) + '" aria-label="详情" title="详情">i</button>' +
            '<button class="x" type="button" data-off="' + esc(o.id) + '" aria-label="移出" title="移出">×</button></div>';
          inner = tools +
            '<div class="unit' + (!forSheet && selected === o.id ? ' picked' : '') + (!forSheet && arrived.has(o.id) ? ' arrive' : '') + '"' +
            (forSheet ? '' : ' draggable="true" data-id="' + esc(o.id) + '"') + ' style="--tier:' + tierColor(o) + '">' +
            img(avatar(o), o.name) +
            '</div>' +
            '<div class="under"><span class="dir" data-dir="' + esc(p.facing) + '" title="' + esc(faceLabel) + '"></span>' + kitHtml(o) + '</div>';
        }
        if (o) cls.push('has');
        const label = o ? o.name : (kind ? MARK_LABEL[kind] : (MARK_LABEL[tile] || '不能放'));
        html += '<div class="' + cls.join(' ') + '" data-col="' + col + '" data-row="' + row + '" role="gridcell" aria-label="' + esc(label) + '"' +
          (!forSheet && o ? ' draggable="true" data-id="' + esc(o.id) + '"' : '') + '>' + inner + '</div>';
      }
    }
    return html;
  }
  function benchSlotsHtml(forSheet) {
    return bench.map((id, i) => {
      const o = id ? op(id) : null;
      if (!o) return '<div class="bench-slot" data-bench="' + i + '" role="listitem" aria-label="备战空位"></div>';
      return '<div class="bench-slot on' + (!forSheet && selected === o.id ? ' picked' : '') + '" data-bench="' + i + '" role="listitem" aria-label="' + esc(o.name) + '"' +
        (forSheet ? '' : ' draggable="true" data-id="' + esc(o.id) + '"') + ' style="--tier:' + tierColor(o) + '">' +
        img(avatar(o), o.name) +
        (forSheet ? '' : '<button class="x" type="button" data-off="' + esc(o.id) + '" aria-label="移出备战">×</button>') + '</div>';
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
  function operatorAt(col, row) {
    if (col < 0 || row < 0 || col >= COLS || row >= ROWS) return null;
    const hit = placements.find((p) => p.col === col && p.row === row);
    return hit ? op(hit.operatorId) : null;
  }
  function clauseRecipients(o, place, clause) {
    const front = /身前/.test(clause);
    const behind = /身后/.test(clause);
    const selfWord = /自身/.test(clause);
    const selfMeansNeighbor = front && /身前[^。]*自身/.test(clause) && !/自身[^。]*身前/.test(clause);
    const ids = [];
    const add = (person) => { if (person && !ids.includes(person.id)) ids.push(person.id); };
    if ((selfWord && !selfMeansNeighbor) || (!selfWord && !front && !behind)) add(o);
    if (place && (front || behind)) {
      const [dc, dr] = facingStep(place.facing);
      const steps = /两格/.test(clause) ? 2 : 1;
      for (let i = 1; i <= steps; i++) {
        if (front) add(operatorAt(place.col + dc * i, place.row + dr * i));
        if (behind) add(operatorAt(place.col - dc * i, place.row - dr * i));
      }
    }
    return ids.map(op).filter(Boolean);
  }
  function clauseAmount(plus, around) {
    const cap = String(around || '').match(/至多叠加\s*(\d+)\s*层/);
    if (cap) return { n: Number(cap[1]), capped: true, skip: false };
    if (/临时层数/.test(around || '')) return { n: 0, capped: false, skip: true, temporary: true };
    if (/每有|每名|每次|每消耗|每获得|击倒|被击倒|等同于|根据/.test(around || '')) return { n: 0, capped: false, skip: true };
    return { n: Number(plus) || 0, capped: false, skip: false };
  }
  function bondLayerState(counts) {
    const totals = {};
    const lines = {};
    const notes = {};
    const loose = [];
    const deferred = [];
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
    const sources = [];
    for (const p of placements) {
      const o = op(p.operatorId);
      if (o) sources.push({ o, place: p });
    }
    for (const id of bench) {
      const o = op(id);
      if (!o) continue;
      const face = faceOf(o);
      if (face && /整备区也生效|备战区也生效/.test(face.raw || '')) sources.push({ o, place: null });
    }
    const grants = [];
    const capMods = [];
    const extras = [];
    for (const { o, place } of sources) {
      const raw = faceOf(o)?.raw || '';
      if (!raw) continue;
      const extra = raw.match(/身前一格干员提升盟约层数时，每次提升的层数额外\s*[+＋]\s*(\d+)/);
      if (extra) extras.push({ o, place, n: Number(extra[1]) });
      const capUp = raw.match(/(身前(?:一格|两格)?|周围八格|场上其他与自身拥有相同盟约的)((?:【[^【】]{1,12}】\s*)*)干员[^。；]*?叠层上限\s*[+＋]\s*(\d+)\s*(%)?/);
      if (capUp) {
        const names = [];
        const br = /【([^【】]{1,12})】/g;
        let b;
        while ((b = br.exec(capUp[2] || ''))) if (b[1] !== '盟约' && !names.includes(b[1])) names.push(b[1]);
        const where = capUp[1].indexOf('身前') === 0 ? 'front' : (capUp[1].indexOf('周围') === 0 ? 'around' : 'allies');
        capMods.push({ o, place, where, names, n: Number(capUp[3]), pct: capUp[4] === '%' });
      }
      const named = /([^。；]{0,80}?)((?:【[^【】]{1,12}】\s*)+)层数\s*[+＋]\s*(\d+)\s*([^。；【]*)/g;
      let m;
      while ((m = named.exec(raw))) {
        const around = m[1] + m[2] + m[4];
        const amount = clauseAmount(m[3], around);
        const names = [];
        const br = /【([^【】]{1,12})】/g;
        let b;
        while ((b = br.exec(m[2]))) if (b[1] !== '盟约' && !names.includes(b[1])) names.push(b[1]);
        if (amount.skip || /临时层数/.test(around)) {
          const why = amount.temporary || /临时层数/.test(around) ? '写的是临时层数，没有算进固定层数' : '按触发次数叠层，原文没有写出可计入的固定层数';
          for (const name of names) note(bondByName[name], o.name + '：' + why);
          continue;
        }
        const label = gain(o.name, amount.n, amount.capped, '自身');
        for (const name of names) {
          const id = bondByName[name];
          if (id && add(id, amount.n, label)) grants.push({ id, n: amount.n, capped: !!amount.capped, sourceId: o.id, ownerId: o.id, where: '自身' });
        }
      }
      const generic = /([^。；]{0,80}?)(核心)?盟约层数\s*[+＋]\s*(\d+)\s*([^。；【]*)/g;
      while ((m = generic.exec(raw))) {
        const prefix = m[1] || '';
        const around = prefix + (m[4] || '');
        const amount = clauseAmount(m[3], around);
        if (/层数最多/.test(prefix)) {
          if (!amount.skip) deferred.push({ o, n: amount.n, capped: amount.capped });
          else note('', o.name + '：层数最多的盟约按触发次数叠层，原文没有写出可计入的固定层数');
          continue;
        }
        if (amount.skip || /临时层数/.test(around)) {
          const why = amount.temporary || /临时层数/.test(around) ? '写的是临时层数，没有算进固定层数' : '按触发次数叠层，原文没有写出可计入的固定层数';
          note('', o.name + '：' + why);
          continue;
        }
        const people = clauseRecipients(o, place, prefix);
        const coreOnly = !!m[2] || /核心盟约/.test(prefix);
        for (const person of people) {
          const where = person.id === o.id ? '自身' : (/身前/.test(prefix) ? '身前的' + person.name : (/身后/.test(prefix) ? '身后的' + person.name : person.name));
          const label = gain(o.name, amount.n, amount.capped, where);
          const bonds = (person.bonds || []).filter((id) => bondOf(id) && (!coreOnly || isCore(id)) && bondActivated(id, counts));
          if (!bonds.length) note('', o.name + '：已激活的' + (coreOnly ? '核心' : '') + '盟约目前没有可计入的对象');
          for (const id of bonds) {
            if (add(id, amount.n, label)) grants.push({ id, n: amount.n, capped: !!amount.capped, sourceId: o.id, ownerId: /获得特质/.test(prefix) ? person.id : o.id, where });
          }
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
      const label = gain(item.o.name, item.n, item.capped, '当前层数最多的盟约');
      if (winners.length === 1 && add(winners[0], item.n, label)) {
        grants.push({ id: winners[0], n: item.n, capped: !!item.capped, sourceId: item.o.id, ownerId: item.o.id, where: '当前层数最多的盟约' });
      } else if (winners.length !== 1) note('', item.o.name + '：写的是层数最多的盟约，当前不止一个盟约同为 ' + (max < 0 ? 0 : max) + ' 层，这 ' + item.n + ' 层没有算进某一个盟约');
    }
    const spotOf = (ex, person) => ex.where === 'front' ? '身前的' + person.name : (ex.where === 'around' ? '周围的' + person.name : person.name);
    const targetsOf = (ex) => {
      if (!ex.place) return [];
      const list = [];
      const seen = new Set();
      const push = (person) => {
        if (!person || seen.has(person.id)) return;
        if (ex.names.length && !ex.names.some((name) => bondByName[name] && (person.bonds || []).includes(bondByName[name]))) return;
        seen.add(person.id);
        list.push(person);
      };
      if (ex.where === 'front') {
        const [dc, dr] = facingStep(ex.place.facing);
        push(operatorAt(ex.place.col + dc, ex.place.row + dr));
      } else if (ex.where === 'around') {
        for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) if (r || c) push(operatorAt(ex.place.col + c, ex.place.row + r));
      } else {
        const mine = new Set(ex.o.bonds || []);
        for (const p of placements) {
          const person = op(p.operatorId);
          if (!person || person.id === ex.o.id) continue;
          if ((person.bonds || []).some((id) => mine.has(id))) push(person);
        }
      }
      return list;
    };
    for (const ex of capMods) {
      for (const target of targetsOf(ex)) {
        for (const hit of grants) {
          if (!hit.capped || hit.ownerId !== target.id) continue;
          const addN = ex.pct ? Math.floor(hit.n * ex.n / 100) : ex.n;
          if (!(addN > 0)) continue;
          const spot = spotOf(ex, target);
          add(hit.id, addN, gain(ex.o.name, addN, false, hit.where && hit.where !== '自身' ? spot + '（' + hit.where + '）' : spot));
        }
      }
    }
    for (const ex of extras) {
      if (!ex.place) continue;
      const [dc, dr] = facingStep(ex.place.facing);
      const front = operatorAt(ex.place.col + dc, ex.place.row + dr);
      if (!front) continue;
      for (const hit of grants) {
        if (hit.ownerId !== front.id) continue;
        const spot = '身前的' + front.name + (hit.where && hit.where !== '自身' ? '（' + hit.where + '）' : '');
        add(hit.id, ex.n, gain(ex.o.name, ex.n, false, spot));
      }
    }
    return { totals, lines, notes, loose };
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
  function calcMarkup(forSheet) {
    const people = placements.map((p) => op(p.operatorId)).filter(Boolean);
    const counts = {};
    const who = {};
    for (const o of people) {
      const seen = new Set();
      for (const id of (o.bonds || [])) {
        if (!id || seen.has(id) || !bondOf(id)) continue;
        seen.add(id);
        counts[id] = (counts[id] || 0) + 1;
        (who[id] = who[id] || []).push(o);
      }
    }
    const waiting = {};
    for (const id of bench) {
      const o = op(id);
      if (!o) continue;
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
    const layerState = bondLayerState(counts);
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
      const library = list.filter((o) => (o.bonds || []).includes(id) && !activeIds.has(o.id) && !benchIds.has(o.id));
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
    const bondBlock = (!forSheet || bondIds.length) ? '<h2>场上盟约</h2>' + bondHtml : '';
    const layerBlock = (!forSheet || layerIds.length) ? '<h2>理论层数 ' + elite + '</h2>' + layerHtml : '';
    const detailBar = forSheet && (bondIds.length || layerIds.length)
      ? '<div class="sheet-detail"><span>盟约详略</span><span class="seg"><button type="button" data-sheet-detail="brief"' + (sheetDetail === 'brief' ? ' class="on"' : '') + '>简要</button><button type="button" data-sheet-detail="full"' + (sheetDetail === 'full' ? ' class="on"' : '') + '>详细</button></span></div>'
      : '';
    return detailBar + bondBlock + layerBlock;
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
      const icon = s.iconId ? 'assets/skills/' + s.iconId + '.webp' : '';
      return '<button class="skill' + (on ? ' on' : '') + '" type="button" data-skill="' + i + '">' +
        (icon ? '<img src="' + esc(icon) + '" alt="" />' : '<span class="skill-ph">技</span>') +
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
    const stat = (label, value) => '<div><span>' + label + '</span><b>' + esc(value || '暂无数据') + '</b></div>';
    const face = img(avatar(o), o.name).replace('<img ', '<img class="detail-avatar" style="border-color:' + tierColor(o) + '" ');
    box.innerHTML = '<article class="detail' + (enter ? ' enter' : '') + '">' +
      '<header class="detail-hero">' + face +
        '<div><h2>' + esc(o.name) + '</h2><p>' + esc([tierKey(o), o.profession].filter(Boolean).join(' · ') || '暂无数据') + '</p></div></header>' +
      '<div class="stat-row">' + stat('生命', st.maxHp) + stat('攻击', st.atk) + stat('防御', st.def) + stat('法抗', st.res) + stat('攻击间隔', interval) + '</div>' +
      '<h3>技能</h3>' + (skills || '<p class="quiet">暂无数据</p>') +
      '<h3>模组</h3>' + modHtml +
      '<h3>特质</h3><p class="trait">' + esc(o.trait || '暂无数据') + '</p>' +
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

  function paint() {
    paintFilters();
    paintRoster();
    paintMap();
    paintBoard();
    paintSide();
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
    for (const id of bench) {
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
    rangeId = placed(selected) ? selected : '';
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
      mapId = mapBtn.dataset.map;
      field = 0;
      const moved = pullIllegal();
      commit();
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
    const off = e.target.closest('[data-off]');
    if (off) { removeId(off.dataset.off); return; }
    const info = e.target.closest('[data-detail]');
    if (info) {
      selected = info.dataset.detail;
      rangeId = placed(selected) ? selected : '';
      paint();
      return;
    }
    const cell = e.target.closest('.cell');
    if (!cell) return;
    const unit = cell.querySelector('.unit');
    if (!unit) return;
    // 点头像是转向和看范围。详情用头像上方的 i，或从干员库、备战区打开。
    selected = '';
    rotate(unit.dataset.id);
  });
  $('bench').addEventListener('click', (e) => {
    if (Date.now() < suppressClick) return;
    const off = e.target.closest('[data-off]');
    if (off) { removeId(off.dataset.off); return; }
    const slot = e.target.closest('[data-bench]');
    if (!slot) return;
    const id = bench[Number(slot.dataset.bench)];
    if (!id) return;
    selected = id;
    rangeId = '';
    paint();
  });

  document.addEventListener('dragstart', (e) => {
    if (e.target.closest('button')) { e.preventDefault(); return; }
    const el = e.target.closest('[data-id]');
    if (!el) return;
    dragId = el.dataset.id;
    e.dataTransfer.setData('text/plain', dragId);
    e.dataTransfer.effectAllowed = 'move';
  });
  document.addEventListener('dragend', () => {
    dragId = '';
    suppressClick = Date.now() + 250;
    document.querySelectorAll('.over').forEach((el) => el.classList.remove('over'));
  });
  $('board').addEventListener('dragover', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell || !dragId) return;
    e.preventDefault();
    document.querySelectorAll('.board .over').forEach((el) => el.classList.remove('over'));
    if (canDrop(dragId, Number(cell.dataset.col), Number(cell.dataset.row))) cell.classList.add('over');
  });
  $('board').addEventListener('drop', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell || !dragId) return;
    e.preventDefault();
    const id = dragId;
    dragId = '';
    moveOrSwap(id, Number(cell.dataset.col), Number(cell.dataset.row));
  });
  $('bench').addEventListener('dragover', (e) => {
    const slot = e.target.closest('[data-bench]');
    if (!slot || !dragId) return;
    e.preventDefault();
    document.querySelectorAll('.bench .over').forEach((el) => el.classList.remove('over'));
    slot.classList.add('over');
  });
  $('bench').addEventListener('drop', (e) => {
    const slot = e.target.closest('[data-bench]');
    if (!slot || !dragId) return;
    e.preventDefault();
    const id = dragId;
    dragId = '';
    toBench(id, Number(slot.dataset.bench));
  });

  document.addEventListener('click', (e) => {
    if (Date.now() < suppressClick) return;
    const path = e.composedPath();
    if (path.some((n) => n && n.nodeType === 1 && (n.id === 'calc' || n.id === 'sheetLayer' || n.hasAttribute('data-id') || n.hasAttribute('data-off')))) return;
    if (!selected && !rangeId) return;
    selected = '';
    rangeId = '';
    paint();
  });
  $('calc').addEventListener('click', (e) => {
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
      rangeId = '';
      paint();
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && selected && !typing) {
      e.preventDefault();
      removeId(selected);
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
})();
