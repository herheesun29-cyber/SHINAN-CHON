export type ActiveTab = 'home' | 'story' | 'menu' | 'seasonal' | 'blog' | 'space' | 'reservation' | 'gift';

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export interface MenuItem {
  id: string;
  name: string;
  hanjaName?: string;
  category: 'signature' | 'seasonal' | 'fullcourse' | 'a-la-carte' | 'liquor';
  season?: Season;
  price: number;
  shortDesc: string;
  fullStory: string;
  ingredients: string[];
  pairingLiquor: string;
  image: string;
  isPopular?: boolean;
  isSeasonal?: boolean;
  caloriesInfo?: string;
  originInfo: string;
  prepMethod?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  category: '원재료 이야기' | '장인의 손길' | '계절 절기' | '남도 여행기' | '셰프의 노트';
  date: string;
  author: string;
  authorRole: string;
  readTime: string;
  thumbnail: string;
  heroImage: string;
  summary: string;
  content: string[];
  tags: string[];
  relatedMenuIds?: string[];
  likes: number;
}

export interface StoreBranch {
  id: string;
  name: string;
  subtitle: string;
  address: string;
  phone: string;
  hours: string;
  parking: string;
  roomInfo: string;
  image: string;
  mapCoordinates: { lat: number; lng: number };
  highlights: string[];
}

export interface ReservationData {
  branchId: string;
  date: string;
  time: string;
  guests: number;
  roomType: 'hall' | 'private_room' | 'court_room';
  preOrderMenuIds: string[];
  name: string;
  phone: string;
  email: string;
  specialRequests: string;
  reservationCode?: string;
  createdAt?: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  branchName: string;
  menuOrdered: string;
  comment: string;
  userAvatar?: string;
  verifiedDining: boolean;
}

export interface GiftItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  desc: string;
  contents: string[];
  image: string;
  badge?: string;
}
