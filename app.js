/* ═══════════════════════════════════════════════════════════
   DATA  —  Worship Team App
   Each song has a `performances` array: every time it was
   played, with who led it, what style, what note, what date.
   This powers the searchable history on the library page.
═══════════════════════════════════════════════════════════ */

const SONGS = [
  {
    id: 1, title: "Goodness of God", artist: "Bethel Music",
    style: "Contemporary", key: "B", bpm: 68, color: "#159ad7", stripe: "sc-blue",
    lists: [1, 2],
    leads: [
      { initials: "MR", name: "Maria Rodriguez", role: "Lead",    color: "lb-blue"   },
      { initials: "JL", name: "José Lopez",       role: "Support", color: "lb-green"  }
    ],
    performances: [
      { id: "p1-1", date: "2026-03-03", leadInitials: "MR", style: "Contemporary", note: "Transposed to C for morning service. Very intimate feel.", listId: 1 },
      { id: "p1-2", date: "2025-11-15", leadInitials: "JL", style: "Contemporary", note: "Full band arrangement. Key change in bridge went well.", listId: 2 }
    ],
    chords: [
      { section: "Verse 1", lines: [
        { tokens: [{chord:"B",lyric:"I love "},{chord:"",lyric:"You, Lord, "},{chord:"E",lyric:"oh Your mercy never "},
                   {chord:"",lyric:"fails me"}] },
        { tokens: [{chord:"B",lyric:"All my days, "},{chord:"",lyric:"I've been held "},{chord:"F#",lyric:"in Your hands"}] },
        { tokens: [{chord:"E",lyric:"From the moment "},{chord:"",lyric:"that I wake up, "},{chord:"B",lyric:"until I lay my head"}] }
      ]},
      { section: "Pre-Chorus", lines: [
        { tokens: [{chord:"G#m",lyric:"Oh, I will sing "},{chord:"E",lyric:"of the goodness of God"}] }
      ]},
      { section: "Chorus", lines: [
        { tokens: [{chord:"B",lyric:"And all my "},{chord:"F#",lyric:"life You have "},{chord:"G#m",lyric:"been "},{chord:"E",lyric:"faithful"}] },
        { tokens: [{chord:"B",lyric:"And all my "},{chord:"F#",lyric:"life You have "},{chord:"G#m",lyric:"been so, "},{chord:"E",lyric:"so good"}] },
        { note: "[Bridge: G#m — E — B — F# x2, then swell to key change +1]" }
      ]}
    ]
  },
  {
    id: 2, title: "Way Maker", artist: "Sinach",
    style: "Gospel", key: "G", bpm: 76, color: "#e07b3a", stripe: "sc-orange",
    lists: [2],
    leads: [{ initials: "AL", name: "Ana Lima", role: "Lead", color: "lb-purple" }],
    performances: [
      { id: "p2-1", date: "2026-02-25", leadInitials: "AL", style: "Gospel", note: "Slower tempo worked better. Congregation was very engaged.", listId: 2 },
      { id: "p2-2", date: "2025-09-10", leadInitials: "AL", style: "Soca",   note: "Tried an upbeat soca arrangement for youth night — great response!", listId: 3 }
    ],
    chords: [
      { section: "Verse 1", lines: [
        { tokens: [{chord:"G",lyric:"You are here, "},{chord:"C",lyric:"moving in "},{chord:"G",lyric:"our midst"}] },
        { tokens: [{chord:"G",lyric:"I worship "},{chord:"C",lyric:"You, I "},{chord:"D",lyric:"worship You"}] }
      ]},
      { section: "Chorus", lines: [
        { tokens: [{chord:"G",lyric:"Way Maker, "},{chord:"D",lyric:"Miracle Worker, Promise Keeper"}] },
        { tokens: [{chord:"Em",lyric:"Light in the darkness, "},{chord:"C",lyric:"my God, that is who You are"}] }
      ]}
    ]
  },
  {
    id: 3, title: "Quiero Conocerte", artist: "Marco Barrientos",
    style: "Cumbia", key: "A", bpm: 92, color: "#80ae12", stripe: "sc-green",
    lists: [3],
    leads: [
      { initials: "KR", name: "Karen Rios",       role: "Lead",    color: "lb-green" },
      { initials: "MR", name: "Maria Rodriguez",  role: "Support", color: "lb-blue"  }
    ],
    performances: [
      { id: "p3-1", date: "2026-02-08", leadInitials: "KR", style: "Cumbia",  note: "Full cumbia rhythm section. Crowd loved it.", listId: 3 },
      { id: "p3-2", date: "2025-08-20", leadInitials: "MR", style: "Corrido", note: "Tried corrido style for camp — very unique, worked surprisingly well.", listId: null }
    ],
    chords: [
      { section: "Verso 1", lines: [
        { tokens: [{chord:"A",lyric:"Quiero cono"},{chord:"D",lyric:"certe más "},{chord:"A",lyric:"a ti Señor"}] },
        { tokens: [{chord:"E",lyric:"Quiero conocerte "},{chord:"A",lyric:"más"}] }
      ]},
      { section: "Coro", lines: [
        { tokens: [{chord:"A",lyric:"Más y más, "},{chord:"D",lyric:"más y más "},{chord:"A",lyric:"de ti "},{chord:"E",lyric:"quiero"}] },
        { tokens: [{chord:"A",lyric:"Más de tu "},{chord:"D",lyric:"presencia "},{chord:"E",lyric:"quiero "},{chord:"A",lyric:"sentir"}] }
      ]}
    ]
  },
  {
    id: 4, title: "What a Beautiful Name", artist: "Hillsong Worship",
    style: "Rock", key: "D", bpm: 68, color: "#8b6ec8", stripe: "sc-purple",
    lists: [1],
    leads: [{ initials: "JL", name: "José Lopez", role: "Lead", color: "lb-green" }],
    performances: [
      { id: "p4-1", date: "2026-02-10", leadInitials: "JL", style: "Rock",          note: "Full electric band. JL nailed the high notes.", listId: 1 },
      { id: "p4-2", date: "2025-12-25", leadInitials: "JL", style: "Contemporary",  note: "Christmas service — stripped acoustic version.", listId: null }
    ],
    chords: [
      { section: "Verse 1", lines: [
        { tokens: [{chord:"D",lyric:"You were the "},{chord:"A",lyric:"Word at the beginning"}] },
        { tokens: [{chord:"Bm",lyric:"One with God, "},{chord:"G",lyric:"the Lord Most High"}] }
      ]},
      { section: "Chorus", lines: [
        { tokens: [{chord:"D",lyric:"What a beautiful "},{chord:"A",lyric:"name it is"}] },
        { tokens: [{chord:"Bm",lyric:"What a beautiful name it is, "},{chord:"G",lyric:"the name of Jesus"}] }
      ]}
    ]
  },
  {
    id: 5, title: "Holy Spirit", artist: "Francesca Battistelli",
    style: "Contemporary", key: "G", bpm: 72, color: "#159ad7", stripe: "sc-blue",
    lists: [1],
    leads: [{ initials: "AL", name: "Ana Lima", role: "Lead", color: "lb-purple" }],
    performances: [
      { id: "p5-1", date: "2026-01-28", leadInitials: "AL", style: "Contemporary", note: "Beautiful moment of prayer before the sermon.", listId: 1 }
    ],
    chords: [
      { section: "Verse 1", lines: [
        { tokens: [{chord:"G",lyric:"There's nothing worth more "},{chord:"D",lyric:"that will ever "},{chord:"Em",lyric:"come close"}] },
        { tokens: [{chord:"C",lyric:"Nothing can compare, "},{chord:"G",lyric:"You're our living hope"}] }
      ]},
      { section: "Chorus", lines: [
        { tokens: [{chord:"G",lyric:"Holy Spirit, "},{chord:"D",lyric:"You are welcome here"}] },
        { tokens: [{chord:"Em",lyric:"Come flood this place "},{chord:"C",lyric:"and fill the atmosphere"}] }
      ]}
    ]
  },
  {
    id: 6, title: "Great Are You Lord", artist: "All Sons & Daughters",
    style: "Hymn", key: "E", bpm: 64, color: "#80ae12", stripe: "sc-green",
    lists: [2],
    leads: [{ initials: "MR", name: "Maria Rodriguez", role: "Lead", color: "lb-blue" }],
    performances: [
      { id: "p6-1", date: "2026-01-21", leadInitials: "MR", style: "Hymn",          note: "Organ-led arrangement for evening service.", listId: 2 },
      { id: "p6-2", date: "2025-10-05", leadInitials: "MR", style: "Contemporary",  note: "Modern reharmonization — congregation responded well.", listId: null }
    ],
    chords: [
      { section: "Verse 1", lines: [
        { tokens: [{chord:"E",lyric:"You give "},{chord:"A",lyric:"life, You are love"}] },
        { tokens: [{chord:"E",lyric:"You bring light "},{chord:"A",lyric:"to the darkness"}] }
      ]},
      { section: "Chorus", lines: [
        { tokens: [{chord:"E",lyric:"Great are "},{chord:"B",lyric:"You "},{chord:"A",lyric:"Lord"}] },
        { tokens: [{chord:"E",lyric:"It's Your breath "},{chord:"B",lyric:"in our "},{chord:"A",lyric:"lungs"}] }
      ]}
    ]
  }
];

