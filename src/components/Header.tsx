import React, { useState, useEffect } from 'react';
import { ActiveTab } from '../types';
import { Search, Calendar, Menu, X, Volume2, VolumeX, Sparkles, ShoppingBag, BookOpen } from 'lucide-react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenReservation: () => void;
  onOpenSearch: () => void;
  onOpenGift: () => void;
  onOpenAiGuide: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenReservation,
  onOpenSearch,
  onOpenGift,
  onOpenAiGuide
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Web Audio Synth ambient traditional Korean sound effect
  const toggleAmbientSound = () => {
    if (!isPlayingAudio) {
      try {
        const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        setAudioCtx(ctx);
        setIsPlayingAudio(true);

        // Simple pentatonic oriental ambient drone synthesizer
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(220, ctx.currentTime); // A3
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(329.63, ctx.currentTime); // E4

        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 3);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();

        (ctx as unknown as { _osc1?: OscillatorNode; _osc2?: OscillatorNode })._osc1 = osc1;
        (ctx as unknown as { _osc1?: OscillatorNode; _osc2?: OscillatorNode })._osc2 = osc2;
      } catch (err) {
        console.log('Audio Context error:', err);
      }
    } else {
      if (audioCtx) {
        try {
          audioCtx.close();
        } catch (e) {
          console.log(e);
        }
        setAudioCtx(null);
      }
      setIsPlayingAudio(false);
    }
  };

  const navItems: { id: ActiveTab | 'location'; label: string; hanja: string }[] = [
    { id: 'story', label: '신안촌 소개', hanja: '紹介' },
    { id: 'menu', label: '대표 메뉴', hanja: '菜單' },
    { id: 'space', label: '이용 안내', hanja: '指南' },
    { id: 'blog', label: '오시는 길', hanja: '來路' },
    { id: 'reservation', label: '예약 문의', hanja: '預約' },
  ];

  return (
    <>
      {/* Top Announcement Banner (Natural Tones style) */}
      <div className="bg-[#4A5D4E] text-[#FCFBF8] text-xs py-2 px-4 text-center font-serif tracking-wider flex justify-between items-center max-w-7xl mx-auto rounded-b-sm">
        <div className="hidden sm:block text-[#D9D1C3] text-[11px]">
          서울 종로구 사직로12길 8 | 종로 남도토속음식점 신안촌 본점
        </div>
        <div className="mx-auto sm:mx-0 flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#D9D1C3] animate-pulse"></span>
          <span>예약 문의: 02-725-7744 (네이버: 0507-1418-7744)</span>
        </div>
        <button
          onClick={onOpenAiGuide}
          className="hidden md:flex items-center gap-1.5 text-xs text-[#D9D1C3] hover:underline cursor-pointer font-medium"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D9D1C3]" />
          <span>AI 신안촌 미식 도우미</span>
        </button>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FCFBF8]/95 backdrop-blur-md shadow-sm py-3 border-b border-[#E5E0D8]'
            : 'bg-[#FCFBF8] py-5 border-b border-[#E5E0D8]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => setActiveTab('home')}
            className="cursor-pointer group flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full border border-[#4A5D4E] flex items-center justify-center bg-[#4A5D4E] text-[#FCFBF8] font-serif text-lg font-bold group-hover:bg-[#3D4D40] group-hover:border-[#3D4D40] transition-colors">
              新
            </div>
            <div>
              <div className="font-serif font-bold text-2xl tracking-widest text-[#222222] flex items-center gap-2">
                <span>신안촌</span>
                <span className="text-xs text-[#4A5D4E] font-normal border border-[#4A5D4E]/40 px-1.5 py-0.5 rounded-sm">
                  본점
                </span>
              </div>
              <p className="text-[10px] text-[#666666] tracking-wider font-sans uppercase">
                종로 남도토속음식점
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activeTab === item.id || (item.id === 'location' && activeTab === 'space');
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'reservation') {
                      onOpenReservation();
                    } else if (item.id === 'location') {
                      setActiveTab('space');
                    } else {
                      setActiveTab(item.id as ActiveTab);
                    }
                  }}
                  className={`relative py-2 font-serif text-sm tracking-wide transition-colors cursor-pointer group ${
                    isActive ? 'text-[#4A5D4E] font-bold' : 'text-[#666666] hover:text-[#222222]'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4A5D4E] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Action Tools */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Ambient Sound Toggle */}
            <button
              onClick={toggleAmbientSound}
              title={isPlayingAudio ? '가야금 은은한 배경음 끄기' : '가야금 은은한 배경음 듣기'}
              className={`p-2 rounded-full border transition-all cursor-pointer ${
                isPlayingAudio
                  ? 'bg-[#4A5D4E] text-white border-[#4A5D4E]'
                  : 'border-[#E5E0D8] text-[#666666] hover:bg-[#F4F1EA]'
              }`}
            >
              {isPlayingAudio ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Search Button */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#666666] hover:text-[#4A5D4E] border border-[#E5E0D8] hover:bg-[#F4F1EA] rounded-full transition-all cursor-pointer"
              title="메뉴 및 블로그 검색"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Gift Shop Trigger */}
            <button
              onClick={onOpenGift}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 border border-[#4A5D4E] text-[#4A5D4E] text-xs font-serif hover:bg-[#4A5D4E] hover:text-white transition-all rounded-sm cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>선물세트</span>
            </button>

            {/* Reservation Primary Button */}
            <button
              onClick={onOpenReservation}
              className="bg-[#4A5D4E] hover:bg-[#3D4D40] text-[#FCFBF8] px-4 py-2 rounded-sm font-serif text-xs tracking-wider flex items-center gap-2 shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5 text-[#D9D1C3]" />
              <span>온라인 예약</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#4A5D4E] cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#FCFBF8] border-b border-[#E5E0D8] px-6 py-6 mt-3 space-y-4 shadow-lg animate-fadeIn">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left py-2 font-serif text-base border-b border-[#E5E0D8] ${
                    activeTab === item.id ? 'text-[#4A5D4E] font-bold' : 'text-[#666666]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenGift();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 border border-[#4A5D4E] text-[#4A5D4E] font-serif text-sm rounded-sm flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>선물세트 / 특산품 구경</span>
              </button>
              <button
                onClick={() => {
                  onOpenAiGuide();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 bg-[#4A5D4E] text-white font-serif text-sm rounded-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI 남도 음식 추천 소믈리에</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
