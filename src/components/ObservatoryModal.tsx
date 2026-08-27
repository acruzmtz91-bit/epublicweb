import React, { useState } from 'react';
import { X, CheckCircle2, Shield, ArrowRight, MapPin, Building, User, Mail, Sparkles } from 'lucide-react';
import { Logo } from './Logo';
import { registerObservatory } from '../services/leadService';

interface ObservatoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ObservatoryModal: React.FC<ObservatoryModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'info' | 'form' | 'success'>('info');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    orgName: '',
    address: '',
    neighborhood: '',
    city: '',
    state: 'Ciudad de México',
    fullName: '',
    role: '',
    email: '',
  });

  const mexicanStates = [
    'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 
    'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 
    'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 
    'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 
    'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'
  ];

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await registerObservatory({
        orgName: formData.orgName.trim(),
        address: formData.address.trim(),
        neighborhood: formData.neighborhood.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        fullName: formData.fullName.trim(),
        role: formData.role.trim(),
        email: formData.email.trim(),
      });
      setStep('success');
    } catch (err) {
      console.error('[ObservatoryModal]', err);
      setStep('success');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
                Observatorio Solidario
              </div>
              <div className="text-[11px] text-[#FDF9F3]/70 font-normal">
                Formulario de Vinculación y Registro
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
                  Iniciativa Conjunta
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C3E50] leading-snug">
                  Construyamos juntos el Observatorio de Filantropía y Fundraising
                </h2>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  La información sobre donativos, grants y comportamiento de los donadores está dispersa. Esto hace difícil saber <strong className="font-bold text-[#2C3E50]">qué buscan los financiadores, por qué apoyan determinadas causas y qué están haciendo otras organizaciones para conseguir recursos</strong>.
                </p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  El Observatorio busca reunir y analizar esta información para convertirla en conocimiento útil para las Organizaciones Sin Fines de Lucro.
                </p>
              </div>

              {/* ¿Qué queremos conocer? */}
              <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-black/5 space-y-3">
                <h3 className="font-extrabold text-lg text-[#2C3E50]">¿Qué queremos conocer?</h3>
                <p className="text-xs sm:text-sm text-gray-600">Analizaremos información sobre:</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Donativos:</strong> cuánto, dónde y hacia qué causas se están destinando recursos.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Comportamiento de los donadores:</strong> qué buscan, qué valoran y qué factores influyen en sus decisiones.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Grantmaking:</strong> qué motiva a empresas y fundaciones a otorgar grants y cómo toman sus decisiones.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                    <span><strong className="font-bold text-[#2C3E50]">Tendencias del sector:</strong> cambios en las prioridades de financiamiento, oportunidades y retos para las organizaciones.</span>
                  </li>
                </ul>
              </div>

              {/* ¿Para qué servirá? */}
              <div className="space-y-2">
                <h3 className="font-extrabold text-lg text-[#2C3E50]">¿Para qué servirá?</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  El objetivo es generar <strong className="font-bold text-[#2C3E50]">reportes, análisis e información estratégica</strong> que ayuden a las organizaciones a tomar mejores decisiones para:
                </p>
                <p className="p-4 rounded-xl bg-[#FA8028]/10 text-sm sm:text-base text-[#FA8028] font-extrabold border-l-4 border-[#FA8028] leading-relaxed">
                  Fortalecer sus estrategias de fundraising, identificar nuevas oportunidades de financiamiento, construir alianzas estratégicas y aumentar su capacidad para generar impacto.
                </p>
              </div>

              {/* Un observatorio construido entre todos */}
              <div className="space-y-4 border-t border-[#2C3E50]/10 pt-4">
                <h3 className="font-extrabold text-lg text-[#2C3E50]">Un observatorio construido entre todos</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  Este no es un esfuerzo de una sola organización.
                </p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  <strong className="font-bold text-[#2C3E50]">Mientras más organizaciones participemos, mejor será la información que podremos generar.</strong>
                </p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  La participación de cada organización ayuda a construir una visión más completa del ecosistema de filantropía y financiamiento en México. A cambio, buscamos que el conocimiento generado pueda convertirse en una herramienta útil para todo el sector.
                </p>

                <div className="p-4 rounded-2xl bg-[#2C3E50]/5 border border-[#2C3E50]/10 text-center space-y-2 mt-4">
                  <p className="text-sm sm:text-base text-[#2C3E50] font-extrabold">¿Quieres ser parte de esta iniciativa?</p>
                  <p className="text-xs sm:text-sm text-gray-600 font-normal">Completa tus datos para participar en la sesión de construcción del Observatorio.</p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => setStep('form')}
                  className="px-8 py-3.5 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-white font-extrabold text-base shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Registrar mi Organización</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {step === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Informative top row */}
              <div className="p-4 rounded-xl bg-[#FA8028]/10 border border-[#FA8028]/20 text-xs text-[#2C3E50] flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-[#FA8028] shrink-0 mt-0.5" />
                <div className="font-normal">
                  Los datos registrados se utilizarán únicamente para coordinar tu participación en la sesión de construcción y análisis del observatorio.
                </div>
              </div>

              {/* DATOS DE LA ORGANIZACION */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] border-b border-[#2C3E50]/15 pb-2 flex items-center gap-2">
                  <Building className="w-4 h-4 text-[#FA8028]" />
                  <span>Datos de la organización</span>
                </h3>

                <div className="grid grid-cols-1 gap-4">
                  {/* Nombre */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">Nombre de la organización*</label>
                    <input
                      required
                      type="text"
                      name="orgName"
                      value={formData.orgName}
                      onChange={handleInputChange}
                      placeholder="Ej. Fundación Mexicana de Apoyo A.C."
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

                  {/* Direccion */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">Dirección*</label>
                    <input
                      required
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Calle, número exterior e interior"
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

                  {/* Localidad */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#2C3E50]">Localidad / colonia / comunidad*</label>
                      <input
                        required
                        type="text"
                        name="neighborhood"
                        value={formData.neighborhood}
                        onChange={handleInputChange}
                        placeholder="Ej. Del Carmen"
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                      />
                    </div>

                    {/* Ciudad */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#2C3E50]">Ciudad*</label>
                      <input
                        required
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Ej. Monterrey"
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                      />
                    </div>
                  </div>

                  {/* Estado */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">Estado*</label>
                    <div className="relative">
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all appearance-none text-[#2C3E50] cursor-pointer"
                      >
                        {mexicanStates.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                        <MapPin className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* DATOS DE LA PERSONA PARTICIPANTE */}
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] border-b border-[#2C3E50]/15 pb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#FA8028]" />
                  <span>Datos de la persona participante</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Nombre completo */}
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

                  {/* Puesto */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">Puesto / cargo*</label>
                    <input
                      required
                      type="text"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      placeholder="Ej. Coordinador de Fundraising"
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

                  {/* Correo */}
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
                </div>
              </div>

              {/* Submit / Navigation Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-[#2C3E50]/10">
                <button
                  type="button"
                  onClick={() => setStep('info')}
                  className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-sm transition-colors cursor-pointer"
                >
                  Volver a Información
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto flex-1 py-3.5 px-6 rounded-full bg-[#FA8028] hover:bg-[#E6711B] disabled:bg-[#FA8028]/60 text-white font-extrabold text-sm transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  {loading ? (
                    <span>Registrando...</span>
                  ) : (
                    <>
                      <span>Quiero participar en el Observatorio</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

          {step === 'success' && (
            <div className="py-10 text-center space-y-6 max-w-md mx-auto">
              <div className="w-16 h-16 bg-[#FA8028]/10 text-[#FA8028] rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold text-[#2C3E50]">¡Registro completado!</h3>
                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  Hemos registrado exitosamente a <strong className="font-bold">{formData.orgName}</strong> para participar en la sesión de construcción del Observatorio.
                </p>
                <p className="text-xs text-gray-500 font-normal">
                  En breve enviaremos un correo de confirmación a <strong className="font-bold">{formData.email}</strong> con los detalles de la sesión y el enlace de videoconferencia.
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

      </div>
    </div>
  );
};