const LISTS = [
  {
    id: 1, name: "Sunday Morning Set", date: "2026-03-03",
    eventType: "morning", color: "#159ad7",
    note: "Keep it intimate — lean acoustic until chorus 3.",
    leads: ["MR", "JL"],
    listKey: "G",
    sections: [
      { name: "Praise",   songs: [{ songId: 1, keyOverride: null }, { songId: 4, keyOverride: "C" }] },
      { name: "Worship",  songs: [{ songId: 5, keyOverride: null }] },
      { name: "Offering", songs: [] }
    ]
  },
  {
    id: 2, name: "Evening Worship", date: "2026-02-25",
    eventType: "evening", color: "#e07b3a",
    note: "High energy throughout. Open with a slow build.",
    leads: ["AL"],
    listKey: "E",
    sections: [
      { name: "Praise",   songs: [{ songId: 2, keyOverride: null }] },
      { name: "Worship",  songs: [{ songId: 6, keyOverride: null }, { songId: 1, keyOverride: "C" }] },
      { name: "Offering", songs: [] }
    ]
  },
  {
    id: 3, name: "Youth Night", date: "2026-02-08",
    eventType: "special", color: "#80ae12",
    note: "Mix of English + Spanish. Fun and energetic.",
    leads: ["KR", "MR"],
    listKey: null,
    sections: [
      { name: "Set", songs: [
        { songId: 3, keyOverride: null },
        { songId: 2, keyOverride: null },
        { songId: 4, keyOverride: null }
      ]}
    ]
  }
];

