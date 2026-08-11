import React, { useState } from 'react';
import { X, Wine, Sparkles, CheckCircle2, RotateCcw } from 'lucide-react';

interface LiquorPairingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReservation: () => void;
}

export const LiquorPairingModal: React.FC<LiquorPairingModalProps> = ({
  isOpen,
  onClose,
  onOpenReservation,
}) => {
  const [flavorPreference, setFlavorPreference] = useState<string>('spicy');
  const [alcoholLevel, setAlcoholLevel] = useState<string>('mid');
  const [resultLiquor, setResultLiquor] = useState<{
    name: string;
    type: string;
    abv: string;
    desc: string;
    bestDish: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleCalculate = () => {
    if (flavorPreference === 'spicy' && alcoholLevel === 'mid') {
      setResultLiquor({
        name: '해남 해창 12도 찹쌀 생막걸리',
        type: '탁주 (전남 해남)',
        abv: '12%',
        desc: '인공 감미료 없이 찹쌀과 누룩으로만 빚어 묵직하고 원숙한 유산균 단맛이 매콤한 낙지꾸리와 절묘하게 어우러집니다.',
        bestDish: '짚불 낙지꾸리 & 묵은지 돼지갈비찜'
      });
    } else if (flavorPreference === 'fermented' || alcoholLevel === 'high') {
      setResultLiquor({
        name: '진도 홍주 지산 (40도)',
        type: '증류주 (전남 진도)',
        abv: '40%',
        desc: '지초의 진붉은 빛과 깊은 은은함이 삭힌 흑산도 홍어삼합의 톡 쏘는 강렬함을 단숨에 감싸 안아줍니다.',
        bestDish: '흑산도 홍어삼합 & 여름 하모 샤브샤브'
      });
    } else {
      setResultLiquor({
        name: '해남 진양주 / 청산도 약주',
        type: '약주 (전남 해남)',
        abv: '13%',
        desc: '조선 궁중에서 내려온 투명한 황금빛 약주로, 살짝 감도는 꿀향과 깔끔한 목넘김이 봄 도다리쑥국 및 보리굴비에 으뜸입니다.',
        bestDish: '봄 도다리쑥국 & 영광 보리굴비 정식'
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#F9F8F3] border border-[#E3DEC3] rounded-sm shadow-2xl w-full max-w-lg p-6 space-y-6 relative">
        <div className="flex items-center justify-between border-b border-[#E3DEC3] pb-4">
          <div className="flex items-center gap-2 text-[#1E3B2B]">
            <Wine className="w-5 h-5 text-[#D4A359]" />
            <h3 className="font-serif font-bold text-lg text-[#1F2120]">
              나에게 맞는 남도 전통주 테스트
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#6B655B] hover:text-[#1F2120] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!resultLiquor ? (
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-serif font-bold text-[#1F2120] mb-2">
                1. 주로 즐기시는 음식 취향은?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'spicy', label: '매콤달콤 짚불구이' },
                  { id: 'fermented', label: '깊은 삭힘 홍어' },
                  { id: 'clean', label: '담백한 국물/해산물' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setFlavorPreference(item.id)}
                    className={`p-2.5 text-xs font-serif rounded-sm border transition-colors cursor-pointer ${
                      flavorPreference === item.id
                        ? 'bg-[#1E3B2B] text-white border-[#1E3B2B]'
                        : 'bg-white text-[#4A463D] border-[#E3DEC3]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-serif font-bold text-[#1F2120] mb-2">
                2. 선호하시는 도수 및 술의 도수 강도는?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'low', label: '부드러운 약주 (10도 내외)' },
                  { id: 'mid', label: '묵직한 막걸리 (12도)' },
                  { id: 'high', label: '강렬한 증류주 (40도)' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setAlcoholLevel(item.id)}
                    className={`p-2.5 text-xs font-serif rounded-sm border transition-colors cursor-pointer ${
                      alcoholLevel === item.id
                        ? 'bg-[#1E3B2B] text-white border-[#1E3B2B]'
                        : 'bg-white text-[#4A463D] border-[#E3DEC3]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCalculate}
              className="w-full bg-[#1E3B2B] hover:bg-[#2A523C] text-white py-3 rounded-sm font-serif text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#D4A359]" />
              <span>전통주 매칭 추천 결과 보기</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6 text-center">
            <div className="bg-[#1E3B2B] text-white p-6 rounded-sm border border-[#D4A359]/30 space-y-2">
              <span className="text-[10px] text-[#D4A359] font-serif uppercase tracking-widest">
                {resultLiquor.type} • 알코올 {resultLiquor.abv}
              </span>
              <h4 className="text-xl font-serif font-bold text-[#F9F8F3]">
                {resultLiquor.name}
              </h4>
              <p className="text-xs text-[#D8D2C2] font-sans leading-relaxed pt-2 border-t border-white/10">
                {resultLiquor.desc}
              </p>
            </div>

            <div className="bg-white p-4 rounded-sm border border-[#E3DEC3] text-left text-xs font-serif">
              <p className="font-bold text-[#C2593F] mb-1">💡 최고의 매칭 음식</p>
              <p className="text-[#1F2120]">{resultLiquor.bestDish}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setResultLiquor(null)}
                className="flex-1 border border-[#E3DEC3] text-[#595347] py-2.5 rounded-sm font-serif text-xs flex items-center justify-center gap-1 cursor-pointer hover:bg-[#F2EFE6]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>다시 테스트</span>
              </button>
              <button
                onClick={() => {
                  onClose();
                  onOpenReservation();
                }}
                className="flex-1 bg-[#1E3B2B] text-white py-2.5 rounded-sm font-serif text-xs cursor-pointer hover:bg-[#2A523C]"
              >
                전통주와 함께 예약
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
