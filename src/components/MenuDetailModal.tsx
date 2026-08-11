import React from 'react';
import { MenuItem } from '../types';
import { X, Flame, Wine, ShieldCheck, CheckCircle, Calendar, Sparkles } from 'lucide-react';

interface MenuDetailModalProps {
  menu: MenuItem | null;
  onClose: () => void;
  onOpenReservation: () => void;
}

export const MenuDetailModal: React.FC<MenuDetailModalProps> = ({
  menu,
  onClose,
  onOpenReservation,
}) => {
  if (!menu) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#F9F8F3] border border-[#E3DEC3] rounded-sm shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
        {/* Header Image */}
        <div className="relative h-64 sm:h-72 bg-[#1F2120]">
          <img
            src={menu.image}
            alt={menu.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <p className="text-xs text-[#E3DEC3] font-serif tracking-widest">{menu.hanjaName}</p>
            <h3 className="text-2xl font-serif font-bold">{menu.name}</h3>
            <p className="text-lg font-serif font-bold text-[#D4A359] mt-1">
              {menu.price.toLocaleString()}원
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          <div>
            <h4 className="text-xs font-serif text-[#C2593F] font-bold tracking-widest uppercase mb-2">
              유래와 남도가 명작 스토리의 깊이
            </h4>
            <p className="font-serif text-sm font-bold text-[#1E3B2B] mb-2">
              "{menu.shortDesc}"
            </p>
            <p className="font-sans text-xs text-[#595347] leading-relaxed">
              {menu.fullStory}
            </p>
          </div>

          {/* Ingredients & Origin */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 rounded-sm border border-[#E3DEC3]">
            <div>
              <p className="text-xs font-serif font-bold text-[#1E3B2B] mb-2 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-[#C2593F]" />
                엄선 구성 재료
              </p>
              <ul className="space-y-1 text-xs text-[#595347] font-sans">
                {menu.ingredients.map((ing, i) => (
                  <li key={i}>• {ing}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-serif font-bold text-[#1E3B2B] mb-2 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C2593F]" />
                원산지 및 영양
              </p>
              <p className="text-xs text-[#595347] font-sans mb-1">{menu.originInfo}</p>
              {menu.caloriesInfo && (
                <p className="text-xs text-[#6B655B] font-sans">열량: {menu.caloriesInfo}</p>
              )}
            </div>
          </div>

          {/* Pairing Liquor */}
          <div className="bg-[#1E3B2B] text-[#F9F8F3] p-4 rounded-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wine className="w-5 h-5 text-[#D4A359]" />
              <div>
                <p className="text-[10px] font-serif text-[#C2A378]">추천 전통주 페어링</p>
                <p className="text-xs font-serif font-bold text-[#F9F8F3]">{menu.pairingLiquor}</p>
              </div>
            </div>
          </div>

          {/* Bottom Action Button */}
          <div className="pt-4 border-t border-[#E3DEC3] flex items-center justify-between">
            <button
              onClick={onClose}
              className="text-xs font-serif text-[#6B655B] hover:underline cursor-pointer"
            >
              닫기
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenReservation();
              }}
              className="bg-[#1E3B2B] hover:bg-[#2A523C] text-white px-6 py-2.5 rounded-sm font-serif text-xs tracking-wider flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#D4A359]" />
              <span>이 메뉴 포함 테이블 예약</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
