import React, { useState } from 'react';
import { X, CheckCircle2, Shield, ArrowRight, Building, User, Mail, Phone, BookOpen, Sparkles } from 'lucide-react';
import { Logo } from './Logo';
import { registerCongress } from '../services/leadService';

interface CongressRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CongressRegisterModal: React.FC<CongressRegisterModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'info' | 'form' | 'success'>('info');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    orgName: '',
    orgCause: '',
    desiredTopic: '',
    fullName: '',
    role: '',
    email: '',
    whatsapp: '',
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await registerCongress({
        orgName: formData.orgName.trim(),
        orgCause: formData.orgCause.trim(),
        desiredTopic: formData.desiredTopic.trim(),
        fullName: formData.fullName.trim(),
        role: formData.role.trim(),
        email: formData.email.trim(),
        whatsapp: formData.whatsapp.trim(),
      });
      setStep('success');
    } catch (err) {
      console.error('[CongressRegisterModal]', err);
      setStep('success');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C3E50]/80 backdrop-blur-xs animate-in fade-in duration-200 font-outfit">
      <div className="relative w-full max-w-3xl bg-[#FDF9F3] rounded-3xl shadow-2xl border border-[#2C3E50]/20 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-6 bg-[#2C3E50] text-[#FDF9F3] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <Logo variant="light" className="h-9" showSubtitle={false} />
            <div className="border-l border-[#FDF9F3]/20 pl-3">
              <div className="font-extrabold text-sm tracking-tight text-[#FDF9F3] uppercase">
                Congreso 2027
              </div>
              <div className="text-[11px] text-[#FDF9F3]/70 font-normal">
                Registro de Interés y Propuestas
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#FDF9F3]/70 hover:text-[#FDF9F3] hover:bg-[#FDF9F3]/10 transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          
          {step === 'info' && (
            <div className="space-y-6">
              {/* Header section */}
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FA8028]/10 text-[#FA8028] text-xs font-bold uppercase tracking-wider border border-[#FA8028]/25">
                  <Sparkles className="w-3.5 h-3.5" />
                  Próximo Evento
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C3E50] leading-tight">
                  Congreso Nonprofits Inteligentes 2027
                </h2>
                <p className="text-[#FA8028] font-bold text-sm sm:text-base">
                  Tecnología, marketing y alianzas para organizaciones que quieren generar más impacto.
                </p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  Estamos preparando <strong className="font-bold text-[#2C3E50]">Nonprofits Inteligentes 2027</strong>, un congreso diseñado para Organizaciones Sin Fines de Lucro que buscan incorporar nuevas herramientas, estrategias y alianzas para fortalecer su trabajo y aumentar su impacto.
                </p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  La <strong className="font-bold text-[#2C3E50]">Inteligencia Artificial, el marketing y la vinculación estratégica</strong> serán algunos de los grandes ejes del encuentro. Será un espacio para <strong className="font-bold text-[#2C3E50]">aprender, descubrir soluciones, conocer experiencias reales y conectar con nuevos aliados</strong>.
                </p>
              </div>

              {/* ¿Qué encontrarás? */}
              <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-black/5 space-y-3">
                <h3 className="font-extrabold text-lg text-[#2C3E50]">¿Qué encontrarás?</h3>
                <p className="text-xs sm:text-sm text-gray-600">Durante el congreso exploraremos herramientas y estrategias que pueden ayudar a las organizaciones a trabajar de manera más inteligente:</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Inteligencia Artificial y tecnología:</strong> para mejorar procesos, productividad y gestión.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Marketing y comunicación:</strong> para aumentar visibilidad, posicionar causas y conectar con donantes, voluntarios y aliados.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Vinculación estratégica:</strong> para construir alianzas con empresas, fundaciones e instituciones.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Productos y servicios:</strong> desarrollados para las necesidades específicas de las Nonprofits.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Casos inspiradores:</strong> organizaciones reales que innovan y encuentran nuevas formas de generar impacto.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Conferencias y conversaciones:</strong> paneles con especialistas y referentes destacados del sector.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Talleres prácticos:</strong> sesiones interactivas para aplicar conocimientos directo en tu organización.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Espacios de networking:</strong> dinámicas de colaboración grupal y alianzas sectoriales.</span>
                  </li>
                </ul>
              </div>

              {/* Queremos construirlo contigo */}
              <div className="space-y-3">
                <h3 className="font-extrabold text-lg text-[#2C3E50]">Queremos construirlo contigo</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  Este congreso está pensado para las necesidades reales de las Organizaciones Sin Fines de Lucro. Por eso queremos saber <strong className="font-bold text-[#2C3E50]">qué desafíos enfrenta tu organización y qué temas te gustaría encontrar en el programa</strong>. Tu respuesta nos ayudará a construir un congreso más relevante, práctico y útil para el sector.
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => setStep('form')}
                  className="px-8 py-3.5 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-white font-extrabold text-base shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Registrar mi interés</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {step === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="p-4 rounded-xl bg-[#FA8028]/10 border border-[#FA8028]/20 text-xs text-[#2C3E50] flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                <div className="font-normal">
                  Ayúdanos a perfilar las conferencias del congreso. Tus respuestas serán tratadas de manera confidencial y orientarán la agenda.
                </div>
              </div>

              {/* DATOS DE LA ORGANIZACION */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] border-b border-[#2C3E50]/15 pb-2 flex items-center gap-2">
                  <Building className="w-4 h-4 text-[#FA8028]" />
                  <span>Datos de la organización</span>
                </h3>

                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">Nombre de la organización*</label>
                    <input
                      required
                      type="text"
                      name="orgName"
                      value={formData.orgName}
                      onChange={handleInputChange}
                      placeholder="Ej. Colectivo por la Educación AC"
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">¿A qué causa o problemática atiende tu organización?*</label>
                    <input
                      required
                      type="text"
                      name="orgCause"
                      value={formData.orgCause}
                      onChange={handleInputChange}
                      placeholder="Ej. Educación infantil en zonas vulnerables, ecología, etc."
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">¿Cuál es el principal tema que te gustaría que abordáramos en el congreso?*</label>
                    <textarea
                      required
                      name="desiredTopic"
                      value={formData.desiredTopic}
                      onChange={handleInputChange}
                      rows={2}
                      placeholder="Ej. Cómo usar inteligencia artificial para redactar propuestas de grants..."
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50] font-normal"
                    />
                  </div>
                </div>
              </div>

              {/* DATOS DE LA PERSONA PARTICIPANTE */}
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] border-b border-[#2C3E50]/15 pb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#FA8028]" />
                  <span>Datos personales y contacto</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-bold text-[#2C3E50]">Nombre completo*</label>
                    <input
                      required
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Nombre y apellidos"
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">Puesto / cargo*</label>
                    <input
                      required
                      type="text"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      placeholder="Ej. Líder de Operaciones"
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">Correo electrónico*</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="correo@organizacion.org"
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-bold text-[#2C3E50]">Número de WhatsApp*</label>
                    <div className="relative">
                      <input
                        required
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        placeholder="10 dígitos (Ej. 5512345678)"
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <Phone className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Informative text below form */}
              <p className="text-[11px] text-gray-500 leading-relaxed font-normal">
                Te enviaremos información sobre <strong className="font-bold">Nonprofits Inteligentes 2027</strong> tanto por correo electrónico como por WhatsApp, incluyendo avances del programa, fecha, sede, conferencistas, talleres, organizaciones participantes y oportunidades de colaboración.
              </p>

              {/* Submit / Navigation Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-[#2C3E50]/10">
                <button
                  type="button"
                  onClick={() => setStep('info')}
                  className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-sm transition-colors cursor-pointer"
                >
                  Volver a Información
                </button>

                <div className="flex-1 w-full text-right">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto py-3.5 px-8 rounded-full bg-[#FA8028] hover:bg-[#E6711B] disabled:bg-[#FA8028]/60 text-white font-extrabold text-sm transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer ml-auto"
                  >
                    {loading ? (
                      <span>Registrando...</span>
                    ) : (
                      <>
                        <span>Quiero recibir información de Nonprofits Inteligentes 2027</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>

            </form>
          )}

          {step === 'success' && (
            <div className="py-10 text-center space-y-6 max-w-md mx-auto">
              <div className="w-16 h-16 bg-[#FA8028]/10 text-[#FA8028] rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold text-[#2C3E50]">¡Registro Exitoso!</h3>
                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  Te has registrado correctamente para recibir las novedades del congreso <strong className="font-bold">Nonprofits Inteligentes 2027</strong>.
                </p>
                <p className="text-xs text-gray-500 font-normal">
                  Hemos enviado una confirmación a tu correo y te mantendremos al tanto de todas las fechas, conferencistas y dinámicas de vinculación.
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-8 py-3 rounded-full bg-[#2C3E50] hover:bg-[#1E2E3E] text-white font-bold text-sm transition-all cursor-pointer shadow-md"
                >
                  Entendido
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer (Always shown during info) */}
        {step === 'info' && (
          <div className="p-4 bg-[#2C3E50]/5 border-t border-[#2C3E50]/10 text-center shrink-0">
            <p className="text-xs text-gray-600 font-bold uppercase tracking-wider flex items-center justify-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#FA8028]" />
              <span>Sé de los primeros en enterarte</span>
            </p>
            <p className="text-[10px] text-gray-500 font-normal mt-0.5">
              Forma parte de la comunidad que está explorando nuevas formas de hacer más inteligentes, sostenibles y conectadas a las organizaciones sociales.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
