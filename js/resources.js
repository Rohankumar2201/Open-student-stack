// ─────────────────────────────────────────────────────────────────────────────
// resources.js — Handles rendering, filtering, and searching the resource grid
// Depends on: data.js (must be loaded before this file)
// ─────────────────────────────────────────────────────────────────────────────

const grid = document.getElementById('resourceGrid');
let activeFilter = 'all';
let searchQuery = '';

// ── Helpers ───────────────────────────────────────────────────────────────────

function catClass(cat) {
  return `cat-${cat}`;
}

function catLabel(cat) {
  const map = {
    coding:     'Coding',
    ai:         'AI / ML',
    ece:        'ECE',
    design:     'Design',
    tools:      'Tools',
    internship: 'Internship',
    hackathon:  'Hackathon'
  };
  return map[cat] || cat;
}

// ── Render ────────────────────────────────────────────────────────────────────

function renderResources() {
  const q = searchQuery.toLowerCase();

  const filtered = resources.filter(r => {
    const matchCat    = activeFilter === 'all' || r.cat === activeFilter;
    const matchSearch = !q || r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="padding:3rem;background:var(--surface);color:var(--muted);
                  font-family:var(--mono);font-size:0.8rem;grid-column:1/-1;">
        No resources found. Try a different search or filter.
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(r => `
    <div class="resource-card">
      <span class="card-category ${catClass(r.cat)}">${catLabel(r.cat)}</span>
      <div class="card-title">${r.title}</div>
      <div class="card-desc">${r.desc}</div>
      <div class="card-footer">
        <a class="card-link" href="${r.link}" target="_blank" rel="noopener">Visit →</a>
        <span class="card-badge">${r.badge}</span>
      </div>
    </div>
  `).join('');
}

// ── Init ──────────────────────────────────────────────────────────────────────

// Set the resource count in the hero
document.getElementById('countResources').textContent = resources.length + '+';

// First render
renderResources();

// ── Event Listeners ───────────────────────────────────────────────────────────

// Filter buttons (event delegation — one listener on the parent)
document.getElementById('filterBtns').addEventListener('click', e => {
  if (!e.target.matches('.filter-btn')) return;

  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');

  activeFilter = e.target.dataset.cat;
  renderResources();
});

// Search input
document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderResources();
});