const ALL_LEADS = [
  { initials: "MR", name: "Maria Rodriguez", role: "Lead",    color: "lb-blue"   },
  { initials: "JL", name: "José Lopez",       role: "Support", color: "lb-green"  },
  { initials: "AL", name: "Ana Lima",         role: "Lead",    color: "lb-purple" },
  { initials: "KR", name: "Karen Rios",       role: "Support", color: "lb-orange" }
];

/* ─── DROPDOWN PRESETS ─── */
const STYLE_OPTIONS   = ["Rock", "Cumbia", "Soca", "Corrido", "Contemporary", "Gospel", "Hymn", "Other (specify)"];
const EVENT_OPTIONS   = ["Morning", "Evening", "Youth", "Special Event", "Other (specify)"];
const COLOR_PRESETS   = ["#159ad7","#80ae12","#e07b3a","#8b6ec8","#e05577","#14b8a6","#f59e0b","#6366f1","#10b981","#ef4444","#0ea5e9","#84cc16"];

/* ─── AUTH ─── */
function isLoggedIn() { return localStorage.getItem('wt_logged_in') === 'true'; }
function isAdmin() {
  const u = getUser();
  return u && ['admin@worship.com','admin@church.com'].includes(u.email);
}
function getUser() { return JSON.parse(localStorage.getItem('wt_user') || 'null'); }
function login(email) {
  localStorage.setItem('wt_logged_in', 'true');
  localStorage.setItem('wt_user', JSON.stringify({ email, initials: email.slice(0,2).toUpperCase() }));
}
function logout() {
  localStorage.removeItem('wt_logged_in');
  localStorage.removeItem('wt_user');
  window.location.href = 'index.html';
}

