import React, { useState } from 'react';
import { MenuItem } from '../types';
import { Flame, Sparkles, Wine, ChevronRight, CheckCircle2, ShieldCheck, Info } from 'lucide-react';

interface SignatureSectionProps {
  signatureItems: MenuItem[];
  onSelectMenu: (menu: MenuItem) => void;
  onOpenReservation: () => void;
}

export const SignatureSection: React.FC<SignatureSectionProps> = ({
  signatureItems,
  onSelectMenu,
  onOpenReservation,
}) => {
  const [activeRecipeStep, setActiveRecipeStep] = useState<number>(0);

  const nakjiSteps = [
    { title: '1. 신선한 산낙지 손질', desc: '싱싱한 산낙지를 깨끗하게 정성껏 손질합니다.' },
    { title: '2. 고소한 참기름 양념', desc: '산낙지에 고소한 참기름 양념을 골고루 발라 풍미를 극대화합니다.' },
    { title: '3. 불맛 살린 바비큐 구이', desc: '직화로 살짝 구워내어 고소한 참기름 향과 불맛이 느껴지는 바비큐 맛을 완성합니다.' },
  ];

  return (
    <section className="py-20 bg-[#FCFBF8] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-serif tracking-[0.2em] text-[#4A5D4E] uppercase mb-2 font-bold">
            신안촌 대표 메뉴
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight mb-4">
            신안촌의 맛을 소개합니다
          </h2>
          <div className="w-12 h-0.5 bg-[#4A5D4E] mx-auto mb-4" />
          <p className="text-sm font-sans text-[#666666] leading-relaxed">
            서울 종로 사직로 신안촌 본점이 준비하는 정갈하고 넉넉한 남도 음식입니다.
          </p>
        </div>

        {/* Signature Dishes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {signatureItems.map((item) => {
            const isNakji = item.id === 'nakji-gguri';

            return (
              <div
                key={item.id}
                className="bg-white rounded-sm border border-[#E5E0D8] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
              >
                {/* Image & Badge Header */}
                <div className="relative h-72 sm:h-80 overflow-hidden bg-[#222222]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="bg-[#4A5D4E] text-[#FCFBF8] text-xs font-serif px-3 py-1 rounded-sm shadow-sm flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-[#D9D1C3]" />
                      시그니처 명작
                    </span>
                    <span className="bg-[#3D4D40] text-white text-xs font-serif px-2.5 py-1 rounded-sm shadow-sm">
                      {isNakji ? '참기름 양념 구이' : '21일 저온 발효'}
                    </span>
                  </div>

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md text-[#D9D1C3] px-3.5 py-1.5 rounded-sm font-serif text-sm font-bold border border-[#D9D1C3]/30">
                    {item.price.toLocaleString()}원
                  </div>

                  {/* Dish Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-20">
                    <p className="text-xs text-[#E5E0D8] font-serif tracking-widest">
                      {item.hanjaName}
                    </p>
                    <h3 className="text-2xl font-serif font-bold text-white tracking-wide">
                      {item.name}
                    </h3>
                  </div>
                </div>

                {/* Dish Story Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-serif text-sm font-bold text-[#4A5D4E] mb-2 leading-snug">
                      "{item.shortDesc}"
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-[#666666] leading-relaxed mb-6">
                      {item.fullStory}
                    </p>

                    {/* Ingredient Badges */}
                    <div className="mb-6">
                      <h4 className="text-xs font-serif text-[#4A5D4E] font-bold tracking-wider mb-2 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        엄선된 엄격 원재료
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {item.ingredients.map((ing, idx) => (
                          <span
                            key={idx}
                            className="bg-[#F4F1EA] text-[#222222] text-xs px-2.5 py-1 rounded-sm border border-[#E5E0D8]"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Liquor Pairing */}
                    <div className="bg-[#F4F1EA] p-3.5 rounded-sm border border-[#E5E0D8] mb-6 flex items-center gap-3">
                      <div className="p-2 bg-[#4A5D4E] text-[#D9D1C3] rounded-sm">
                        <Wine className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] font-serif text-[#666666]">추천 전통주 페어링</p>
                        <p className="text-xs font-serif font-bold text-[#222222]">
                          {item.pairingLiquor}
                        </p>
                      </div>
                    </div>

                    {/* Interactive Nakji Fire Step Callout */}
                    {isNakji && (
                      <div className="border-t border-[#E5E0D8] pt-4 mb-6">
                        <p className="text-xs font-serif font-bold text-[#4A5D4E] mb-2">
                          🔥 낙지꾸리 참기름 바비큐 직화 비법
                        </p>
                        <div className="space-y-1.5">
                          {nakjiSteps.map((step, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveRecipeStep(idx)}
                              className={`w-full text-left p-2 text-xs rounded-sm transition-colors cursor-pointer ${
                                activeRecipeStep === idx
                                  ? 'bg-[#4A5D4E] text-white font-medium'
                                  : 'bg-[#F4F1EA] text-[#222222] hover:bg-[#E5E0D8]'
                              }`}
                            >
                              <span className="font-bold">{step.title}</span>
                              {activeRecipeStep === idx && (
                                <p className="mt-1 text-[11px] text-[#FCFBF8] font-sans font-normal">
                                  {step.desc}
                                </p>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-[#E5E0D8] flex items-center justify-between gap-3">
                    <button
                      onClick={() => onSelectMenu(item)}
                      className="text-xs font-serif text-[#4A5D4E] font-bold hover:underline flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Info className="w-4 h-4" />
                      <span>원산지 및 영양 이야기 보기</span>
                    </button>

                    <button
                      onClick={onOpenReservation}
                      className="bg-[#4A5D4E] hover:bg-[#3D4D40] text-white px-4 py-2 rounded-sm text-xs font-serif tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>선주문 예약</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Online Confirmation Menu Section */}
        <div className="mt-16 bg-[#F4F1EA] p-8 rounded-sm border border-[#E5E0D8]">
          <h3 className="font-serif font-bold text-xl text-[#222222] mb-4 flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#4A5D4E] rounded-full inline-block"></span>
            온라인 확인 메뉴
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-sm border border-[#E5E0D8] shadow-2xs">
              <span className="text-xs font-serif text-[#4A5D4E] font-bold block mb-1">정식 코스</span>
              <h4 className="font-serif font-bold text-lg text-[#222222]">영란정식</h4>
              <p className="text-base font-bold text-[#4A5D4E] my-1">35,000원</p>
              <p className="text-xs text-[#666666]">3인부터 주문 가능</p>
            </div>

            <div className="bg-white p-4 rounded-sm border border-[#E5E0D8] shadow-2xs">
              <span className="text-xs font-serif text-[#4A5D4E] font-bold block mb-1">점심 특선</span>
              <h4 className="font-serif font-bold text-lg text-[#222222]">낙지꾸리정식</h4>
              <p className="text-base font-bold text-[#4A5D4E] my-1">90,000원</p>
              <p className="text-xs text-[#666666]">2인 런치</p>
            </div>

            <div className="bg-white p-4 rounded-sm border border-[#E5E0D8] shadow-2xs">
              <span className="text-xs font-serif text-[#4A5D4E] font-bold block mb-1">석식 코스</span>
              <h4 className="font-serif font-bold text-lg text-[#222222]">선 코스</h4>
              <p className="text-base font-bold text-[#4A5D4E] my-1">77,000원</p>
              <p className="text-xs text-[#666666]">석식 4인부터 가능</p>
            </div>

            <div className="bg-white p-4 rounded-sm border border-[#E5E0D8] shadow-2xs">
              <span className="text-xs font-serif text-[#4A5D4E] font-bold block mb-1">보양 탕 요리</span>
              <h4 className="font-serif font-bold text-lg text-[#222222]">(특&生) 낙지 연포탕</h4>
              <p className="text-base font-bold text-[#4A5D4E] my-1">26,000원</p>
              <p className="text-xs text-[#666666]">1인 주문 가능</p>
            </div>
          </div>

          <p className="text-xs font-sans text-[#666666] italic bg-white/60 p-3 rounded-sm border border-[#E5E0D8]">
            ※ 메뉴와 가격은 매장 운영 상황에 따라 변경될 수 있습니다. 방문 또는 예약 전에 최신 정보를 확인해 주세요.
          </p>
        </div>

        {/* Quality Guarantee Ribbon */}
        <div className="mt-8 bg-[#4A5D4E] text-[#FCFBF8] p-6 rounded-sm flex flex-col md:flex-row items-center justify-between gap-4 border border-[#E5E0D8]/30">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="p-3 bg-white/10 rounded-full text-[#D9D1C3] hidden sm:block">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-[#FCFBF8]">
                신안촌 원산지 및 식재료 약속
              </h4>
              <p className="text-xs text-[#E5E0D8] font-sans mt-0.5">
                신안촌 본점의 낙지와 해산물은 정갈하게 준비한 국내산 원재료만을 사용하여 신선한 손맛을 약속드립니다.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenReservation}
            className="whitespace-nowrap bg-[#FCFBF8] hover:bg-[#F4F1EA] text-[#4A5D4E] font-serif font-bold text-xs px-5 py-2.5 rounded-sm transition-colors cursor-pointer uppercase tracking-widest"
          >
            예약 문의하기
          </button>
        </div>
      </div>
    </section>
  );
};
