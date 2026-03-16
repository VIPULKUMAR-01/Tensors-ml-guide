/* ═══════════════════════════════════════════════════════
   TENSORS IN ML — data.js
   All static content: dimensions, ML cards, quiz, glossary
   ═══════════════════════════════════════════════════════ */

const DIMS = [
  {
    nd: '0D', name: 'Scalar', color: 'var(--v0)',
    heading: 'Just one number.',
    body: 'A scalar has no dimensions — it\'s a single value. In ML, it\'s the simplest tensor, but arguably the most important: the <strong>loss</strong> is always a scalar, and everything in training flows from it.',
    shape: 'shape: []  |  ndim: 0',
    uses: ['Loss value — loss = 0.342', 'Accuracy — acc = 0.94', 'Learning rate — lr = 0.001', 'A single pixel brightness'],
    extra: 'The most important scalar in ML. <code>loss.backward()</code> only works because loss is a single number — backprop needs one value to differentiate.',
    visType: 'scalar'
  },
  {
    nd: '1D', name: 'Vector', color: 'var(--v1)',
    heading: 'A list of numbers.',
    body: 'A vector is a 1D tensor — numbers in a row. In ML, vectors represent <strong>embeddings</strong>: converting a word, a user, or a product into a list of numbers that captures meaning. Similar things have similar vectors.',
    shape: 'shape: [n]  |  ndim: 1',
    uses: ['Word embedding — shape [300]', 'Model prediction — shape [10] (10 classes)', 'Bias terms — shape [128]', 'Audio frame frequencies — shape [1024]'],
    extra: 'The famous result: <code>vec(king) − vec(man) + vec(woman) ≈ vec(queen)</code>. Vector arithmetic captures meaning relationships.',
    visType: 'vector'
  },
  {
    nd: '2D', name: 'Matrix', color: 'var(--v5)',
    heading: 'A grid of numbers.',
    body: 'A matrix is a 2D tensor — rows × columns. The most important 2D tensor in deep learning is the <strong>weight matrix</strong> inside every neural network layer. When you train a model, these weights are what actually change.',
    shape: 'shape: [rows, cols]  |  ndim: 2',
    uses: ['Weight matrix — [64, 128] (64 out, 128 in)', 'Dataset table — [1000, 8] (samples × features)', 'Grayscale image — [28, 28]', 'Attention scores — [seq, seq]'],
    extra: 'Core rule: <code>[m,k] @ [k,n] = [m,n]</code>. Inner dims match and disappear. This is every neural network layer.',
    visType: 'matrix'
  },
  {
    nd: '3D', name: 'Volume', color: 'var(--v3)',
    heading: 'A stack of matrices.',
    body: 'A 3D tensor is depth × rows × columns. The classic example is an <strong>RGB image</strong>: three 2D grids (Red, Green, Blue channels) stacked together. Also used for sequences of word vectors in NLP.',
    shape: 'shape: [d, h, w]  |  ndim: 3',
    uses: ['Color image — [3, 64, 64] (C, H, W)', 'Sentence embeddings — [10, 300] (seq, dim)', 'CNN feature map — [64, 56, 56]', 'Audio spectrogram — [seq, freq, time]'],
    extra: 'Each channel of a color image is a separate 2D grid. Stack R + G + B → shape [3, H, W]. PyTorch uses [C,H,W], not [H,W,C]!',
    visType: '3d'
  },
  {
    nd: '4D', name: 'Batch', color: 'var(--v4)',
    heading: 'A batch of volumes.',
    body: 'Add a batch dimension at the front of any 3D tensor and you get 4D. This is what actually goes into training — you process many samples simultaneously for GPU efficiency. Standard shape: <strong>[B, C, H, W]</strong>.',
    shape: 'shape: [B, C, H, W]  |  ndim: 4',
    uses: ['Image batch — [32, 3, 224, 224]', 'CNN feature maps — [32, 64, 56, 56]', 'Q, K, V attention — [B, heads, seq, dim]', 'Video frames — [B, T, C, H×W]'],
    extra: 'Universal batching rule: whatever shape one sample has, add [B] at position 0. <code>batch[0]</code> gives one sample, <code>batch[0,0,0,0]</code> gives a scalar.',
    visType: '4d'
  },
  {
    nd: '5D+', name: 'N-dim', color: 'var(--v5)',
    heading: 'As many dims as needed.',
    body: 'Beyond 4D, each new dimension answers one more question about the data. Video adds time. Medical imaging adds physical depth. Transformers split across attention heads. The pattern never changes.',
    shape: 'shape: [B, T, C, H, W]  |  ndim: 5',
    uses: ['Video batch — [B, T, C, H, W]', 'Brain MRI — [B, C, D, H, W]', 'Transformer QKV — [B, heads, seq, dim]', '3D medical scan — [2, 4, 128, 128, 128]'],
    extra: 'Memory cost example: [8,16,3,224,224] = 154M floats ≈ 600MB GPU. This is why video models use batch size 4–8, not 32.',
    visType: '5d'
  }
];

