import React, { useState } from 'react';
import { BlogPost, MenuItem } from '../types';
import { X, Clock, Heart, Share2, MessageSquare, UserCheck, Calendar, Bookmark, Check } from 'lucide-react';

interface BlogDetailModalProps {
  post: BlogPost | null;
  onClose: () => void;
  menuItems: MenuItem[];
  onOpenReservation: () => void;
}

export const BlogDetailModal: React.FC<BlogDetailModalProps> = ({
  post,
  onClose,
  menuItems,
  onOpenReservation,
}) => {
  const [likes, setLikes] = useState<number>(post ? post.likes : 0);
  const [hasLiked, setHasLiked] = useState<boolean>(false);
  const [comments, setComments] = useState<string[]>([
    '묵은지 3년 이야기 읽고 가슴 깊이 남도의 정성이 느껴졌습니다.',
    '낙지꾸리 볏짚 향 직화 비법이 흥미롭네요! 꼭 본점 예약하고 방문할게요.',
  ]);
  const [newComment, setNewComment] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  if (!post) return null;

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(likes + 1);
      setHasLiked(true);
    } else {
      setLikes(likes - 1);
      setHasLiked(false);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, newComment.trim()]);
    setNewComment('');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const relatedMenus = menuItems.filter((m) => post.relatedMenuIds?.includes(m.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#F9F8F3] border border-[#E3DEC3] rounded-sm shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto relative">
        {/* Header Hero Image */}
        <div className="relative h-72 sm:h-96 bg-[#1F2120]">
          <img
            src={post.heroImage}
            alt={post.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="bg-[#C2593F] text-white text-[11px] font-serif px-2.5 py-0.5 rounded-sm mb-2 inline-block">
              {post.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2 leading-snug">
              {post.title}
            </h2>
            <p className="text-xs sm:text-sm font-serif italic text-[#E3DEC3]">
              "{post.subtitle}"
            </p>
            <div className="flex items-center gap-3 text-[11px] text-[#D8D2C2] font-serif mt-3">
              <span>작성: {post.author} ({post.authorRole})</span>
              <span>•</span>
              <span>{post.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#D4A359]" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 space-y-8">
          {/* Summary Quote Box */}
          <div className="border-l-2 border-[#1E3B2B] pl-4 py-2 bg-[#F2EFE6] text-xs sm:text-sm font-serif italic text-[#4A463D] leading-relaxed">
            {post.summary}
          </div>

          {/* Article Paragraphs */}
          <div className="space-y-5 text-sm font-sans text-[#2D2A26] leading-relaxed">
            {post.content.map((paragraph, idx) => (
              <p key={idx} className="first-letter:text-xl first-letter:font-serif first-letter:font-bold first-letter:text-[#1E3B2B]">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Related Menu Item Linkage */}
          {relatedMenus.length > 0 && (
            <div className="bg-white p-5 rounded-sm border border-[#E3DEC3] space-y-3">
              <h4 className="text-xs font-serif font-bold text-[#1E3B2B]">
                📖 이야기 속에 등장하는 남도가 요리
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedMenus.map((m) => (
                  <div
                    key={m.id}
                    className="p-3 bg-[#F9F8F3] rounded-sm border border-[#E3DEC3] flex items-center justify-between"
                  >
                    <div>
                      <p className="font-serif font-bold text-xs text-[#1F2120]">{m.name}</p>
                      <p className="text-[10px] text-[#C2593F] font-serif">{m.price.toLocaleString()}원</p>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        onOpenReservation();
                      }}
                      className="bg-[#1E3B2B] text-white text-[10px] px-2.5 py-1 rounded-sm font-serif cursor-pointer hover:bg-[#2A523C]"
                    >
                      예약
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Social Like & Share Row */}
          <div className="pt-6 border-t border-[#E3DEC3] flex items-center justify-between">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-serif border transition-all cursor-pointer ${
                hasLiked
                  ? 'bg-[#C2593F] text-white border-[#C2593F]'
                  : 'bg-white text-[#4A463D] border-[#E3DEC3] hover:bg-[#F2EFE6]'
              }`}
            >
              <Heart className={`w-4 h-4 ${hasLiked ? 'fill-current' : ''}`} />
              <span>호응하기 ({likes})</span>
            </button>

            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#E3DEC3] text-xs font-serif text-[#4A463D] rounded-sm hover:bg-[#F2EFE6] cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
              <span>{copied ? '주소 복사완료' : '이야기 공유하기'}</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="pt-6 border-t border-[#E3DEC3] space-y-4">
            <h4 className="text-xs font-serif font-bold text-[#1F2120] flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-[#1E3B2B]" />
              독자 소통 및 남도 소회 ({comments.length})
            </h4>

            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                placeholder="이 글을 읽은 소감이나 생각을 적어주세요..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 bg-white border border-[#E3DEC3] px-3 py-2 text-xs rounded-sm focus:outline-none focus:border-[#1E3B2B]"
              />
              <button
                type="submit"
                className="bg-[#1E3B2B] text-white px-4 py-2 text-xs font-serif rounded-sm hover:bg-[#2A523C] cursor-pointer"
              >
                등록
              </button>
            </form>

            <div className="space-y-2">
              {comments.map((c, i) => (
                <div key={i} className="bg-white p-3 rounded-sm border border-[#E3DEC3] text-xs font-sans text-[#4A463D]">
                  <p className="font-bold font-serif text-[11px] text-[#1E3B2B] mb-0.5">독자 {i + 1}</p>
                  <p>{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
