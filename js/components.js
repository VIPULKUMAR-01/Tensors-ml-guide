/* ═══════════════════════════════════════════════════════
   TENSORS IN ML — components.js
   Builds every dynamic UI component
   ═══════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────
   CODE BLOCK BUILDER
   ──────────────────────────────────────────── */
function codeBlock(filename, code) {
  return `
  <div class="cb">
    <div class="cb-head">
      <div class="cb-dots">
        <div class="cb-dot" style="background:#ff6057"></div>
        <div class="cb-dot" style="background:#ffbd2e"></div>
        <div class="cb-dot" style="background:#28ca41"></div>
      </div>
      <span>${filename}</span>
      <button class="cb-copy" onclick="copyCode(this)">copy</button>
    </div>
    <pre>${code}</pre>
  </div>`;
}

/* ────────────────────────────────────────────
   INTRO CARDS
   ──────────────────────────────────────────── */
function buildIntroCards() {
  const cards = [
    {
      icon: '🔢', title: 'The Simple Answer', color: 'var(--v0)',
      desc: 'A tensor is just a multi-dimensional array of numbers — like a spreadsheet, but with any number of dimensions.',
      detail: 'In PyTorch or NumPy, everything is a tensor: your data, your model weights, your predictions, your loss. The whole of deep learning runs on tensor operations.\n\nA scalar (single number) is a 0D tensor. A list of numbers is a 1D tensor. A table is a 2D tensor. Stack tables → 3D. Stack stacks → 4D. And so on.'
    },
    {
      icon: '⚡', title: 'Why Tensors?', color: 'var(--v1)',
      desc: 'Tensors run 1000× faster on GPU than regular arrays, and track gradients automatically for backpropagation.',
      detail: '<strong>GPU parallelism:</strong> A GPU has thousands of cores. Tensor operations run all elements in parallel — adding two [1000×1000] matrices takes the same GPU time as adding two numbers.\n\n<strong>Autograd:</strong> Every tensor operation is recorded. When you call <code>loss.backward()</code>, PyTorch traces every operation and computes gradients automatically.'
    },
    {
      icon: '🧩', title: 'The Key Concept: Shape', color: 'var(--v5)',
      desc: 'The shape of a tensor tells you everything — how many dimensions, and how many elements per dimension.',
      detail: '<code>[32, 3, 64, 64]</code> means: 32 images, each with 3 colour channels (RGB), each channel being 64×64 pixels.\n\nWhen your code crashes in ML, it\'s almost always a shape mismatch. Learning to read shapes is the most practical debugging skill in deep learning.'
    }
  ];

  return cards.map(c => `
    <div class="ml-card" style="--c:${c.color}" onclick="toggleCard(this)">
      <div class="ml-card-top"><div class="ml-icon">${c.icon}</div><div class="ml-card-title">${c.title}</div></div>
      <div class="ml-desc">${c.desc}</div>
      <div class="ml-detail">${c.detail.replace(/\n/g, '<br>')}</div>
    </div>`).join('');
}

/* ────────────────────────────────────────────
   DIMENSION TABS
   ──────────────────────────────────────────── */
function buildDimTabs() {
  const tabs = document.getElementById('dimTabs');
  const panels = document.getElementById('dimPanels');
  if (!tabs || !panels) return;

  tabs.innerHTML = DIMS.map((d, i) => `
    <button class="dim-tab${i === 0 ? ' active' : ''}" 
            onclick="showDim(${i})" id="tab-${i}"
            style="${i === 0 ? `border-bottom-color:${d.color}` : ''}">
      <span class="tab-nd" style="color:${d.color}">${d.nd}</span>
      <span class="tab-name">${d.name}</span>
    </button>`).join('');

  panels.innerHTML = DIMS.map((d, i) => `
    <div class="dim-panel${i === 0 ? ' active' : ''}" id="panel-${i}">
      <div class="dim-info">
        <div class="dim-badge-large">
          <span class="dim-badge-nd" style="color:${d.color}">${d.nd}</span>
          <span class="dim-badge-name">${d.name} — ${d.nd.toLowerCase()} dimensions</span>
        </div>
        <div class="dim-heading">${d.heading}</div>
        <div class="dim-body">${d.body}</div>
        <div class="shape-pill">${d.shape}</div>
        <ul class="use-list">
          ${d.uses.map(u => `<li style="--c:${d.color}"><code style="font-family:var(--mono);font-size:.8rem;color:var(--muted)">${u}</code></li>`).join('')}
        </ul>
        <div style="margin-top:1rem;background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:10px 14px;font-size:.82rem;color:var(--muted);">
          ${d.extra}
        </div>
      </div>
      <div class="dim-visual" id="dimvis-${i}"></div>
    </div>`).join('');

  DIMS.forEach((d, i) => buildDimVisual(d, i));
}

