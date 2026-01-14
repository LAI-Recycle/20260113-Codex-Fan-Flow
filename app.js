const DATA_PATH = 'data/seed';

const fallbackData = {
  users: [
    {
      user_id: 'u_alice',
      display_name: '佐藤美咲',
      city: '東京',
      location_consent: true,
      followed_idols: ['idol_1'],
      badges: ['シリーズ1コンプリート'],
      created_at: '2026-01-13T09:00:00Z'
    },
    {
      user_id: 'u_bob',
      display_name: '高橋蓮',
      city: '東京',
      location_consent: true,
      followed_idols: ['idol_1'],
      badges: [],
      created_at: '2026-01-13T09:10:00Z'
    },
    {
      user_id: 'u_chris',
      display_name: '小林隼人',
      city: '大阪',
      location_consent: false,
      followed_idols: ['idol_1'],
      badges: [],
      created_at: '2026-01-13T09:20:00Z'
    }
  ],
  idols: [
    {
      idol_id: 'idol_1',
      name: '星野ルナ',
      theme_color: 'gold'
    }
  ],
  catalog_items: [
    {
      item_id: 'item_card_001',
      idol_id: 'idol_1',
      series_id: 'シリーズ1',
      name: 'シリーズ1 カードA',
      type: 'card',
      rarity: 'common',
      image_url: 'https://example.com/items/item_card_001.png'
    },
    {
      item_id: 'item_card_002',
      idol_id: 'idol_1',
      series_id: 'シリーズ1',
      name: 'シリーズ1 カードB',
      type: 'card',
      rarity: 'common',
      image_url: 'https://example.com/items/item_card_002.png'
    },
    {
      item_id: 'item_standee_001',
      idol_id: 'idol_1',
      series_id: 'シリーズ1',
      name: 'シリーズ1 アクリルスタンドA',
      type: 'standee',
      rarity: 'rare',
      image_url: 'https://example.com/items/item_standee_001.png'
    },
    {
      item_id: 'item_card_003',
      idol_id: 'idol_1',
      series_id: 'シリーズ2',
      name: 'シリーズ2 カードA',
      type: 'card',
      rarity: 'ultra',
      image_url: 'https://example.com/items/item_card_003.png'
    }
  ],
  collections: [
    {
      collection_id: 'c_alice_001',
      user_id: 'u_alice',
      item_id: 'item_card_001',
      tag: 'open_to_trade',
      quantity: 2,
      note: 'ダブり',
      updated_at: '2026-01-13T10:00:00Z'
    },
    {
      collection_id: 'c_alice_002',
      user_id: 'u_alice',
      item_id: 'item_standee_001',
      tag: 'display_only',
      quantity: 1,
      note: '',
      updated_at: '2026-01-13T10:00:00Z'
    },
    {
      collection_id: 'c_bob_001',
      user_id: 'u_bob',
      item_id: 'item_card_002',
      tag: 'open_to_trade',
      quantity: 1,
      note: '',
      updated_at: '2026-01-13T10:05:00Z'
    },
    {
      collection_id: 'c_chris_001',
      user_id: 'u_chris',
      item_id: 'item_card_003',
      tag: 'display_only',
      quantity: 1,
      note: '',
      updated_at: '2026-01-13T10:10:00Z'
    }
  ],
  wishlist: [
    {
      wishlist_id: 'w_alice_001',
      user_id: 'u_alice',
      item_id: 'item_card_002',
      created_at: '2026-01-13T10:00:00Z'
    },
    {
      wishlist_id: 'w_bob_001',
      user_id: 'u_bob',
      item_id: 'item_card_001',
      created_at: '2026-01-13T10:05:00Z'
    }
  ],
  altar_layouts: [
    {
      layout_id: 'layout_alice_v1',
      user_id: 'u_alice',
      title: '美咲の祭壇',
      theme_color: 'gold',
      grid: [
        { slot: 'A1', item_id: 'item_card_001' },
        { slot: 'A2', item_id: 'item_standee_001' }
      ],
      updated_at: '2026-01-13T10:00:00Z'
    },
    {
      layout_id: 'layout_bob_v1',
      user_id: 'u_bob',
      title: '蓮の祭壇',
      theme_color: 'gold',
      grid: [
        { slot: 'A1', item_id: 'item_card_002' }
      ],
      updated_at: '2026-01-13T10:05:00Z'
    }
  ],
  activities: [
    {
      event_id: 'evt_001',
      user_id: 'u_alice',
      type: 'altar_updated',
      item_id: 'item_card_001',
      created_at: '2026-01-13T10:00:00Z'
    },
    {
      event_id: 'evt_002',
      user_id: 'u_bob',
      type: 'item_uploaded',
      item_id: 'item_card_002',
      created_at: '2026-01-13T10:05:00Z'
    }
  ],
  matches: [
    {
      match_id: 'match_001',
      user_a_id: 'u_alice',
      user_b_id: 'u_bob',
      item_a_id: 'item_card_001',
      item_b_id: 'item_card_002',
      city: '東京',
      status: 'active',
      created_at: '2026-01-13T10:06:00Z'
    }
  ]
};