/* ─── HELPERS ─── */
const LIST_TAG_COLORS = ['tag-blue','tag-green','tag-orange','tag-purple'];
const LIST_COLORS = [
  { dot: 'var(--blue)',  tag: 'tag-blue',   badge: 'badge-morning' },
  { dot: '#e07b3a',      tag: 'tag-orange',  badge: 'badge-special' },
  { dot: 'var(--green)', tag: 'tag-green',   badge: 'badge-evening' },
  { dot: '#8b6ec8',      tag: 'tag-purple',  badge: 'badge-youth'   }
];

function getListById(id)  { return LISTS.find(l => l.id === id); }
function getSongById(id)  { return SONGS.find(s => s.id === id); }
function getLeadByInit(i) { return ALL_LEADS.find(l => l.initials === i); }

function formatDate(str) {
  if (!str) return '—';
  const d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function eventLabel(type, custom) {
  if (type === 'other') return custom || 'Other';
  const map = { morning: 'Sunday Morning', evening: 'Sunday Evening', youth: 'Youth Night', special: 'Special Event' };
  return map[type] || type;
}

/* ─── SONG CARD ─── */
function renderSongCard(song) {
  const listTags = song.lists.map(lid => {
    const list = getListById(lid); if (!list) return '';
    const c = LIST_COLORS[(lid - 1) % LIST_COLORS.length];
    return `<span class="tag ${c.tag}">${list.name}</span>`;
  }).join('');

  const leadBubbles = song.leads.slice(0, 3).map(l =>
    `<div class="lead-bbl ${l.color}" title="${l.name}">${l.initials}</div>`
  ).join('');

  const stripeStyle = song.color
    ? `style="background:linear-gradient(90deg,${song.color} 0%,transparent 100%)"`
    : '';
  const stripeClass = song.color ? '' : (song.stripe || 'sc-blue');

  const lastPerf = song.performances?.slice().sort((a,b) => b.date.localeCompare(a.date))[0];

  return `
    <a class="song-card page-enter" href="song.html?id=${song.id}">
      <div class="song-card-stripe ${stripeClass}" ${stripeStyle}></div>
      <div class="song-card-body">
        <div class="song-card-title">${song.title}</div>
        <div class="song-card-artist">${song.artist}</div>
        <div class="song-card-tags">
          <span class="tag tag-style">${song.style}</span>
          ${listTags}
        </div>
      </div>
      <div class="song-card-footer">
        <div class="lead-bubbles">${leadBubbles}</div>
        <div style="display:flex;gap:10px;align-items:center">
          <span class="song-key">Key ${song.key}</span>
          <span class="song-date">${lastPerf ? formatDate(lastPerf.date) : '—'}</span>
        </div>
      </div>
    </a>`;
}

/* ─── SMART STYLE SELECT (Rock/Cumbia/Soca/Corrido + custom) ─── */
function buildStyleSelect(selectId, inputId, currentVal) {
  const sel = document.getElementById(selectId);
  const inp = document.getElementById(inputId);
  if (!sel) return;
  sel.innerHTML = STYLE_OPTIONS.map(o =>
    `<option value="${o}" ${o===currentVal?'selected':''}>${o}</option>`
  ).join('');
  sel.onchange = () => {
    if (inp) inp.style.display = sel.value === 'Other (specify)' ? 'block' : 'none';
  };
  if (inp) inp.style.display = sel.value === 'Other (specify)' ? 'block' : 'none';
}

/* ─── SMART EVENT SELECT ─── */
function buildEventSelect(selectId, inputId, currentVal) {
  const sel = document.getElementById(selectId);
  const inp = document.getElementById(inputId);
  if (!sel) return;
  const valMap = { morning:'Morning', evening:'Evening', youth:'Youth', special:'Special Event', other:'Other (specify)' };
  const currentLabel = valMap[currentVal] || currentVal || 'Morning';
  sel.innerHTML = EVENT_OPTIONS.map(o =>
    `<option value="${o}" ${o===currentLabel?'selected':''}>${o}</option>`
  ).join('');
  sel.onchange = () => {
    if (inp) inp.style.display = sel.value === 'Other (specify)' ? 'block' : 'none';
  };
  if (inp) inp.style.display = sel.value === 'Other (specify)' ? 'block' : 'none';
}

function eventTypeFromLabel(label) {
  const map = { 'Morning':'morning','Evening':'evening','Youth':'youth','Special Event':'special','Other (specify)':'other' };
  return map[label] || 'other';
}

/* ─── LEADS MULTI-SELECT WIDGET ─────────────────────────────────
   Usage: buildLeadsWidget('container-id', initialInitialsArray)
   Returns: function getSelected() -> array of initials
─────────────────────────────────────────────────────────────── */
function buildLeadsWidget(containerId, initialSelected = [], adminMode = false) {
  const container = document.getElementById(containerId);
  if (!container) return () => [];
  let selected = [...initialSelected];

  function render() {
    const tags = selected.map(init => {
      const l = getLeadByInit(init); if (!l) return '';
      return `<div class="ltag">
        <div class="ltag-av ${l.color}">${l.initials}</div>
        ${l.name}
        <span class="ltag-x" data-init="${l.initials}">✕</span>
      </div>`;
    }).join('');

    const opts = ALL_LEADS.map(l => `
      <div class="lopt ${selected.includes(l.initials)?'sel':''}" data-init="${l.initials}">
        <div class="lopt-av ${l.color}">${l.initials}</div>
        <div><div class="lopt-name">${l.name}</div><div class="lopt-sub">${l.role}</div></div>
        <span class="lopt-chk">✓</span>
      </div>`).join('');

    const adminBtn = adminMode ? `
      <div class="dd-admin">
        <div class="dd-add-btn" id="${containerId}-add-lead-btn">＋ Add new lead <span style="font-size:10px;opacity:0.6">(admin only)</span></div>
      </div>` : '';

    container.innerHTML = `
      <div class="leads-wrap">
        <div class="leads-box" id="${containerId}-box">
          ${tags || '<span class="leads-ph">Select leads…</span>'}
        </div>
        <div class="leads-dd" id="${containerId}-dd">
          <div class="leads-opts">${opts}</div>
          ${adminBtn}
        </div>
      </div>`;

    // Events
    container.querySelector(`#${containerId}-box`).onclick = e => {
      const dd = container.querySelector(`#${containerId}-dd`);
      dd.classList.toggle('open');
    };
    container.querySelectorAll('.ltag-x').forEach(x => {
      x.onclick = e => { e.stopPropagation(); selected = selected.filter(i => i !== x.dataset.init); render(); };
    });
    container.querySelectorAll('.lopt').forEach(opt => {
      opt.onclick = () => {
        const init = opt.dataset.init;
        if (selected.includes(init)) selected = selected.filter(i => i !== init);
        else selected.push(init);
        render();
      };
    });
    if (adminMode) {
      const addBtn = container.querySelector(`#${containerId}-add-lead-btn`);
      if (addBtn) addBtn.onclick = () => openGlobalAddLead(containerId, render);
    }
  }

  render();
  return () => selected;
}

/* ─── GLOBAL ADD LEAD MODAL ─── */
function openGlobalAddLead(returnContainerId, onDone) {
  let overlay = document.getElementById('global-add-lead');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'global-add-lead';
    overlay.className = 'mini-overlay';
    overlay.innerHTML = `
      <div class="mini-box">
        <div class="mini-title">Add New Lead</div>
        <div class="mini-sub">Admin only — adds person to the global roster.</div>
        <div class="form-group"><label class="form-label">Full Name *</label>
          <input class="form-input" id="gal-name" type="text" placeholder="e.g. Carlos Rivera"/></div>
        <div class="form-group"><label class="form-label">Role</label>
          <select class="form-select" id="gal-role">
            <option>Lead</option><option>Support</option><option>Keys</option>
            <option>Guitar</option><option>Drums</option><option>Bass</option>
          </select></div>
        <div class="form-group"><label class="form-label">Avatar Color</label>
          <select class="form-select" id="gal-color">
            <option value="lb-blue">Blue</option><option value="lb-green">Green</option>
            <option value="lb-purple">Purple</option><option value="lb-orange">Orange</option>
          </select></div>
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px">
          <button class="btn btn-ghost btn-sm" id="gal-cancel">Cancel</button>
          <button class="btn btn-primary btn-sm" id="gal-submit">Add Lead</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
  }
  overlay.classList.add('open');
  document.getElementById('gal-cancel').onclick = () => overlay.classList.remove('open');
  document.getElementById('gal-submit').onclick = () => {
    const name = document.getElementById('gal-name').value.trim();
    if (!name) { showToast('Enter a name.',''); return; }
    const initials = name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
    const role = document.getElementById('gal-role').value;
    const color = document.getElementById('gal-color').value;
    ALL_LEADS.push({ initials, name, role, color });
    overlay.classList.remove('open');
    document.getElementById('gal-name').value = '';
    if (onDone) onDone();
    showToast(`${name} added to roster.`, 'success');
  };
}
function buildColorWidget(containerId, initialColor, onChange) {
  const PRESETS = [
    "#159ad7",
    "#10b981",
    "#8b5cf6",
    "#f59e0b",
    "#ef4444",
    "#ec4899",
    "#6366f1",
    "#14b8a6",
    "#84cc16",
  ];

  const container = document.getElementById(containerId);
  let selected = initialColor || "#159ad7";

  container.innerHTML = `
    <div class="cp-wrap">
      <div class="cp-trigger">
        <div class="cp-swatch" style="background:${selected}"></div>
        <span class="cp-label">${selected}</span>
      </div>

      <div class="cp-dd">
        <div class="cp-tabs">
          <button class="cp-tab active" data-tab="presets">Presets</button>
          <button class="cp-tab" data-tab="custom">Custom</button>
        </div>

        <div class="cp-presets"></div>

        <div class="cp-custom">
          <input class="cp-hex" type="text" value="${selected}">
          <div class="cp-native">
            <input type="color" value="${selected}">
          </div>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector(".cp-wrap");
  const trigger = wrap.querySelector(".cp-trigger");
  const dd = wrap.querySelector(".cp-dd");
  const swatch = wrap.querySelector(".cp-swatch");
  const label = wrap.querySelector(".cp-label");
  const presetsEl = wrap.querySelector(".cp-presets");
  const tabs = wrap.querySelectorAll(".cp-tab");
  const customWrap = wrap.querySelector(".cp-custom");
  const hexInput = wrap.querySelector(".cp-hex");
  const colorInput = wrap.querySelector("input[type=color]");

  // build presets
  PRESETS.forEach((color) => {
    const div = document.createElement("div");
    div.className = "cp-preset";
    div.style.background = color;
    if (color === selected) div.classList.add("sel");

    div.onclick = () => {
      selected = color;
      updateUI();
    };
    presetsEl.appendChild(div);
  });

  function updateUI() {
    swatch.style.background = selected;
    label.textContent = selected;
    hexInput.value = selected;
    colorInput.value = selected;

    wrap.querySelectorAll(".cp-preset").forEach((p) => {
      p.classList.toggle("sel", p.style.background === selected);
    });

    if (onChange) onChange(selected);
  }

  // toggle dropdown
  trigger.onclick = () => dd.classList.toggle("open");

  // tabs
  tabs.forEach((tab) => {
    tab.onclick = () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      if (tab.dataset.tab === "custom") {
        customWrap.classList.add("open");
      } else {
        customWrap.classList.remove("open");
      }
    };
  });

  // custom inputs
  hexInput.oninput = () => {
    selected = hexInput.value;
    updateUI();
  };

  colorInput.oninput = () => {
    selected = colorInput.value;
    updateUI();
  };

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) dd.classList.remove("open");
  });

  return () => selected;
}
/* ─── THEME ─── */
function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('wt_theme', next);
  updateThemeIcon();
}
function updateThemeIcon() {
  document.querySelectorAll('.theme-icon').forEach(i => {
    i.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☾' : '☀';
  });
}