function buildDimVisual(d, i) {
  const el = document.getElementById(`dimvis-${i}`);
  if (!el) return;

  const vis = {
    scalar: `
      <div style="display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div class="sv-circle-anim" id="scalar-display">0.342</div>
        <div style="font-size:.75rem;color:var(--muted);font-family:var(--mono);">loss scalar</div>
        <div style="font-size:.75rem;color:var(--muted);margin-top:4px;text-align:center;">Drag to change loss value:</div>
        <input type="range" min="1" max="99" value="34" style="width:140px;accent-color:var(--v0);"
          oninput="document.getElementById('scalar-display').textContent='0.'+this.value">
      </div>`,
    vector: `
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px;">
        <div style="font-size:.75rem;color:var(--muted);font-family:var(--mono);margin-bottom:4px">cat embedding — shape [6]</div>
        <div style="display:flex;gap:5px">
          ${['0.82','−0.3','0.51','0.07','−0.6','0.19'].map(v => `<div class="vv-cell">${v}</div>`).join('')}
        </div>
        <div style="font-size:.75rem;color:var(--muted);text-align:center;margin-top:4px">Each number = one aspect of meaning.<br>Hover cells to inspect.</div>
      </div>`,
    matrix: `
      <div style="display:flex;flex-direction:column;gap:3px;align-items:center">
        <div style="font-size:.75rem;color:var(--muted);font-family:var(--mono);margin-bottom:6px">weight W — shape [4,3]</div>
        ${[['0.2','0.8','−0.5'],['0.6','−0.3','0.1'],['−0.1','0.5','0.9'],['0.7','0.2','−0.4']].map(row =>
          `<div style="display:flex;gap:3px">${row.map(v => `<div class="mv-cell">${v}</div>`).join('')}</div>`
        ).join('')}
        <div style="font-size:.75rem;color:var(--muted);margin-top:6px;text-align:center">4 neurons × 3 inputs<br>Hover cells to inspect.</div>
      </div>`,
    '3d': `
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px">
        <div style="display:flex;gap:8px;align-items:flex-end">
          <div style="display:flex;flex-direction:column;align-items:center;gap:3px">
            <div style="width:60px;height:60px;border-radius:6px;background:rgba(247,108,108,.15);border:1px solid rgba(247,108,108,.4);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:.8rem;color:var(--v2)">R</div>
            <div style="font-size:10px;color:var(--muted)">red</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:3px">
            <div style="width:60px;height:60px;border-radius:6px;background:rgba(62,207,178,.15);border:1px solid rgba(62,207,178,.4);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:.8rem;color:var(--v1)">G</div>
            <div style="font-size:10px;color:var(--muted)">green</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:3px">
            <div style="width:60px;height:60px;border-radius:6px;background:rgba(108,180,247,.15);border:1px solid rgba(108,180,247,.4);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:.8rem;color:var(--v4)">B</div>
            <div style="font-size:10px;color:var(--muted)">blue</div>
          </div>
        </div>
        <div style="position:relative;width:120px;height:100px;cursor:pointer" title="Hover to separate layers">
          <div class="tdv-layer" style="bottom:0;left:20px;background:rgba(247,185,108,.04)"></div>
          <div class="tdv-layer" style="bottom:12px;left:10px;background:rgba(247,185,108,.07)"></div>
          <div class="tdv-layer" style="bottom:24px;left:0;background:rgba(247,185,108,.12);border-color:rgba(247,185,108,.5)"></div>
        </div>
        <div style="font-family:var(--mono);font-size:.78rem;color:var(--v3);">shape [3, H, W]</div>
      </div>`,
    '4d': `
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
        <div style="font-size:.75rem;color:var(--muted);font-family:var(--mono)">batch of 4 images</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
          ${['img[0]','img[1]','img[2]','img[3]'].map(t => 
            `<div style="width:64px;height:48px;border-radius:5px;border:1px solid rgba(108,180,247,.2);background:rgba(108,180,247,.05);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:9px;color:var(--v4);transition:all .2s;cursor:pointer" onmouseover="this.style.background='rgba(108,180,247,.15)'" onmouseout="this.style.background='rgba(108,180,247,.05)'">${t}</div>`).join('')}
        </div>
        <div style="font-family:var(--mono);font-size:.78rem;color:var(--v4)">[4, 3, 64, 64]</div>
      </div>`,
    '5d': `
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
        <div style="font-size:.75rem;color:var(--muted);font-family:var(--mono)">video tensor [B,T,C,H,W]</div>
        ${[0,1,2,3].map(t => `
          <div style="display:flex;gap:3px">
            ${[0,1,2,3,4].map(s => `<div style="width:26px;height:18px;border-radius:2px;border:1px solid rgba(193,124,247,.2);background:rgba(193,124,247,.05);transition:all .2s;cursor:pointer" onmouseover="this.style.background='rgba(193,124,247,.2)'" onmouseout="this.style.background='rgba(193,124,247,.05)'"></div>`).join('')}
          </div>`).join('')}
        <div style="font-family:var(--mono);font-size:.75rem;color:var(--v5)">[1,4,3,5,5] simplified</div>
        <div style="font-size:.75rem;color:var(--muted)">Hover squares above ↑</div>
      </div>`
  };

  el.innerHTML = vis[d.visType] || '';
}

