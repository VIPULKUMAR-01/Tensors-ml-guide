# 🧠 Tensors in Machine Learning — Interactive Study Guide

A fully interactive, self-contained study webpage covering everything about tensors in deep learning — from a single scalar number all the way to 5D brain MRI scans. Built with pure HTML, CSS, and vanilla JavaScript. No frameworks, no build tools, no internet required after download.

---

## 🚀 How to Use

```bash
# Clone the repo
git clone https://github.com/VIPULKUMAR-01/tensors-ml-guide.git

# Open in browser — that's it!
open index.html
```

No npm, no webpack, no server needed. Just open `index.html` in any browser.

---

## 📁 Project Structure

```
tensors-ml-guide/
│
├── index.html          ← Main page (all sections, SVG visuals)
│
├── css/
│   └── style.css       ← All styles, dark theme, animations
│
├── js/
│   ├── data.js         ← All content data (dims, cards, quiz, glossary)
│   ├── components.js   ← UI builders (renders each section)
│   └── main.js         ← Interactions, event handlers, page init
│
└── README.md
```

### Why this structure?
- **`data.js`** — change content without touching UI code
- **`components.js`** — each section built by a dedicated function
- **`main.js`** — clean separation of interactions from rendering

---

## 📚 What's Inside

### Sections

| # | Section | What you'll learn |
|---|---------|-------------------|
| 01 | Foundation | What a tensor is, why they exist, what "shape" means |
| 02 | Dimension Ladder | Interactive 0D→5D explorer with live visuals |
| 03 | Visual Gallery | 7 fully clickable SVG diagrams from the learning sessions |
| 04 | ML Examples | 9 real ML tensors (loss, embedding, weights, images, video, MRI) |
| 05 | Operations | Key tensor ops + live CNN shape calculator |
| 06 | Attention Explorer | Click words to see Q/K/V attention weights animate |
| 07 | Advanced | Shape comparison table for CNN, Transformer, Video, MRI |
| 08 | Full Code | Complete PyTorch training loop with every tensor type |
| 09 | Quiz | 10 questions with instant feedback + score tracking |
| 10 | Glossary | 16 key terms with definitions |

### Interactive Features
- 🖱️ **Clickable SVG diagrams** — all visuals from learning sessions embedded and interactive
- 🎚️ **Live scalar slider** — drag to change loss value in real time
- 📐 **CNN shape calculator** — enter kernel/padding/stride → get output shape instantly  
- 💬 **Attention word selector** — click any word to animate attention weights
- ✅ **10-question quiz** — instant feedback, explanations, score tracking
- 📋 **Copy buttons** — one-click copy for all 8 code blocks
- 📊 **Progress bar** — shows reading progress as you scroll

---

## 🎓 Topics Covered

### Tensor Dimensions
- **0D Scalar** — loss, accuracy, learning rate
- **1D Vector** — word embeddings, bias, predictions
- **2D Matrix** — weight matrices, datasets, attention scores
- **3D Volume** — RGB images [C,H,W], sentence embeddings [seq, dim]
- **4D Batch** — image batches [B,C,H,W], Q/K/V attention
- **5D+** — video [B,T,C,H,W], brain MRI [B,C,D,H,W]

### Key Concepts
- Word embeddings & `vec(king) − vec(man) + vec(woman) ≈ vec(queen)`
- Matrix multiply: `[m,k] @ [k,n] = [m,n]` — the shape rule
- Neural network layers as matrix multiplications
- CNN feature maps: channels grow, spatial shrinks
- Transformer Q/K/V tensors and multi-head attention
- Batching: why the first dimension is always batch size
- Activation functions: elementwise, never change shape
- `loss.backward()` — why loss must be a scalar

### Code Examples (PyTorch)
- Creating tensors, indexing, reshaping
- Matrix multiply and its shape rule
- CNN forward pass shape flow
- Transformer multi-head attention
- Video model (3D CNN)
- Medical imaging (3D U-Net style)
- Complete training loop end-to-end

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| HTML5 | — | Structure and inline SVG diagrams |
| CSS3 | — | Dark theme, animations, responsive layout |
| Vanilla JS (ES6+) | — | All interactions and dynamic rendering |
| Google Fonts | JetBrains Mono, Outfit, Playfair Display | Typography |

No frameworks. No build step. No dependencies beyond Google Fonts (optional — falls back to system fonts if offline).

---

## 📸 Visuals Included

All SVG diagrams are recreated from the original learning sessions:

1. **Dimension Ladder** — Scalar → Vector → Matrix → N-D tensor map
2. **Scalar in ML** — Loss, Accuracy, Learning rate flow diagram
3. **Word Embeddings** — King/Queen/Apple vectors + arithmetic
4. **Matrix Multiply** — `[4,3] @ [3] = [4]` with weight matrix W
5. **RGB Image** — Three channel grids stacked = color image
6. **Batch of Images** — 4D tensor breakdown with dimension labels
7. **Transformer QKV** — Full Q,K,V projection and attention score flow
8. **CNN Shape Flow** — Input → Conv → Pool → Bottleneck → Output

---

## 🎨 Design

- **Dark theme** — easy on the eyes for long study sessions
- **Color coding** — each tensor dimension has its own color throughout
- **Responsive** — works on desktop, tablet, and mobile
- **Accessible** — keyboard navigation for SVG diagrams, ARIA labels
- **Animated** — scroll reveal, hover states, transition effects

---

## 📖 How to Study

Recommended order for a first pass:

1. Read **Section 01** — understand what a tensor is
2. Click through **Section 02** — explore each dimension tab
3. Go through **Section 03** — click every visual, read the explanations
4. Expand cards in **Section 04** — see real ML code examples
5. Try the **CNN calculator** in Section 05
6. Click words in the **Attention Explorer** (Section 06)
7. Study the **comparison table** in Section 07
8. Read the **full training loop** code in Section 08
9. Take the **quiz** in Section 09 — aim for 10/10!
10. Bookmark the **Glossary** for quick reference

---

## 🔄 Updates

To add new content:
- **New ML example card** → add to `ML_CARDS` array in `js/data.js`
- **New quiz question** → add to `QUIZ` array in `js/data.js`
- **New glossary term** → add to `GLOSSARY` array in `js/data.js`
- **New visual** → add SVG in `index.html` + explain block + entry in `initVisClickables()`

---

## 📄 License

MIT — use freely for personal study, teaching, or anything else.

---

*Built as an interactive companion to a deep dive into tensors in machine learning. Every visual, every example, every quiz question comes directly from working through these concepts step by step.*
