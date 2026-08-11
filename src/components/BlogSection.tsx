import React, { useState } from 'react';
import { BlogPost } from '../types';
import { BookOpen, Clock, Heart, Tag, ArrowRight, Search, Sparkles, UserCheck } from 'lucide-react';

interface BlogSectionProps {
  blogPosts: BlogPost[];
  onSelectPost: (post: BlogPost) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  blogPosts,
  onSelectPost,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['전체', '원재료 이야기', '장인의 손길', '계절 절기', '남도 여행기'];

  const filteredPosts = blogPosts.filter((post) => {
    const matchCat = selectedCategory === '전체' || post.category === selectedCategory;
    const matchQuery =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchQuery;
  });

  const featuredPost = blogPosts[0];

  return (
    <section className="py-20 bg-[#FCFBF8] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-serif tracking-[0.2em] text-[#4A5D4E] uppercase mb-2 font-bold">
            Namdoga Editorial Journal & Culture
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight mb-4">
            남도 이야기 (南道 故事)
          </h2>
          <div className="w-12 h-0.5 bg-[#4A5D4E] mx-auto mb-4" />
          <p className="text-sm font-sans text-[#666666] leading-relaxed">
            3년 항아리 묵은지가 익어가는 소리, 갯벌 낙지를 꼬아내는 장인의 무심한 손길,
            남도 땅과 바다가 건네는 식문화의 깊은 이야기를 매월 정갈하게 써 내려갑니다.
          </p>
        </div>

        {/* Category & Search Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E5E0D8]">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-serif rounded-sm whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#4A5D4E] text-white font-bold shadow-sm'
                    : 'bg-[#F4F1EA] text-[#666666] hover:bg-[#E5E0D8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#666666]" />
            <input
              type="text"
              placeholder="이야기 검색 (예: 묵은지, 짚불)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E5E0D8] pl-9 pr-3 py-2 text-xs rounded-sm focus:outline-none focus:border-[#4A5D4E]"
            />
          </div>
        </div>

        {/* Featured Story Spotlight (If category is '전체' and no search) */}
        {selectedCategory === '전체' && !searchQuery && featuredPost && (
          <div className="mb-14 bg-white rounded-sm border border-[#E5E0D8] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 group">
            <div className="lg:col-span-7 relative h-72 lg:h-auto overflow-hidden bg-[#222222]">
              <img
                src={featuredPost.heroImage}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 bg-[#4A5D4E] text-white text-xs font-serif px-3 py-1 rounded-sm shadow-sm">
                이달의 남도 매거진
              </span>
            </div>

            <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs text-[#666666] font-serif mb-3">
                  <span className="text-[#4A5D4E] font-bold">{featuredPost.category}</span>
                  <span>•</span>
                  <span>{featuredPost.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#4A5D4E]" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#222222] mb-3 leading-snug group-hover:text-[#4A5D4E] transition-colors">
                  {featuredPost.title}
                </h3>
                <p className="text-xs font-serif italic text-[#4A5D4E] mb-4">
                  "{featuredPost.subtitle}"
                </p>

                <p className="text-xs font-sans text-[#666666] leading-relaxed line-clamp-4 mb-6">
                  {featuredPost.summary}
                </p>

                <div className="flex items-center gap-2 mb-6">
                  <UserCheck className="w-4 h-4 text-[#4A5D4E]" />
                  <span className="text-xs font-serif font-bold text-[#222222]">
                    {featuredPost.author} ({featuredPost.authorRole})
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E0D8] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-[#666666]">
                  <Heart className="w-4 h-4 text-[#4A5D4E] fill-current" />
                  <span>{featuredPost.likes} 명의 독자 호응</span>
                </div>

                <button
                  onClick={() => onSelectPost(featuredPost)}
                  className="bg-[#4A5D4E] hover:bg-[#3D4D40] text-white px-5 py-2 rounded-sm text-xs font-serif flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>이야기 전체 읽기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Blog Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#E5E0D8] rounded-sm">
            <BookOpen className="w-8 h-8 text-[#D9D1C3] mx-auto mb-3" />
            <p className="font-serif text-sm text-[#222222]">검색어에 해당하는 남도 이야기가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => onSelectPost(post)}
                className="bg-white rounded-sm border border-[#E5E0D8] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer group"
              >
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden bg-[#222222]">
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-[#4A5D4E] text-white text-[11px] font-serif px-2.5 py-0.5 rounded-sm">
                    {post.category}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#666666] font-serif mb-2">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#4A5D4E]" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-lg text-[#222222] group-hover:text-[#4A5D4E] transition-colors mb-2 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="font-sans text-xs text-[#666666] line-clamp-3 leading-relaxed mb-4">
                      {post.summary}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-[#F4F1EA] text-[#666666] text-[10px] px-2 py-0.5 rounded-sm border border-[#E5E0D8]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#E5E0D8] flex items-center justify-between">
                      <span className="text-[11px] font-serif font-bold text-[#222222]">
                        {post.author}
                      </span>
                      <span className="text-xs font-serif font-bold text-[#4A5D4E] group-hover:underline flex items-center gap-1 transition-colors">
                        읽기 <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