/* ────────────────────────────────────────────
   ML CARDS
   ──────────────────────────────────────────── */
function buildMLCards() {
  const el = document.getElementById('ml-cards');
  if (!el) return;
  el.innerHTML = ML_CARDS.map(c => `
    <div class="ml-card" style="--c:${c.color}" onclick="toggleCard(this)">
      <div class="ml-card-top"><div class="ml-icon">${c.icon}</div><div class="ml-card-title">${c.title}</div></div>
      <div class="ml-shape">${c.shape}</div>
      <div class="ml-desc">${c.desc}</div>
      <div class="ml-detail">${c.detail.replace(/\n/g,'<br>')}</div>
    </div>`).join('');
}

/* ────────────────────────────────────────────
   OPS CODE SECTION
   ──────────────────────────────────────────── */
function buildOpsCode() {
  const el = document.getElementById('ops-code');
  if (!el) return;
  el.innerHTML = codeBlock('tensor_ops.py', `<span class="k">import</span> torch

<span class="c"># ── Creating tensors ───────────────────────────────────────</span>
a = torch.<span class="fn">tensor</span>([<span class="n">1.0</span>, <span class="n">2.0</span>, <span class="n">3.0</span>])          <span class="c"># from list → shape [3]</span>
b = torch.<span class="fn">zeros</span>(<span class="n">3</span>, <span class="n">4</span>)                         <span class="c"># zeros    → shape [3,4]</span>
c = torch.<span class="fn">randn</span>(<span class="n">2</span>, <span class="n">3</span>, <span class="n">4</span>)                      <span class="c"># random   → shape [2,3,4]</span>

<span class="c"># ── Shape inspection ──────────────────────────────────────</span>
<span class="fn">print</span>(a.<span class="sh">shape</span>)           <span class="c"># torch.Size([3])</span>
<span class="fn">print</span>(c.<span class="sh">ndim</span>)            <span class="c"># 3</span>
<span class="fn">print</span>(c.<span class="sh">numel</span>())         <span class="c"># 24  (total elements: 2×3×4)</span>

<span class="c"># ── Indexing ──────────────────────────────────────────────</span>
M = torch.<span class="fn">randn</span>(<span class="n">4</span>, <span class="n">3</span>)
M[<span class="n">0</span>]           <span class="c"># row 0    → shape [3]</span>
M[:, <span class="n">1</span>]        <span class="c"># col 1    → shape [4]</span>
M[<span class="n">2</span>, <span class="n">1</span>]        <span class="c"># element  → shape [] (scalar!)</span>

<span class="c"># ── Reshaping ─────────────────────────────────────────────</span>
x = torch.<span class="fn">randn</span>(<span class="n">12</span>)
x.<span class="fn">reshape</span>(<span class="n">3</span>, <span class="n">4</span>)     <span class="c"># → shape [3,4]</span>
x.<span class="fn">reshape</span>(<span class="n">2</span>, <span class="n">-1</span>)    <span class="c"># → shape [2,6]  (-1 = infer)</span>
x.<span class="fn">view</span>(<span class="n">4</span>, <span class="n">3</span>)        <span class="c"># → shape [4,3]  (same as reshape for contiguous)</span>

<span class="c"># ── Math operations ───────────────────────────────────────</span>
a = torch.<span class="fn">randn</span>(<span class="n">3</span>, <span class="n">4</span>)
b = torch.<span class="fn">randn</span>(<span class="n">3</span>, <span class="n">4</span>)
a + b            <span class="c"># element-wise add  → [3,4]</span>
a * b            <span class="c"># element-wise mul  → [3,4]</span>
a.<span class="fn">mean</span>()         <span class="c"># mean of all       → scalar []</span>
a.<span class="fn">sum</span>(dim=<span class="n">0</span>)     <span class="c"># sum along rows    → [4]</span>
a.<span class="fn">T</span>              <span class="c"># transpose         → [4,3]</span>

<span class="c"># ── Matrix multiply — THE core op ────────────────────────</span>
W = torch.<span class="fn">randn</span>(<span class="n">4</span>, <span class="n">3</span>)   <span class="c"># weight matrix</span>
x = torch.<span class="fn">randn</span>(<span class="n">3</span>)      <span class="c"># input vector</span>
y = W <span class="op">@</span> x               <span class="c"># matmul: [4,3] @ [3] = [4]</span>
<span class="c"># inner dims MUST match → they disappear → result = outer dims</span>`);
}