const SLOT_ORDER = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3'];
const TAGS = [
  { id: 'all', label: '全部' },
  { id: 'open_to_trade', label: '開放交換' },
  { id: 'seeking_trade', label: '求換中' },
  { id: 'duplicate', label: '重複收藏' },
  { id: 'display_only', label: '僅供展示' }
];

const TAG_LABELS = {
  open_to_trade: '開放交換',
  seeking_trade: '求換中',
  duplicate: '重複收藏',
  display_only: '僅供展示'
};

const TYPE_LABELS = {
  card: '小卡',
  standee: '立牌',
  other: '其他'
};

const RARITY_LABELS = {
  common: '普通',
  rare: '稀有',
  ultra: '極稀有'
};

const EVENT_LABELS = {
  altar_updated: '更新祭壇',
  item_uploaded: '上傳收藏',
  rare_item_added: '新增稀有品'
};

const THEME_LABELS = {
  gold: '金色',
  ruby: '紅玉',
  aqua: '海藍'
};

const META_SEPARATOR = '・';

const THEME_MAP = {
  gold: { main: '#f2c14e', soft: '#fae5b6', deep: '#b9771c' },
  ruby: { main: '#f16a6a', soft: '#ffd0d0', deep: '#9d3030' },
  aqua: { main: '#45c1b4', soft: '#c9f1ec', deep: '#1d7368' },
  default: { main: '#f2c14e', soft: '#fae5b6', deep: '#b9771c' }
};

const state = {
  data: fallbackData,
  currentUserId: 'u_alice',
  currentIdolId: 'idol_1',
  filterTag: 'all',
  runtimeLayouts: {}
};

const selectors = {
  idolList: () => document.getElementById('idolList'),
  filterChips: () => document.getElementById('filterChips'),
  statGrid: () => document.getElementById('statGrid'),
  altarGrid: () => document.getElementById('altarGrid'),
  matchList: () => document.getElementById('matchList'),
  wishlist: () => document.getElementById('wishlist'),
  catalogHighlights: () => document.getElementById('catalogHighlights'),
  activityFeed: () => document.getElementById('activityFeed'),
  heroTitle: () => document.getElementById('heroTitle'),
  heroSubtitle: () => document.getElementById('heroSubtitle'),
  userChip: () => document.getElementById('userChip'),
  modal: () => document.getElementById('itemModal'),
  modalContent: () => document.getElementById('modalContent')
};

function formatTitle(text = '') {
  return String(text)
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function getTypeLabel(type) {
  return TYPE_LABELS[type] || formatTitle(type);
}

function getRarityLabel(rarity) {
  return RARITY_LABELS[rarity] || formatTitle(rarity);
}

function getThemeLabel(theme) {
  return THEME_LABELS[theme] || formatTitle(theme);
}

function getEventLabel(eventType) {
  return EVENT_LABELS[eventType] || formatTitle(eventType);
}

function getSeriesLabel(seriesId) {
  if (!seriesId) return '未分類';
  return String(seriesId);
}

async function loadJson(path, fallback) {
  try {
    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error('Failed to load');
    }
    return await response.json();
  } catch (error) {
    return fallback;
  }
}

async function loadAllData() {
  const [users, idols, catalog_items, collections, wishlist, altar_layouts, activities, matches] =
    await Promise.all([
      loadJson(`${DATA_PATH}/users.json`, fallbackData.users),
      loadJson(`${DATA_PATH}/idols.json`, fallbackData.idols),
      loadJson(`${DATA_PATH}/catalog_items.json`, fallbackData.catalog_items),
      loadJson(`${DATA_PATH}/collections.json`, fallbackData.collections),
      loadJson(`${DATA_PATH}/wishlist.json`, fallbackData.wishlist),
      loadJson(`${DATA_PATH}/altar_layouts.json`, fallbackData.altar_layouts),
      loadJson(`${DATA_PATH}/activities.json`, fallbackData.activities),
      loadJson(`${DATA_PATH}/matches.json`, fallbackData.matches)
    ]);

  return {
    users,
    idols,
    catalog_items,
    collections,
    wishlist,
    altar_layouts,
    activities,
    matches
  };
}

