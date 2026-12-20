// js/catalog.js
const SUPABASE_URL = 'https://ggvnvvlsysuzjechuuvw.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdndm52dmxzeXN1emplY2h1dXZ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3NjI5NjIsImV4cCI6MjExMzMzODk2Mn0.OuTyvMC8-U9v4ivIIv5lsqwCPYzimyYOn68IeqN7GhU';

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const grid = document.getElementById('catalog-grid');
const statusEl = document.getElementById('status');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const renameForm = document.getElementById('rename-form');
const renameInput = document.getElementById('rename-input');
const renameStatus = document.getElementById('rename-status');

let currentPlanetId = null;

async function loadCatalog() {
  statusEl.textContent = 'Загружаем данные из базы…';
  statusEl.className = 'status';

  const { data, error } = await db
    .from('planets')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error(error);
    statusEl.textContent = 'Ошибка загрузки: ' + error.message;
    statusEl.classList.add('status--error');
    return;
  }

  if (!data || data.length === 0) {
    statusEl.textContent = 'В базе пока нет записей.';
    grid.innerHTML = '';
    return;
  }

  statusEl.textContent = `Загружено записей: ${data.length}`;
  grid.innerHTML = data.map(planetCard).join('');
}

function planetCard(p) {
  const img = p.image_url || p.image || '';
  const name = escapeHtml(p.name || 'Без названия');
  const desc = escapeHtml(p.description || 'Описание отсутствует');

  return `
    <article class="card" data-id="${p.id}">
      <img src="${escapeHtml(img)}" alt="${name}" width="320" height="320" loading="lazy">
      <div class="card__body">
        <h3>${name}</h3>
        <p>${desc}</p>
      </div>
    </article>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

grid.addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  const id = Number(card.dataset.id);
  openModal(id);
});

async function openModal(id) {
  const { data, error } = await db
    .from('planets')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    console.error(error);
    return;
  }

  currentPlanetId = data.id;
  modalImg.src = data.image_url || data.image || '';
  modalImg.alt = data.name || '';
  modalTitle.textContent = data.name || '—';
  modalDesc.textContent = data.description || '';
  renameInput.value = data.name || '';
  renameStatus.textContent = '';

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
  currentPlanetId = null;
  renameStatus.textContent = '';
}

modal.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

renameForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (currentPlanetId === null) return;

  const newName = renameInput.value.trim();
  if (!newName) return;

  renameStatus.textContent = 'Сохраняем…';
  renameStatus.className = '';

  const { error } = await db
    .from('planets')
    .update({ name: newName })
    .eq('id', currentPlanetId);

  if (error) {
    renameStatus.textContent = 'Ошибка: ' + error.message;
    renameStatus.classList.add('status--error');
    return;
  }

  renameStatus.textContent = 'Сохранено ✓';
  renameStatus.classList.add('status--ok');
  modalTitle.textContent = newName;

  await loadCatalog();
});

document.addEventListener('DOMContentLoaded', loadCatalog);