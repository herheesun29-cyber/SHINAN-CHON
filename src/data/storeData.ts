import { StoreBranch, Review, GiftItem } from '../types';

import hanokImg from '../assets/images/namdoga_hanok_interior_1786426371682.jpg';
import heroImg from '../assets/images/namdoga_hero_banner_1786426320658.jpg';
import hongeoImg from '../assets/images/hongeo_samhap_dish_1786426346890.jpg';
import nakjiImg from '../assets/images/regenerated_image_1786431867139.png';
import nakjiGguriImg from '../assets/images/regenerated_image_1786432157620.jpg';

export const STORE_BRANCHES: StoreBranch[] = [
  {
    id: 'sinanchon-main',
    name: '신안촌 본점',
    subtitle: '서울 종로 사직로에서 만나는 넉넉하고 정갈한 남도토속음식점',
    address: '서울시 종로구 사직로12길 8 (지번: 서울시 종로구 내자동 152)',
    phone: '02-725-7744 (네이버 0507-1418-7744)',
    hours: '월~금 11:45 - 21:30 (브레이크 15:00 - 17:00 / 라스트오더 20:20) | 토 12:00 - 19:30 (라스트오더 18:20) | 일요일 정기휴무',
    parking: '매장 주변 주차 제한적 (대중교통 및 인근 유료주차장 이용 권장)',
    roomInfo: '가족 식사, 직장 모임, 손님 접대를 위한 편안하고 정갈한 룸 및 한 상 차림석',
    image: hanokImg,
    mapCoordinates: { lat: 37.5765, lng: 126.9712 },
    highlights: ['종로·경복궁 인근 대표 남도 한정식', '산낙지 & 낙지꾸리 정통 토속 손맛', '가족 모임 및 비즈니스 접대룸']
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    userName: '김민수 손님 (종로)',
    rating: 5,
    date: '2026. 08. 06',
    branchName: '신안촌 본점',
    menuOrdered: '산낙지 & 낙지꾸리',
    comment: '종로 사직로 신안촌 본점에서 모임을 가졌는데 산낙지의 참맛과 낙지꾸리의 은은한 직화 향이 일품이었습니다. 남도의 따뜻한 정성이 느껴지는 한 상이었습니다.',
    verifiedDining: true
  },
  {
    id: 'rev-2',
    userName: '이정희 손님 (경복궁)',
    rating: 5,
    date: '2026. 08. 01',
    branchName: '신안촌 본점',
    menuOrdered: '영란정식 & 연포탕',
    comment: '부모님 환갑 식사 자리로 영란정식을 예약했습니다. 정갈한 남도 찬과 연포탕의 깊은 국물 덕분에 온 가족이 너무나 기분 좋게 머물다 갑니다.',
    verifiedDining: true
  },
  {
    id: 'rev-3',
    userName: '박상현 손님 (서촌)',
    rating: 5,
    date: '2026. 07. 25',
    branchName: '신안촌 본점',
    menuOrdered: '선 코스 (석식)',
    comment: '직장 바이어 모시는 자리였는데 음식 하나하나 성의 있고 친절하게 맞아주셔서 성공적으로 식사를 마쳤습니다. 종로 최고의 남도 한정식집입니다.',
    verifiedDining: true
  }
];

export const GIFT_ITEMS: GiftItem[] = [
  {
    id: 'gift-1',
    name: '신안촌 명품 낙지꾸리 선물세트',
    price: 66000,
    desc: '신안촌의 시그니처 대표 낙지 메뉴를 정성껏 담아 전하는 남도 명품 선물',
    contents: ['손질 산낙지/낙지꾸리 팩', '신안촌 특제 양념장', '보냉 수제 패키지'],
    image: nakjiGguriImg,
    badge: '대표 추천'
  },
  {
    id: 'gift-2',
    name: '신안촌 모바일 식사 상품권 (10만원)',
    price: 100000,
    desc: '소중한 분께 소중한 식사 자리를 전하는 신안촌 본점 전용 식사권',
    contents: ['신안촌 본점 10만원 모바일 상품권', '감사 메시지 카드'],
    image: hanokImg,
    badge: '인기'
  }
];