function applyTheme() {
  const idol = state.data.idols.find((entry) => entry.idol_id === state.currentIdolId);
  const theme = THEME_MAP[idol?.theme_color] || THEME_MAP.default;
  document.documentElement.style.setProperty('--theme', theme.main);
  document.documentElement.style.setProperty('--theme-soft', theme.soft);
  document.documentElement.style.setProperty('--theme-deep', theme.deep);
}

function getUser(userId) {
  return state.data.users.find((user) => user.user_id === userId);
}

function getItem(itemId) {
  return state.data.catalog_items.find((item) => item.item_id === itemId);
}

function getUserCollection(userId) {
  return state.data.collections.filter((entry) => entry.user_id === userId);
}

function getWishlist(userId) {
  return state.data.wishlist.filter((entry) => entry.user_id === userId);
}

function getLayoutMap(userId) {
  if (!state.runtimeLayouts[userId]) {
    const layout = state.data.altar_layouts.find((entry) => entry.user_id === userId);
    const map = {};
    SLOT_ORDER.forEach((slot) => {
      map[slot] = null;
    });
    layout?.grid?.forEach((entry) => {
      map[entry.slot] = entry.item_id;
    });
    state.runtimeLayouts[userId] = map;
  }
  return state.runtimeLayouts[userId];
}

function setCollectionTag(userId, itemId, tag) {
  const entry = state.data.collections.find(
    (collection) => collection.user_id === userId && collection.item_id === itemId
  );
  if (entry) {
    entry.tag = tag;
    entry.updated_at = new Date().toISOString();
  }
}

function renderUser() {
  const user = getUser(state.currentUserId);
  const userChip = selectors.userChip();
  if (!userChip || !user) return;
  userChip.querySelector('.avatar').textContent = user.display_name.slice(0, 1);
  userChip.querySelector('.user-name').textContent = user.display_name;
  userChip.querySelector('.user-city').textContent = user.city;
}

function renderHero() {
  const idol = state.data.idols.find((entry) => entry.idol_id === state.currentIdolId);
  const heroTitle = selectors.heroTitle();
  const heroSubtitle = selectors.heroSubtitle();
  const heroCardTitle = document.querySelector('.hero-title');
  const heroHighlight = document.querySelector('.hero-highlight');
  if (idol && heroTitle && heroSubtitle) {
    heroTitle.textContent = `為${idol.name}打造應援祭壇`;
    heroSubtitle.textContent =
      '同步官方圖鑑、整理祭壇佈局，讓智能媒合在你瀏覽時自動運作。';
    if (heroCardTitle) heroCardTitle.textContent = idol.name;
    if (heroHighlight) heroHighlight.textContent = `主題色 ${getThemeLabel(idol.theme_color)}`;
  }
}

function renderIdols() {
  const container = selectors.idolList();
  if (!container) return;
  container.innerHTML = '';
  state.data.idols.forEach((idol) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `idol-btn${idol.idol_id === state.currentIdolId ? ' active' : ''}`;
    button.innerHTML = `<span>${idol.name}</span><span>${getThemeLabel(idol.theme_color)}</span>`;
    button.addEventListener('click', () => {
      state.currentIdolId = idol.idol_id;
      applyTheme();
      renderAll();
    });
    container.appendChild(button);
  });
}

function renderFilters() {
  const container = selectors.filterChips();
  if (!container) return;
  container.innerHTML = '';
  TAGS.forEach((tag) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `chip${state.filterTag === tag.id ? ' active' : ''}`;
    chip.textContent = tag.label;
    chip.addEventListener('click', () => {
      state.filterTag = tag.id;
      renderAltar();
      renderFilters();
    });
    container.appendChild(chip);
  });
}

function renderStats() {
  const container = selectors.statGrid();
  if (!container) return;
  const collection = getUserCollection(state.currentUserId);
  const totalItems = collection.length;
  const openTrades = collection.filter((item) => item.tag === 'open_to_trade').length;
  const duplicates = collection.filter((item) => item.quantity > 1 || item.tag === 'duplicate').length;
  const wishlistCount = getWishlist(state.currentUserId).length;

  const stats = [
    { label: '收藏數', value: totalItems },
    { label: '開放交換', value: openTrades },
    { label: '重複收藏', value: duplicates },
    { label: '願望清單', value: wishlistCount }
  ];

  container.innerHTML = '';
  stats.forEach((stat) => {
    const card = document.createElement('div');
    card.className = 'stat';
    card.innerHTML = `<div class="stat-value">${stat.value}</div><div class="stat-label">${stat.label}</div>`;
    container.appendChild(card);
  });
}

