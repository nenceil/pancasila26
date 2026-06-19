// ===== Build flat question list with refs to kb/set =====
const FLAT = [];
QUIZ_DATA.forEach((kb, kbIdx) => {
  kb.sets.forEach((set, setIdx) => {
    set.questions.forEach((q, qIdx) => {
      FLAT.push({
        kbIdx, setIdx, qIdx,
        kbTitle: kb.title,
        kbTag: kb.kb,
        setTitle: set.setTitle,
        q: q.q,
        options: q.options,
        answer: q.answer,
        flatId: `${kbIdx}-${setIdx}-${qIdx}`
      });
    });
  });
});

const TOTAL_Q = FLAT.length;

// ===== State =====
const STORAGE_KEY = 'pancasila_quiz_viewed_v1';
let viewed = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  viewed = new Set(saved);
} catch (e) { viewed = new Set(); }

let currentFlatIndex = -1;

function saveViewed() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...viewed]));
  } catch (e) { /* ignore */ }
}

// ===== DOM refs =====
const listRoot = document.getElementById('kb-list');
const overlay = document.getElementById('modal-overlay');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const badgeNum = document.getElementById('badge-num');
const headKb = document.getElementById('head-kb');
const headSet = document.getElementById('head-set');
const btnClose = document.getElementById('btn-close');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const modalProgress = document.getElementById('modal-progress');
const progressBanner = document.getElementById('progress-banner');
const ringFill = document.getElementById('ring-fill');
const ringText = document.getElementById('ring-text');
const progressTitle = document.getElementById('progress-title');
const progressSub = document.getElementById('progress-sub');
const btnReset = document.getElementById('btn-reset');
const totalQEl = document.getElementById('total-q');
const totalSetEl = document.getElementById('total-set');
const totalKbEl = document.getElementById('total-kb');

totalQEl.textContent = TOTAL_Q;
totalSetEl.textContent = QUIZ_DATA.reduce((acc, kb) => acc + kb.sets.length, 0);
totalKbEl.textContent = QUIZ_DATA.length;

// ===== Render list =====
function render() {
  listRoot.innerHTML = '';
  QUIZ_DATA.forEach((kb, kbIdx) => {
    const section = document.createElement('section');
    section.className = 'kb-section';

    const header = document.createElement('div');
    header.className = 'kb-header';
    header.innerHTML = `<span class="kb-tag">${kb.kb}</span><span class="kb-line"></span>`;
    section.appendChild(header);

    const titleEl = document.createElement('h2');
    titleEl.className = 'kb-title';
    titleEl.textContent = kb.title;
    section.appendChild(titleEl);

    kb.sets.forEach((set, setIdx) => {
      const block = document.createElement('div');
      block.className = 'set-block';

      const label = document.createElement('div');
      label.className = 'set-label';
      label.innerHTML = `${set.setTitle} <span class="count">${set.questions.length} soal</span>`;
      block.appendChild(label);

      const grid = document.createElement('div');
      grid.className = 'q-grid';

      set.questions.forEach((q, qIdx) => {
        const flatId = `${kbIdx}-${setIdx}-${qIdx}`;
        const flatIndex = FLAT.findIndex(f => f.flatId === flatId);
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'q-chip' + (viewed.has(flatId) ? ' done' : '');
        chip.textContent = qIdx + 1;
        chip.setAttribute('aria-label', `Soal nomor ${qIdx + 1}, ${set.setTitle}, ${kb.title}`);
        chip.dataset.flatId = flatId;
        chip.addEventListener('click', () => openModal(flatIndex));
        grid.appendChild(chip);
      });

      block.appendChild(grid);
      section.appendChild(block);
    });

    listRoot.appendChild(section);
  });

  updateProgressBanner();
}

function updateProgressBanner() {
  const count = viewed.size;
  if (count === 0) {
    progressBanner.classList.remove('visible');
    return;
  }
  progressBanner.classList.add('visible');
  const pct = Math.round((count / TOTAL_Q) * 100);
  const circumference = 2 * Math.PI * 18;
  const offset = circumference - (pct / 100) * circumference;
  ringFill.style.strokeDasharray = circumference;
  ringFill.style.strokeDashoffset = offset;
  ringText.textContent = pct + '%';
  progressTitle.textContent = `${count} dari ${TOTAL_Q} soal sudah dibuka`;
  progressSub.textContent = pct === 100 ? 'Semua soal sudah kamu lihat 🎉' : 'Terus lanjutkan latihanmu';
}

// ===== Modal logic =====
const OPTION_KEYS = ['A', 'B', 'C', 'D', 'E'];

function renderQuestion(flatIndex) {
  const item = FLAT[flatIndex];
  currentFlatIndex = flatIndex;

  badgeNum.textContent = item.qIdx + 1;
  headKb.textContent = `${item.kbTag} — ${item.kbTitle}`;
  headSet.textContent = item.setTitle;
  modalProgress.textContent = `${flatIndex + 1} / ${TOTAL_Q}`;

  const optKeys = Object.keys(item.options);

  const optionsHtml = optKeys.map(key => {
    const isCorrect = key === item.answer;
    return `
      <div class="opt${isCorrect ? ' correct' : ''}">
        <span class="opt-key">${key}</span>
        <span class="opt-text">${escapeHtml(item.options[key])}</span>
      </div>
    `;
  }).join('');

  modalBody.innerHTML = `
    <p class="q-text">${escapeHtml(item.q)}</p>
    <div class="options">${optionsHtml}</div>
    <div class="answer-banner">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9 12l2 2 4-4"></path></svg>
      <div>
        <span class="label">Jawaban benar</span>
        <span class="value">${item.answer}. ${escapeHtml(item.options[item.answer])}</span>
      </div>
    </div>
  `;

  modalBody.scrollTop = 0;

  btnPrev.disabled = flatIndex <= 0;
  btnNext.disabled = flatIndex >= TOTAL_Q - 1;

  // mark as viewed
  if (!viewed.has(item.flatId)) {
    viewed.add(item.flatId);
    saveViewed();
    const chip = document.querySelector(`.q-chip[data-flat-id="${item.flatId}"]`);
    if (chip) chip.classList.add('done');
    updateProgressBanner();
  }
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function openModal(flatIndex) {
  renderQuestion(flatIndex);
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  btnClose.focus({ preventScroll: true });
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

btnClose.addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeModal();
});

btnPrev.addEventListener('click', () => {
  if (currentFlatIndex > 0) renderQuestion(currentFlatIndex - 1);
});

btnNext.addEventListener('click', () => {
  if (currentFlatIndex < TOTAL_Q - 1) renderQuestion(currentFlatIndex + 1);
});

document.addEventListener('keydown', (e) => {
  if (!overlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') btnNext.click();
  if (e.key === 'ArrowLeft') btnPrev.click();
});

btnReset.addEventListener('click', () => {
  if (confirm('Hapus semua progres soal yang sudah dibuka?')) {
    viewed.clear();
    saveViewed();
    document.querySelectorAll('.q-chip.done').forEach(el => el.classList.remove('done'));
    updateProgressBanner();
  }
});

render();