const ML_CARDS = [
  {
    icon: '📉', title: 'Loss Value', shape: 'shape: []', color: 'var(--v2)',
    desc: 'A scalar. The single number backpropagation starts from.',
    detail: 'After the model makes a prediction, the loss function collapses everything into ONE number — how wrong the model was. It must be a scalar because backprop needs a single value to differentiate.\n\n<code>loss = mse_loss(pred, target)</code>\n<code>loss.backward()  # gradients flow back</code>'
  },
  {
    icon: '💬', title: 'Word Embedding', shape: 'shape: [300]', color: 'var(--v1)',
    desc: 'A vector. Each word mapped to 300 numbers capturing meaning.',
    detail: 'The magic: <code>vec(king) − vec(man) + vec(woman) ≈ vec(queen)</code>\n\nWords with similar meanings end up with similar vectors. The model never sees the word "king" — it only sees its embedding vector.\n\n<code>embedding = nn.Embedding(10000, 300)</code>\n<code>king_vec = embedding(torch.tensor(42))  # [300]</code>'
  },
  {
    icon: '🧠', title: 'Weight Matrix', shape: 'shape: [64, 128]', color: 'var(--v5)',
    desc: 'A matrix. The learnable parameters inside a neural network layer.',
    detail: '<code>output = W @ input + bias</code>\n<code>[64,128] @ [128] = [64]  ← shape rule</code>\n\nEach row of W = one neuron\'s weights. Each column = one input feature\'s influence. These values change every training step via gradient descent — <strong>THIS is what "learning" means.</strong>'
  },
  {
    icon: '🖼️', title: 'Color Image', shape: 'shape: [3, 224, 224]', color: 'var(--v3)',
    desc: 'A 3D tensor. Three grids (R, G, B), each 224×224 pixels.',
    detail: 'Each pixel has 3 values — red, green, blue (0–255).\n\n<code>img = torch.zeros(3, 224, 224)</code>\n<code>img[0]  # red channel, shape [224,224]</code>\n<code>img[0,100,100]  # one pixel\'s red value — scalar</code>\n\nNote: PyTorch uses [C,H,W] but many libraries use [H,W,C] — always check!'
  },
  {
    icon: '📦', title: 'Training Batch', shape: 'shape: [32, 3, 224, 224]', color: 'var(--v4)',
    desc: 'A 4D tensor. 32 images processed simultaneously on the GPU.',
    detail: '<code>batch = torch.zeros(32, 3, 224, 224)</code>\n<code>batch[0]  # first image, shape [3,224,224]</code>\n<code>batch[0,0]  # red channel, shape [224,224]</code>\n<code>batch[0,0,0,0]  # top-left red pixel — scalar!</code>\n\nEvery dimension peels off one level until you reach a scalar.'
  },
  {
    icon: '📊', title: 'Dataset Table', shape: 'shape: [1000, 8]', color: 'var(--v0)',
    desc: 'A matrix. 1000 samples, 8 features each.',
    detail: 'A classic tabular ML dataset (like house prices):\n— Rows = samples (individual houses)\n— Columns = features (size, location, bedrooms…)\n\n<code>data = torch.randn(1000, 8)</code>\n<code>data[0]   # one house, shape [8]</code>\n<code>data[:,2]  # feature 2 for all houses, shape [1000]</code>'
  },
  {
    icon: '🎯', title: 'Model Predictions', shape: 'shape: [32, 10]', color: 'var(--v2)',
    desc: 'A matrix. 32 samples × 10 class scores each.',
    detail: '<code>logits = model(batch)  # shape [32, 10]</code>\n<code>probs = softmax(logits, dim=1)  # [32,10]</code>\n<code>preds = probs.argmax(dim=1)  # shape [32]</code>\n\nThe 10 = 10 classes (e.g. CIFAR-10: plane, car, bird, cat, deer, dog, frog, horse, ship, truck).'
  },
  {
    icon: '🎬', title: 'Video Clip', shape: 'shape: [8, 16, 3, 224, 224]', color: 'var(--vnd)',
    desc: 'A 5D tensor. 8 clips × 16 frames × RGB × 224×224.',
    detail: 'Video = images over time. One clip: <code>[T, C, H, W]</code>. Add batch: <code>[B, T, C, H, W]</code>.\n\n<code>video = torch.zeros(8, 16, 3, 224, 224)</code>\n<code>clip0 = video[0]  # shape [16, 3, 224, 224]</code>\n<code>frame5 = video[0, 5]  # shape [3, 224, 224]</code>\n\nMemory: 8×16×3×224×224×4 bytes ≈ 600MB! Batch size must stay tiny.'
  },
  {
    icon: '🧬', title: 'Brain MRI', shape: 'shape: [2, 4, 128, 128, 128]', color: 'var(--v4)',
    desc: 'A 5D tensor. 2 scans × 4 MRI modalities × 128×128×128 voxels.',
    detail: 'MRI scans are 3D volumes. C=4 means 4 modalities: T1, T2, FLAIR, T1ce.\n\n<code>mri = torch.zeros(2, 4, 128, 128, 128)</code>\n<code>axial_slice = mri[0, 0, 64, :, :]  # shape [128,128]</code>\n\nMemory: 2×4×128³×4 bytes ≈ 2GB. Batch size is usually 1–2!'
  }
];