function renderAltar() {
  const container = selectors.altarGrid();
  if (!container) return;
  const layoutMap = getLayoutMap(state.currentUserId);
  const collection = getUserCollection(state.currentUserId);

  container.innerHTML = '';
  SLOT_ORDER.forEach((slot, index) => {
    const itemId = layoutMap[slot];
    const item = itemId ? getItem(itemId) : null;
    const collectionEntry = item
      ? collection.find((entry) => entry.item_id === item.item_id)
      : null;
    const tag = collectionEntry?.tag || 'display_only';

    const card = document.createElement('div');
    card.className = 'card';
    card.style.setProperty('--delay', `${index * 40}ms`);
    card.dataset.slot = slot;

    if (!item) {
      card.classList.add('card--empty');
      card.textContent = '拖放收藏到這裡';
    } else {
      if (state.filterTag !== 'all' && state.filterTag !== tag) {
        card.classList.add('card--muted');
      }
      card.dataset.itemId = item.item_id;
      card.draggable = true;
      card.innerHTML = `
        <div class="card-art" data-rarity="${item.rarity}">${getTypeLabel(item.type)}</div>
        <div class="card-title">${item.name}</div>
        <div class="card-meta">${getSeriesLabel(item.series_id)} ${META_SEPARATOR} ${getTypeLabel(item.type)}</div>
        <div class="badge tag-${tag}">${TAG_LABELS[tag] || '僅供展示'}</div>
        ${collectionEntry?.quantity > 1 ? `<div class="badge">數量 ${collectionEntry.quantity}</div>` : ''}
      `;
      card.addEventListener('click', () => openModal(item.item_id));
    }

    container.appendChild(card);
  });

  attachDragAndDrop(container);
}

function attachDragAndDrop(container) {
  if (container.dataset.dndBound === 'true') return;
  container.dataset.dndBound = 'true';
  let dragSlot = null;

  container.addEventListener('dragstart', (event) => {
    const card = event.target.closest('.card');
    if (!card || card.classList.contains('card--empty')) return;
    dragSlot = card.dataset.slot;
    event.dataTransfer.setData('text/plain', dragSlot);
    event.dataTransfer.effectAllowed = 'move';
    card.classList.add('dragging');
  });

  container.addEventListener('dragend', (event) => {
    const card = event.target.closest('.card');
    if (card) card.classList.remove('dragging');
    dragSlot = null;
    container.querySelectorAll('.card').forEach((node) => node.classList.remove('drop-target'));
  });

  container.addEventListener('dragover', (event) => {
    const card = event.target.closest('.card');
    if (!card) return;
    event.preventDefault();
    container.querySelectorAll('.card').forEach((node) => node.classList.remove('drop-target'));
    card.classList.add('drop-target');
  });

  container.addEventListener('drop', (event) => {
    const card = event.target.closest('.card');
    if (!card) return;
    event.preventDefault();
    const targetSlot = card.dataset.slot;
    if (!dragSlot || !targetSlot || dragSlot === targetSlot) return;
    const layoutMap = getLayoutMap(state.currentUserId);
    const temp = layoutMap[dragSlot];
    layoutMap[dragSlot] = layoutMap[targetSlot];
    layoutMap[targetSlot] = temp;
    renderAltar();
  });
}