/* ────────────────────────────────────────────
   CNN CALCULATOR
   ──────────────────────────────────────────── */
function buildCNNCalc() {
  const grid = document.getElementById('cnnCalcGrid');
  if (!grid) return;
  const fields = [
    { id: 'c-hin', label: 'H_in (input size)', val: 224 },
    { id: 'c-k',   label: 'kernel_size',       val: 3   },
    { id: 'c-p',   label: 'padding',           val: 1   },
    { id: 'c-s',   label: 'stride',            val: 1   },
    { id: 'c-cin', label: 'in_channels',       val: 3   },
    { id: 'c-cout',label: 'out_channels',      val: 64  }
  ];
  grid.innerHTML = fields.map(f => `
    <div class="calc-field">
      <label>${f.label}</label>
      <input type="number" id="${f.id}" value="${f.val}" min="1">
    </div>`).join('');
}

/* ────────────────────────────────────────────
   ATTENTION INTERACTIVE
   ──────────────────────────────────────────── */
function buildAttnVis() {
  const tokEl = document.getElementById('attnTokens');
  if (!tokEl) return;
  tokEl.innerHTML = ATTN_DATA.tokens.map((t, i) =>
    `<div class="attn-tok" onclick="selectTok(this, ${i})">${t}</div>`).join('');
}

