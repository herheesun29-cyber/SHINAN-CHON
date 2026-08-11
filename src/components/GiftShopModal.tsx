import React, { useState } from 'react';
import { GiftItem } from '../types';
import { GIFT_ITEMS } from '../data/storeData';
import { X, ShoppingBag, Check, ArrowRight, ShieldCheck } from 'lucide-react';

interface GiftShopModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GiftShopModal: React.FC<GiftShopModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleOrder = (gift: GiftItem) => {
    setSelectedGift(gift);
    setOrderSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FCFBF8] border border-[#E5E0D8] rounded-sm shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8] mb-6">
          <div>
            <p className="text-[10px] font-serif text-[#4A5D4E] uppercase tracking-widest font-bold">
              Namdoga Premium Artisanal Gifts
            </p>
            <h3 className="font-serif font-bold text-2xl text-[#222222]">
              남도가 명품 선물세트 & 특산품
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-[#666666] hover:text-black cursor-pointer">
            <X className="w-6 h-6" />
          </button>
        </div>

        {orderSuccess && selectedGift ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-12 h-12 bg-[#4A5D4E] text-[#D9D1C3] rounded-full flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-serif font-bold text-[#222222]">
              선물세트 주문 신청이 접수되었습니다!
            </h4>
            <p className="text-xs font-sans text-[#666666]">
              선택 상품: <span className="font-bold text-[#222222]">{selectedGift.name}</span> ({selectedGift.price.toLocaleString()}원)
              <br />
              확인 연락 및 배송 안내 문자가 발송됩니다.
            </p>
            <button
              onClick={() => setOrderSuccess(false)}
              className="bg-[#4A5D4E] text-white px-6 py-2 text-xs font-serif rounded-sm cursor-pointer font-bold"
            >
              다른 선물 구경하기
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-xs font-sans text-[#666666] leading-relaxed">
              신안촌 본점의 정성이 담긴 낙지꾸리 선물세트와 모바일 식사 상품권을 소중한 분께 마음을 담아 전해 보세요.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {GIFT_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-sm border border-[#E5E0D8] overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-40 bg-[#222222]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {item.badge && (
                        <span className="absolute top-2 left-2 bg-[#4A5D4E] text-white text-[10px] font-serif px-2 py-0.5 rounded-sm">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-4 space-y-2">
                      <h4 className="font-serif font-bold text-base text-[#222222]">
                        {item.name}
                      </h4>
                      <p className="text-xs font-sans text-[#666666] line-clamp-2 leading-relaxed">
                        {item.desc}
                      </p>
                      <div className="pt-2 text-xs font-serif font-bold text-[#4A5D4E] flex items-center gap-2">
                        <span>{item.price.toLocaleString()}원</span>
                        {item.originalPrice && (
                          <span className="line-through text-[#999999] font-normal">
                            {item.originalPrice.toLocaleString()}원
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 pt-0 border-t border-[#E5E0D8]/40 mt-2">
                    <button
                      onClick={() => handleOrder(item)}
                      className="w-full bg-[#4A5D4E] hover:bg-[#3D4D40] text-white py-2 rounded-sm font-serif text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors font-bold"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>선물 택배 주문하기</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#F4F1EA] p-4 rounded-sm border border-[#E5E0D8] flex items-center gap-3 text-xs font-serif text-[#222222]">
              <ShieldCheck className="w-5 h-5 text-[#4A5D4E] shrink-0" />
              <span>전국 신선 아이스팩 직송 보증 • 대량 기업 선물 주문(상담 02-541-9980)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