/* ─── LANGUAGE ─── */
let currentLang = localStorage.getItem('wt_lang') || 'en';
function toggleLang() {
  currentLang = currentLang === 'en' ? 'es' : 'en';
  localStorage.setItem('wt_lang', currentLang);
  applyLang();
}
function applyLang() {
  const label = document.getElementById('lang-label');
  if (label) label.textContent = currentLang === 'en' ? 'ES' : 'EN';
  document.querySelectorAll('[data-en]').forEach(el => {
    const val = el.getAttribute(`data-${currentLang}`);
    if (val) el.textContent = val;
  });
}

/* ─── MOBILE MENU ─── */
function toggleMenu() { document.getElementById('mobile-menu')?.classList.toggle('open'); }

/* ─── NAV AUTH STATE ─── */
function updateNav() {
  const actions = document.getElementById('nav-actions');
  if (!actions) return;
  if (isLoggedIn()) {
    const user = getUser();
    const adminLink = isAdmin() ? `<a href="admin.html" class="btn btn-ghost btn-sm" style="border-color:var(--green);color:var(--green-dark)">⚙ Admin</a>` : '';
    actions.innerHTML = `
      <button class="btn-theme" onclick="toggleTheme()"><span class="theme-icon">☀</span></button>
      <button class="btn-lang" onclick="toggleLang()"><span id="lang-label">${currentLang==='en'?'ES':'EN'}</span></button>
      ${adminLink}
      <div style="display:flex;align-items:center;gap:8px;background:var(--surface2);border:1px solid var(--border);border-radius:9px;padding:5px 12px 5px 5px">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700">${user.initials}</div>
        <span style="font-size:13px;font-weight:500;color:var(--text-muted);max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${user.email}</span>
      </div>
      <button onclick="logout()" class="btn btn-ghost btn-sm">Sign Out</button>`;
  }
  updateThemeIcon();
}

