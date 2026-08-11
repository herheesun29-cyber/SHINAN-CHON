import React, { useState } from 'react';
import { ActiveTab, MenuItem, BlogPost } from './types';
import { MENU_ITEMS } from './data/menuData';
import { BLOG_POSTS } from './data/blogData';
import { STORE_BRANCHES, REVIEWS_DATA } from './data/storeData';

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SignatureSection } from './components/SignatureSection';
import { SeasonalSection } from './components/SeasonalSection';
import { FullCourseSection } from './components/FullCourseSection';
import { BlogSection } from './components/BlogSection';
import { SpaceAtmosphere } from './components/SpaceAtmosphere';
import { StorySection } from './components/StorySection';
import { ReservationModal } from './components/ReservationModal';
import { MenuDetailModal } from './components/MenuDetailModal';
import { BlogDetailModal } from './components/BlogDetailModal';
import { LiquorPairingModal } from './components/LiquorPairingModal';
import { GiftShopModal } from './components/GiftShopModal';
import { SearchModal } from './components/SearchModal';
import { AiGourmetGuideModal } from './components/AiGourmetGuideModal';
import { Footer } from './components/Footer';

import { Star, Quote, ChevronRight, CheckCircle2, ShieldCheck, Calendar } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedBranchForRes, setSelectedBranchForRes] = useState<string | undefined>();

  // Modals state
  const [isReservationOpen, setIsReservationOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isGiftOpen, setIsGiftOpen] = useState<boolean>(false);
  const [isAiGuideOpen, setIsAiGuideOpen] = useState<boolean>(false);
  const [isLiquorQuizOpen, setIsLiquorQuizOpen] = useState<boolean>(false);

  const [selectedMenuDetail, setSelectedMenuDetail] = useState<MenuItem | null>(null);
  const [selectedBlogDetail, setSelectedBlogDetail] = useState<BlogPost | null>(null);

  // Menu Categories
  const signatureItems = MENU_ITEMS.filter((item) => item.category === 'signature');
  const seasonalItems = MENU_ITEMS.filter((item) => item.category === 'seasonal');
  const fullcourseItems = MENU_ITEMS.filter((item) => item.category === 'fullcourse');

  const handleOpenReservation = (branchId?: string) => {
    if (branchId) setSelectedBranchForRes(branchId);
    setIsReservationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#222222] font-sans selection:bg-[#4A5D4E] selection:text-white">
      {/* O'Sulloc Style Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenReservation={() => handleOpenReservation()}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenGift={() => setIsGiftOpen(true)}
        onOpenAiGuide={() => setIsAiGuideOpen(true)}
      />

      {/* Main Tab Render Logic */}
      <main className="min-h-[70vh]">
        {activeTab === 'home' && (
          <>
            {/* Section 1: Hero Banner */}
            <HeroSection
              setActiveTab={setActiveTab}
              onOpenReservation={() => handleOpenReservation()}
              onOpenAiGuide={() => setIsAiGuideOpen(true)}
            />

            {/* Section 2: Core Signatures (Nakji-gguri & Hongeo-samhap) */}
            <SignatureSection
              signatureItems={signatureItems}
              onSelectMenu={(menu) => setSelectedMenuDetail(menu)}
              onOpenReservation={() => handleOpenReservation()}
            />

            {/* Section 3: Seasonal Menus (4 Seasons) */}
            <SeasonalSection
              seasonalItems={seasonalItems}
              onSelectMenu={(menu) => setSelectedMenuDetail(menu)}
              onOpenReservation={() => handleOpenReservation()}
            />

            {/* Section 4: Jeollado 12-Course Feast & Liquor Pairing */}
            <FullCourseSection
              fullcourseItems={fullcourseItems}
              onSelectMenu={(menu) => setSelectedMenuDetail(menu)}
              onOpenLiquorQuiz={() => setIsLiquorQuizOpen(true)}
              onOpenReservation={() => handleOpenReservation()}
            />

            {/* Section 5: Namdo Stories / Magazine (Blog) */}
            <BlogSection
              blogPosts={BLOG_POSTS}
              onSelectPost={(post) => setSelectedBlogDetail(post)}
            />

            {/* Section 6: Hanok & Stores */}
            <SpaceAtmosphere
              branches={STORE_BRANCHES}
              onOpenReservation={(branchId) => handleOpenReservation(branchId)}
            />

            {/* Customer Reviews Spotlight */}
            <section className="py-16 bg-[#F4F1EA] border-b border-[#E5E0D8]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <p className="text-xs font-serif text-[#4A5D4E] uppercase tracking-widest mb-1 font-bold">
                    Customer Experience & Reviews
                  </p>
                  <h3 className="font-serif font-bold text-2xl text-[#222222]">
                    남도가를 다녀가신 손님들의 깊은 소회
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {REVIEWS_DATA.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-white p-6 rounded-sm border border-[#E5E0D8] shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex text-[#4A5D4E]">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-current text-[#4A5D4E]" />
                            ))}
                          </div>
                          <span className="text-[10px] text-[#666666] font-serif">{rev.date}</span>
                        </div>
                        <p className="font-serif text-xs font-bold text-[#4A5D4E] mb-2">
                          {rev.menuOrdered}
                        </p>
                        <p className="text-xs font-sans text-[#666666] leading-relaxed italic mb-4">
                          "{rev.comment}"
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E5E0D8] flex items-center justify-between text-[11px] font-serif">
                        <span className="font-bold text-[#222222]">{rev.userName}</span>
                        <span className="text-[#4A5D4E] font-bold">{rev.branchName}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Tab 2: Brand Story */}
        {activeTab === 'story' && (
          <StorySection onOpenReservation={() => handleOpenReservation()} />
        )}

        {/* Tab 3: Menu Explorer */}
        {activeTab === 'menu' && (
          <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#FCFBF8]">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-serif text-[#4A5D4E] tracking-widest uppercase mb-1 font-bold">
                Namdoga Full Culinary Catalog
              </p>
              <h2 className="font-serif font-bold text-3xl text-[#222222]">
                전라도 토속 요리 & 계절 별미 전체 메뉴
              </h2>
              <div className="w-12 h-0.5 bg-[#4A5D4E] mx-auto mt-3" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {MENU_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-sm border border-[#E5E0D8] overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  <div className="relative h-52 bg-[#222222]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 bg-[#4A5D4E] text-white text-[11px] font-serif px-2.5 py-0.5 rounded-sm">
                      {item.category === 'signature'
                        ? '시그니처'
                        : item.category === 'seasonal'
                        ? '계절한정'
                        : item.category === 'fullcourse'
                        ? '수라한상'
                        : '단품 요리'}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] text-[#4A5D4E] font-serif font-bold">{item.hanjaName}</p>
                      <h3 className="font-serif font-bold text-lg text-[#222222] mb-1">{item.name}</h3>
                      <p className="font-serif font-bold text-sm text-[#4A5D4E] mb-2">
                        {item.price.toLocaleString()}원
                      </p>
                      <p className="font-sans text-xs text-[#666666] leading-relaxed mb-4 line-clamp-2">
                        {item.shortDesc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E5E0D8] flex items-center justify-between">
                      <button
                        onClick={() => setSelectedMenuDetail(item)}
                        className="text-xs font-serif font-bold text-[#4A5D4E] hover:underline cursor-pointer"
                      >
                        상세 이야기
                      </button>
                      <button
                        onClick={() => handleOpenReservation()}
                        className="bg-[#4A5D4E] hover:bg-[#3D4D40] text-white text-xs px-3.5 py-1.5 rounded-sm font-serif cursor-pointer font-bold"
                      >
                        예약
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Blog Section */}
        {activeTab === 'blog' && (
          <BlogSection
            blogPosts={BLOG_POSTS}
            onSelectPost={(post) => setSelectedBlogDetail(post)}
          />
        )}

        {/* Tab 5: Space & Stores */}
        {activeTab === 'space' && (
          <SpaceAtmosphere
            branches={STORE_BRANCHES}
            onOpenReservation={(branchId) => handleOpenReservation(branchId)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenReservation={() => handleOpenReservation()}
        onOpenGift={() => setIsGiftOpen(true)}
      />

      {/* Modals */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        branches={STORE_BRANCHES}
        signatureItems={signatureItems}
        initialBranchId={selectedBranchForRes}
      />

      <MenuDetailModal
        menu={selectedMenuDetail}
        onClose={() => setSelectedMenuDetail(null)}
        onOpenReservation={() => handleOpenReservation()}
      />

      <BlogDetailModal
        post={selectedBlogDetail}
        onClose={() => setSelectedBlogDetail(null)}
        menuItems={MENU_ITEMS}
        onOpenReservation={() => handleOpenReservation()}
      />

      <LiquorPairingModal
        isOpen={isLiquorQuizOpen}
        onClose={() => setIsLiquorQuizOpen(false)}
        onOpenReservation={() => handleOpenReservation()}
      />

      <GiftShopModal
        isOpen={isGiftOpen}
        onClose={() => setIsGiftOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        menuItems={MENU_ITEMS}
        blogPosts={BLOG_POSTS}
        onSelectMenu={(menu) => setSelectedMenuDetail(menu)}
        onSelectPost={(post) => setSelectedBlogDetail(post)}
      />

      <AiGourmetGuideModal
        isOpen={isAiGuideOpen}
        onClose={() => setIsAiGuideOpen(false)}
        onOpenReservation={() => handleOpenReservation()}
      />
    </div>
  );
}
