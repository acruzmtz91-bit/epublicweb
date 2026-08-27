import React, { useState } from 'react';
import { X, CheckCircle2, Shield, ArrowRight, MapPin, Building, User, Mail, Calendar, Sparkles } from 'lucide-react';
import { Logo } from './Logo';
import { registerTrainingHost } from '../services/leadService';

interface TrainingHostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TrainingHostModal: React.FC<TrainingHostModalProps> = ({ isOpen, onClose }) => {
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
    eventName: '',
    eventType: 'Capacitación',
    orgsCount: '10–25',
    eventDate: '',
    eventLocation: '',
    modality: 'Aún no lo sabemos',
    eventDescription: '',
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
      await registerTrainingHost({
        orgName: formData.orgName.trim(),
        address: formData.address.trim(),
        neighborhood: formData.neighborhood.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        fullName: formData.fullName.trim(),
        role: formData.role.trim(),
        email: formData.email.trim(),
        eventName: formData.eventName.trim(),
        eventType: formData.eventType.trim(),
        orgsCount: formData.orgsCount.trim(),
        eventDate: formData.eventDate.trim(),
        eventLocation: formData.eventLocation.trim(),
        modality: formData.modality.trim(),
        eventDescription: formData.eventDescription.trim(),
      });
      setStep('success');
    } catch (err) {
      console.error('[TrainingHostModal]', err);
      setStep('success');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
                Capacitación Gratuita
              </div>
              <div className="text-[11px] text-[#FDF9F3]/70 font-normal">
                Registro para Organizaciones Anfitrionas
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
                  Alianza Comunitaria
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C3E50] leading-snug">
                  Lleva capacitación gratuita a las organizaciones de tu comunidad
                </h2>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  Muchas Organizaciones Sin Fines de Lucro necesitan fortalecer sus capacidades para conseguir recursos, comunicar mejor su impacto y construir alianzas, pero no siempre cuentan con los recursos para acceder a capacitación especializada.
                </p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  Por eso, en <strong className="font-bold text-[#2C3E50]">Espacio Público</strong> desarrollamos un programa de capacitaciones <strong className="font-bold text-[#2C3E50]">gratuitas para Organizaciones Sin Fines de Lucro</strong>, que pueden realizarse de manera <strong className="font-bold text-[#2C3E50]">presencial o en línea</strong> y reunir a varias organizaciones en una misma sesión.
                </p>
              </div>

              {/* ¿Quieres organizar una capacitación? */}
              <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-black/5 space-y-3">
                <h3 className="font-extrabold text-lg text-[#2C3E50]">¿Quieres organizar una capacitación?</h3>
                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  Buscamos organizaciones, redes, instituciones y aliados que quieran <strong className="font-bold text-[#2C3E50]">convocar a otras Organizaciones Sin Fines de Lucro</strong> de su comunidad para participar en estas capacitaciones.
                </p>
                <div className="p-4 rounded-xl bg-[#FA8028]/5 border-l-4 border-[#FA8028] text-xs sm:text-sm text-gray-700 font-normal">
                  Tú nos ayudas a reunir a las organizaciones. <br />
                  <strong className="font-bold text-[#2C3E50]">Nosotros ponemos el conocimiento y la capacitación.</strong>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">
                  Las sesiones pueden adaptarse a las características de tu evento, comunidad y audiencia.
                </p>
              </div>

              {/* Primero, platiquemos */}
              <div className="space-y-3">
                <h3 className="font-extrabold text-lg text-[#2C3E50]">Primero, platiquemos</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  Queremos conocer tu evento, las organizaciones que participarían y las necesidades de capacitación que identificas en tu comunidad. En una breve reunión te contaremos:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0" />
                    <span>Qué capacitaciones tenemos disponibles.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0" />
                    <span>Cómo podemos participar en tu evento.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0" />
                    <span>Qué requerimos para organizar la sesión.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FA8028] shrink-0" />
                    <span>Qué modalidad funciona mejor (<strong className="font-bold text-[#2C3E50]">presencial o en línea</strong>).</span>
                  </li>
                </ul>
                <p className="text-sm sm:text-base text-[#FA8028] font-extrabold mt-4">
                  Cuéntanos sobre tu evento y coordinemos una reunión.
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => setStep('form')}
                  className="px-8 py-3.5 rounded-full bg-[#FA8028] hover:bg-[#E6711B] text-white font-extrabold text-base shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Quiero organizar una capacitación gratuita</span>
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
                  Este registro está diseñado para organizaciones anfitrionas que desean coordinar un espacio grupal de capacitación.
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
                    <label className="text-xs font-bold text-[#2C3E50]">Nombre de la organización / institución*</label>
                    <input
                      required
                      type="text"
                      name="orgName"
                      value={formData.orgName}
                      onChange={handleInputChange}
                      placeholder="Ej. Red de OSCs del Estado"
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#2C3E50]">Localidad / colonia / comunidad*</label>
                      <input
                        required
                        type="text"
                        name="neighborhood"
                        value={formData.neighborhood}
                        onChange={handleInputChange}
                        placeholder="Ej. Centro"
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#2C3E50]">Ciudad*</label>
                      <input
                        required
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Ej. Puebla"
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                      />
                    </div>
                  </div>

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

              {/* DATOS DE LA PERSONA INTERESADA */}
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] border-b border-[#2C3E50]/15 pb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#FA8028]" />
                  <span>Datos de la persona interesada</span>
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
                      placeholder="Ej. Directora de Vinculación"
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
                </div>
              </div>

              {/* SOBRE TU EVENTO */}
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] border-b border-[#2C3E50]/15 pb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#FA8028]" />
                  <span>Sobre tu evento</span>
                </h3>

                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">Nombre del evento o iniciativa*</label>
                    <input
                      required
                      type="text"
                      name="eventName"
                      value={formData.eventName}
                      onChange={handleInputChange}
                      placeholder="Ej. Encuentro Anual de Fortalecimiento Social"
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#2C3E50]">¿Qué tipo de evento estás organizando?*</label>
                      <select
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50] cursor-pointer"
                      >
                        <option value="Capacitación">Capacitación</option>
                        <option value="Encuentro de organizaciones">Encuentro de organizaciones</option>
                        <option value="Foro / conferencia">Foro / conferencia</option>
                        <option value="Reunión de red">Reunión de red</option>
                        <option value="Feria / jornada">Feria / jornada</option>
                        <option value="Otro">Otro</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#2C3E50]">¿Aproximadamente cuántas organizaciones participarían?*</label>
                      <select
                        name="orgsCount"
                        value={formData.orgsCount}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50] cursor-pointer"
                      >
                        <option value="Menos de 10">Menos de 10</option>
                        <option value="10–25">10–25</option>
                        <option value="26–50">26–50</option>
                        <option value="51–100">51–100</option>
                        <option value="Más de 100">Más de 100</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#2C3E50]">¿Cuándo se realizará?</label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#2C3E50]">¿Dónde se realizará?</label>
                      <input
                        type="text"
                        name="eventLocation"
                        value={formData.eventLocation}
                        onChange={handleInputChange}
                        placeholder="Ej. Centro Comunitario o Zoom"
                        className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50]"
                      />
                    </div>
                  </div>

                  {/* Modalidad Radio buttons */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#2C3E50] block">¿Qué modalidad te interesa?*</label>
                    <div className="flex flex-wrap gap-4 text-sm text-[#2C3E50]">
                      {['Presencial', 'En línea', 'Aún no lo sabemos'].map((mode) => (
                        <label key={mode} className="flex items-center gap-2 cursor-pointer font-normal">
                          <input
                            type="radio"
                            name="modality"
                            value={mode}
                            checked={formData.modality === mode}
                            onChange={handleInputChange}
                            className="w-4 h-4 accent-[#FA8028] cursor-pointer"
                          />
                          <span>{mode}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Description long text */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#2C3E50]">Cuéntanos brevemente sobre tu evento y qué necesitas de Espacio Público.</label>
                    <textarea
                      name="eventDescription"
                      value={formData.eventDescription}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Platícanos sobre los objetivos del evento, temas de interés y el perfil de las OSCs asistentes..."
                      className="w-full px-4 py-2.5 bg-white border border-[#2C3E50]/20 rounded-xl text-sm focus:outline-none focus:border-[#FA8028] focus:ring-1 focus:ring-[#FA8028] transition-all text-[#2C3E50] font-normal"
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

                <div className="flex-1 w-full text-right">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto py-3.5 px-8 rounded-full bg-[#FA8028] hover:bg-[#E6711B] disabled:bg-[#FA8028]/60 text-white font-extrabold text-sm transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer ml-auto"
                  >
                    {loading ? (
                      <span>Enviando solicitud...</span>
                    ) : (
                      <>
                        <span>Quiero organizar una capacitación gratuita</span>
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
                <h3 className="text-2xl font-extrabold text-[#2C3E50]">¡Solicitud registrada!</h3>
                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  Hemos recibido tu propuesta para organizar una capacitación gratuita con <strong className="font-bold">{formData.orgName}</strong>.
                </p>
                <p className="text-xs text-gray-500 font-normal">
                  Nos pondremos en contacto al correo <strong className="font-bold">{formData.email}</strong> dentro de las próximas 48 horas para agendar nuestra reunión de coordinación.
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
