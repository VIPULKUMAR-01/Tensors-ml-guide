/* ═══════════════════════════════════════════════════════
   TENSORS IN ML — main.js
   All interactions, event handlers, and page init
   ═══════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────
   INIT — runs on DOMContentLoaded
   ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildIntroCards();
  buildDimTabs();
  buildMLCards();
  buildOpsCode();
  buildCNNCalc();
  buildAttnVis();
  buildAttnCode();
  buildCompareTable();
  buildAdvancedCode();
  buildTrainingCode();
  buildQuiz();
  buildGlossary();
  initScrollObserver();
  initProgress();
  initNavToggle();
  initSVGNodes();
  initVisClickables();
});

/* ────────────────────────────────────────────
   PROGRESS BAR
   ──────────────────────────────────────────── */
function initProgress() {
  const bar = document.getElementById('progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ────────────────────────────────────────────
   SCROLL FADE-IN
   ──────────────────────────────────────────── */
function initScrollObserver() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
}

/* ────────────────────────────────────────────
   NAV MOBILE TOGGLE
   ──────────────────────────────────────────── */
function initNavToggle() {
  const btn = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

/* ────────────────────────────────────────────
   SVG NODE INTERACTIONS (dimension ladder)
   ──────────────────────────────────────────── */
const DIM_TOOLTIPS = [
  '0D Scalar — single number, e.g. loss = 0.342',
  '1D Vector — list of numbers, e.g. word embedding [300]',
  '2D Matrix — rows × cols, e.g. weight matrix [64,128]',
  'N-D Tensor — 3D,4D,5D… e.g. image batch [32,3,224,224]'
];

function initSVGNodes() {
  const nodes = document.querySelectorAll('.svg-node');
  const tooltip = document.getElementById('dimTooltip');

  nodes.forEach((node, i) => {
    node.addEventListener('click', () => {
      const dimIdx = parseInt(node.dataset.dim);
      showDim(dimIdx);
      const explorerEl = document.querySelector('.dim-explorer');
      if (explorerEl) explorerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    node.addEventListener('mouseenter', (e) => {
      if (!tooltip) return;
      tooltip.textContent = DIM_TOOLTIPS[i] || '';
      tooltip.style.display = 'block';
      tooltip.style.left = (e.offsetX + 10) + 'px';
      tooltip.style.top  = (e.offsetY + 10) + 'px';
    });

    node.addEventListener('mousemove', (e) => {
      if (!tooltip) return;
      tooltip.style.left = (e.offsetX + 10) + 'px';
      tooltip.style.top  = (e.offsetY + 10) + 'px';
    });

    node.addEventListener('mouseleave', () => {
      if (tooltip) tooltip.style.display = 'none';
    });

    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        node.click();
      }
    });
  });
}

/* ────────────────────────────────────────────
   CLICKABLE VISUAL CARDS (gallery section)
   ──────────────────────────────────────────── */
function initVisClickables() {
  document.querySelectorAll('.clickable-vis').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.key;
      const expEl = document.getElementById('exp-' + key);
      if (!expEl) return;
      const isOpen = expEl.classList.contains('show');
      // Close all
      document.querySelectorAll('.vis-explain').forEach(e => e.classList.remove('show'));
      document.querySelectorAll('.clickable-vis').forEach(c => c.style.borderColor = '');
      // Open this one
      if (!isOpen) {
        expEl.classList.add('show');
        card.style.borderColor = 'var(--v5)';
      }
    });
  });
}

/* ────────────────────────────────────────────
   DIMENSION TABS
   ──────────────────────────────────────────── */
function showDim(n) {
  document.querySelectorAll('.dim-tab').forEach((t, i) => {
    t.classList.toggle('active', i === n);
    if (i === n) {
      t.style.borderBottomColor = DIMS[n].color;
      t.style.color = '';
    } else {
      t.style.borderBottomColor = '';
    }
  });
  document.querySelectorAll('.dim-panel').forEach((p, i) => {
    p.classList.toggle('active', i === n);
  });
}

/* ────────────────────────────────────────────
   ML CARD TOGGLE
   ──────────────────────────────────────────── */
function toggleCard(el) {
  const wasOpen = el.classList.contains('open');
  document.querySelectorAll('.ml-card').forEach(c => c.classList.remove('open'));
  if (!wasOpen) el.classList.add('open');
}

/* ────────────────────────────────────────────
   CNN SHAPE CALCULATOR
   ──────────────────────────────────────────── */
function calcCNN() {
  const hin  = parseInt(document.getElementById('c-hin').value)  || 0;
  const k    = parseInt(document.getElementById('c-k').value)    || 0;
  const p    = parseInt(document.getElementById('c-p').value)    || 0;
  const s    = parseInt(document.getElementById('c-s').value)    || 1;
  const cin  = parseInt(document.getElementById('c-cin').value)  || 0;
  const cout = parseInt(document.getElementById('c-cout').value) || 0;

  const hout = Math.floor((hin - k + 2 * p) / s + 1);
  const el   = document.getElementById('calcOut');

  if (hout <= 0) {
    el.textContent = '⚠ Invalid — output size ≤ 0. Try increasing padding or reducing kernel size.';
    el.style.color = 'var(--v2)';
    return;
  }

  el.style.color = 'var(--v1)';
  el.textContent =
    `Input:   [B, ${cin}, ${hin}, ${hin}]\n` +
    `Output:  [B, ${cout}, ${hout}, ${hout}]\n\n` +
    `Formula: (${hin} − ${k} + 2×${p}) / ${s} + 1 = ${hout}\n` +
    `Channels: ${cin} → ${cout}`;
}

/* ────────────────────────────────────────────
   ATTENTION INTERACTIVE
   ──────────────────────────────────────────── */
function selectTok(el, idx) {
  document.querySelectorAll('.attn-tok').forEach(t => t.classList.remove('selected'));
  el.classList.add('selected');

  const weights = ATTN_DATA.weights[idx];
  const maxW    = Math.max(...weights);
  const maxH    = 90;

  const barsEl = document.getElementById('attnBars');
  barsEl.innerHTML = ATTN_DATA.tokens.map((tok, i) => {
    const h = Math.round((weights[i] / maxW) * maxH);
    const opacity = 0.25 + weights[i] * 2;
    return `
      <div class="attn-bar-item">
        <div class="attn-bar" style="height:${h}px;opacity:${opacity}"></div>
        <div class="attn-bar-lbl">${tok}</div>
        <div class="attn-bar-pct">${Math.round(weights[i] * 100)}%</div>
      </div>`;
  }).join('');

  const topIdx = weights.indexOf(maxW);
  document.getElementById('attnInfo').textContent =
    `"${ATTN_DATA.tokens[idx]}" attends most to "${ATTN_DATA.tokens[topIdx]}" (${Math.round(maxW * 100)}%). ` +
    `This is one row of the [32, 8, 10, 10] attention scores tensor.`;
}

/* ────────────────────────────────────────────
   COPY CODE
   ──────────────────────────────────────────── */
function copyCode(btn) {
  const pre = btn.closest('.cb').querySelector('pre');
  if (!pre) return;
  navigator.clipboard.writeText(pre.innerText).then(() => {
    btn.textContent = 'copied!';
    setTimeout(() => { btn.textContent = 'copy'; }, 2000);
  }).catch(() => {
    // Fallback for older browsers
    const range = document.createRange();
    range.selectNode(pre);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    document.execCommand('copy');
    window.getSelection().removeAllRanges();
    btn.textContent = 'copied!';
    setTimeout(() => { btn.textContent = 'copy'; }, 2000);
  });
}
