import React from 'react';
import { ActiveTab } from '../types';
import { Calendar, ArrowRight, Flame, Compass, Sparkles } from 'lucide-react';
import heroBannerImg from '../assets/images/namdoga_hero_banner_1786426320658.jpg';

interface HeroSectionProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenReservation: () => void;
  onOpenAiGuide: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  setActiveTab,
  onOpenReservation,
  onOpenAiGuide,
}) => {
  return (
    <section className="relative bg-[#222222] text-[#FCFBF8] overflow-hidden">
      {/* Background Hero Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBannerImg}
          alt="남도가 백년 한상차림"
          className="w-full h-full object-cover opacity-35 scale-105 transition-transform duration-10000 ease-out hover:scale-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#222222]/80 via-transparent to-[#222222]/80" />
      </div>

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-36 flex flex-col items-center text-center">
        {/* Subtle Brand Tagline Badge */}
        <div className="inline-flex items-center gap-2 border border-[#E5E0D8]/30 bg-[#4A5D4E]/80 backdrop-blur-md px-4 py-1.5 rounded-full mb-6">
          <Flame className="w-3.5 h-3.5 text-[#D9D1C3]" />
          <span className="text-xs font-serif tracking-widest text-[#FCFBF8]">
            종로 남도토속음식점 · 신안촌 본점
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FCFBF8] leading-tight max-w-4xl mb-4">
          남도의 맛, 따뜻한 한 상
        </h1>

        <p className="font-serif text-lg sm:text-2xl text-[#D9D1C3] font-medium mb-4">
          서울 종로에서 만나는 정갈한 남도 음식, <span className="underline decoration-[#D9D1C3]/60 underline-offset-4">신안촌 본점</span>입니다.
        </p>

        {/* Subtitle description */}
        <p className="font-sans text-sm sm:text-base text-[#D9D1C3]/90 max-w-2xl font-light leading-relaxed mb-10">
          남도의 넉넉한 음식과 따뜻한 환대를 한 상에 담아 정성껏 준비합니다.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('menu')}
            className="w-full sm:w-auto bg-[#4A5D4E] hover:bg-[#3D4D40] text-white px-8 py-3.5 rounded-sm font-serif text-sm tracking-wider flex items-center justify-center gap-2 border border-[#E5E0D8]/20 shadow-lg transition-all cursor-pointer group font-bold"
          >
            <Compass className="w-4 h-4 text-[#D9D1C3]" />
            <span>대표 메뉴 보기</span>
            <ArrowRight className="w-4 h-4 text-[#D9D1C3] group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm text-[#FCFBF8] px-8 py-3.5 rounded-sm font-serif text-sm tracking-wider flex items-center justify-center gap-2 border border-white/20 transition-all cursor-pointer font-bold"
          >
            <Calendar className="w-4 h-4 text-[#D9D1C3]" />
            <span>예약·문의하기</span>
          </button>
        </div>

        {/* Feature Badges Grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8 w-full max-w-5xl border-t border-white/10 pt-8 text-left">
          <div className="border-l-2 border-[#4A5D4E] pl-4">
            <h4 className="font-serif text-xs text-[#D9D1C3] tracking-widest uppercase mb-1">
              Signature 01
            </h4>
            <p className="font-serif text-base font-bold text-white">낙지꾸리</p>
            <p className="text-xs text-[#E5E0D8]/80 font-sans mt-0.5">산낙지 참기름양념 불맛 구이</p>
          </div>

          <div className="border-l-2 border-[#4A5D4E] pl-4">
            <h4 className="font-serif text-xs text-[#D9D1C3] tracking-widest uppercase mb-1">
              Signature 02
            </h4>
            <p className="font-serif text-base font-bold text-white">흑산도 홍어삼합</p>
            <p className="text-xs text-[#E5E0D8]/80 font-sans mt-0.5">21일 저온숙성 & 3년 묵은지</p>
          </div>

          <div className="border-l-2 border-[#4A5D4E] pl-4">
            <h4 className="font-serif text-xs text-[#D9D1C3] tracking-widest uppercase mb-1">
              Seasonal Delicacy
            </h4>
            <p className="font-serif text-base font-bold text-white">사계절 절기별미</p>
            <p className="text-xs text-[#E5E0D8]/80 font-sans mt-0.5">여름 민어 덕자회 겨울 생굴 꼬막등</p>
          </div>

          <div className="border-l-2 border-[#4A5D4E] pl-4">
            <h4 className="font-serif text-xs text-[#D9D1C3] tracking-widest uppercase mb-1">
              Hanok Dining
            </h4>
            <p className="font-serif text-base font-bold text-white">백년 한옥 프라이빗룸</p>
            <p className="text-xs text-[#E5E0D8]/80 font-sans mt-0.5">고요한 대나무 중정 공간</p>
          </div>
        </div>
      </div>
    </section>
  );
};
