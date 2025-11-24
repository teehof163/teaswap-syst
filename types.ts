export enum TeaCategory {
  GREEN = '綠茶',
  BLACK = '紅茶',
  OOLONG = '烏龍茶',
  WHITE = '白茶',
  PUERH = '黑茶/普洱',
  ORANGE = '橙茶',
  YELLOW = '黃茶',
  FLOWER = '花草茶',
  OTHER = '其他',
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
}

export interface Tea {
  id: string;
  ownerId: string;
  name: string;
  category: TeaCategory;
  origin?: string;
  year?: string;
  isAvailable: boolean;
  note: string;
  createdAt: number;
}

export enum ExchangeStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
}

export interface ExchangeRequest {
  id: string;
  requesterId: string;
  receiverId: string;
  requesterTeaId: string; // The tea offered
  requestedTeaId: string; // The tea wanted
  status: ExchangeStatus;
  message?: string;
  createdAt: number;
}

export interface GlobalState {
  currentUser: User | null;
  users: User[];
  teas: Tea[];
  exchanges: ExchangeRequest[];
}