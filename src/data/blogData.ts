import { BlogPost } from '../types';

import heroImg from '../assets/images/namdoga_hero_banner_1786426320658.jpg';
import hongeoImg from '../assets/images/hongeo_samhap_dish_1786426346890.jpg';
import nakjiImg from '../assets/images/regenerated_image_1786431867139.png';
import nakjiGguriImg from '../assets/images/regenerated_image_1786432157620.jpg';
import springSoupImg from '../assets/images/seasonal_spring_table_1786426359509.jpg';
import hanokImg from '../assets/images/namdoga_hanok_interior_1786426371682.jpg';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'mukeunji-story',
    title: '해남 화원반도 옹기 항아리에서 보낸 3년, 묵은지의 시간',
    subtitle: '억척스러운 자연과 깊은 기다림이 만든 전라도 김치의 정수',
    category: '원재료 이야기',
    date: '2026. 08. 01',
    author: '박정자 명인',
    authorRole: '남도가 김치 총괄 장인',
    readTime: '4분 읽기',
    thumbnail: hongeoImg,
    heroImage: hongeoImg,
    summary: '전라도 묵은지는 단순한 절임 채소가 아닙니다. 신안 3년 간수 천일염, 해남 겨울 배추, 멸치 생젓과 갈치속젓이 어우러져 땅속 옹기에서 1천 일간 익어가는 남도의 백년 유산입니다.',
    content: [
      '전라도 미식의 근간에는 언제나 깊은 김치가 있습니다. 남도가에서 사용하는 묵은지는 해남 화원반도의 황토밭에서 해풍을 맞고 자란 단단한 겨울 배추만을 고집합니다.',
      '배추를 절일 때는 신안 증도에서 가져와 최소 3년간 간수를 뺀 천일염을 사용합니다. 짠맛은 적고 달콤함과 감칠맛이 도는 이 염전의 소금이 배추 속 깊숙이 배어듭니다.',
      '여기에 3월 생멸치젓과 가을 갈치속젓, 댓잎과 고춧가루를 넉넉히 넣어 숨을 죽인 뒤 숨 쉬는 옹기 항아리에 담아 지하 2미터 암반수 저장고로 내려보냅니다.',
      '1년이 지나면 군내 없는 시원한 아삭함이 남고, 2년이 지나면 깊은 감칠맛의 유산균 산미가 피어나며, 3년이 되는 해 비로소 홍어삼합과 갈치찜에 기품을 더하는 최고급 묵은지로 완성됩니다.',
      '남도가의 묵은지는 인공 조미료를 일절 배제하고, 자연이 허락한 시간과 바람의 힘으로만 빚어냅니다.'
    ],
    tags: ['묵은지', '해남배추', '남도가이야기', '홍어삼합', '전통발효'],
    relatedMenuIds: ['hongeo-samhap', 'namdo-12-table'],
    likes: 248
  },
  {
    id: 'nakji-gguri-craft',
    title: '볏짚 향에 담긴 갯벌의 지혜, 짚불 낙지꾸리의 백년 전통',
    subtitle: '은은한 참숯과 볏짚 불길 속에서 꼬아내는 오가피 스큐어 요리',
    category: '장인의 손길',
    date: '2026. 07. 18',
    author: '이성호 셰프',
    authorRole: '남도가 수석 헤드 셰프',
    readTime: '5분 읽기',
    thumbnail: nakjiGguriImg,
    heroImage: nakjiGguriImg,
    summary: '영산강 하구 벌교와 무안 갯벌에서 구한 세발낙지를 볏짚과 오가피 나무에 타래 엮듯 타래를 치고 참숯불에 구워내는 낙지꾸리의 직화 오케스트라.',
    content: [
      '전라도 사투리로 "꾸리"란 실타래처럼 둥글게 감아 올린 모형을 의미합니다. 과거 영산강 포구의 어부들이 갯벌에서 바로 잡은 낙지를 볏짚에 말아 들기름을 발라 불에 구워 먹던 데서 유래했습니다.',
      '남도가의 짚불 낙지꾸리는 세 가지 고집을 지킵니다. 첫째, 게를 먹고 자라 살이 단단하고 쫄깃한 무안 갯벌의 세발낙지 중 손가락 굵기의 최상급만을 엄선합니다.',
      '둘째, 낙지를 꼬아 매는 나무는 지리산 자생 오가피 가지와 깨끗한 유기농 볏짚입니다. 은은하게 배어드는 약재의 향과 볏짚 향이 해산물 특유의 비린 향을 잡아줍니다.',
      '셋째, 특제 조청 고추장 양념입니다. 지리산 쌀 조청과 3년 숙성 매실청, 직접 짠 들기름을 섞어 숯불 위에서 3번 구워내며 레이어링하듯 양념을 기품 있게 입힙니다.',
      '한 입 깨물면 바삭한 겉면의 불향에 이어 촉촉하고 탱글한 낙지 속살이 터져 나오며 남도 미식의 극치를 선사합니다.'
    ],
    tags: ['낙지꾸리', '볏짚구이', '무안낙지', '남도가시그니처', '직화구이'],
    relatedMenuIds: ['nakji-gguri', 'namdo-12-table'],
    likes: 312
  },
  {
    id: 'spring-dodari-story',
    title: '거문도 해풍 쑥과 남해 문절도다리가 만나 부르는 봄의 찬가',
    subtitle: '겨울을 이겨낸 어리고 향긋한 쑥과 담백한 도다리 맑은 탕',
    category: '계절 절기',
    date: '2026. 03. 15',
    author: '한혜선 원장',
    authorRole: '한국 향토음식 연구원',
    readTime: '3분 읽기',
    thumbnail: springSoupImg,
    heroImage: springSoupImg,
    summary: '산천 초목이 눈을 뜨는 절기 봄, 남도의 바다와 들녘이 내어주는 가장 고귀한 선물 도다리쑥국에 담긴 계절의 순리.',
    content: [
      '봄 기운이 남해안 가막만과 여수 거문도를 물들일 때, 바다 속 도다리는 기름진 살이 차오르고 섬의 비탈길에는 눈속을 헤치고 나온 어린 쑥이 파릇하게 돋아납니다.',
      '거문도 해풍 쑥은 유 유히 부는 바다 바람과 해빛을 받아 향이 짙고 잎이 연하며 쓴맛이 적은 것이 특징입니다.',
      '남도가에서는 말린 디포리와 청주, 조선간장으로 삼삼하게 내어놓은 육수에 싱싱한 문절도다리 토막을 넣고, 마지막 순간에 거문도 생쑥을 한 움큼 올립니다.',
      '너무 오래 끓이지 않고 쑥의 향이 살아있을 때릇에 담아내어 봄날의 온기를 드립니다.'
    ],
    tags: ['도다리쑥국', '봄계절메뉴', '거문도쑥', '남해안미식', '절기음식'],
    relatedMenuIds: ['spring-dodari'],
    likes: 189
  },
  {
    id: 'hanok-space-story',
    title: '백년 한옥의 대청마루와 중정, 음식을 고요히 즐기는 공간의 멋',
    subtitle: '조선 시대 양반가의 고택 건축을 재해석한 남도가의 공간 이야기',
    category: '남도 여행기',
    date: '2026. 06. 02',
    author: '김도헌 건축가',
    authorRole: '공간 디자이너',
    readTime: '4분 읽기',
    thumbnail: hanokImg,
    heroImage: hanokImg,
    summary: '남도가 목포 본점과 서울 직영점은 단순한 식당이 아닌, 대나무 중정과 창호지 사이로 스며드는 따스한 햇살 아래 정갈하게 식사할 수 있는 미학적 공간입니다.',
    content: [
      '음식의 맛은 입으로만 느끼는 것이 아니라, 오감으로 누리는 문화적 경험입니다. 남도가의 공간은 조선 후기 호남 양반 고택의 기품을 현대적인 미니멀리즘으로 재해석했습니다.',
      '대문 입구를 들어서면 은은하게 울려 퍼지는 가야금 선율과 함께 고요한 대나무 중정이 손님을 맞이합니다.',
      '창호지 문을 열고 들어가면 수령 200년 고목 나무의 온기가 느껴지는 우드 테이블과 손으로 만든 도자기 조명들이 따스한 여운을 줍니다.',
      '프라이빗 룸에서는 소중한 가족 모임과 비즈니스 연회가 품격 있게 이어집니다.'
    ],
    tags: ['한옥식당', '남도가공간', '프라이빗룸', '목포본점', '인테리어'],
    relatedMenuIds: ['namdo-12-table'],
    likes: 421
  }
];
