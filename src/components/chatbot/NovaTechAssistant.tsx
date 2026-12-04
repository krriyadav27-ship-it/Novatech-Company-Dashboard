import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Minus, 
  Send, 
  MessageSquare, 
  Bot, 
  RotateCcw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NovaTechAssistant: React.FC = () => {
  const { 
    isChatOpen, 
    setIsChatOpen, 
    chatMessages, 
    sendChatMessage, 
    resetChat 
  } = useApp();

  const [inputText, setInputText] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat when new message arrives
  useEffect(() => {
    if (!isMinimized && isChatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isMinimized, isChatOpen]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage(inputText);
    setInputText('');
  };

  const handleQuickReply = (text: string) => {
    sendChatMessage(text);
  };

  return (
    <>
      {/* Floating Action Button at Bottom-Right (Visible when minimized or as quick launcher) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => {
            if (isChatOpen && !isMinimized) {
              setIsMinimized(true);
            } else {
              setIsChatOpen(true);
              setIsMinimized(false);
            }
          }}
          className="w-13 h-13 rounded-full bg-[#5046E5] hover:bg-[#4338CA] text-white shadow-[0_8px_25px_rgba(80,70,229,0.45)] flex items-center justify-center transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
          title="NovaTech Assistant"
        >
          <MessageSquare className="w-6 h-6 stroke-[2.2]" />
        </button>
      </div>

      {/* Main Chat Window Card (Matching screenshot exact position, dimensions & style) */}
      {isChatOpen && !isMinimized && (
        <div className="fixed bottom-22 right-6 w-[345px] max-w-[calc(100vw-2rem)] bg-white rounded-3xl shadow-[0_16px_48px_rgba(0,0,0,0.14)] border border-gray-100 flex flex-col z-40 overflow-hidden font-sans animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#5046E5] to-[#6355EC] text-white px-4 py-3.5 flex items-center justify-between select-none shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-xs">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-tight text-white leading-tight">
                  NovaTech Assistant
                </h3>
                <p className="text-[10px] text-indigo-100 leading-tight mt-0.5">
                  Ask me anything about NovaTech!
                </p>
              </div>
            </div>

            {/* Header controls: Reset & Minimize */}
            <div className="flex items-center gap-1">
              <button
                onClick={resetChat}
                className="w-6 h-6 rounded-md hover:bg-white/15 flex items-center justify-center text-indigo-100 hover:text-white transition-colors cursor-pointer"
                title="Reset conversation"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
              <button
                onClick={() => setIsMinimized(true)}
                className="w-6 h-6 rounded-md hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                title="Minimize assistant"
              >
                <Minus className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            </div>
          </div>

          {/* Message History Body */}
          <div className="p-4 overflow-y-auto max-h-[380px] min-h-[300px] space-y-3.5 text-xs bg-white">
            {chatMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className="space-y-2">
                  <div className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
                    {/* Bot Avatar Icon */}
                    {!isUser && (
                      <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    {/* Speech Bubble */}
                    <div
                      className={`max-w-[82%] px-3.5 py-2.5 text-xs leading-relaxed transition-all ${
                        isUser
                          ? 'bg-[#5046E5] text-white rounded-2xl rounded-tr-xs shadow-sm font-normal'
                          : 'bg-[#F3F4F8] text-gray-800 rounded-2xl rounded-tl-xs whitespace-pre-line'
                      }`}
                    >
                      {msg.text.split(/(\*\*[^*]+\*\*)/g).map((part, partIdx) =>
                        part.startsWith('**') && part.endsWith('**') ? (
                          <strong key={partIdx} className="font-semibold">
                            {part.slice(2, -2)}
                          </strong>
                        ) : (
                          <React.Fragment key={partIdx}>{part}</React.Fragment>
                        )
                      )}
                    </div>
                  </div>

                  {/* Suggestion Chips */}
                  {!isUser && msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pl-9 pt-1">
                      {msg.suggestedActions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuickReply(suggestion)}
                          className="text-[10px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full transition-colors border border-indigo-100/80 cursor-pointer font-medium"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <div className="p-3 border-t border-gray-100 bg-white">
            <form onSubmit={handleSend} className="relative flex items-center">
              <input
                type="text"
                placeholder="Type a message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full pl-3.5 pr-10 py-2 rounded-full border border-gray-200 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#5046E5] focus:ring-1 focus:ring-[#5046E5]/20 font-sans transition-all"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="absolute right-1.5 w-7 h-7 rounded-full flex items-center justify-center text-[#5046E5] hover:bg-indigo-50 transition-colors disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 fill-current" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