/* ─── TOAST ─── */
function showToast(msg, type = '') {
  let t = document.getElementById('global-toast');
  if (!t) { t = document.createElement('div'); t.id = 'global-toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.className = `toast ${type}`;
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => t.classList.remove('show'), 3200);
}

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('wt_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateNav();
  applyLang();
});

/* ═══════════════════════════════════════════════════════════
   SECTIONED LIST HELPERS  (added for v2)

   New list shape:
   {
     id, name, date, eventType, color, note, leads,
     listKey: "C",          // master key for whole set (nullable)
     sections: [
       { name: "Praise",   songs: [{ songId:1, keyOverride:null }] },
       { name: "Worship",  songs: [{ songId:2, keyOverride:"A"  }] },
       { name: "Offering", songs: [] }
     ]
   }
   "special" type uses a single section named "Set".
   Old flat lists (songs:[]) are migrated on first use.
═══════════════════════════════════════════════════════════ */

function ensureSectioned(list) {
  if (list.sections) return list;
  list.sections = [{
    name: 'Set',
    songs: (list.songs || []).map(sid => ({ songId: sid, keyOverride: null }))
  }];
  list.listKey = null;
  return list;
}

function listAllSongEntries(list) {
  const l = ensureSectioned(list);
  return l.sections.flatMap(sec => sec.songs);
}

