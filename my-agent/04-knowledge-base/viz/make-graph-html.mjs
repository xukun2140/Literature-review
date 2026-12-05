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

const HTML_TEMPLATE = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>包豪斯与现代主义传播 · 知识图谱</title>
<style>
  :root { --bg:#f7f7f5; --panel:#ffffff; --line:#e3e2de; --ink:#1f1f1f; --muted:#767676; }
  * { box-sizing:border-box; }
  html,body { margin:0; height:100%; overflow:hidden; font-family:"Microsoft YaHei","PingFang SC",sans-serif; background:var(--bg); color:var(--ink); }
  #top { position:fixed; top:0; left:0; right:0; height:52px; display:flex; align-items:center; gap:14px; padding:0 16px; background:var(--panel); border-bottom:1px solid var(--line); z-index:10; }
  #top h1 { font-size:15px; margin:0; font-weight:600; white-space:nowrap; }
  #top .sub { color:var(--muted); font-size:12px; }
  #search { flex:1; max-width:340px; padding:7px 12px; border:1px solid var(--line); border-radius:8px; font-size:13px; outline:none; }
  #search:focus { border-color:#4E79A7; }
  .btn { padding:6px 12px; font-size:12px; border:1px solid var(--line); background:var(--panel); border-radius:8px; cursor:pointer; white-space:nowrap; }
  .btn:hover { background:#f0efec; }
  .btn.on { background:#4E79A7; color:#fff; border-color:#4E79A7; }
  #legend { display:flex; flex-wrap:wrap; gap:6px 12px; align-items:center; }
  #legend .lg { display:flex; align-items:center; gap:5px; font-size:12px; color:var(--muted); }
  #legend .dot { width:10px; height:10px; border-radius:50%; }
  #canvas { position:fixed; inset:52px 0 0 0; cursor:grab; }
  #canvas:active { cursor:grabbing; }
  #panel { position:fixed; top:68px; right:16px; width:320px; max-height:calc(100% - 84px); overflow:auto; background:var(--panel); border:1px solid var(--line); border-radius:12px; box-shadow:0 6px 24px rgba(0,0,0,.10); padding:16px; display:none; z-index:20; }
  #panel .pt { font-size:11px; color:var(--muted); margin:0 0 4px; }
  #panel h2 { font-size:16px; margin:0 0 2px; }
  #panel .en { font-size:12px; color:var(--muted); margin:0 0 8px; }
  #panel .badge { display:inline-block; padding:2px 8px; font-size:11px; color:#fff; border-radius:10px; margin-bottom:8px; }
  #panel .desc { font-size:13px; line-height:1.6; }
  #panel .rel { margin-top:10px; border-top:1px solid var(--line); padding-top:8px; }
  #panel .rel h3 { font-size:12px; margin:0 0 6px; color:var(--muted); }
  #panel .rel div { font-size:12.5px; padding:3px 0; line-height:1.5; }
  #panel .rel b { font-weight:600; }
  #panel .close { position:absolute; top:10px; right:12px; cursor:pointer; color:var(--muted); font-size:16px; }
  #hint { position:fixed; bottom:12px; left:16px; font-size:11px; color:var(--muted); z-index:5; }
</style>
</head>
<body>
<div id="top">
  <h1>包豪斯与现代主义传播 <span class="sub">知识图谱</span></h1>
  <input id="search" placeholder="搜索人物 / 机构 / 观念…" />
  <button class="btn" id="btnLabels">关系标签</button>
  <button class="btn" id="btnReset">复位</button>
  <div id="legend"></div>
</div>
<canvas id="canvas"></canvas>
<div id="panel"><span class="close" id="close">✕</span><p class="pt" id="p-type"></p><h2 id="p-title"></h2><p class="en" id="p-en"></p><span class="badge" id="p-badge"></span><p class="desc" id="p-desc"></p><div class="rel" id="p-rel"></div></div>
<div id="hint">滚轮缩放 · 拖拽空白平移 · 拖拽节点移动 · 悬停高亮邻域 · 点击查看卡片</div>

<script>
const DATA = /*__DATA__*/;
const { nodes, edges, legend } = DATA;
const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
const adj = {};
nodes.forEach(n => adj[n.id] = []);
edges.forEach(e => { adj[e.source].push(e); adj[e.target].push(e); });

// 图例
const legendEl = document.getElementById('legend');
legend.forEach(l => {
  const s = document.createElement('span'); s.className = 'lg';
  s.innerHTML = '<span class="dot" style="background:' + l.color + '"></span>' + l.cn;
  legendEl.appendChild(s);
});

// canvas
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let W, H, dpr = window.devicePixelRatio || 1;
function resize() { W = window.innerWidth; H = window.innerHeight - 52; canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.width = W + 'px'; canvas.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
resize(); window.addEventListener('resize', resize);

// 视图变换
let scale = 1, tx = 0, ty = 0;

// 布局状态
const pos = {};
const vel = {};
nodes.forEach(n => {
  pos[n.id] = { x: (Math.random() - 0.5) * 600, y: (Math.random() - 0.5) * 600 };
  vel[n.id] = { x: 0, y: 0 };
});

const REST = 90, REP = 2600, SPRING = 0.012, GRAV = 0.008, DAMP = 0.86;

function step() {
  const N = nodes.length;
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const a = nodes[i], b = nodes[j], pa = pos[a.id], pb = pos[b.id];
      let dx = pa.x - pb.x, dy = pa.y - pb.y;
      let d2 = dx * dx + dy * dy + 0.1, d = Math.sqrt(d2);
      if (d < 1) { dx = (Math.random() - .5); dy = (Math.random() - .5); d = 1; d2 = 1; }
      const f = REP / d2;
      const fx = dx / d * f, fy = dy / d * f;
      vel[a.id].x += fx; vel[a.id].y += fy;
      vel[b.id].x -= fx; vel[b.id].y -= fy;
    }
  }
  edges.forEach(e => {
    const a = pos[e.source], b = pos[e.target];
    let dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    const f = (d - REST) * SPRING;
    const fx = dx / d * f, fy = dy / d * f;
    vel[e.source].x += fx; vel[e.source].y += fy;
    vel[e.target].x -= fx; vel[e.target].y -= fy;
  });
  nodes.forEach(n => {
    const p = pos[n.id], v = vel[n.id];
    p.x += v.x; p.y += v.y;
    p.x -= p.x * GRAV; p.y -= p.y * GRAV;
    v.x *= DAMP; v.y *= DAMP;
  });
}

// 视图坐标
function toScreen(p) { return { x: p.x * scale + tx, y: p.y * scale + ty }; }
function toWorld(sx, sy) { return { x: (sx - tx) / scale, y: (sy - ty) / scale }; }

let hover = null, selected = null, showLabels = false;

function nodeHit(px, py) {
  for (let i = nodes.length - 1; i >= 0; i--) {
    const n = nodes[i], s = toScreen(pos[n.id]);
    const r = 16 * scale + 4;
    if ((px - s.x) ** 2 + (py - s.y) ** 2 < r * r) return n;
  }
  return null;
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#f7f7f5'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(tx, ty); ctx.scale(scale, scale);

  const dim = hover ? new Set([hover.id, ...adj[hover.id].map(e => e.source === hover.id ? e.target : e.source)]) : null;
  const dimEdges = hover ? new Set(adj[hover.id].map(e => e.source + '|' + e.target)) : null;

  // edges
  edges.forEach(e => {
    const a = pos[e.source], b = pos[e.target];
    let alpha = 1, w = 1;
    if (dim) { alpha = dimEdges.has(e.source + '|' + e.target) ? 1 : 0.08; w = dimEdges.has(e.source + '|' + e.target) ? 2 : 1; }
    ctx.strokeStyle = 'rgba(120,120,120,' + (0.45 * alpha) + ')';
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    // 箭头
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    const hx = b.x - Math.cos(ang) * 18, hy = b.y - Math.sin(ang) * 18;
    const as = 6;
    ctx.fillStyle = 'rgba(120,120,120,' + (0.6 * alpha) + ')';
    ctx.beginPath();
    ctx.moveTo(hx + Math.cos(ang) * as, hy + Math.sin(ang) * as);
    ctx.lineTo(hx + Math.cos(ang + 2.5) * as, hy + Math.sin(ang + 2.5) * as);
    ctx.lineTo(hx + Math.cos(ang - 2.5) * as, hy + Math.sin(ang - 2.5) * as);
    ctx.closePath(); ctx.fill();
    if (showLabels) {
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      ctx.fillStyle = 'rgba(60,60,60,' + (0.75 * alpha) + ')';
      ctx.font = '10px "Microsoft YaHei"';
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(e.predCn, mx, my - 2);
    }
  });

  // nodes
  nodes.forEach(n => {
    const p = pos[n.id];
    let alpha = 1;
    if (dim) alpha = dim.has(n.id) ? 1 : 0.15;
    const isSel = selected && selected.id === n.id;
    const r = (isSel ? 18 : 14);
    ctx.globalAlpha = alpha;
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fillStyle = n.color; ctx.fill();
    if (isSel) { ctx.strokeStyle = '#222'; ctx.lineWidth = 2.5; ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.globalAlpha = Math.max(alpha, isSel ? 1 : 0.9);
    ctx.fillStyle = '#1f1f1f';
    ctx.font = (isSel ? 'bold 12px' : '12px') + ' "Microsoft YaHei"';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    const lbl = n.label.length > 8 ? n.label.slice(0, 8) + '…' : n.label;
    ctx.fillText(lbl, p.x, p.y + r + 3);
    ctx.globalAlpha = 1;
  });

  ctx.restore();
}

let raf;
function loop() {
  for (let k = 0; k < 3; k++) step();
  draw();
  raf = requestAnimationFrame(loop);
}
loop();

// 交互
let dragging = null, panning = false, panStart = null;
canvas.addEventListener('mousedown', e => {
  const n = nodeHit(e.offsetX, e.offsetY);
  if (n) { dragging = n.id; }
  else { panning = true; panStart = { x: e.offsetX - tx, y: e.offsetY - ty }; }
});
window.addEventListener('mousemove', e => {
  const x = e.clientX, y = e.clientY - 52;
  if (dragging) {
    const w = toWorld(e.clientX, e.clientY - 52);
    pos[dragging].x = w.x; pos[dragging].y = w.y;
    vel[dragging].x = 0; vel[dragging].y = 0;
  } else if (panning && panStart) {
    tx = e.clientX - panStart.x; ty = (e.clientY - 52) - panStart.y;
  } else {
    hover = nodeHit(x, y);
    canvas.style.cursor = hover ? 'pointer' : 'grab';
  }
});
window.addEventListener('mouseup', () => { dragging = null; panning = false; });
canvas.addEventListener('wheel', e => {
  e.preventDefault();
  const f = e.deltaY < 0 ? 1.12 : 1 / 1.12;
  const mx = e.clientX, my = e.clientY - 52;
  tx = mx - (mx - tx) * f; ty = my - (my - ty) * f;
  scale *= f; scale = Math.max(0.15, Math.min(6, scale));
}, { passive: false });

canvas.addEventListener('click', e => {
  const n = nodeHit(e.offsetX, e.offsetY);
  if (n) { showPanel(n); selected = n; } else { closePanel(); selected = null; }
});

// 面板
function showPanel(n) {
  const p = document.getElementById('panel');
  document.getElementById('p-type').textContent = '类型：' + (n.typeCn || n.type);
  document.getElementById('p-title').textContent = n.title;
  document.getElementById('p-en').textContent = n.name_en || '';
  const badge = document.getElementById('p-badge');
  badge.textContent = n.typeCn || n.type; badge.style.background = n.color;
  document.getElementById('p-desc').textContent = n.desc || '（无描述）';
  const rel = document.getElementById('p-rel');
  const outE = edges.filter(e => e.source === n.id);
  const inE = edges.filter(e => e.target === n.id);
  let html = '';
  if (outE.length) { html += '<h3>出向关系</h3>'; outE.forEach(e => html += '<div><b>' + e.predCn + '</b> → ' + byId[e.target].label + ' <span style="color:#999">' + e.ev + '</span></div>'); }
  if (inE.length) { html += '<h3>入向关系</h3>'; inE.forEach(e => html += '<div>' + byId[e.source].label + ' <b>' + e.predCn + '</b> → 本卡 <span style="color:#999">' + e.ev + '</span></div>'); }
  if (!outE.length && !inE.length) html = '<div style="color:#999">无关联关系（孤立知识元）</div>';
  rel.innerHTML = html;
  p.style.display = 'block';
}
function closePanel() { document.getElementById('panel').style.display = 'none'; }
document.getElementById('close').onclick = () => { closePanel(); selected = null; };

// 搜索
const search = document.getElementById('search');
search.addEventListener('input', () => {
  const q = search.value.trim();
  if (!q) { selected = null; hover = null; return; }
  const hit = nodes.find(n => n.label.includes(q) || n.title.includes(q) || (n.name_en || '').toLowerCase().includes(q.toLowerCase()));
  if (hit) {
    selected = hit; hover = null;
    // 居中该节点
    const p = pos[hit.id];
    tx = W / 2 - p.x * scale; ty = (H / 2) - p.y * scale;
    showPanel(hit);
  }
});

// 按钮
document.getElementById('btnLabels').onclick = function() { showLabels = !showLabels; this.classList.toggle('on', showLabels); };
function fitView() {
  let minx=1e9,maxx=-1e9,miny=1e9,maxy=-1e9;
  nodes.forEach(n=>{const p=pos[n.id];minx=Math.min(minx,p.x);maxx=Math.max(maxx,p.x);miny=Math.min(miny,p.y);maxy=Math.max(maxy,p.y);});
  const bw=Math.max(1,maxx-minx), bh=Math.max(1,maxy-miny);
  const s=Math.min((W-120)/bw,(H-120)/bh);
  scale=Math.max(0.2,Math.min(2,s));
  tx=(W-bw*scale)/2-minx*scale;
  ty=(H-bh*scale)/2-miny*scale;
}
document.getElementById('btnReset').onclick = function() { nodes.forEach(n => { pos[n.id] = { x: (Math.random() - .5) * 600, y: (Math.random() - .5) * 600 }; vel[n.id]={x:0,y:0}; }); setTimeout(fitView, 1200); };

// 初始居中，稍后自动适配视口
tx = W / 2; ty = H / 2;
setTimeout(fitView, 1200);
</script>
</body>
</html>`;

const html = HTML_TEMPLATE.replace('/*__DATA__*/', JSON.stringify(data));
writeFileSync(join(OUT, '知识图谱.html'), html, 'utf8');
console.log(JSON.stringify({ kus: data.counts.kus, rels: data.counts.rels, out: join(OUT, '知识图谱.html'), bytes: html.length }, null, 2));
