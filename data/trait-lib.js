/* 干员特质结构。数字只从可露希尔原文里拆，不手写、不相加。
   每名干员有 base / elite 两面。精锐原文是整句替换，不是在普通句上再加一次。
   cap 是这一面自己的条件上限（每回合或每场战斗），capMod 是「把别人的叠层上限改成 +N%」，两者不是同一种数。 */
(() => {
  'use strict';

  const FIELDS = ['category', 'timing', 'layers', 'extra', 'cap', 'capScope', 'capMod', 'ignoresCap', 'convertLayers', 'spendEvery', 'generic', 'front', 'behind', 'grants'];

  function clauseCap(blob) {
    const m = String(blob || '').match(/(?:每回合|每场战斗)至多叠加\s*(\d+)\s*层/);
    if (!m) return { cap: null, capScope: '' };
    return { cap: Number(m[1]), capScope: /每场战斗至多叠加/.test(m[0]) ? 'battle' : 'round' };
  }

  /* 一句里可以给几个盟约各加一次。安洁莉娜是叙拉古、奇迹各算各的，不收成一个数。 */
  function grantsOf(raw) {
    const grants = [];
    const named = /((?:【[^【】]{1,12}】\s*)+)层数\s*[+＋]\s*(\d+)\s*(?:[（(][^）)]{0,40}[）)])?/g;
    let m;
    while ((m = named.exec(raw))) {
      const bonds = [];
      const br = /【([^【】]{1,12})】/g;
      let b;
      while ((b = br.exec(m[1]))) {
        if (b[1] !== '盟约' && !bonds.includes(b[1])) bonds.push(b[1]);
      }
      const lim = clauseCap(m[0]);
      grants.push({ bonds, generic: false, layers: Number(m[2]), cap: lim.cap, capScope: lim.capScope });
    }
    const generic = /(?:已激活的)?(?:核心)?盟约层数\s*[+＋]\s*(\d+)\s*(?:[（(][^）)]{0,40}[）)])?/g;
    while ((m = generic.exec(raw))) {
      const lim = clauseCap(m[0]);
      grants.push({ bonds: [], generic: true, layers: Number(m[1]), cap: lim.cap, capScope: lim.capScope });
    }
    return grants;
  }

  function parse(text) {
    const raw = String(text || '').replace(/\s+/g, ' ').trim();
    const bonds = [];
    const bondRe = /【([^【】]{1,12})】/g;
    let generic = /盟约层数|核心盟约|已激活的盟约|【盟约】/.test(raw);
    let m;
    while ((m = bondRe.exec(raw))) {
      if (m[1] === '盟约') { generic = true; continue; }
      if (!bonds.includes(m[1])) bonds.push(m[1]);
    }
    const grants = grantsOf(raw);
    const first = grants[0] || null;
    const capRound = raw.match(/每回合至多叠加\s*(\d+)\s*层/);
    const capBattle = raw.match(/每场战斗至多叠加\s*(\d+)\s*层/);
    const capMod = raw.match(/叠层上限\s*[+＋]\s*(\d+)\s*%/);
    const layers = raw.match(/层数\s*[+＋]\s*(\d+)/);
    const extra = raw.match(/额外\s*[+＋]\s*(\d+)/);
    const convertLayers = raw.match(/转化\s*(\d+)\s*层/);
    const spend = raw.match(/每叠加\s*(\d+)\s*层/);
    return {
      raw,
      category: (raw.match(/^(持续叠加|单次叠加|作战能力|整备能力|特异化)/) || [])[1] || '',
      timing: (raw.match(/<([^>]+)>/) || [])[1] || '',
      bonds,
      generic,
      grants,
      layers: first ? first.layers : (layers ? Number(layers[1]) : null),
      extra: extra ? Number(extra[1]) : null,
      cap: first && first.cap != null ? first.cap : (capRound ? Number(capRound[1]) : (capBattle ? Number(capBattle[1]) : null)),
      capScope: first && first.cap != null ? first.capScope : (capRound ? 'round' : (capBattle ? 'battle' : '')),
      capMod: capMod ? Number(capMod[1]) : null,
      ignoresCap: /不受叠层上限影响/.test(raw),
      convertLayers: convertLayers ? Number(convertLayers[1]) : null,
      spendEvery: spend ? Number(spend[1]) : null,
      front: /身前/.test(raw),
      behind: /身后/.test(raw)
    };
  }

  function same(a, b) {
    if (Array.isArray(a) || Array.isArray(b)) return JSON.stringify(a || []) === JSON.stringify(b || []);
    return a === b;
  }

  function changes(base, elite) {
    if (!elite || !elite.raw) return [];
    return FIELDS.filter((key) => !same(base[key], elite[key]));
  }

  function model(meta) {
    const src = meta || {};
    const base = parse(src.trait);
    const elite = String(src.eliteTrait || '').trim() ? parse(src.eliteTrait) : null;
    return {
      id: src.id || '',
      name: src.name || '',
      bonds: Array.isArray(src.bonds) ? src.bonds.slice() : [],
      base,
      elite,
      eliteChanges: changes(base, elite)
    };
  }

  /* elite 为真且原文有精锐句时用精锐面，否则用普通面。只返回这一面，不把两面相加。 */
  function side(record, elite) {
    if (!record) return parse('');
    if (elite && record.elite) return record.elite;
    return record.base;
  }

  /* 这一面自己的条件上限。没有写上限就返回 null，不拿叠层上限百分比去顶替。 */
  function cap(record, elite) {
    const face = side(record, elite);
    if (face.cap == null) return null;
    return { cap: face.cap, scope: face.capScope };
  }

  const byId = {};
  const meta = (window.SP_SOURCES && window.SP_SOURCES.closure && window.SP_SOURCES.closure.operatorMeta) || {};
  for (const [id, row] of Object.entries(meta)) {
    byId[id] = model(Object.assign({ id }, row));
  }

  window.SP_TRAIT = { parse, model, side, cap, changes, byId };
})();
