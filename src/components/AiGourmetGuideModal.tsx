import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User, Utensils, RefreshCw } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface AiGourmetGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReservation: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AiGourmetGuideModal: React.FC<AiGourmetGuideModalProps> = ({
  isOpen,
  onClose,
  onOpenReservation,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        '반갑습니다! 신안촌 AI 미식 도우미입니다. 산낙지, 낙지꾸리, 영란정식, 계절별미(여름 민어 덕자회, 겨울 생굴과 꼬막)에 관한 안내와 예약 문의에 대해 언제든 물어보세요!',
    },
  ]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `당신은 종로 남도토속음식점 '신안촌 본점'의 AI 미식 도우미입니다.
          회사의 핵심 시그니처 메뉴:
          1. 낙지꾸리: 산낙지를 참기름양념에 발라 불맛내어 구운 바비큐맛.
          2. 산낙지: 신선하고 쫄깃한 남도 산낙지.
          3. 계절별미: 봄 도다리쑥국, 여름 민어 덕자회, 가을 참전어구이, 겨울 생굴과 꼬막.
          4. 대표 코스: 영란정식, 낙지꾸리정식, 선 코스, (특&生) 낙지 연포탕.

          질문: "${userMsg}"
          
          친절하고 기품 있는 한국어 어조로 단아하게 답변하고, 필요하다면 신안촌 본점 예약 및 문의(02-725-7744)를 안내해 주세요.`,
        });

        const text = response.text || '죄송합니다. 잠시 후 다시 시도해 주세요.';
        setMessages((prev) => [...prev, { role: 'assistant', content: text }]);
      } else {
        // Fallback intelligent response simulation
        setTimeout(() => {
          let reply = '';
          const lower = userMsg.toLowerCase();
          if (lower.includes('낙지') || lower.includes('낙지꾸리')) {
            reply =
              '짚불 낙지꾸리는 영산강 하구 벌교와 무안 갯벌에서 구한 싱싱한 세발낙지를 오가피 가지와 볏짚에 꼬아 참숯 직화구이한 남도의 백년 향토요리입니다. 지리산 조청 고추장 양념과 은은한 불향이 최고이며, 해창 막걸리와 궁합이 좋습니다.';
          } else if (lower.includes('홍어') || lower.includes('삼합')) {
            reply =
              '흑산도 홍어삼합은 청정 흑산도 수협 직송 홍어를 21일간 저온 발효하여 톡 쏘는 어수함을 끌어올렸으며, 3년 묵은지와 지리산 흑돼지 오겹살 수육이 삼위일체를 이룹니다. 진도 홍주(40도)와 함께 드시면 극상의 풍미를 즐기실 수 있습니다.';
          } else if (lower.includes('쑥국') || lower.includes('봄') || lower.includes('도다리')) {
            reply =
              '봄 도다리쑥국은 살이 오통통하게 오른 문절도다리와 여수 거문도 해풍 어린 쑥을 넣어 삼삼하게 끓여낸 대표 봄 절기 보양식입니다. 향긋한 바다의 봄 기운을 만끽하실 수 있습니다.';
          } else if (lower.includes('예약') || lower.includes('위치') || lower.includes('룸')) {
            reply =
              '남도가는 목포 본점(유달산 한옥), 서울 신사 직영점(가로수길), 광주 수완점 세 곳에 위치해 있습니다. 프라이빗한 한옥룸 예약을 원하시면 아래 [온라인 예약] 버튼을 클릭해 주세요!';
          } else {
            reply =
              `'${userMsg}'에 관한 남도가 소믈리에의 답변입니다. 남도가는 3년 묵은지와 볏짚 참숯 직화 기술로 백년 손맛을 이어가고 있습니다. 추천 메뉴로 짚불 낙지꾸리와 흑산도 홍어삼합을 권해드립니다.`;
          }
          setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
          setLoading(false);
        }, 600);
        return;
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '짚불 낙지꾸리와 흑산도 홍어삼합은 남도가의 자랑입니다. 언제든 한옥에서 정성을 다해 모시겠습니다.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FCFBF8] border border-[#E5E0D8] rounded-sm shadow-2xl w-full max-w-xl h-[80vh] flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="bg-[#4A5D4E] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D9D1C3]" />
            <div>
              <h3 className="font-serif font-bold text-base">AI 남도 미식 소믈리에</h3>
              <p className="text-[10px] text-[#E5E0D8] font-serif">Gemini Powered Jeollado Gourmet Guide</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-[#E5E0D8] hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#F4F1EA]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2.5 ${
                msg.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'user'
                    ? 'bg-[#222222] text-white'
                    : 'bg-[#4A5D4E] text-[#D9D1C3]'
                }`}
              >
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] p-3 rounded-sm text-xs font-sans leading-relaxed shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-[#4A5D4E] text-white font-serif'
                    : 'bg-white text-[#222222] border border-[#E5E0D8]'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs font-serif text-[#666666] p-2">
              <RefreshCw className="w-4 h-4 animate-spin text-[#4A5D4E]" />
              <span>남도가 미식 서적을 탐색하는 중입니다...</span>
            </div>
          )}
        </div>

        {/* Quick Questions */}
        <div className="p-2 bg-[#FCFBF8] border-t border-[#E5E0D8] flex gap-1.5 overflow-x-auto text-[11px] font-serif">
          {[
            '낙지꾸리 유래가 뭐야?',
            '홍어삼합 추천 술은?',
            '봄 도다리쑥국 재료',
            '한옥룸 예약하려면?',
          ].map((q) => (
            <button
              key={q}
              onClick={() => {
                setInput(q);
              }}
              className="bg-white border border-[#E5E0D8] px-2.5 py-1 rounded-sm text-[#222222] whitespace-nowrap hover:bg-[#4A5D4E] hover:text-white cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#E5E0D8] flex gap-2">
          <input
            type="text"
            placeholder="음식이나 재료, 조리법에 대해 편하게 물어보세요..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border border-[#E5E0D8] px-3 py-2 text-xs font-serif rounded-sm focus:outline-none focus:border-[#4A5D4E] text-[#222222]"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-[#4A5D4E] text-white px-4 py-2 rounded-sm text-xs font-serif cursor-pointer hover:bg-[#3D4D40] disabled:opacity-50 font-bold"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
