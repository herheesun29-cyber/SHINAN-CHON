import React, { useState } from 'react';
import { StoreBranch } from '../types';
import { MapPin, Phone, Clock, Car, Home, Calendar, Navigation, CheckCircle } from 'lucide-react';
import hanokImg from '../assets/images/namdoga_hanok_interior_1786426371682.jpg';

interface SpaceAtmosphereProps {
  branches: StoreBranch[];
  onOpenReservation: (branchId?: string) => void;
}

export const SpaceAtmosphere: React.FC<SpaceAtmosphereProps> = ({
  branches,
  onOpenReservation,
}) => {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(branches[0].id);

  const activeBranch = branches.find((b) => b.id === selectedBranchId) || branches[0];

  return (
    <section className="py-20 bg-[#F4F1EA] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-serif tracking-[0.2em] text-[#4A5D4E] uppercase mb-2 font-bold">
            신안촌 본점 이용 안내 & 오시는 길
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight mb-4">
            정성어린 남도의 따뜻한 한 상
          </h2>
          <div className="w-12 h-0.5 bg-[#4A5D4E] mx-auto mb-4" />
          <p className="text-sm font-sans text-[#666666] leading-relaxed">
            서울 종로구 사직로12길 8에 위치한 신안촌 본점입니다. 가족 식사부터 직장 모임, 소중한 분을 위한 식사 자리까지 정갈한 한 상을 준비해 드립니다.
          </p>
        </div>

        {/* Branch Selector Tabs */}
        <div className="flex justify-center gap-3 mb-12">
          {branches.map((branch) => (
            <button
              key={branch.id}
              onClick={() => setSelectedBranchId(branch.id)}
              className={`px-5 py-2.5 text-xs font-serif rounded-sm border transition-all cursor-pointer ${
                selectedBranchId === branch.id
                  ? 'bg-[#4A5D4E] text-white border-[#4A5D4E] font-bold shadow-sm'
                  : 'bg-white text-[#222222] border-[#E5E0D8] hover:bg-[#FCFBF8]'
              }`}
            >
              {branch.name}
            </button>
          ))}
        </div>

        {/* Active Branch Showcase */}
        <div className="bg-white rounded-sm border border-[#E5E0D8] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
          {/* Image & Highlights Column */}
          <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[450px] bg-[#222222]">
            <img
              src={activeBranch.image}
              alt={activeBranch.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="bg-[#4A5D4E] text-white text-[11px] font-serif px-2.5 py-0.5 rounded-sm mb-2 inline-block">
                프라이빗 한옥 공간
              </span>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">
                {activeBranch.name}
              </h3>
              <p className="text-xs text-[#E5E0D8] font-sans">
                {activeBranch.subtitle}
              </p>
            </div>
          </div>

          {/* Details & Info Column */}
          <div className="lg:col-span-5 p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-serif text-[#4A5D4E] font-bold tracking-widest uppercase mb-4">
                  매장 상세 정보
                </h4>

                <div className="space-y-4 text-xs font-sans text-[#666666]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#4A5D4E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#222222] font-serif">주소</p>
                      <p>{activeBranch.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#4A5D4E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#222222] font-serif">전화번호 및 예약문의</p>
                      <p>{activeBranch.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#4A5D4E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#222222] font-serif">영업시간</p>
                      <p>{activeBranch.hours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Car className="w-4 h-4 text-[#4A5D4E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#222222] font-serif">주차 안내</p>
                      <p>{activeBranch.parking}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Home className="w-4 h-4 text-[#4A5D4E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#222222] font-serif">좌석 및 프라이빗 룸</p>
                      <p>{activeBranch.roomInfo}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="bg-[#FCFBF8] p-4 rounded-sm border border-[#E5E0D8]">
                <p className="text-xs font-serif font-bold text-[#4A5D4E] mb-2">
                  ✨ 공간 하이라이트
                </p>
                <div className="space-y-1">
                  {activeBranch.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs text-[#666666] font-sans">
                      <CheckCircle className="w-3.5 h-3.5 text-[#4A5D4E]" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E0D8] flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => onOpenReservation(activeBranch.id)}
                className="w-full bg-[#4A5D4E] hover:bg-[#3D4D40] text-white py-3 rounded-sm text-xs font-serif tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors font-bold"
              >
                <Calendar className="w-4 h-4 text-[#D9D1C3]" />
                <span>{activeBranch.name} 예약 문의</span>
              </button>

              <a
                href="https://naver.me/5bVjlmKq"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto bg-[#03C75A] hover:bg-[#02b150] text-white py-3 px-4 rounded-sm text-xs font-serif tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors font-bold whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-white" />
                <span>네이버 지도 오시는 길</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
