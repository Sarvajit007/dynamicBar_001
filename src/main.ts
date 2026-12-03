import './styles.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root not found');
const root = app;

const icons = {
  music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>',
  volume: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M17 9c1.8 1.6 1.8 4.4 0 6M19.5 6.5c3.3 3 3.3 8 0 11"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg>',
  command: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 9 3 3-3 3M13 15h4"/><rect x="3" y="4" width="18" height="16" rx="3"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="13" height="16" rx="2"/><path d="M9 5.5V4h5v1.5M9 10h7M9 14h5"/></svg>',
  settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19 13 .1-1-.1-1 2-1.5-2-3.4-2.3 1a8 8 0 0 0-1.7-1L14.7 4h-4l-.3 2.1a8 8 0 0 0-1.7 1l-2.3-1-2 3.4 2 1.5-.1 1 .1 1-2 1.5 2 3.4 2.3-1a8 8 0 0 0 1.7 1l.3 2.1h4l.3-2.1a8 8 0 0 0 1.7-1l2.3 1 2-3.4-2-1.5Z"/></svg>'
};

let expanded = false;
let activeTab = 'Home';
let muted = false;
let notice = 'All systems calm';

const formatTime = () => new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(new Date());

function render() {
  root.innerHTML = `
    <main class="window ${expanded ? 'is-expanded' : ''}">
      <div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
      <section class="island" aria-label="Luma Island control surface">
        <header class="pill-row" data-tauri-drag-region>
          <div class="brand-mark"><span></span><span></span><span></span></div>
          <div class="pill-status">
            <span class="status-dot"></span>
            <span class="status-label">${notice}</span>
          </div>
          <div class="pill-time">${formatTime()}</div>
          <button class="icon-button ghost expand-button" aria-label="${expanded ? 'Collapse' : 'Expand'} panel">${expanded ? icons.close : icons.chevron}</button>
        </header>
        ${expanded ? `
          <div class="panel-content">
            <div class="greeting">
              <div><p class="eyebrow">PERSONAL DESKTOP LAYER</p><h1>Good evening, Sarvajit.</h1><p class="subtle">A quiet command center for whatever is next.</p></div>
              <div class="orb"><span></span><span></span><span></span></div>
            </div>
            <nav class="tabs" aria-label="Primary navigation">${['Home', 'Clipboard', 'Focus', 'Controls'].map(tab => `<button class="tab ${activeTab === tab ? 'active' : ''}" data-tab="${tab}">${tab}</button>`).join('')}</nav>
            <div class="dashboard">
              <article class="feature-card music-card"><div class="card-top"><span class="icon-tile purple">${icons.music}</span><span class="live-label"><i></i> LIVE</span></div><div class="track-title">Midnight City</div><div class="track-meta">M83 <span>•</span> Focus mix</div><div class="progress"><span></span></div><div class="track-footer"><span>02:14</span><button class="mini-control" data-action="music">${muted ? '▶' : 'Ⅱ'}</button><span>04:03</span></div></article>
              <article class="feature-card quick-card"><div class="card-top"><span class="card-title">Quick actions</span><span class="shortcut">⌘ K</span></div><button class="action-row" data-action="command"><span class="icon-tile blue">${icons.command}</span><span><b>Command bar</b><small>Launch anything</small></span><span class="row-arrow">→</span></button><button class="action-row" data-action="clipboard"><span class="icon-tile green">${icons.clipboard}</span><span><b>Clipboard</b><small>3 recent items</small></span><span class="row-arrow">→</span></button></article>
              <article class="feature-card focus-card"><div class="card-top"><span class="card-title">Focus session</span><span class="focus-badge">25:00</span></div><div class="focus-ring"><div><strong>18:42</strong><small>remaining</small></div></div><button class="focus-button" data-action="focus">${notice === 'Focus mode on' ? 'End session' : 'Start focus'}</button></article>
            </div>
            <div class="bottom-bar"><span>${icons.sparkle} Designed for calm productivity</span><button class="settings-button" data-action="settings">${icons.settings}<span>Settings</span></button></div>
          </div>
        ` : `<div class="collapsed-hint"><span>${icons.sparkle}</span><span>Hover or press <kbd>⌘</kbd><kbd>K</kbd> to open your workspace</span></div>`}
      </section>
    </main>`;
  bindEvents();
}

function bindEvents() {
  document.querySelector('.expand-button')?.addEventListener('click', () => { expanded = !expanded; render(); });
  document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(button => button.addEventListener('click', () => { activeTab = button.dataset.tab ?? 'Home'; notice = `${activeTab} ready`; render(); }));
  document.querySelectorAll<HTMLButtonElement>('[data-action]').forEach(button => button.addEventListener('click', () => {
    const action = button.dataset.action;
    if (action === 'music') { muted = !muted; notice = muted ? 'Playback paused' : 'Now playing'; }
    if (action === 'command') notice = 'Command bar ready';
    if (action === 'clipboard') notice = 'Clipboard opened';
    if (action === 'focus') notice = notice === 'Focus mode on' ? 'All systems calm' : 'Focus mode on';
    if (action === 'settings') notice = 'Settings coming soon';
    render();
  }));
}

window.setInterval(() => {
  const time = document.querySelector<HTMLElement>('.pill-time');
  if (time) time.textContent = formatTime();
}, 1000);

window.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); expanded = !expanded; render(); }
  if (event.key === 'Escape' && expanded) { expanded = false; render(); }
});

render();
