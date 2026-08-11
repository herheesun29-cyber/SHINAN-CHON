import React from 'react';
import { Flame, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

import heroImg from '../assets/images/namdoga_hero_banner_1786426320658.jpg';
import nakjiImg from '../assets/images/regenerated_image_1786431867139.png';
import nakjiGguriImg from '../assets/images/regenerated_image_1786432157620.jpg';
import hongeoImg from '../assets/images/hongeo_samhap_dish_1786426346890.jpg';
import hanokImg from '../assets/images/namdoga_hanok_interior_1786426371682.jpg';

interface StorySectionProps {
  onOpenReservation: () => void;
}

export const StorySection: React.FC<StorySectionProps> = ({ onOpenReservation }) => {
  return (
    <section className="py-20 bg-[#FCFBF8] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-serif tracking-[0.2em] text-[#4A5D4E] uppercase mb-2 font-bold">
            신안촌 브랜드 소개
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight mb-4">
            종로에서 만나는 남도의 맛
          </h2>
          <div className="w-12 h-0.5 bg-[#4A5D4E] mx-auto mb-6" />
          <p className="text-base font-sans text-[#222222] leading-relaxed bg-[#F4F1EA] p-6 rounded-sm border border-[#E5E0D8]">
            신안촌은 서울 종로구 사직로12길 8에 자리한 남도토속음식점입니다.<br className="hidden sm:inline" />
            산낙지와 낙지꾸리를 비롯한 남도 음식을 정갈하게 준비하고, 가족 식사부터 직장 모임과 소중한 분을 위한 식사 자리까지 편안하게 머물 수 있는 한 상을 지향합니다.<br />
            음식의 생동감과 남도의 넉넉한 정을 신안촌에서 만나보세요.
          </p>
        </div>

        {/* Story 1: 3-Year Mukeunji */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative h-80 sm:h-96 rounded-sm overflow-hidden border border-[#E5E0D8] shadow-sm">
            <img
              src={hongeoImg}
              alt="3년 항아리 묵은지"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="absolute top-4 left-4 bg-[#4A5D4E] text-[#D9D1C3] text-xs font-serif px-3 py-1 rounded-sm">
              철학 01. 1,000일의 발효
            </span>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#222222] leading-snug">
              해남 화원반도 옹기 항아리에서 보낸 <span className="text-[#4A5D4E]">1,000일의 시간</span>
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#666666] leading-relaxed">
              남도가의 모든 김치는 해남 화원 황토밭의 겨울 배추와 3년 간수를 뺀 신안 증도 천일염만으로 절여집니다.
              인공 조미료 없이 3월 생멸치젓과 가을 갈치속젓을 넣어 땅속 지하 2미터 옹기 항아리에서 3년간 숙성시킵니다.
            </p>
            <div className="space-y-2 pt-2 text-xs font-serif text-[#222222]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4A5D4E]" />
                <span>1년차: 산뜻한 아삭함과 유산균 활성화</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4A5D4E]" />
                <span>2년차: 깊은 감칠맛의 산미 형성</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4A5D4E]" />
                <span>3년차: 홍어삼합과 갈치찜에 기품을 더하는 최고급 묵은지 완성</span>
              </div>
            </div>
          </div>
        </div>

        {/* Story 2: Straw-roasted Nakji-gguri */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 lg:flex-row-reverse">
          <div className="space-y-4 lg:order-1">
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#222222] leading-snug">
              볏짚 불길 속에서 타래치는 <span className="text-[#4A5D4E]">짚불 낙지꾸리의 직화 오케스트라</span>
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#666666] leading-relaxed">
              무안과 벌교 갯벌에서 구한 쫄깃한 세발낙지를 오가피 나무와 유기농 볏짚에 실타래처럼 타이트하게 꼬아 매어
              3년 숙성 조청 고추장 양념을 입혀가며 참숯불 위에서 3번 구워냅니다.
              볏짚 특유의 은은한 향과 오가피 약재 향이 해산물의 비린 맛을 지우고 쫄깃한 식감을 불어넣습니다.
            </p>
          </div>

          <div className="relative h-80 sm:h-96 rounded-sm overflow-hidden border border-[#E5E0D8] shadow-sm lg:order-2">
            <img
              src={nakjiGguriImg}
              alt="짚불 낙지꾸리 직화"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="absolute top-4 left-4 bg-[#4A5D4E] text-white text-xs font-serif px-3 py-1 rounded-sm">
              철학 02. 장인의 짚불 직화
            </span>
          </div>
        </div>

        {/* Story 3: Hanok Dining Atmosphere */}
        <div className="bg-[#4A5D4E] text-white rounded-sm p-8 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center border border-[#E5E0D8]/30">
          <div>
            <span className="text-xs font-serif text-[#D9D1C3] uppercase tracking-widest block mb-2 font-bold">
              Atmosphere & Space
            </span>
            <h3 className="text-2xl font-serif font-bold text-[#FCFBF8] mb-4">
              고택 한옥의 대나무 중정과 창호지 햇살
            </h3>
            <p className="text-xs sm:text-sm font-sans text-[#E5E0D8] leading-relaxed mb-6 font-light">
              조선 시대 양반 고택의 기품을 현대적으로 재해석한 남도가의 공간은 수령 200년 나무 테이블과 손으로 만든 도자기, 은은한 가야금 선율이 식사의 미학적 깊이를 더해줍니다.
            </p>
            <button
              onClick={onOpenReservation}
              className="bg-[#FCFBF8] hover:bg-[#F4F1EA] text-[#4A5D4E] font-serif font-bold text-xs px-6 py-3 rounded-sm transition-colors cursor-pointer uppercase tracking-widest"
            >
              한옥 프라이빗룸 예약하기
            </button>
          </div>

          <div className="h-64 rounded-sm overflow-hidden border border-[#E5E0D8]/40">
            <img
              src={hanokImg}
              alt="백년 한옥 다이닝"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
