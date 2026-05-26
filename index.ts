export type Agency = 'SM' | 'YG' | 'JYP' | 'HYBE';
export type Gender = 'male' | 'female';
export type CareerType = 'solo' | 'group';

export interface Profile {
  name: string;
  fanName: string;
  avatar: string;
  level: number;
  exp: number;
  followers: number;
  age: number;
  country: string;
  company: Agency;
  mbti?: string;
  gender: Gender;
  debutYears: number;
  careerType: CareerType;
}

export const AGENCIES: Agency[] = ['SM', 'YG', 'JYP', 'HYBE'];

export const MBTI_OPTIONS = [
  'INTJ', 'INTP', 'ENTJ', 'ENTP',
  'INFJ', 'INFP', 'ENFJ', 'ENFP',
  'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
  'ISTP', 'ISFP', 'ESTP', 'ESFP',
] as const;

export type WeiboFanTag = 'momo' | 'duwei' | 'fuwei' | 'yitiji';

export interface WeiboPost {
  id: string;
  content: string;
  images: string[];
  /** 配图：自选表情（无外链图） */
  stickerEmoji?: string;
  timestamp: number;
  likes: number;
  comments: Comment[];
  reposts: number;
}

export interface Comment {
  id: string;
  user: string;
  content: string;
  timestamp: number;
  replies?: Comment[];
  /** 微博评论区粉丝身份标签 */
  fanTag?: WeiboFanTag;
}

export type ScheduleType = 'dance' | 'vocal' | 'endorsement' | 'event' | 'drama' | 'rest';

export interface Schedule {
  id: string;
  title: string;
  time: string;
  location: string;
  type: ScheduleType;
}

export type InsPostType = 'photo' | 'text';

export interface InsPost {
  id: string;
  type: InsPostType;
  imageUrl?: string;
  /** 发照片时用户自选的小表情（无外链图） */
  stickerEmoji?: string;
  caption: string;
  timestamp: number;
  likes: number;
  reposts: number;
  comments: Comment[];
}

export interface BubbleMessage {
  id: string;
  sender: 'idol' | 'fan';
  content: string;
  timestamp: number;
  fanName?: string;
}

export interface FanLetter {
  id: string;
  sender: string;
  content: string;
  timestamp: number;
  isRead: boolean;
}

export type InboxContactType = 'fan' | 'agent' | 'stalker' | 'stranger';

export interface InboxMessage {
  id: string;
  sender: 'them' | 'me';
  content: string;
  timestamp: number;
}

export interface InboxThread {
  id: string;
  contactName: string;
  contactType: InboxContactType;
  lastMessage: string;
  timestamp: number;
  unread: number;
  messages: InboxMessage[];
}

export interface HotSearch {
  id: string;
  topic: string;
  heat: number;
  rank: number;
}

export interface VideoSignGift {
  id: string;
  emoji: string;
  name: string;
}

export interface VideoSignFan {
  id: string;
  fanName: string;
  albumCount: number;
  wish: string;
  gift?: VideoSignGift;
}

export interface VideoSignStats {
  totalSigned: number;
  sessionsCompleted: number;
  giftsGiven: number;
}

export interface SecretPartner {
  id: string;
  name: string;
  emoji: string;
  company: string;
  role: string;
  tagline: string;
  /** 用户自定义的恋爱对象 */
  custom?: boolean;
}

export interface SecretRomanceMessage {
  id: string;
  sender: 'me' | 'partner';
  content: string;
  timestamp: number;
}

export interface SecretRomanceState {
  partner: SecretPartner | null;
  affection: number;
  exposure: number;
  messages: SecretRomanceMessage[];
  togetherDays: number;
  startedAt: number | null;
}

export interface ConcertVenue {
  id: string;
  name: string;
  city: string;
  capacity: number;
  emoji: string;
}

export interface ConcertStats {
  totalShows: number;
  totalAudience: number;
  encores: number;
}

export type BodyStatKey = 'stamina' | 'mental' | 'vocal' | 'sleep';

export interface BodyConditionState {
  stamina: number;
  mental: number;
  vocal: number;
  sleep: number;
  lastUpdated: number;
}

export interface LivePlatform {
  id: string;
  name: string;
  emoji: string;
  baseViewers: number;
  desc: string;
}

export interface LiveStats {
  totalStreams: number;
  peakViewers: number;
  totalLikes: number;
}

export interface LiveDanmaku {
  id: string;
  user: string;
  content: string;
}
