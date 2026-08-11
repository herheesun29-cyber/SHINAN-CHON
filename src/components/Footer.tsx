import React from 'react';
import { ActiveTab } from '../types';
import { MapPin, Phone, Calendar, ArrowUp, ShoppingBag, Sparkles } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenReservation: () => void;
  onOpenGift: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveTab,
  onOpenReservation,
  onOpenGift,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#222222] text-[#E5E0D8] border-t border-[#4A5D4E]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Top Row: Brand Slogan */}
        <div className="flex flex-col md:flex-row items-center justify-between pb-12 border-b border-white/10 gap-6 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#4A5D4E] text-[#FCFBF8] border border-[#E5E0D8]/30 flex items-center justify-center font-serif text-lg font-bold">
              新
            </div>
            <div>
              <span className="font-serif font-bold text-2xl text-white tracking-widest">
                신안촌 본점
              </span>
              <p className="text-xs text-[#E5E0D8]/70 font-sans">서울 종로 남도토속음식점</p>
            </div>
          </div>

          <p className="font-serif italic text-sm text-[#D9D1C3] max-w-md">
            "서울 종로 사직로에서 만나는 정갈한 남도 음식, 산낙지 & 낙지꾸리 전문 신안촌"
          </p>

          <button
            onClick={scrollToTop}
            className="p-2.5 border border-white/20 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
            title="맨 위로 가기"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-12 border-b border-white/10 text-xs font-sans">
          {/* Branch Info */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white mb-4 border-b border-white/10 pb-2">
              신안촌 본점 안내
            </h4>
            <div className="space-y-2.5 text-[#E5E0D8]/80">
              <p><strong className="text-white">주소:</strong> 서울 종로구 사직로12길 8 (내자동 152)</p>
              <p><strong className="text-white">전화:</strong> 02-725-7744</p>
              <p><strong className="text-white">네이버:</strong> 0507-1418-7744</p>
              <p><strong className="text-white">대표:</strong> 허희선</p>
              <p><strong className="text-white">영업:</strong> 월~금 11:45-21:30 | 토 12:00-19:30 (일 휴무)</p>
            </div>
          </div>

          {/* Quick Menu */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white mb-4 border-b border-white/10 pb-2">
              대표 메뉴
            </h4>
            <ul className="space-y-2 text-[#E5E0D8]/80 font-serif">
              <li>• 산낙지 (60,000원)</li>
              <li>• 낙지꾸리 (66,000원)</li>
              <li>• 영란정식 (35,000원 / 3인부터)</li>
              <li>• 낙지꾸리정식 (90,000원 / 2인 런치)</li>
              <li>• 선 코스 (77,000원 / 석식 4인부터)</li>
              <li>• (특&生) 낙지 연포탕 (26,000원)</li>
            </ul>
          </div>

          {/* Brand & Culture */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white mb-4 border-b border-white/10 pb-2">
              이용 & 정보
            </h4>
            <ul className="space-y-2 text-[#E5E0D8]/80 font-serif">
              <li
                onClick={() => setActiveTab('story')}
                className="hover:text-white cursor-pointer"
              >
                • 신안촌 브랜드 소개
              </li>
              <li
                onClick={() => setActiveTab('space')}
                className="hover:text-white cursor-pointer"
              >
                • 매장 및 이용 안내
              </li>
              <li>
                <a href="https://naver.me/5bVjlmKq" target="_blank" rel="noreferrer" className="hover:text-white">
                  • 네이버 지도 길찾기
                </a>
              </li>
              <li onClick={onOpenGift} className="hover:text-white cursor-pointer">
                • 선물세트 및 상품권
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white mb-4 border-b border-white/10 pb-2">
              예약 및 전화 문의
            </h4>
            <p className="font-serif font-bold text-xl text-[#D9D1C3] mb-1">02-725-7744</p>
            <p className="text-[11px] text-[#E5E0D8]/70 mb-4">
              0507-1418-7744 (네이버 스마트콜)
            </p>

            <button
              onClick={onOpenReservation}
              className="w-full bg-[#4A5D4E] hover:bg-[#3D4D40] text-white py-2.5 rounded-sm font-serif text-xs tracking-wider border border-[#E5E0D8]/20 flex items-center justify-center gap-2 cursor-pointer transition-colors font-bold"
            >
              <Calendar className="w-3.5 h-3.5 text-[#D9D1C3]" />
              <span>실시간 예약·문의하기</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center text-[11px] text-[#E5E0D8]/60 font-sans flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 신안촌 본점 (Sinanchon Main Branch). All rights reserved. 대표: 허희선 | 서울 종로구 사직로12길 8</p>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">개인정보처리방침</span>
            <span>|</span>
            <span className="hover:underline cursor-pointer">이용약관</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
