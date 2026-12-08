import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const UNITS = join(__dirname, '..', 'units');
const OUT = join(__dirname, 'out');

const TYPE_LABEL = {
  person: '人物', institution: '机构', culture: '文化', concept: '观念',
  term: '术语', work: '作品', building: '建筑', event: '事件',
  publication: '出版物', place: '地点'
};
const TYPE_COLOR = {
  person: '#3D6FB6', institution: '#E8793A', culture: '#9A6CC0', concept: '#3FA373',
  term: '#D9A521', work: '#2B9FAA', building: '#DD4B45', event: '#E2729A',
  publication: '#8D6A4E', place: '#7C8796'
};
const PRED_CN = {
  trained_by: '师从', influenced: '影响', collaborated_with: '合作', founder_of: '创立',
  directed: '主持', taught_at: '任教于', studied_at: '就读于', member_of: '任职',
  evolved_from: '继承自', successor_of: '继任', parallel_to: '平行对照', proposed: '提出',
  elaborated: '阐释', creator_of: '创作', author_of: '著', manufactured_by: '制造',
  published_by: '出版', participated_in: '参与', organized_by: '举办', exhibited_in: '展出',
  criticized: '批评', located_in: '位于'
};

function readCards() {
  const nodes = {};
  const dirs = readdirSync(UNITS, { withFileTypes: true }).filter(d => d.isDirectory());
  for (const d of dirs) {
    for (const f of readdirSync(join(UNITS, d.name))) {
      if (!f.endsWith('.md')) continue;
      const txt = readFileSync(join(UNITS, d.name, f), 'utf8');
      const fm = txt.match(/^---\n([\s\S]*?)\n---/);
      if (!fm) continue;
      const get = (k) => { const m = fm[1].match(new RegExp('^' + k + ':\\s*(.*)$', 'm')); return m ? m[1].trim().replace(/^["']|["']$/g, '') : ''; };
      const title = get('title'); const type = get('type');
      if (!title || !type) continue;
      const slug = f.replace(/\.md$/, '');
      // 描述：取「## 描述」下第一行 **中文：** 之后内容
      let desc = '';
      const dm = txt.match(/## 描述[\s\S]*?\*\*中文：\*\*\s*(.*?)(?:\n|$)/);
      if (dm) desc = dm[1].trim();
      // 短标签：去掉英文括号
      let label = title;
      label = label.replace(/（[^（）]*）\s*$/, '').replace(/\([^()]*\)\s*$/, '').trim();
      nodes[slug] = { id: slug, title, label, name_en: get('name_en'), type, desc };
    }
  }
  return nodes;
}

function readEdges() {
  const edges = [];
  for (const f of readdirSync(UNITS)) {
    if (!f.startsWith('_relations-') || !f.endsWith('.txt')) continue;
    const lines = readFileSync(join(UNITS, f), 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
    for (const l of lines) {
      const parts = l.split('|').map(s => s.trim());
      if (parts.length >= 3) edges.push({ source: parts[0], pred: parts[1], target: parts[2], ev: parts[3] || '' });
    }
  }
  return edges;
}

const nodes = readCards();
const rawEdges = readEdges();
const seen = new Set(); const edges = [];
for (const e of rawEdges) {
  if (!nodes[e.source] || !nodes[e.target]) continue;
  const k = `${e.source}|${e.pred}|${e.target}`;
  if (seen.has(k)) continue;
  seen.add(k);
  edges.push({ source: e.source, target: e.target, pred: e.pred, predCn: PRED_CN[e.pred] || e.pred, ev: e.ev });
}

const data = {
  nodes: Object.values(nodes).map(n => ({ id: n.id, label: n.label, title: n.title, name_en: n.name_en, type: n.type, typeCn: TYPE_LABEL[n.type] || n.type, color: TYPE_COLOR[n.type] || '#888', desc: n.desc })),
  edges,
  legend: Object.keys(TYPE_COLOR).map(t => ({ type: t, cn: TYPE_LABEL[t] || t, color: TYPE_COLOR[t] })),
  counts: { kus: Object.keys(nodes).length, rels: edges.length }
};

// HTML 模板单独存放于 graph-template.html，便于修改样式与交互
const HTML_TEMPLATE = readFileSync(join(__dirname, 'graph-template.html'), 'utf8');
const json = JSON.stringify(data).replace(/</g, '\\u003c');
const html = HTML_TEMPLATE.replace('/*__DATA__*/', () => json);
writeFileSync(join(OUT, '知识图谱.html'), html, 'utf8');
console.log(JSON.stringify({ kus: data.counts.kus, rels: data.counts.rels, out: join(OUT, '知识图谱.html'), bytes: html.length }, null, 2));
