import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { instance } from '@viz-js/viz';
import { Resvg } from '@resvg/resvg-js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const UNITS = join(__dirname, '..', 'units');
const OUT = join(__dirname, 'out');
mkdirSync(OUT, { recursive: true });

const FONT = 'C:/Windows/Fonts/msyh.ttc';

// ---- 类型颜色与中文标签 ----
const TYPE_LABEL = {
  person: '人物', institution: '机构', family: '家族', 'political-entity': '政治主体',
  civilization: '文明', culture: '文化', place: '地点', building: '建筑', work: '作品',
  publication: '出版物', archive: '档案', term: '术语', concept: '观念', event: '事件', procedure: '工序'
};
const TYPE_COLOR = {
  person: '#4E79A7', institution: '#F28E2B', culture: '#B07AA1', concept: '#59A14F',
  term: '#EDC948', work: '#76B7B2', building: '#E15759', event: '#FF9DA7',
  publication: '#9C755F', place: '#BAB0AC'
};
const PRED_CN = {
  trained_by: '师从', influenced: '影响', collaborated_with: '合作', founder_of: '创立',
  directed: '主持', taught_at: '任教于', studied_at: '就读于', member_of: '任职',
  evolved_from: '继承自', successor_of: '继任', parallel_to: '平行对照', proposed: '提出',
  elaborated: '阐释', creator_of: '创作', author_of: '著', manufactured_by: '制造',
  published_by: '出版', participated_in: '参与', organized_by: '举办', exhibited_in: '展出',
  criticized: '批评', located_in: '位于'
};

// ---- 读取卡片 frontmatter ----
function readCards() {
  const nodes = {};
  const dirs = readdirSync(UNITS, { withFileTypes: true }).filter(d => d.isDirectory());
  for (const d of dirs) {
    const dir = join(UNITS, d.name);
    for (const f of readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      const txt = readFileSync(join(dir, f), 'utf8');
      const fm = txt.match(/^---\n([\s\S]*?)\n---/);
      if (!fm) continue;
      const get = (k) => {
        const m = fm[1].match(new RegExp('^' + k + ':\\s*(.*)$', 'm'));
        return m ? m[1].trim().replace(/^["']|["']$/g, '') : '';
      };
      const type = get('type');
      const title = get('title');
      if (!title || !type) continue;
      nodes[f.replace(/\.md$/, '')] = { slug: f.replace(/\.md$/, ''), title, name_en: get('name_en'), type };
    }
  }
  return nodes;
}

// ---- 读取关系清单 ----
function readEdges() {
  const edges = [];
  for (const f of readdirSync(UNITS)) {
    if (!f.startsWith('_relations-') || !f.endsWith('.txt')) continue;
    const lines = readFileSync(join(UNITS, f), 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
    for (const l of lines) {
      const parts = l.split('|').map(s => s.trim());
      if (parts.length >= 3) {
        edges.push({ s: parts[0], p: parts[1], o: parts[2], ev: parts[3] || '' });
      }
    }
  }
  return edges;
}

// ---- SVG 工具 ----
function barChartSVG({ title, items, colorFn }) {
  const W = 960, H = 560, padL = 200, padR = 40, padT = 70, padB = 70;
  const max = Math.max(1, ...items.map(i => i.v));
  const n = items.length;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const bw = Math.min(60, plotW / n * 0.6);
  const gap = plotW / n;
  let bars = '';
  items.forEach((it, i) => {
    const x = padL + i * gap + (gap - bw) / 2;
    const h = (it.v / max) * plotH;
    const y = padT + plotH - h;
    const color = colorFn ? colorFn(it) : '#4E79A7';
    bars += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" fill="${color}" rx="3"/>\n`;
    bars += `<text x="${x + bw / 2}" y="${y - 6}" text-anchor="middle" font-size="15" font-family="Microsoft YaHei" fill="#333">${it.v}</text>\n`;
    bars += `<text x="${x + bw / 2}" y="${padT + plotH + 22}" text-anchor="middle" font-size="14" font-family="Microsoft YaHei" fill="#333">${it.k}</text>\n`;
  });
  // 轴
  const axis = `<line x1="${padL - 8}" y1="${padT}" x2="${padL - 8}" y2="${padT + plotH}" stroke="#999" stroke-width="1"/>
    <line x1="${padL - 8}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#999" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="white"/>
  <text x="${W / 2}" y="42" text-anchor="middle" font-size="24" font-weight="bold" font-family="Microsoft YaHei" fill="#111">${title}</text>
  ${axis}
  ${bars}
</svg>`;
}

// ---- DOT 生成 ----
function dotFor(nodes, edges, subset, graphAttrs = '') {
  const ids = subset || Object.keys(nodes);
  const idSet = new Set(ids);
  const lines = [];
  lines.push('digraph G {');
  lines.push(`  graph [bgcolor="white", fontname="Microsoft YaHei", overlap=false, splines=true, sep=0.5, nodesep=0.5, ranksep=0.9 ${graphAttrs}];`);
  lines.push('  node [shape=box, style="rounded,filled", fontname="Microsoft YaHei", fontsize=13, margin="0.12,0.06", color="#333333", penwidth=0.8];');
  lines.push('  edge [fontname="Microsoft YaHei", fontsize=10, color="#888888", arrowsize=0.6];');
  for (const id of ids) {
    const n = nodes[id]; if (!n) continue;
    const color = TYPE_COLOR[n.type] || '#cccccc';
    const label = (n.title || id).replace(/（[^）]*）/g, '').replace(/\(.*?\)/g, '');
    lines.push(`  "${id}" [label="${label}", fillcolor="${color}"];`);
  }
  for (const e of edges) {
    if (idSet.has(e.s) && idSet.has(e.o)) {
      const lbl = (PRED_CN[e.p] || e.p);
      lines.push(`  "${e.s}" -> "${e.o}" [label="${lbl}"];`);
    }
  }
  lines.push('}');
  return lines.join('\n');
}

async function renderDOT(dot, outPng, { engine = 'neato' } = {}) {
  const viz = await instance();
  const svg = viz.renderString(dot, { engine, format: 'svg' });
  const resvg = new Resvg(svg, {
    font: { fontFiles: [FONT], loadSystemFonts: true, defaultFontFamily: 'Microsoft YaHei' },
    fitTo: { mode: 'zoom', value: 1.6 }
  });
  const img = resvg.render();
  const png = img.asPng();
  writeFileSync(outPng, png);
  return { bytes: png.length, w: img.width, h: img.height };
}

function renderSVG(svg, outPng) {
  const resvg = new Resvg(svg, { font: { fontFiles: [FONT], loadSystemFonts: true } });
  const img = resvg.render();
  const png = img.asPng();
  writeFileSync(outPng, png);
  return { bytes: png.length, w: img.width, h: img.height };
}

// ---- 主流程 ----
const nodes = readCards();
const edges = readEdges();

// 去重（相同 s-p-o 只留一条）
const seen = new Set();
const dedup = [];
for (const e of edges) {
  const k = `${e.s}|${e.p}|${e.o}`;
  if (seen.has(k)) continue;
  seen.add(k); dedup.push(e);
}

// 统计
const typeCount = {};
const predCount = {};
for (const slug in nodes) {
  const t = nodes[slug].type;
  typeCount[t] = (typeCount[t] || 0) + 1;
}
for (const e of dedup) predCount[e.p] = (predCount[e.p] || 0) + 1;

// 章节统计：从卡片 frontmatter sources 里取所有 doc_id（跨章卡在每章各计一次）
const chCount = {};
for (const d of readdirSync(UNITS, { withFileTypes: true }).filter(x => x.isDirectory())) {
  for (const f of readdirSync(join(UNITS, d.name))) {
    if (!f.endsWith('.md')) continue;
    const txt = readFileSync(join(UNITS, d.name, f), 'utf8');
    const fm = txt.match(/^---\n([\s\S]*?)\n---/);
    if (!fm) continue;
    const ids = [...fm[1].matchAll(/doc_id:\s*(\S+)/g)].map(m => m[1]);
    for (const id of new Set(ids)) chCount[id] = (chCount[id] || 0) + 1;
  }
}

const typeItems = Object.entries(typeCount).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ k: TYPE_LABEL[k] || k, v, t: k }));
const predItems = Object.entries(predCount).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ k: PRED_CN[k] || k, v }));
const chItems = Object.entries(chCount).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ k, v }));