const QUIZ = [
  {
    q: 'What is the shape of a loss scalar?',
    opts: ['[1]','[]','[0]','[1,1]'],
    ans: 1,
    exp: 'Loss is a 0D tensor — shape [] (empty). It must be scalar for loss.backward() to work.'
  },
  {
    q: 'A batch of 32 color images (224×224) has shape:',
    opts: ['[32,224,224]','[224,224,3]','[32,3,224,224]','[3,32,224,224]'],
    ans: 2,
    exp: 'Standard PyTorch format: [Batch, Channels, Height, Width] = [32,3,224,224].'
  },
  {
    q: 'Matrix multiplication [4,3] @ [3] gives shape:',
    opts: ['[4,3]','[3,4]','[4]','[3]'],
    ans: 2,
    exp: '[m,k] @ [k] = [m]. Inner dim (3) matches and disappears. Result is [4].'
  },
  {
    q: 'A word embedding for "king" with embed_dim=300 has shape:',
    opts: ['[1]','[300,1]','[1,300]','[300]'],
    ans: 3,
    exp: 'One word → one vector of 300 numbers → shape [300]. A 1D tensor.'
  },
  {
    q: 'What does .flatten(start_dim=1) do to a [32,64,7,7] tensor?',
    opts: ['→ [32,64,7,7]','→ [32,3136]','→ [2048,7]','→ [32,7,7,64]'],
    ans: 1,
    exp: 'Flattens all dims from 1 onward: 64×7×7=3136. Result is [32,3136]. Batch dim 0 is preserved.'
  },
  {
    q: 'In a transformer, Q and K have shape [32,8,10,64]. The attention scores shape is:',
    opts: ['[32,8,64,64]','[32,10,10]','[32,8,10,10]','[32,64,10,10]'],
    ans: 2,
    exp: 'Q @ Kᵀ: [...,seq,dim] @ [...,dim,seq] = [...,seq,seq]. So [32,8,10,64] @ [32,8,64,10] = [32,8,10,10].'
  },
  {
    q: 'An MRI batch has shape [2,4,128,128,128]. What is C=4?',
    opts: ['4 patients','4 MRI sequences (T1,T2,FLAIR,T1ce)','4 spatial directions','4 tissue types'],
    ans: 1,
    exp: 'C=4 means 4 MRI modalities — T1, T2, FLAIR, T1ce. Each captures different tissue properties.'
  },
  {
    q: 'ReLU applied to [32,64,28,28] gives shape:',
    opts: ['[32,64]','[32,1,28,28]','[32,64,28,28]','[64,28,28]'],
    ans: 2,
    exp: 'Activation functions are elementwise — same input shape = same output shape. No change at all.'
  },
  {
    q: 'Conv2d(3→64, kernel=3, padding=1, stride=1) on [32,3,224,224] gives:',
    opts: ['[32,64,222,222]','[32,3,224,224]','[32,64,224,224]','[32,64,226,226]'],
    ans: 2,
    exp: 'Formula: (224-3+2×1)/1+1=224. With padding=1, H and W stay the same! Only channels change: 3→64.'
  },
  {
    q: 'What is the "batch dimension" in [32,3,224,224]?',
    opts: ['3 (channels)','224 (height)','32 (number of samples)','None of these'],
    ans: 2,
    exp: 'Batch dimension is always dim 0 — the number of samples processed together. Here B=32.'
  }
];

