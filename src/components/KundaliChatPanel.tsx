import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Compass,
  MessageCircle,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  Square,
  X,
} from 'lucide-react';
import {
  buildGeneralPanditChatContext,
  buildGeneralPanditWelcome,
  buildKundaliChatContext,
  buildPanditChatWelcome,
  GENERAL_SUGGESTED_QUESTIONS,
  KUNDALI_SUGGESTED_QUESTIONS,
  parseInlineBold,
} from '../astrology/kundaliChatContext';
import type { ParashariAnalysis } from '../astrology/parashariRules';
import type { BirthDetails, KundaliResult } from '../astrology/vedicEngine';
import type { Language } from '../i18n/translations';

interface KundaliChatPanelProps {
  kundali?: KundaliResult | null;
  details?: BirthDetails | null;
  analysis?: ParashariAnalysis | null;
  lang: Language;
  variant?: 'inline' | 'floating';
  onClose?: () => void;
  onRequestKundaliForm?: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isWelcome?: boolean;
}

const BRAND_LOGO_URL = '/assets/aistudio/IMG-20261119-WA0003_6b248a8b.jpg';

function renderSafeFormattedText(text: string): React.ReactNode {
  const blocks = text.split(/\n{2,}/).filter((b) => b.trim().length > 0);
  if (blocks.length === 0) return null;

  return (
    <div className="space-y-2.5">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        const isBulletList =
          lines.length > 0 && lines.every((l) => /^[-•*]\s+/.test(l) || /^\d+\.\s+/.test(l));

        if (isBulletList) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-4 list-disc">
              {lines.map((line, lIdx) => {
                const stripped = line.replace(/^(?:[-•*]|\d+\.)\s+/, '');
                return (
                  <li key={lIdx} className="leading-[1.7]">
                    {parseInlineBold(stripped).map((seg, sIdx) =>
                      seg.bold ? (
                        <strong key={sIdx} className="font-semibold text-stone-900">
                          {seg.text}
                        </strong>
                      ) : (
                        <React.Fragment key={sIdx}>{seg.text}</React.Fragment>
                      )
                    )}
                  </li>
                );
              })}
            </ul>
          );
        }

        return (
          <p key={bIdx} className="leading-[1.75] whitespace-pre-line">
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {lIdx > 0 && <br />}
                {parseInlineBold(line).map((seg, sIdx) =>
                  seg.bold ? (
                    <strong key={sIdx} className="font-semibold text-stone-900">
                      {seg.text}
                    </strong>
                  ) : (
                    <React.Fragment key={sIdx}>{seg.text}</React.Fragment>
                  )
                )}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export const KundaliChatPanel: React.FC<KundaliChatPanelProps> = ({
  kundali = null,
  details = null,
  analysis = null,
  lang,
  variant = 'inline',
  onClose,
  onRequestKundaliForm,
}) => {
  const hasPersonalChart = Boolean(kundali && details && analysis);

  const kundaliSummary = useMemo(
    () =>
      kundali && details && analysis
        ? buildKundaliChatContext(kundali, details, analysis)
        : buildGeneralPanditChatContext(lang),
    [kundali, details, analysis, lang]
  );

  const welcomeText = useMemo(
    () =>
      kundali
        ? buildPanditChatWelcome(kundali, lang)
        : buildGeneralPanditWelcome(lang),
    [kundali, lang]
  );

  const suggestedQuestions = hasPersonalChart
    ? KUNDALI_SUGGESTED_QUESTIONS
    : GENERAL_SUGGESTED_QUESTIONS;

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'model',
      text: welcomeText,
      isWelcome: true,
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const feedEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Keep the welcome message synced if language or chart changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].isWelcome) {
        return [{ id: 'welcome', role: 'model', text: welcomeText, isWelcome: true }];
      }
      return prev.map((m) => (m.isWelcome ? { ...m, text: welcomeText } : m));
    });
  }, [welcomeText]);

  // Reset conversation if user generates a different person's Kundali
  const chartIdentity = kundali
    ? `${kundali.name}-${kundali.birthUtc.getTime()}`
    : 'general-jyotish';
  const prevIdentityRef = useRef(chartIdentity);
  useEffect(() => {
    if (prevIdentityRef.current !== chartIdentity) {
      prevIdentityRef.current = chartIdentity;
      abortRef.current?.abort();
      setIsStreaming(false);
      setErrorMsg(null);
      setLastFailedPrompt(null);
      setInput('');
      setMessages([{ id: 'welcome', role: 'model', text: welcomeText, isWelcome: true }]);
    }
  }, [chartIdentity, welcomeText]);

  // Abort active stream on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  // Auto-scroll smoothly when messages update
  useEffect(() => {
    if (messages.length > 1 || isStreaming) {
      feedEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, isStreaming]);

  const hasUserAsked = messages.some((m) => m.role === 'user');

  const handleStop = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
  };

  const handleClearChat = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setMessages([{ id: 'welcome', role: 'model', text: welcomeText, isWelcome: true }]);
  };

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isStreaming) return;

    setErrorMsg(null);
    setLastFailedPrompt(null);
    setInput('');

    // Build prior conversation turns excluding the synthetic welcome banner
    const priorHistory = messages
      .filter((m) => !m.isWelcome && m.text.trim().length > 0)
      .map((m) => ({ role: m.role, text: m.text }));

    const userMsgId = `u-${Date.now()}`;
    const modelMsgId = `m-${Date.now() + 1}`;

    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: 'user', text: trimmed },
      { id: modelMsgId, role: 'model', text: '' },
    ]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/kundali-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: priorHistory,
          kundaliSummary,
          userName: kundali?.name ?? '',
          lang,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverErr =
          lang === 'hi'
            ? 'पंडित जी से संपर्क करने में समस्या आई। कृपया पुनः प्रयास करें।'
            : 'Could not connect to the Kundali chat service. Please try again.';
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson.error) serverErr = errJson.error;
        } catch {
          // keep fallback message
        }
        throw new Error(serverErr);
      }

      if (!response.body) {
        throw new Error(
          lang === 'hi'
            ? 'उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।'
            : 'No response stream received. Please try again.'
        );
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let streamError: string | null = null;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const evt of events) {
          const dataLine = evt
            .split('\n')
            .find((line) => line.startsWith('data: '));
          if (!dataLine) continue;

          const jsonStr = dataLine.slice(6).trim();
          if (!jsonStr) continue;

          try {
            const payload = JSON.parse(jsonStr) as {
              delta?: string;
              done?: boolean;
              error?: string;
            };
            if (payload.error) {
              streamError = payload.error;
              break;
            }
            if (payload.delta) {
              accumulated += payload.delta;
              const snapshot = accumulated;
              setMessages((prev) =>
                prev.map((m) => (m.id === modelMsgId ? { ...m, text: snapshot } : m))
              );
            }
          } catch {
            // ignore partial/malformed SSE line
          }
        }

        if (streamError) break;
      }

      // Flush any trailing SSE event left in buffer when stream closes
      if (!streamError && buffer.trim()) {
        const dataLine = buffer
          .split('\n')
          .find((line) => line.startsWith('data: '));
        if (dataLine) {
          try {
            const payload = JSON.parse(dataLine.slice(6).trim()) as {
              delta?: string;
              error?: string;
            };
            if (payload.error) {
              streamError = payload.error;
            } else if (payload.delta) {
              accumulated += payload.delta;
              const snapshot = accumulated;
              setMessages((prev) =>
                prev.map((m) => (m.id === modelMsgId ? { ...m, text: snapshot } : m))
              );
            }
          } catch {
            // ignore incomplete trailing data
          }
        }
      }

      if (streamError) {
        throw new Error(streamError);
      }

      if (!accumulated.trim()) {
        throw new Error(
          lang === 'hi'
            ? 'इस प्रश्न का उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।'
            : 'No reply was generated. Please try asking again.'
        );
      }
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') {
        // Keep whatever partial text was streamed, or remove empty bubble
        setMessages((prev) =>
          prev.filter((m) => !(m.id === modelMsgId && m.text.trim().length === 0))
        );
      } else {
        const messageText =
          err instanceof Error
            ? err.message
            : lang === 'hi'
              ? 'कुछ तकनीकी समस्या आई है। कृपया पुनः प्रयास करें।'
              : 'Something went wrong. Please try again.';
        setErrorMsg(messageText);
        setLastFailedPrompt(trimmed);
        // Remove the empty assistant placeholder bubble on error
        setMessages((prev) =>
          prev.filter((m) => !(m.id === modelMsgId && m.text.trim().length === 0))
        );
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendQuestion(input);
    }
  };

  const isFloating = variant === 'floating';

  return (
    <div
      data-testid="kundali-chat-panel"
      className={
        isFloating
          ? 'bg-white border border-[#E6C79C] rounded-2xl shadow-[0_18px_50px_rgba(28,25,23,0.22)] overflow-hidden flex flex-col h-full w-full'
          : 'bg-white border border-stone-200/90 rounded-2xl shadow-[0_1px_4px_rgba(28,25,23,0.05)] overflow-hidden flex flex-col'
      }
    >
      {/* Chat Header */}
      <div className="px-4 py-3.5 bg-[#FFFDF8] border-b border-[#EFE0C6] flex items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={BRAND_LOGO_URL}
            alt="RISHIV Pandit Ji"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-xl object-contain bg-white border border-orange-200/80 p-1 shrink-0"
          />
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-semibold text-stone-900 flex items-center gap-1.5 truncate">
              <MessageCircle className="w-4 h-4 text-[#E65100] shrink-0" aria-hidden="true" />
              <span className="truncate">
                {lang === 'hi' ? 'पंडित जी से पूछें' : 'Ask Pandit Ji'}
              </span>
            </h2>
            <p className="text-[11px] text-stone-500 truncate">
              {kundali
                ? lang === 'hi'
                  ? `${kundali.name} · ${kundali.lagnaRashi.hi} लग्न · ${kundali.moonRashi.hi} राशि`
                  : `${kundali.name} · ${kundali.lagnaRashi.en} Lagna · ${kundali.moonRashi.en} Moon`
                : lang === 'hi'
                  ? 'वैदिक ज्योतिष एवं कुंडली परामर्श · हिंदी / Hinglish / English'
                  : 'Vedic Astrology & Kundali Q&A · English / Hindi / Hinglish'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {hasUserAsked && (
            <button
              type="button"
              onClick={handleClearChat}
              data-testid="chat-clear-btn"
              title={lang === 'hi' ? 'नई बातचीत' : 'New Chat'}
              className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-xs font-medium text-stone-700 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className={isFloating ? 'hidden sm:inline' : ''}>
                {lang === 'hi' ? 'नई बातचीत' : 'New Chat'}
              </span>
            </button>
          )}
          {isFloating && onClose && (
            <button
              type="button"
              onClick={onClose}
              data-testid="floating-chat-close"
              aria-label={lang === 'hi' ? 'चैट बंद करें' : 'Close chat'}
              className="min-h-[38px] min-w-[38px] rounded-xl border border-stone-200 bg-white hover:bg-stone-100 text-stone-600 hover:text-stone-900 inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Optional compact banner to link personal birth chart when chatting before generating Kundali */}
      {!hasPersonalChart && onRequestKundaliForm && (
        <div className="px-4 py-2.5 bg-[#FFF8F0] border-b border-orange-200/70 flex items-center justify-between gap-2 text-xs shrink-0">
          <span className="text-stone-700 leading-snug">
            {lang === 'hi'
              ? 'सटीक व्यक्तिगत फलादेश के लिए अपनी जन्म कुंडली जोड़ें।'
              : 'Link your Janam Kundali for exact personalized predictions.'}
          </span>
          <button
            type="button"
            onClick={onRequestKundaliForm}
            data-testid="chat-link-kundali-btn"
            className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#E65100] hover:bg-[#C2410C] text-white font-semibold whitespace-nowrap inline-flex items-center gap-1 cursor-pointer shrink-0 transition-colors"
          >
            <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{lang === 'hi' ? 'कुंडली भरें' : 'Add Chart'}</span>
          </button>
        </div>
      )}

      {/* Scrollable Chat Conversation Area */}
      <div
        data-testid="chat-messages-feed"
        role="log"
        aria-live="polite"
        className={
          isFloating
            ? 'flex-1 min-h-0 overflow-y-auto px-3.5 sm:px-4 py-4 space-y-3.5 bg-[#FCFAF7]'
            : 'flex-1 min-h-[340px] max-h-[540px] overflow-y-auto px-4 sm:px-6 py-5 space-y-4 bg-[#FCFAF7]'
        }
      >
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          const isEmptyStreaming = !isUser && isStreaming && msg.text.length === 0;

          if (isUser) {
            return (
              <div key={msg.id} className="flex justify-end">
                <div
                  data-testid="chat-bubble-user"
                  className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#E65100] text-white px-3.5 py-2.5 text-sm leading-relaxed shadow-[0_1px_2px_rgba(230,81,0,0.2)] whitespace-pre-wrap"
                >
                  {msg.text}
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex items-start gap-2.5">
              <img
                src={BRAND_LOGO_URL}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full object-contain bg-white border border-orange-200/90 p-0.5 shrink-0 mt-0.5"
              />
              <div
                data-testid={msg.isWelcome ? 'chat-bubble-welcome' : 'chat-bubble-pandit'}
                className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[#FFFDF8] border border-[#E6C79C] text-stone-800 px-3.5 py-3 text-sm shadow-[0_1px_2px_rgba(28,25,23,0.03)]"
              >
                <div className="text-[11px] font-semibold text-[#B45309] mb-1">
                  {lang === 'hi' ? 'ऋषिव पंडित जी' : 'RISHIV Pandit Ji'}
                </div>
                {isEmptyStreaming ? (
                  <div
                    data-testid="chat-typing-indicator"
                    className="flex items-center gap-1.5 py-1 text-stone-500 text-xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E65100] animate-pulse" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E65100] animate-pulse [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E65100] animate-pulse [animation-delay:300ms]" />
                    <span className="ml-1">
                      {lang === 'hi' ? 'कुंडली देखकर उत्तर लिख रहे हैं...' : 'Reviewing your chart...'}
                    </span>
                  </div>
                ) : (
                  renderSafeFormattedText(msg.text)
                )}
              </div>
            </div>
          );
        })}

        {/* Suggested Quick Questions (shown prominently before the first question) */}
        {!hasUserAsked && (
          <div className="pt-1 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-medium text-stone-500 pl-0.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E65100]" aria-hidden="true" />
              <span>
                {lang === 'hi' ? 'तुरंत पूछने के लिए प्रश्न:' : 'Quick questions to ask:'}
              </span>
            </div>
            <div className={isFloating ? 'grid grid-cols-1 gap-2' : 'grid grid-cols-1 sm:grid-cols-2 gap-2'}>
              {suggestedQuestions.map((q) => {
                const qText = lang === 'hi' ? q.hi : q.en;
                return (
                  <button
                    key={q.id}
                    type="button"
                    data-testid={`suggested-question-${q.id}`}
                    disabled={isStreaming}
                    onClick={() => void sendQuestion(qText)}
                    className="min-h-[42px] text-left px-3 py-2 rounded-xl bg-white border border-stone-200 hover:border-orange-300 hover:bg-[#FFF8F0] text-xs sm:text-[13px] text-stone-700 hover:text-[#C2410C] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {qText}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Inline Error Banner with Retry */}
        {errorMsg && (
          <div
            role="alert"
            data-testid="chat-error-banner"
            className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950 flex flex-col gap-2"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
            {lastFailedPrompt && (
              <button
                type="button"
                onClick={() => void sendQuestion(lastFailedPrompt)}
                className="min-h-[34px] px-3 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold whitespace-nowrap self-end cursor-pointer"
              >
                {lang === 'hi' ? 'पुनः प्रयास करें' : 'Retry'}
              </button>
            )}
          </div>
        )}

        <div ref={feedEndRef} />
      </div>

      {/* ChatGPT-style Message Input Composer */}
      <form
        onSubmit={handleFormSubmit}
        className="p-3 bg-white border-t border-stone-200/90 shrink-0"
      >
        <div className="flex items-end gap-2 bg-stone-50 border border-stone-300 focus-within:border-[#E65100] focus-within:ring-2 focus-within:ring-orange-500/20 rounded-2xl p-1.5 pl-3 transition-all">
          <label htmlFor="kundali-chat-input" className="sr-only">
            {lang === 'hi' ? 'कुंडली से जुड़ा प्रश्न लिखें' : 'Ask a question about your Kundali'}
          </label>
          <textarea
            ref={textareaRef}
            id="kundali-chat-input"
            data-testid="kundali-chat-input"
            rows={1}
            maxLength={1500}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isStreaming}
            placeholder={
              lang === 'hi'
                ? 'कुंडली से जुड़ा कोई भी सवाल पूछें...'
                : 'Ask anything about your Kundali...'
            }
            className="flex-1 bg-transparent resize-none py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none max-h-28 leading-relaxed"
          />

          {isStreaming ? (
            <button
              type="button"
              onClick={handleStop}
              data-testid="chat-stop-btn"
              aria-label={lang === 'hi' ? 'उत्तर रोकें' : 'Stop response'}
              className="min-h-[44px] min-w-[44px] px-3.5 rounded-xl bg-stone-800 hover:bg-stone-900 text-white inline-flex items-center justify-center gap-1.5 text-xs font-semibold cursor-pointer shrink-0 transition-colors"
            >
              <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span className="hidden sm:inline">{lang === 'hi' ? 'रोकें' : 'Stop'}</span>
            </button>
          ) : (
            <button
              type="submit"
              data-testid="chat-send-btn"
              disabled={!input.trim()}
              aria-label={lang === 'hi' ? 'सवाल भेजें' : 'Send question'}
              className="min-h-[44px] min-w-[44px] px-4 rounded-xl bg-[#E65100] hover:bg-[#D84315] disabled:bg-stone-300 disabled:cursor-not-allowed text-white inline-flex items-center justify-center gap-1.5 text-sm font-semibold cursor-pointer shrink-0 transition-colors"
            >
              <SendHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{lang === 'hi' ? 'पूछें' : 'Ask'}</span>
            </button>
          )}
        </div>
        <p className="text-[11px] text-stone-400 mt-2 px-1">
          {lang === 'hi'
            ? 'आपके जन्म चक्र, दशा और ग्रह स्थिति के आधार पर व्यक्तिगत उत्तर। Enter दबाकर भेजें।'
            : 'Personalized responses grounded in your calculated charts, planets, and active Dasha. Press Enter to send.'}
        </p>
      </form>
    </div>
  );
};