function buildAttnCode() {
  const el = document.getElementById('attn-code');
  if (!el) return;
  el.innerHTML = codeBlock('attention_qkv.py', `<span class="k">import</span> torch, math
<span class="k">import</span> torch.nn.functional <span class="k">as</span> F

B, seq, d_model, heads = <span class="n">32</span>, <span class="n">10</span>, <span class="n">512</span>, <span class="n">8</span>
dim_head = d_model <span class="op">//</span> heads   <span class="c"># 64</span>

X = torch.<span class="fn">randn</span>(B, seq, d_model)    <span class="c"># [32, 10, 512]</span>

<span class="c"># Project → Q, K, V (each gets its own weight matrix)</span>
W_Q = torch.<span class="fn">randn</span>(d_model, d_model)
Q = (X <span class="op">@</span> W_Q).<span class="fn">view</span>(B, seq, heads, dim_head).<span class="fn">transpose</span>(<span class="n">1</span>,<span class="n">2</span>)
K = (X <span class="op">@</span> W_Q).<span class="fn">view</span>(B, seq, heads, dim_head).<span class="fn">transpose</span>(<span class="n">1</span>,<span class="n">2</span>)
V = (X <span class="op">@</span> W_Q).<span class="fn">view</span>(B, seq, heads, dim_head).<span class="fn">transpose</span>(<span class="n">1</span>,<span class="n">2</span>)
<span class="c"># Q, K, V all → [32, 8, 10, 64]</span>
<span class="c">#                B  heads seq dim_per_head</span>

<span class="c"># Attention scores: how much does each word attend to each other?</span>
scores = Q <span class="op">@</span> K.<span class="fn">transpose</span>(<span class="n">-2</span>, <span class="n">-1</span>) <span class="op">/</span> math.<span class="fn">sqrt</span>(dim_head)
weights = F.<span class="fn">softmax</span>(scores, dim=<span class="n">-1</span>)   <span class="c"># [32, 8, 10, 10]</span>
<span class="c">#                                         B  heads seq seq</span>

output = weights <span class="op">@</span> V   <span class="c"># [32, 8, 10, 64] → merge → [32, 10, 512]</span>`);
}

/* ────────────────────────────────────────────
   COMPARE TABLE
   ──────────────────────────────────────────── */
