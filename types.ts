export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  gender?: 'male' | 'female' | 'other';
  age?: number;
  bio?: string;
  tags?: string[];
  location?: string;
  following?: string[];
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  title: string;
  content: string;
  images: string[]; // Base64 or URL
  tags: string[];
  likes: number;
  city: string;
  category: string;
  createdAt: number;
}

export enum Category {
  OUTDOOR = '户外',
  FOOD = '美食',
  SPORTS = '运动',
  ENTERTAINMENT = '娱乐',
  STUDY = '学习',
  TRAVEL = '旅行',
  OTHER = '其他'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface DirectMessage {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: number;
  read: boolean;
}