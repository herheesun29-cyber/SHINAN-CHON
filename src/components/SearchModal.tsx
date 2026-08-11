import React, { useState } from 'react';
import { MenuItem, BlogPost } from '../types';
import { X, Search, ChevronRight, BookOpen, Flame } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  blogPosts: BlogPost[];
  onSelectMenu: (menu: MenuItem) => void;
  onSelectPost: (post: BlogPost) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  menuItems,
  blogPosts,
  onSelectMenu,
  onSelectPost,
}) => {
  const [query, setQuery] = useState<string>('');

  if (!isOpen) return null;

  const matchedMenus = query.trim()
    ? menuItems.filter(
        (m) =>
          m.name.toLowerCase().includes(query.toLowerCase()) ||
          m.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
          m.ingredients.some((i) => i.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  const matchedPosts = query.trim()
    ? blogPosts.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.summary.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FCFBF8] border border-[#E5E0D8] rounded-sm shadow-2xl w-full max-w-2xl overflow-hidden relative">
        {/* Search Input Bar */}
        <div className="p-4 bg-white border-b border-[#E5E0D8] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#4A5D4E]" />
          <input
            type="text"
            autoFocus
            placeholder="메뉴, 재료, 블로그 검색 (예: 낙지꾸리, 홍어, 묵은지, 도다리)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm font-serif focus:outline-none text-[#222222]"
          />
          <button onClick={onClose} className="p-1 text-[#666666] hover:text-black cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results Area */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
          {!query.trim() ? (
            <div className="text-center py-8 text-xs font-serif text-[#666666] space-y-3">
              <p className="font-bold text-[#222222]">추천 검색어:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['짚불 낙지꾸리', '흑산도 홍어삼합', '봄 도다리쑥국', '3년 묵은지', '한옥 프라이빗룸'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="bg-[#F4F1EA] px-3 py-1.5 rounded-sm border border-[#E5E0D8] hover:bg-[#4A5D4E] hover:text-white transition-colors cursor-pointer text-[#222222]"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Menu Results */}
              <div>
                <h4 className="text-xs font-serif font-bold text-[#4A5D4E] mb-3 flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-[#4A5D4E]" />
                  대표 요리 검색 결과 ({matchedMenus.length})
                </h4>
                {matchedMenus.length === 0 ? (
                  <p className="text-xs text-[#999999] font-sans">일치하는 메뉴가 없습니다.</p>
                ) : (
                  <div className="space-y-2">
                    {matchedMenus.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          onClose();
                          onSelectMenu(item);
                        }}
                        className="p-3 bg-white border border-[#E5E0D8] rounded-sm hover:border-[#4A5D4E] transition-colors cursor-pointer flex items-center justify-between"
                      >
                        <div>
                          <p className="font-serif font-bold text-xs text-[#222222]">{item.name}</p>
                          <p className="text-[11px] text-[#666666] font-sans line-clamp-1">{item.shortDesc}</p>
                        </div>
                        <span className="text-xs font-serif font-bold text-[#4A5D4E]">
                          {item.price.toLocaleString()}원
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Blog Results */}
              <div>
                <h4 className="text-xs font-serif font-bold text-[#4A5D4E] mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#4A5D4E]" />
                  남도 이야기 블로그 검색 결과 ({matchedPosts.length})
                </h4>
                {matchedPosts.length === 0 ? (
                  <p className="text-xs text-[#999999] font-sans">일치하는 이야기 글이 없습니다.</p>
                ) : (
                  <div className="space-y-2">
                    {matchedPosts.map((post) => (
                      <div
                        key={post.id}
                        onClick={() => {
                          onClose();
                          onSelectPost(post);
                        }}
                        className="p-3 bg-white border border-[#E5E0D8] rounded-sm hover:border-[#4A5D4E] transition-colors cursor-pointer flex items-center justify-between"
                      >
                        <div>
                          <span className="text-[10px] text-[#4A5D4E] font-serif font-bold">{post.category}</span>
                          <p className="font-serif font-bold text-xs text-[#222222]">{post.title}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#999999]" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