// Chromatic key list used for transposition
const CHROMATIC = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

// Transpose a single chord symbol N semitones
function transposeChord(chord, steps) {
  if (!chord || steps === 0) return chord;
  return chord.replace(/[A-G](#|b)?/g, m => {
    const i = CHROMATIC.indexOf(m);
    return i < 0 ? m : CHROMATIC[(i + steps + 120) % 12];
  });
}

// Transpose a full chords array from one key to another
function transposeChordsToKey(chords, fromKey, toKey) {
  if (!fromKey || !toKey || fromKey === toKey) return chords;
  const steps = (CHROMATIC.indexOf(toKey) - CHROMATIC.indexOf(fromKey) + 12) % 12;
  if (steps === 0) return chords;
  return chords.map(sec => ({
    ...sec,
    lines: sec.lines.map(line => {
      if (line.note) return line;
      return {
        ...line,
        tokens: (line.tokens || []).map(tok => ({
          ...tok,
          chord: transposeChord(tok.chord, steps)
        }))
      };
    })
  }));
}

// Return the effective key for a song entry in a list
function resolveKey(list, songEntry) {
  if (songEntry.keyOverride) return songEntry.keyOverride;
  if (list.listKey) return list.listKey;
  const song = getSongById(songEntry.songId);
  return song ? song.key : 'C';
}
