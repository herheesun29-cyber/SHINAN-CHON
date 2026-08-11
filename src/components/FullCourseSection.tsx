import React from 'react';
import { MenuItem } from '../types';
import { Wine, Utensils, Star, Check, Sparkles } from 'lucide-react';
import heroBannerImg from '../assets/images/namdoga_hero_banner_1786426320658.jpg';

interface FullCourseSectionProps {
  fullcourseItems: MenuItem[];
  onSelectMenu: (menu: MenuItem) => void;
  onOpenLiquorQuiz: () => void;
  onOpenReservation: () => void;
}

export const FullCourseSection: React.FC<FullCourseSectionProps> = ({
  fullcourseItems,
  onSelectMenu,
  onOpenLiquorQuiz,
  onOpenReservation,
}) => {
  return (
    <section className="py-20 bg-[#FCFBF8] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-serif tracking-[0.2em] text-[#4A5D4E] uppercase mb-2 font-bold">
            Jeollado Banquet & Traditional Pairings
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight mb-4">
            남도 12첩 수라한상 & 보리굴비 정식
          </h2>
          <div className="w-12 h-0.5 bg-[#4A5D4E] mx-auto mb-4" />
          <p className="text-sm font-sans text-[#666666] leading-relaxed">
            임금님께 올리던 남도 양반가의 귀한 잔칫상. 낙지꾸리와 묵은지 돼지갈비찜, 영광 보리굴비까지 한데 모인 궁극의 수라상을 경험해 보세요.
          </p>
        </div>

        {/* Big Banner Feature Card */}
        <div className="bg-white rounded-sm border border-[#E5E0D8] overflow-hidden shadow-sm mb-16 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-[420px] bg-[#222222]">
            <img
              src={heroBannerImg}
              alt="남도 12첩 수라한상"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
            <div className="absolute top-6 left-6 bg-[#4A5D4E] text-[#D9D1C3] px-3.5 py-1 text-xs font-serif rounded-sm border border-[#D9D1C3]/30">
              최고 인기 연회 한상차림
            </div>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-[#4A5D4E] mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-[#4A5D4E]" />
                ))}
                <span className="text-xs font-serif text-[#666666] ml-2">
                  (리뷰 1,280개 평점 4.95)
                </span>
              </div>

              <p className="text-xs font-serif text-[#4A5D4E] tracking-widest font-bold">南道 12牒 水刺床</p>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] mb-3">
                남도 12첩 수라한상 (2인 기준)
              </h3>
              <p className="text-xl font-serif font-bold text-[#4A5D4E] mb-6">
                110,000원 <span className="text-xs font-normal text-[#666666]">/ 2인 한상</span>
              </p>

              <p className="text-xs sm:text-sm font-sans text-[#666666] leading-relaxed mb-6">
                낙지꾸리, 법성포 보리굴비 구이, 3년 묵은지 돼지갈비찜을 메인으로 여수 갓김치,
                강진 토하젓, 신안 감태 등 정갈한 남도 12찬이 상다리가 휠 듯 푸짐하게 차려집니다.
              </p>

              <div className="space-y-2 mb-8">
                {[
                  '낙지꾸리 (참기름 양념 불맛 구이)',
                  '영광 법성포 보리굴비 & 보성 차가운 녹차물',
                  '해남 3년 묵은지 돼지갈비찜 & 토하젓',
                  '남도 12가지 절기 찬 & 신안 재래 된장찌개',
                ].map((dish, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-serif text-[#222222]">
                    <Check className="w-3.5 h-3.5 text-[#4A5D4E]" />
                    <span>{dish}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onOpenReservation}
                className="flex-1 bg-[#4A5D4E] hover:bg-[#3D4D40] text-white py-3 rounded-sm font-serif text-xs tracking-wider transition-colors cursor-pointer text-center"
              >
                12첩 한상 테이블 예약하기
              </button>
            </div>
          </div>
        </div>

        {/* Traditional Liquor Pairing Recommendation Banner */}
        <div className="bg-[#4A5D4E] text-[#FCFBF8] rounded-sm p-8 sm:p-10 border border-[#E5E0D8]/30 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 text-[#D9D1C3] px-3 py-1 rounded-full text-xs font-serif">
              <Wine className="w-3.5 h-3.5" />
              <span>전통주 소믈리에 추천 서비스</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#FCFBF8]">
              "나에게 꼭 맞는 남도 전통주는 무엇일까?"
            </h3>
            <p className="text-xs sm:text-sm font-sans text-[#E5E0D8] max-w-xl font-light leading-relaxed">
              해창 12도 막걸리, 진도 홍주, 청산도 약주까지. 오늘 주문하실 음식과의 가장 어울리는 전통주를 찾아주는 페어링 테스트를 시작해 보세요.
            </p>
          </div>

          <button
            onClick={onOpenLiquorQuiz}
            className="whitespace-nowrap bg-[#FCFBF8] hover:bg-[#F4F1EA] text-[#4A5D4E] font-serif font-bold text-sm px-6 py-3.5 rounded-sm transition-all shadow-md cursor-pointer flex items-center gap-2 uppercase tracking-widest"
          >
            <Sparkles className="w-4 h-4 text-[#4A5D4E]" />
            <span>전통주 페어링 테스트 시작</span>
          </button>
        </div>
      </div>
    </section>
  );
};
