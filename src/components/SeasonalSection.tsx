import React, { useState } from 'react';
import { MenuItem, Season } from '../types';
import { Sun, CloudRain, Wind, Snowflake, Calendar, Wine, Sparkles, ChevronRight } from 'lucide-react';

interface SeasonalSectionProps {
  seasonalItems: MenuItem[];
  onSelectMenu: (menu: MenuItem) => void;
  onOpenReservation: () => void;
}

export const SeasonalSection: React.FC<SeasonalSectionProps> = ({
  seasonalItems,
  onSelectMenu,
  onOpenReservation,
}) => {
  const [selectedSeason, setSelectedSeason] = useState<Season>('spring');

  const seasonTabs: { id: Season; label: string; icon: React.ReactNode; desc: string; date: string }[] = [
    { id: 'spring', label: '봄 (春)', icon: <Wind className="w-4 h-4" />, desc: '봄 도다리쑥국 · 쭈꾸미 숙회', date: '3월 ~ 5월' },
    { id: 'summer', label: '여름 (夏)', icon: <Sun className="w-4 h-4" />, desc: '여름 민어 덕자회', date: '6월 ~ 8월' },
    { id: 'autumn', label: '가을 (秋)', icon: <CloudRain className="w-4 h-4" />, desc: '가을 참전어구이 & 알배기 꽃게장', date: '9월 ~ 11월' },
    { id: 'winter', label: '겨울 (冬)', icon: <Snowflake className="w-4 h-4" />, desc: '겨울 생굴과 꼬막', date: '12월 ~ 2월' },
  ];

  const currentItems = seasonalItems.filter((item) => item.season === selectedSeason);

  return (
    <section className="py-20 bg-[#F4F1EA] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-serif tracking-[0.2em] text-[#4A5D4E] uppercase mb-2 font-bold">
            Four Seasons Harvest & Delicacies
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight mb-4">
            남도의 4계절 절기 제철 별미
          </h2>
          <div className="w-12 h-0.5 bg-[#4A5D4E] mx-auto mb-4" />
          <p className="text-sm font-sans text-[#666666] leading-relaxed">
            "제철에 먹는 음식이 곧 보약입니다." 남도의 4계절 바람과 바다가 기른 제철 최상급 식재료만으로 차려내는 한정 절기 메뉴를 만나보세요.
          </p>
        </div>

        {/* Season Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12">
          {seasonTabs.map((tab) => {
            const isSelected = selectedSeason === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedSeason(tab.id)}
                className={`p-4 rounded-sm border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#4A5D4E] text-white border-[#4A5D4E] shadow-md scale-102'
                    : 'bg-white text-[#222222] border-[#E5E0D8] hover:bg-[#FCFBF8]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-serif font-bold text-base flex items-center gap-2">
                    {tab.icon}
                    {tab.label}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-sans ${
                      isSelected ? 'bg-[#D9D1C3] text-[#222222] font-bold' : 'bg-[#E5E0D8] text-[#666666]'
                    }`}
                  >
                    {tab.date}
                  </span>
                </div>
                <p
                  className={`text-xs font-sans line-clamp-1 ${
                    isSelected ? 'text-[#FCFBF8]' : 'text-[#666666]'
                  }`}
                >
                  {tab.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Seasonal Menu Cards Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {currentItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-sm border border-[#E5E0D8] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row group"
            >
              {/* Image Column */}
              <div className="sm:w-1/2 relative h-56 sm:h-auto overflow-hidden bg-[#222222]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-[#4A5D4E] text-white text-[11px] font-serif px-2.5 py-0.5 rounded-sm shadow-sm">
                  한정 절기 별미
                </span>
              </div>

              {/* Text Body Column */}
              <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-[11px] font-serif text-[#4A5D4E] tracking-widest">
                        {item.hanjaName}
                      </p>
                      <h3 className="font-serif font-bold text-xl text-[#222222]">
                        {item.name}
                      </h3>
                    </div>
                  </div>

                  <p className="font-serif text-sm font-bold text-[#4A5D4E] mb-2">
                    {item.price.toLocaleString()}원
                  </p>

                  <p className="font-sans text-xs text-[#666666] line-clamp-3 leading-relaxed mb-4">
                    {item.shortDesc}
                  </p>

                  {/* Pairing Suggestion */}
                  <div className="bg-[#FCFBF8] p-2.5 rounded-sm border border-[#E5E0D8] mb-4 text-xs font-serif text-[#222222] flex items-center gap-2">
                    <Wine className="w-3.5 h-3.5 text-[#4A5D4E]" />
                    <span>추천 술: {item.pairingLiquor}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E5E0D8]">
                  <button
                    onClick={() => onSelectMenu(item)}
                    className="text-xs font-serif font-bold text-[#4A5D4E] hover:underline cursor-pointer"
                  >
                    메뉴 이야기 보기
                  </button>
                  <button
                    onClick={onOpenReservation}
                    className="bg-[#4A5D4E] hover:bg-[#3D4D40] text-white text-xs px-3.5 py-1.5 rounded-sm font-serif tracking-wide flex items-center gap-1 cursor-pointer"
                  >
                    <span>예약 접수</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Seasonal Gourmet Tip */}
        <div className="mt-12 text-center bg-white p-6 rounded-sm border border-[#E5E0D8] max-w-3xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <Sparkles className="w-5 h-5 text-[#4A5D4E] shrink-0" />
            <p className="text-xs sm:text-sm font-serif text-[#222222]">
              계절 메뉴는 당일 산지 수급 사정에 따라 하루 30인분 한정으로 준비됩니다.
            </p>
          </div>
          <button
            onClick={onOpenReservation}
            className="text-xs font-serif font-bold text-[#4A5D4E] hover:underline whitespace-nowrap cursor-pointer"
          >
            당일 제철 잔여석 확인 →
          </button>
        </div>
      </div>
    </section>
  );
};
