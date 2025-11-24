import { ExchangeRequest, ExchangeStatus, GlobalState, Tea, TeaCategory, User } from '../types';

const STORAGE_KEY = 'teaswap_data_v1';

// Initial Mock Data
const MOCK_USERS: User[] = [
  { id: 'u1', name: '茶葉新手', email: 'newbie@tea.com', avatarUrl: 'https://picsum.photos/seed/u1/200' },
  { id: 'u2', name: '老茶鬼', email: 'master@tea.com', avatarUrl: 'https://picsum.photos/seed/u2/200' },
  { id: 'u3', name: '高山隱士', email: 'hermit@tea.com', avatarUrl: 'https://picsum.photos/seed/u3/200' },
];

const MOCK_TEAS: Tea[] = [
  {
    id: 't1',
    ownerId: 'u2',
    name: '2008 老班章古樹',
    category: TeaCategory.PUERH,
    origin: '雲南',
    year: '2008',
    isAvailable: true,
    note: '霸氣十足，回甘強烈，僅存少量分享。',
    createdAt: Date.now() - 10000000,
  },
  {
    id: 't2',
    ownerId: 'u2',
    name: '正岩大紅袍',
    category: TeaCategory.OOLONG,
    origin: '武夷山',
    year: '2023',
    isAvailable: true,
    note: '岩韻明顯，火工到位。',
    createdAt: Date.now() - 5000000,
  },
  {
    id: 't3',
    ownerId: 'u3',
    name: '阿里山珠露',
    category: TeaCategory.OOLONG,
    origin: '台灣嘉義',
    year: '2024 春',
    isAvailable: true,
    note: '清香型，高山氣韻佳。',
    createdAt: Date.now() - 2000000,
  },
  {
    id: 't4',
    ownerId: 'u3',
    name: '日月潭紅玉 18 號',
    category: TeaCategory.BLACK,
    origin: '台灣南投',
    year: '2023 夏',
    isAvailable: false,
    note: '薄荷肉桂香，非常經典。',
    createdAt: Date.now() - 1000000,
  },
];

const INITIAL_STATE: GlobalState = {
  currentUser: MOCK_USERS[0], // Default log in as 'u1'
  users: MOCK_USERS,
  teas: MOCK_TEAS,
  exchanges: [],
};

export const getStorageData = (): GlobalState => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
  // Initialize if empty
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
  return INITIAL_STATE;
};

export const saveStorageData = (state: GlobalState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const generateId = () => Math.random().toString(36).substr(2, 9);

// Helper to reset data for demo purposes
export const resetStorage = () => {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
};