// 出图
(async () => {
  renderSVG(barChartSVG({ title: '知识元类型分布', items: typeItems, colorFn: it => TYPE_COLOR[it.t] || '#ccc' }), join(OUT, 'chart-types.png'));
  renderSVG(barChartSVG({ title: '关系谓词分布', items: predItems }), join(OUT, 'chart-predicates.png'));
  renderSVG(barChartSVG({ title: '各章知识元数量', items: chItems }), join(OUT, 'chart-chapters.png'));

  const r1 = await renderDOT(dotFor(nodes, dedup), join(OUT, 'graph-full.png'), { engine: 'fdp' });

  const core = ['bauhaus','walter-gropius','hannes-meyer','mies-van-der-rohe','johannes-itten','laszlo-moholy-nagy','josef-albers','marcel-breuer','herbert-bayer','wassily-kandinsky','paul-klee','marianne-brandt','wilhelm-wagenfeld','gunta-stolzl','jan-tschichold','hermann-muthesius','henry-van-de-velde','peter-behrens','deutscher-werkbund','wassily-chair','mt8-lamp','bauhaus-dessau-building','functionalism','die-neue-typographie-concept','vorkurs','bauhaus-founding','bauhaus-closure','weimar','dessau','berlin'];
  const r2 = await renderDOT(dotFor(nodes, dedup, core), join(OUT, 'graph-core.png'), { engine: 'fdp' });

  const diaspora = ['bauhaus','walter-gropius','laszlo-moholy-nagy','josef-albers','anni-albers','marcel-breuer','herbert-bayer','mies-van-der-rohe','black-mountain-college','new-bauhaus-chicago','cranbrook-academy','moma','philip-johnson','alfred-h-barr','moma-international-style-1932','moma-bauhaus-1938','international-style','vkhutemas','constructivism','chicago'];
  const r3 = await renderDOT(dotFor(nodes, dedup, diaspora), join(OUT, 'graph-diaspora.png'), { engine: 'fdp' });

  // data.json 供报告引用
  const data = {
    total_kus: Object.keys(nodes).length,
    total_relations: dedup.length,
    type_count: typeCount,
    predicate_count: predCount,
    chapter_count: chCount,
    nodes: Object.values(nodes),
    images: { r1, r2, r3 }
  };
  writeFileSync(join(OUT, 'data.json'), JSON.stringify(data, null, 2));

  console.log(JSON.stringify({
    total_kus: data.total_kus,
    total_relations: data.total_relations,
    type_count: typeCount,
    predicate_count: predCount,
    chapter_count: chCount,
    images: { r1, r2, r3 }
  }, null, 2));
})();
