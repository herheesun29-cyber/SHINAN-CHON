import { MenuItem } from '../types';

// Image references
import nakjiImg from '../assets/images/regenerated_image_1786431867139.png';
import nakjiGguriImg from '../assets/images/regenerated_image_1786432157620.jpg';
import hongeoImg from '../assets/images/hongeo_samhap_dish_1786426346890.jpg';
import springSoupImg from '../assets/images/seasonal_spring_table_1786426359509.jpg';
import heroBannerImg from '../assets/images/namdoga_hero_banner_1786426320658.jpg';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'sannakji',
    name: '산낙지',
    hanjaName: '生絡締',
    category: 'signature',
    price: 60000,
    shortDesc: '산낙지의 생동감과 식감을 즐길 수 있는 신안촌의 대표 메뉴입니다.',
    fullStory: '신안촌 본점의 산낙지는 신선함과 쫄깃한 식감을 살려 한 상 정성껏 준비합니다. 싱싱한 남도 갯벌 산낙지의 생동감을 그대로 식탁에서 만나보실 수 있는 대표 요리입니다.',
    ingredients: ['국내산 싱싱한 산낙지', '참기름', '깨소금', '마늘'],
    pairingLiquor: '남도 전통주 / 소주 / 막걸리',
    image: nakjiImg,
    isPopular: true,
    originInfo: '낙지: 국내산 (전남 신안/무안/벌교)',
    prepMethod: '제공 단위와 세부 구성은 주문 전에 매장으로 문의해 주세요.'
  },
  {
    id: 'nakji-gguri',
    name: '낙지꾸리',
    hanjaName: '絡締燒',
    category: 'signature',
    price: 66000,
    shortDesc: '산낙지를 참기름양념에 발라 불맛내어 구운 바비큐맛',
    fullStory: '산낙지를 참기름양념에 발라 불맛내어 구운 바비큐맛으로, 신안촌을 찾는 식객들이 가장 애정하는 대표 낙지 요리입니다.',
    ingredients: ['국내산 산낙지', '참기름 양념', '직화 불맛 바비큐 구이'],
    pairingLiquor: '남도 약주 / 한산 소곡주',
    image: nakjiGguriImg,
    isPopular: true,
    originInfo: '낙지: 국내산 (전남 신안/무안)',
    prepMethod: '조리 방식, 제공 단위와 곁들임 구성은 매장 안내를 확인해 주세요.'
  },
  {
    id: 'yeongran-jeongsik',
    name: '영란정식',
    hanjaName: '榮蘭 定食',
    category: 'fullcourse',
    price: 35000,
    shortDesc: '정갈한 남도 찬과 메인 요리가 어우러지는 영란정식 (3인부터 주문 가능)',
    fullStory: '신안촌의 대표 한정식 상차림으로, 다채롭고 정갈한 남도 토속 반찬과 메인 요리가 정성스레 제공됩니다. 모임과 가족 식사에 적합한 정식입니다.',
    ingredients: ['남도 토속 찬 10여 종', '제철 국/탕', '메인 낙지 요리', '계절 나물'],
    pairingLiquor: '남도 막걸리',
    image: heroBannerImg,
    isPopular: true,
    originInfo: '국내산 원재료 사용',
    prepMethod: '3인부터 주문 가능합니다.'
  },
  {
    id: 'nakji-gguri-jeongsik',
    name: '낙지꾸리정식 (2인 런치)',
    hanjaName: '絡締燒 定食',
    category: 'fullcourse',
    price: 90000,
    shortDesc: '점심 특선으로 낙지꾸리와 알찬 남도 한 상을 즐기는 2인 런치 정식',
    fullStory: '신안촌의 자랑 낙지꾸리를 점심시간에 풍성한 남도 반찬들과 함께 코스 형태로 즐기실 수 있는 프리미엄 2인 런치 정식입니다.',
    ingredients: ['신안촌 낙지꾸리 (2인)', '남도 토속 반찬', '진한 찌개/탕', '계절 후식'],
    pairingLiquor: '청주 / 소주',
    image: nakjiGguriImg,
    originInfo: '낙지: 국내산',
    prepMethod: '2인 런치 전용 메뉴입니다.'
  },
  {
    id: 'seon-course',
    name: '선 코스 (석식)',
    hanjaName: '仙 滿餐 코스',
    category: 'fullcourse',
    price: 77000,
    shortDesc: '소중한 분을 모시는 저녁 자리를 위한 기품 있는 신안촌 풀 코스 (석식 4인부터 가능)',
    fullStory: '비즈니스 접대 및 귀한 가족 모임에 최적화된 저녁 선(仙) 코스입니다. 산낙지, 낙지꾸리, 주요 남도 요리와 계절 탕이 순서대로 정갈하게 차려집니다.',
    ingredients: ['산낙지', '낙지꾸리', '계절 남도 요리', '특제 탕/찌개', '정갈한 찬'],
    pairingLiquor: '프리미엄 전통주',
    image: hongeoImg,
    originInfo: '국내산 산지 직송 원재료',
    prepMethod: '석식 4인부터 주문 가능합니다.'
  },
  {
    id: 'yeonpo-tang',
    name: '(특&生) 낙지 연포탕',
    hanjaName: '特 生 絡締 軟泡湯',
    category: 'a-la-carte',
    price: 26000,
    shortDesc: '싱싱한 생낙지를 통째로 넣어 시원하고 깊은 국물 맛을 내는 낙지 연포탕',
    fullStory: '깨끗한 디포리와 무, 미나리를 넣은 시원한 육수에 싱싱한 생낙지를 즉석에서 살짝 익혀 담백하고 은은한 감칠맛을 전하는 보양 탕입니다.',
    ingredients: ['국내산 생낙지', '청정 미나리', '무', '디포리 육수'],
    pairingLiquor: '소주 / 약주',
    image: springSoupImg,
    isPopular: true,
    originInfo: '낙지: 국내산 생물',
    prepMethod: '1인 식사 및 정식 추가 요리로 인기가 높습니다.'
  },
  {
    id: 'spring-dodari',
    name: '봄 도다리쑥국',
    hanjaName: '春 魚蒿湯',
    category: 'seasonal',
    season: 'spring',
    price: 32000,
    shortDesc: '봄철 살이 오른 도다리와 해풍 쑥으로 향긋하게 끓여낸 신안촌 봄 보양국',
    fullStory: '봄 도다리의 담백함과 향긋한 어린 쑥이 어우러져 깊은 기운을 내어주는 신안촌의 대표 봄 절기 메뉴입니다.',
    ingredients: ['국내산 문절도다리', '해풍 어린 쑥', '신안 디포리 육수'],
    pairingLiquor: '남도 약주',
    image: springSoupImg,
    isSeasonal: true,
    originInfo: '도다리: 국내산'
  },
  {
    id: 'summer-mineo-deokja',
    name: '여름 민어 & 덕자회',
    hanjaName: '夏 民魚 德子膾',
    category: 'seasonal',
    season: 'summer',
    price: 85000,
    shortDesc: '여름철 보양의 으뜸으로 치는 싱싱한 민어회와 고소하고 부드러운 덕자회',
    fullStory: '여름 절기 별미로 최고의 인기를 자랑하는 민어와 덕자회입니다. 고소하고 기름진 회의 식감과 남도 특제 양념장이 깊은 풍미를 더해줍니다.',
    ingredients: ['국내산 신선한 민어', '국내산 덕자', '신안촌 특제 초장/와사비'],
    pairingLiquor: '남도 생막걸리 / 소주',
    image: heroBannerImg,
    isSeasonal: true,
    originInfo: '민어/덕자: 국내산 산지직송'
  },
  {
    id: 'autumn-jeoneo',
    name: '가을 참전어구이',
    hanjaName: '秋 箭魚燒',
    category: 'seasonal',
    season: 'autumn',
    price: 45000,
    shortDesc: '가을 바람에 고소하게 기름진 참전어 숯불구이와 알찬 남도 찬',
    fullStory: '가을철 고소한 맛이 일품인 참전어를 천일염에 구워내는 신안촌의 가을 한정 메뉴입니다.',
    ingredients: ['서해안 참전어', '신안 천일염'],
    pairingLiquor: '전통주',
    image: nakjiImg,
    isSeasonal: true,
    originInfo: '전어: 국내산'
  },
  {
    id: 'winter-oyster-kkomak',
    name: '겨울 생굴 & 꼬막무침',
    hanjaName: '冬 生蠔 & 蚶拌菜',
    category: 'seasonal',
    season: 'winter',
    price: 40000,
    shortDesc: '겨울 바다의 싱싱함을 품은 탱글탱글한 생굴과 새콤달콤 벌교 꼬막무침',
    fullStory: '겨울 추위를 잊게 하는 바다 향 가득한 싱싱한 생굴과 벌교 꼬막무침으로 차려내는 겨울 절기 상차림입니다.',
    ingredients: ['국내산 싱싱 생굴', '벌교 참꼬막', '새콤달콤 특제 양념'],
    pairingLiquor: '백세주 / 소주',
    image: springSoupImg,
    isSeasonal: true,
    originInfo: '생굴/꼬막: 국내산 (벌교/통영)'
  }
];
