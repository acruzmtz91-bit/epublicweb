import React, { useState } from 'react';
import { Sparkles, MessageSquare, Send, X, Bot, ArrowRight, Loader2 } from 'lucide-react';

interface AiStrategicAssistantProps {
  onOpenBookingWithData: (data: any) => void;
}

export const AiStrategicAssistant: React.FC<AiStrategicAssistantProps> = ({ onOpenBookingWithData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string; data?: any }>>([
    {
      role: 'assistant',
      text: 'Hola. Soy el Asesor Estratégico de Espacio Público. ¿Cuál es la situación actual o el cuello de botella principal de tu organización social?'
    }
  ]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || loading) return;

    const userMsg = inputQuery.trim();
    setInputQuery('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await fetch('/api/diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orgName: 'Tu Organización Social',
          mainChallenge: userMsg,
        })
      });

      const res = await response.json();
      if (res.success && res.diagnosis) {
        const diag = res.diagnosis;
        const replyText = `${diag.summary}\n\nEstrategia Recomendada: ${diag.recommendedCenter}.\nObjetivo para la Sesión: ${diag.sessionObjective}`;
        
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: replyText,
            data: { orgName: 'Tu Organización', mainChallenge: userMsg, score: 75, aiData: diag }
          }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: 'Entiendo tu reto. En una Sesión Estratégica presencial/virtual podemos revisar en detalle las alternativas para tu causa.'
          }
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Gracias por compartir la situación. Te recomendamos agendar una sesión de 30 minutos con un consultor senior.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-2xl bg-[#2C3E50] text-[#FDF9F3] shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 border border-[#2C3E50]/30 group font-outfit"
      >
        <div className="w-8 h-8 rounded-xl bg-[#E67E22] text-[#FDF9F3] flex items-center justify-center font-bold text-xs">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="text-left hidden sm:block">
          <div className="text-xs font-bold leading-none">Consulta IA Ejecutiva</div>
          <div className="text-[10px] text-[#FDF9F3]/70 mt-0.5 font-normal">Asesoría de Espacio Público</div>
        </div>
      </button>

      {/* Assistant Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:justify-center p-0 sm:p-4 bg-[#2C3E50]/80 backdrop-blur-xs animate-in fade-in duration-200 font-outfit">
          <div className="w-full sm:max-w-lg bg-[#FDF9F3] rounded-t-2xl sm:rounded-2xl shadow-2xl border border-[#2C3E50]/20 flex flex-col h-[520px] overflow-hidden">
            
            {/* Header */}
            <div className="p-4 bg-[#2C3E50] text-[#FDF9F3] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#9B59B6] text-[#FDF9F3] flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-xs">Asesor Estratégico IA</div>
                  <div className="text-[10px] text-[#FDF9F3]/70 font-normal">Espacio Público</div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-[#FDF9F3]/70 hover:text-[#FDF9F3]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FDF9F3] text-xs sm:text-sm">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl whitespace-pre-wrap leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#2C3E50] text-[#FDF9F3] rounded-br-none font-normal'
                        : 'bg-[#FDF9F3] text-[#2C3E50] border border-[#2C3E50]/15 rounded-bl-none shadow-xs font-normal'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.data && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        onOpenBookingWithData(msg.data);
                      }}
                      className="mt-2 px-4 py-2 rounded-xl bg-[#E67E22] text-[#FDF9F3] text-xs font-medium hover:bg-[#D35400] flex items-center gap-1.5 shadow-xs transition-colors"
                    >
                      <span>Agenda una sesión con esta consulta</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-[#2C3E50]/70 bg-[#FDF9F3] p-3 rounded-xl border border-[#2C3E50]/15 w-fit">
                  <Loader2 className="w-4 h-4 animate-spin text-[#E67E22]" />
                  <span className="font-normal">Analizando situación estratégica...</span>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="p-3 bg-[#FDF9F3] border-t border-[#2C3E50]/15 flex items-center gap-2">
              <input
                type="text"
                placeholder="Escribe tu consulta o reto (ej. No logramos captar donantes)..."
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-xs bg-[#FDF9F3] focus:outline-none focus:border-[#E67E22]"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim() || loading}
                className="p-2.5 rounded-xl bg-[#E67E22] text-[#FDF9F3] disabled:opacity-50 hover:bg-[#D35400] transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        </div>
      )}
    </>
  );
};