function buildCompareTable() {
  const el = document.getElementById('compareTable');
  if (!el) return;
  el.innerHTML = `
    <table>
      <thead><tr><th>Tensor / Context</th><th>Shape</th><th>Dim</th><th>What each dim means</th></tr></thead>
      <tbody>
        ${COMPARE_ROWS.map(r => `<tr>${r.map((c,i) => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </tbody>
    </table>`;
}

/* ────────────────────────────────────────────
   ADVANCED CODE
   ──────────────────────────────────────────── */
function buildAdvancedCode() {
  const el = document.getElementById('advanced-code');
  if (!el) return;
  el.innerHTML = codeBlock('shape_flows.py — MLP, CNN, Transformer, Video, MRI', `<span class="k">import</span> torch
<span class="k">import</span> torch.nn <span class="k">as</span> nn

<span class="c"># ── MLP (Fully Connected) ──────────────────────────────────</span>
x = torch.<span class="fn">randn</span>(<span class="n">32</span>, <span class="n">784</span>)       <span class="c"># [32, 784] input</span>
x = nn.<span class="fn">Linear</span>(<span class="n">784</span>, <span class="n">256</span>)(x)    <span class="c"># [32, 256]</span>
x = torch.<span class="fn">relu</span>(x)               <span class="c"># [32, 256] ← SAME shape, relu is elementwise</span>
x = nn.<span class="fn">Linear</span>(<span class="n">256</span>, <span class="n">10</span>)(x)     <span class="c"># [32, 10] output</span>

<span class="c"># ── CNN ────────────────────────────────────────────────────</span>
x = torch.<span class="fn">randn</span>(<span class="n">32</span>, <span class="n">3</span>, <span class="n">224</span>, <span class="n">224</span>)              <span class="c"># [32,3,224,224]</span>
x = nn.<span class="fn">Conv2d</span>(<span class="n">3</span>,  <span class="n">64</span>, <span class="n">3</span>, padding=<span class="n">1</span>)(x)       <span class="c"># [32,64,224,224]</span>
x = nn.<span class="fn">MaxPool2d</span>(<span class="n">2</span>)(x)                        <span class="c"># [32,64,112,112]</span>
x = nn.<span class="fn">Conv2d</span>(<span class="n">64</span>, <span class="n">128</span>, <span class="n">3</span>, padding=<span class="n">1</span>)(x)      <span class="c"># [32,128,112,112]</span>
x = nn.<span class="fn">MaxPool2d</span>(<span class="n">2</span>)(x)                        <span class="c"># [32,128,56,56]</span>
x = x.<span class="fn">flatten</span>(start_dim=<span class="n">1</span>)                    <span class="c"># [32,802816]</span>
x = nn.<span class="fn">Linear</span>(<span class="n">802816</span>, <span class="n">10</span>)(x)                <span class="c"># [32,10] output</span>

<span class="c"># ── Transformer ────────────────────────────────────────────</span>
x = torch.<span class="fn">randn</span>(<span class="n">32</span>, <span class="n">10</span>, <span class="n">512</span>)     <span class="c"># [32,10,512]</span>
attn = nn.<span class="fn">MultiheadAttention</span>(<span class="n">512</span>, <span class="n">8</span>, batch_first=<span class="k">True</span>)
x, _ = attn(x, x, x)              <span class="c"># [32,10,512] ← SHAPE PRESERVED!</span>
x = nn.<span class="fn">Linear</span>(<span class="n">512</span>, <span class="n">10</span>)(x[:,<span class="n">0</span>])  <span class="c"># [32,10] ← take [CLS] token</span>

<span class="c"># ── Video (3D CNN) ─────────────────────────────────────────</span>
x = torch.<span class="fn">randn</span>(<span class="n">4</span>, <span class="n">3</span>, <span class="n">16</span>, <span class="n">112</span>, <span class="n">112</span>)             <span class="c"># [B,C,T,H,W]</span>
x = nn.<span class="fn">Conv3d</span>(<span class="n">3</span>, <span class="n">64</span>, kernel_size=(<span class="n">3</span>,<span class="n">3</span>,<span class="n">3</span>), padding=<span class="n">1</span>)(x)
<span class="c"># → [4, 64, 16, 112, 112]</span>

<span class="c"># ── MRI 3D Medical Imaging ─────────────────────────────────</span>
mri = torch.<span class="fn">randn</span>(<span class="n">2</span>, <span class="n">4</span>, <span class="n">128</span>, <span class="n">128</span>, <span class="n">128</span>)           <span class="c"># [B,C,D,H,W]</span>
conv3d = nn.<span class="fn">Conv3d</span>(<span class="n">4</span>, <span class="n">32</span>, kernel_size=<span class="n">3</span>, padding=<span class="n">1</span>)
x = conv3d(mri)    <span class="c"># → [2, 32, 128, 128, 128]</span>
<span class="c"># Memory: 2×4×128³ ≈ 2GB — that's why batch_size=2 not 32!</span>`);
}

/* ────────────────────────────────────────────
   TRAINING CODE
   ──────────────────────────────────────────── */
function buildTrainingCode() {
  const el = document.getElementById('training-code');
  if (!el) return;
  el.innerHTML = codeBlock('full_training_loop.py', `<span class="k">import</span> torch
<span class="k">import</span> torch.nn <span class="k">as</span> nn

<span class="c"># ── 1. Data — 4D tensor: batch of images ──────────────────</span>
X = torch.<span class="fn">randn</span>(<span class="n">32</span>, <span class="n">3</span>, <span class="n">64</span>, <span class="n">64</span>)    <span class="c"># shape [32, 3, 64, 64]</span>
y = torch.<span class="fn">randint</span>(<span class="n">0</span>, <span class="n">10</span>, (<span class="n">32</span>,))    <span class="c"># labels, shape [32]</span>

<span class="c"># ── 2. Model — weight matrices inside ────────────────────</span>
model = nn.<span class="fn">Sequential</span>(
    nn.<span class="fn">Conv2d</span>(<span class="n">3</span>, <span class="n">32</span>, <span class="n">3</span>, padding=<span class="n">1</span>),    <span class="c"># weight: [32,3,3,3]</span>
    nn.<span class="fn">ReLU</span>(),
    nn.<span class="fn">AdaptiveAvgPool2d</span>(<span class="n">4</span>),            <span class="c"># → [32, 32, 4, 4]</span>
    nn.<span class="fn">Flatten</span>(),                         <span class="c"># → [32, 512]</span>
    nn.<span class="fn">Linear</span>(<span class="n">512</span>, <span class="n">10</span>)                   <span class="c"># weight: [10,512]</span>
)

optimizer = torch.optim.<span class="fn">Adam</span>(model.<span class="fn">parameters</span>(), lr=<span class="n">0.001</span>)
loss_fn   = nn.<span class="fn">CrossEntropyLoss</span>()

<span class="c"># ── 3. Training step ─────────────────────────────────────</span>
optimizer.<span class="fn">zero_grad</span>()

logits = <span class="fn">model</span>(X)            <span class="c"># forward pass → shape [32, 10]</span>
loss   = <span class="fn">loss_fn</span>(logits, y)   <span class="c"># loss → shape []  ← SCALAR!</span>

loss.<span class="fn">backward</span>()               <span class="c"># gradients flow back through ALL tensors</span>
optimizer.<span class="fn">step</span>()               <span class="c"># weight matrices update — model learns</span>

<span class="c"># ── 4. Metrics — more scalars ────────────────────────────</span>
preds    = logits.<span class="fn">argmax</span>(dim=<span class="n">1</span>)           <span class="c"># shape [32]</span>
accuracy = (preds == y).<span class="fn">float</span>().<span class="fn">mean</span>()   <span class="c"># shape [] ← scalar!</span>

<span class="fn">print</span>(<span class="s">f"loss: {loss.item():.4f}  acc: {accuracy.item():.2%}"</span>)

<span class="c"># Tensor journey every step:</span>
<span class="c"># [32,3,64,64] → conv → pool → flatten → linear → [32,10] → loss [] → .backward() → updated weights</span>`);
}

/* ────────────────────────────────────────────
   QUIZ
   ──────────────────────────────────────────── */
let quizAnswers = {};

function buildQuiz() {
  const el = document.getElementById('quiz-container');
  if (!el) return;
  el.innerHTML = QUIZ.map((q, i) => `
    <div class="quiz-box" id="qbox-${i}">
      <div class="quiz-q">Q${i+1}. ${q.q}</div>
      <div class="quiz-opts">
        ${q.opts.map((o, j) => `<div class="quiz-opt" onclick="checkAns(${i},${j},this)">${o}</div>`).join('')}
      </div>
      <div class="quiz-feedback" id="qfb-${i}"></div>
    </div>`).join('');
}

function checkAns(qi, optIdx, el) {
  if (quizAnswers[qi] !== undefined) return;
  quizAnswers[qi] = optIdx;
  const q = QUIZ[qi];
  const box = document.getElementById('qbox-' + qi);
  const opts = box.querySelectorAll('.quiz-opt');
  const fb = document.getElementById('qfb-' + qi);
  opts[q.ans].classList.add('correct');
  if (optIdx !== q.ans) el.classList.add('wrong');
  fb.textContent = (optIdx === q.ans ? '✓ Correct! ' : '✗ Wrong. ') + q.exp;
  fb.className = 'quiz-feedback show ' + (optIdx === q.ans ? 'ok' : 'no');
  updateQuizScore();
}

function updateQuizScore() {
  const total = Object.keys(quizAnswers).length;
  const correct = Object.entries(quizAnswers).filter(([i, a]) => a === QUIZ[i].ans).length;
  const el = document.getElementById('quiz-score');
  if (el) el.textContent = `Score: ${correct} / ${total}`;
}

function resetQuiz() {
  quizAnswers = {};
  buildQuiz();
  const el = document.getElementById('quiz-score');
  if (el) el.textContent = '';
}

/* ────────────────────────────────────────────
   GLOSSARY
   ──────────────────────────────────────────── */
function buildGlossary() {
  const el = document.getElementById('glossaryGrid');
  if (!el) return;
  el.innerHTML = GLOSSARY.map(g => `
    <div class="g-card">
      <div class="g-term">${g.term} <span class="g-badge">${g.badge}</span></div>
      <div class="g-def">${g.def}</div>
    </div>`).join('');
}