function renderMatches() {
  const container = selectors.matchList();
  if (!container) return;
  container.innerHTML = '';

  const matches = state.data.matches.filter(
    (match) => match.user_a_id === state.currentUserId || match.user_b_id === state.currentUserId
  );

  if (!matches.length) {
    container.innerHTML = '<div class="match-card">尚無完美媒合。</div>';
    return;
  }

  matches.forEach((match) => {
    const isUserA = match.user_a_id === state.currentUserId;
    const counterpart = getUser(isUserA ? match.user_b_id : match.user_a_id);
    const userItem = getItem(isUserA ? match.item_a_id : match.item_b_id);
    const counterItem = getItem(isUserA ? match.item_b_id : match.item_a_id);

    const card = document.createElement('div');
    card.className = 'match-card';
    card.innerHTML = `
      <h4>${counterpart?.display_name || '收藏家'} ${META_SEPARATOR} ${match.city || '不限城市'}</h4>
      <div class="match-meta">你提供：${userItem?.name || '品項'}</div>
      <div class="match-meta">對方提供：${counterItem?.name || '品項'}</div>
      <div class="modal-actions">
        <button class="action-btn" type="button">發起交換</button>
        <button class="ghost-btn" type="button">忽略</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderWishlist() {
  const container = selectors.wishlist();
  if (!container) return;
  const wishlist = getWishlist(state.currentUserId);
  container.innerHTML = '';

  if (!wishlist.length) {
    container.innerHTML = '<div class="wishlist-item">願望清單尚未新增。</div>';
    return;
  }

  wishlist.forEach((entry) => {
    const item = getItem(entry.item_id);
    const row = document.createElement('div');
    row.className = 'wishlist-item';
    row.innerHTML = `
      <strong>${item?.name || '未知品項'}</strong>
      <div class="feed-meta">${getTypeLabel(item?.type || 'other')} ${META_SEPARATOR} ${getSeriesLabel(item?.series_id || '')}</div>
      <div class="modal-actions">
        <button class="ghost-btn" type="button">詢問交換</button>
      </div>
    `;
    container.appendChild(row);
  });
}

function renderCatalogHighlights() {
  const container = selectors.catalogHighlights();
  if (!container) return;
  container.innerHTML = '';
  const highlights = state.data.catalog_items.slice(0, 3);
  highlights.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'catalog-item';
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <div class="feed-meta">${getSeriesLabel(item.series_id)}</div>
      </div>
      <span>${getRarityLabel(item.rarity)}</span>
    `;
    container.appendChild(row);
  });
}

function renderFeed() {
  const container = selectors.activityFeed();
  if (!container) return;
  container.innerHTML = '';
  state.data.activities.forEach((event) => {
    const user = getUser(event.user_id);
    const item = getItem(event.item_id);
    const row = document.createElement('div');
    row.className = 'feed-item';
    row.innerHTML = `
      <div>
        <strong>${user?.display_name || '收藏家'} ${getEventLabel(event.type)}</strong>
        <div class="feed-meta">${item?.name || '品項'} ${META_SEPARATOR} ${new Date(event.created_at).toLocaleString('zh-TW')}</div>
      </div>
      <span class="badge">${getRarityLabel(item?.rarity || 'common')}</span>
    `;
    container.appendChild(row);
  });
}

function openModal(itemId) {
  const modal = selectors.modal();
  const content = selectors.modalContent();
  if (!modal || !content) return;
  const item = getItem(itemId);
  const collectionEntry = state.data.collections.find(
    (entry) => entry.user_id === state.currentUserId && entry.item_id === itemId
  );
  if (!item) return;

  const tag = collectionEntry?.tag || 'display_only';
  const quantity = collectionEntry?.quantity || 1;

  content.innerHTML = `
    <h3>${item.name}</h3>
    <div class="card-meta">${getSeriesLabel(item.series_id)} ${META_SEPARATOR} ${getTypeLabel(item.type)} ${META_SEPARATOR} ${getRarityLabel(item.rarity)}</div>
    <div class="hero-tags">
      <span class="badge tag-${tag}">${TAG_LABELS[tag] || '僅供展示'}</span>
      <span class="badge">數量 ${quantity}</span>
    </div>
    <p class="hero-note">可附上實體細節影片或心得，提升交換信任感。</p>
    <div class="card-art" data-rarity="${item.rarity}">預覽</div>
    <div class="modal-actions">
      <button class="ghost-btn" type="button" data-tag="display_only">僅供展示</button>
      <button class="ghost-btn" type="button" data-tag="open_to_trade">開放交換</button>
      <button class="ghost-btn" type="button" data-tag="seeking_trade">求換中</button>
      <button class="ghost-btn" type="button" data-tag="duplicate">重複收藏</button>
    </div>
  `;

  content.querySelectorAll('[data-tag]').forEach((button) => {
    button.addEventListener('click', () => {
      const nextTag = button.dataset.tag;
      setCollectionTag(state.currentUserId, itemId, nextTag);
      renderStats();
      renderAltar();
      openModal(itemId);
    });
  });

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const modal = selectors.modal();
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

function bindModal() {
  const modal = selectors.modal();
  if (!modal) return;
  modal.addEventListener('click', (event) => {
    const target = event.target;
    if (target.dataset.close) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
}

function renderAll() {
  renderUser();
  renderHero();
  renderIdols();
  renderFilters();
  renderStats();
  renderAltar();
  renderMatches();
  renderWishlist();
  renderCatalogHighlights();
  renderFeed();
}

async function init() {
  state.data = await loadAllData();
  state.currentUserId = state.data.users[0]?.user_id || state.currentUserId;
  state.currentIdolId = state.data.idols[0]?.idol_id || state.currentIdolId;
  applyTheme();
  renderAll();
  bindModal();
}

document.addEventListener('DOMContentLoaded', init);