const GLOSSARY = [
  { term: 'Tensor', badge: 'core', def: 'An N-dimensional array of numbers. Everything in deep learning is a tensor.' },
  { term: 'Shape', badge: 'core', def: 'A tuple describing dimensions, e.g. [32,3,64,64]. The most important property of any tensor.' },
  { term: 'Scalar', badge: '0D', def: 'A single number. Shape []. The loss value is always a scalar.' },
  { term: 'Vector', badge: '1D', def: 'A list of numbers. Shape [n]. Word embeddings are vectors.' },
  { term: 'Matrix', badge: '2D', def: 'A 2D grid. Shape [m,n]. Neural network weight matrices are 2D tensors.' },
  { term: 'Matmul', badge: 'op', def: '[m,k] @ [k,n] = [m,n]. Inner dims must match. Core of every neural network layer.' },
  { term: 'Batch', badge: 'training', def: 'Processing multiple samples together. Always the first dimension (dim 0).' },
  { term: 'Embedding', badge: 'NLP', def: 'A learned vector representation for discrete items (words, users, items).' },
  { term: 'Feature map', badge: 'CNN', def: 'The activation output of a conv layer. Shape [B, filters, H\', W\'].' },
  { term: 'Autograd', badge: 'training', def: 'Automatic gradient computation. PyTorch records all ops and computes gradients via .backward().' },
  { term: 'Broadcasting', badge: 'op', def: 'Automatically expanding tensor shapes for element-wise ops without copying data.' },
  { term: 'Voxel', badge: '3D', def: '3D pixel. MRI scans are grids of voxels. Shape [B,C,D,H,W] for a batch.' },
  { term: 'Stride', badge: 'CNN', def: 'Step size when sliding a conv filter. stride=2 halves the spatial dimensions.' },
  { term: 'Padding', badge: 'CNN', def: 'Extra zeros around input. padding=1 with kernel=3 keeps H,W unchanged.' },
  { term: 'Flatten', badge: 'op', def: 'Collapse dims into one. [32,64,7,7].flatten(1) → [32,3136].' },
  { term: 'ndim', badge: 'prop', def: 'Number of dimensions. scalar=0, vector=1, matrix=2, image=3, batch=4.' }
];

const COMPARE_ROWS = [
  ['Scalar loss',        '[]',                   '0D', 'just a number'],
  ['Word embedding',     '[300]',                '1D', '300 semantic features'],
  ['Linear layer weight','[64, 128]',            '2D', 'out neurons × in neurons'],
  ['Dataset (tabular)',  '[1000, 8]',            '2D', 'samples × features'],
  ['Grayscale image',    '[28, 28]',             '2D', 'height × width'],
  ['Color image (CNN)',  '[3, 224, 224]',        '3D', 'C × H × W'],
  ['Sentence (NLP)',     '[10, 512]',            '2D/3D', 'seq_len × embed_dim'],
  ['Image batch',        '[32, 3, 224, 224]',    '4D', 'B × C × H × W'],
  ['CNN feature map',    '[32, 64, 56, 56]',     '4D', 'B × filters × H × W'],
  ['Transformer Q/K/V',  '[32, 8, 10, 64]',      '4D', 'B × heads × seq × dim'],
  ['Attn scores',        '[32, 8, 10, 10]',      '4D', 'B × heads × seq × seq'],
  ['Video clip batch',   '[8, 16, 3, 224, 224]', '5D', 'B × T × C × H × W'],
  ['Brain MRI scan',     '[2, 4, 128, 128, 128]','5D', 'B × modality × D × H × W']
];

const ATTN_DATA = {
  tokens: ['the', 'cat', 'sat', 'on', 'the', 'mat'],
  weights: [
    [0.05, 0.15, 0.10, 0.20, 0.30, 0.20],
    [0.10, 0.30, 0.25, 0.10, 0.10, 0.15],
    [0.05, 0.35, 0.15, 0.15, 0.10, 0.20],
    [0.20, 0.10, 0.30, 0.10, 0.20, 0.10],
    [0.25, 0.10, 0.10, 0.20, 0.15, 0.20],
    [0.10, 0.20, 0.25, 0.10, 0.15, 0.20]
  ]
};
