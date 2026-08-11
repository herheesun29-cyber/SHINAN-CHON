import React, { useState } from 'react';
import { ReservationData, StoreBranch, MenuItem } from '../types';
import { X, Calendar, Clock, Users, Home, CheckCircle2, Flame, ShieldAlert, Check } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  branches: StoreBranch[];
  signatureItems: MenuItem[];
  initialBranchId?: string;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  branches,
  signatureItems,
  initialBranchId,
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    initialBranchId || branches[0].id
  );
  const [date, setDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [time, setTime] = useState<string>('18:00');
  const [guests, setGuests] = useState<number>(2);
  const [roomType, setRoomType] = useState<'hall' | 'private_room' | 'court_room'>('private_room');
  const [preOrderMenuIds, setPreOrderMenuIds] = useState<string[]>(['nakji-gguri']);

  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');

  const [confirmedData, setConfirmedData] = useState<ReservationData | null>(null);

  if (!isOpen) return null;

  const handleTogglePreorder = (id: string) => {
    if (preOrderMenuIds.includes(id)) {
      setPreOrderMenuIds(preOrderMenuIds.filter((m) => m !== id));
    } else {
      setPreOrderMenuIds([...preOrderMenuIds, id]);
    }
  };

  const timeSlots = [
    '11:30', '12:00', '12:30', '13:00', '13:30', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'
  ];

  const handleCompleteReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('성함과 연락처를 입력해 주세요.');
      return;
    }

    const resCode = 'NDG-' + Math.floor(100000 + Math.random() * 900000);
    const newRes: ReservationData = {
      branchId: selectedBranchId,
      date,
      time,
      guests,
      roomType,
      preOrderMenuIds,
      name,
      phone,
      email,
      specialRequests,
      reservationCode: resCode,
      createdAt: new Date().toLocaleDateString('ko-KR')
    };

    // Save in localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('namdoga_reservations') || '[]');
      localStorage.setItem('namdoga_reservations', JSON.stringify([newRes, ...existing]));
    } catch (err) {
      console.log(err);
    }

    setConfirmedData(newRes);
    setStep(3);
  };

  const activeBranchObj = branches.find((b) => b.id === selectedBranchId) || branches[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FCFBF8] border border-[#E5E0D8] rounded-sm shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col relative">
        {/* Modal Header */}
        <div className="bg-[#4A5D4E] text-[#FCFBF8] p-5 flex items-center justify-between sticky top-0 z-10">
          <div>
            <p className="text-[10px] font-serif text-[#D9D1C3] tracking-widest uppercase font-bold">
              Shinanchon Dining Reservation
            </p>
            <h3 className="font-serif font-bold text-xl">신안촌 본점 예약 · 문의</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#E5E0D8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Steps indicator */}
        <div className="bg-[#F4F1EA] px-6 py-3 border-b border-[#E5E0D8] flex items-center justify-between text-xs font-serif">
          <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-[#4A5D4E] font-bold' : 'text-[#666666]'}`}>
            <span className="w-5 h-5 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center text-[10px]">1</span>
            <span>일정 & 메뉴 선택</span>
          </div>
          <span>→</span>
          <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-[#4A5D4E] font-bold' : 'text-[#666666]'}`}>
            <span className="w-5 h-5 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center text-[10px]">2</span>
            <span>예약자 정보</span>
          </div>
          <span>→</span>
          <div className={`flex items-center gap-1.5 ${step === 3 ? 'text-[#4A5D4E] font-bold' : 'text-[#666666]'}`}>
            <span className="w-5 h-5 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center text-[10px]">3</span>
            <span>예약 완료</span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 flex-1">
          {step === 1 && (
            <div className="space-y-6">
              {/* Branch Selection */}
              <div>
                <label className="block text-xs font-serif font-bold text-[#222222] mb-2">
                  1. 지점 선택
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {branches.map((branch) => (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`p-3 text-left border rounded-sm text-xs font-serif transition-colors cursor-pointer ${
                        selectedBranchId === branch.id
                          ? 'bg-[#4A5D4E] text-white border-[#4A5D4E] font-bold'
                          : 'bg-white text-[#222222] border-[#E5E0D8] hover:bg-[#F4F1EA]'
                      }`}
                    >
                      <p className="font-bold">{branch.name}</p>
                      <p className="text-[10px] opacity-80 mt-0.5 line-clamp-1">{branch.subtitle}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-serif font-bold text-[#222222] mb-2 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#4A5D4E]" />
                    2. 방문 날짜
                  </label>
                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white border border-[#E5E0D8] p-2.5 text-xs rounded-sm focus:outline-none focus:border-[#4A5D4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-serif font-bold text-[#222222] mb-2 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#4A5D4E]" />
                    3. 인원 수
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-white border border-[#E5E0D8] p-2.5 text-xs rounded-sm focus:outline-none focus:border-[#4A5D4E]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 20].map((num) => (
                      <option key={num} value={num}>
                        {num}명 {num >= 8 ? '(단체 연회석)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-xs font-serif font-bold text-[#222222] mb-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#4A5D4E]" />
                  4. 예약 시간
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2 text-xs font-serif rounded-sm border transition-colors cursor-pointer ${
                        time === slot
                          ? 'bg-[#4A5D4E] text-white border-[#4A5D4E] font-bold'
                          : 'bg-white text-[#222222] border-[#E5E0D8] hover:bg-[#F4F1EA]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Room Type */}
              <div>
                <label className="block text-xs font-serif font-bold text-[#222222] mb-2 flex items-center gap-1">
                  <Home className="w-3.5 h-3.5 text-[#4A5D4E]" />
                  5. 좌석 유형
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'private_room', name: '한옥 프라이빗룸', desc: '독채 모임 추천' },
                    { id: 'court_room', name: '대나무 중정 전망석', desc: '정원 조망' },
                    { id: 'hall', name: '대청마루 홀', desc: '개방감 있는 홀' },
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRoomType(r.id as any)}
                      className={`p-3 text-left border rounded-sm text-xs font-serif transition-colors cursor-pointer ${
                        roomType === r.id
                          ? 'bg-[#4A5D4E] text-white border-[#4A5D4E] font-bold'
                          : 'bg-white text-[#222222] border-[#E5E0D8] hover:bg-[#F4F1EA]'
                      }`}
                    >
                      <p>{r.name}</p>
                      <p className="text-[10px] opacity-80 font-sans mt-0.5">{r.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Pre-order Signature Dishes */}
              <div>
                <label className="block text-xs font-serif font-bold text-[#4A5D4E] mb-2 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#4A5D4E]" />
                  6. 시그니처 메뉴 미리 선주문 (선택 - 당일 빠른 제공)
                </label>
                <div className="space-y-2">
                  {signatureItems.map((item) => {
                    const isChecked = preOrderMenuIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleTogglePreorder(item.id)}
                        className={`w-full p-3 border rounded-sm flex items-center justify-between text-xs font-serif transition-colors cursor-pointer ${
                          isChecked
                            ? 'bg-[#4A5D4E]/10 border-[#4A5D4E] text-[#4A5D4E] font-bold'
                            : 'bg-white border-[#E5E0D8] text-[#222222]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-sm border flex items-center justify-center ${isChecked ? 'bg-[#4A5D4E] border-[#4A5D4E] text-white' : 'border-gray-400'}`}>
                            {isChecked && <Check className="w-3 h-3" />}
                          </div>
                          <span>{item.name} ({item.price.toLocaleString()}원)</span>
                        </div>
                        <span className="text-[10px] text-[#666666]">{item.shortDesc.slice(0, 24)}...</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E0D8] flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-[#4A5D4E] hover:bg-[#3D4D40] text-white px-6 py-2.5 rounded-sm font-serif text-xs tracking-wider cursor-pointer"
                >
                  다음 단계: 예약자 정보 입력 →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleCompleteReservation} className="space-y-4">
              <div className="bg-[#F4F1EA] p-4 rounded-sm border border-[#E5E0D8] text-xs font-serif space-y-1 mb-4">
                <p className="font-bold text-[#4A5D4E]">선택하신 예약 내용:</p>
                <p>• 매장: {activeBranchObj.name}</p>
                <p>• 일시: {date} {time} ({guests}명)</p>
                <p>• 좌석: {roomType === 'private_room' ? '한옥 프라이빗룸' : roomType === 'court_room' ? '중정 전망석' : '대청마루 홀'}</p>
                {preOrderMenuIds.length > 0 && (
                  <p>• 선주문: {preOrderMenuIds.map(id => signatureItems.find(m => m.id === id)?.name).join(', ')}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-serif font-bold text-[#222222] mb-1">
                  예약자 성함 *
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 홍길동"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-[#E5E0D8] p-2.5 text-xs rounded-sm focus:outline-none focus:border-[#4A5D4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-serif font-bold text-[#222222] mb-1">
                  연락처 * (예약 확인 문자가 발송됩니다)
                </label>
                <input
                  type="tel"
                  required
                  placeholder="010-1234-5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-[#E5E0D8] p-2.5 text-xs rounded-sm focus:outline-none focus:border-[#4A5D4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-serif font-bold text-[#222222] mb-1">
                  이메일 (선택)
                </label>
                <input
                  type="email"
                  placeholder="example@namdoga.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#E5E0D8] p-2.5 text-xs rounded-sm focus:outline-none focus:border-[#4A5D4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-serif font-bold text-[#222222] mb-1">
                  특별 요청사항 (아기 의자, 알레르기, 비즈니스 접대 등)
                </label>
                <textarea
                  rows={3}
                  placeholder="원하시는 요청사항이 있으시면 적어주세요."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full bg-white border border-[#E5E0D8] p-2.5 text-xs rounded-sm focus:outline-none focus:border-[#4A5D4E]"
                />
              </div>

              <div className="pt-4 border-t border-[#E5E0D8] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-serif text-[#666666] hover:underline cursor-pointer"
                >
                  ← 이전으로
                </button>
                <button
                  type="submit"
                  className="bg-[#4A5D4E] hover:bg-[#3D4D40] text-white px-6 py-2.5 rounded-sm font-serif text-xs tracking-wider cursor-pointer font-bold"
                >
                  예약 확정 및 신청
                </button>
              </div>
            </form>
          )}

          {step === 3 && confirmedData && (
            <div className="text-center py-6 space-y-6">
              <div className="w-14 h-14 bg-[#4A5D4E] text-[#D9D1C3] rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-xl font-serif font-bold text-[#222222] mb-1">
                  예약이 완료되었습니다
                </h4>
                <p className="text-xs font-sans text-[#666666]">
                  남도가를 찾아주셔서 진심으로 감사드립니다. 정성을 다해 준비하겠습니다.
                </p>
              </div>

              <div className="bg-white p-6 rounded-sm border border-[#E5E0D8] text-left text-xs font-serif space-y-2 max-w-md mx-auto">
                <p className="text-[#4A5D4E] font-bold text-sm mb-2 border-b border-[#E5E0D8] pb-2">
                  예약번호: {confirmedData.reservationCode}
                </p>
                <p><span className="text-[#666666]">성함:</span> {confirmedData.name} ({confirmedData.phone})</p>
                <p><span className="text-[#666666]">매장:</span> {activeBranchObj.name}</p>
                <p><span className="text-[#666666]">일시:</span> {confirmedData.date} {confirmedData.time}</p>
                <p><span className="text-[#666666]">인원:</span> {confirmedData.guests}명</p>
                <p><span className="text-[#666666]">주소:</span> {activeBranchObj.address}</p>
              </div>

              <button
                onClick={onClose}
                className="bg-[#4A5D4E] text-white px-8 py-3 rounded-sm font-serif text-xs tracking-wider cursor-pointer hover:bg-[#3D4D40] transition-colors font-bold"
              >
                확인 및 닫기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
