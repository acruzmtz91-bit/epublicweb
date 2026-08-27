import React, { useState, useMemo } from 'react';
import { BookingFormData } from '../types';
import { Logo } from './Logo';
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  Shield,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Video,
  Copy,
  Check,
  Download,
  Building,
  User,
  Mail,
  Phone,
} from 'lucide-react';
import {
  saveBookingToAirtable,
  sendBookingEmail,
  generateMeetingLink,
  downloadIcsFile,
  BookingPayload,
} from '../services/leadService';

interface SessionSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledDiagnostic?: any;
}

const AVAILABLE_TIMES = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '03:30 PM',
  '04:30 PM',
  '05:30 PM',
];

const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

const DAY_NAMES = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'];

export const SessionScheduler: React.FC<SessionSchedulerProps> = ({
  isOpen,
  onClose,
  prefilledDiagnostic,
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Calendar state: default to tomorrow or current date
  const today = useMemo(() => new Date(), []);
  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth());
  const [currentYear, setCurrentYear] = useState<number>(today.getFullYear());

  // Default selected date format: YYYY-MM-DD
  const defaultInitialDate = useMemo(() => {
    const d = new Date();
    // Advance to tomorrow if after 5 PM, or skip weekends
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    if (d.getDay() === 6) d.setDate(d.getDate() + 2);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }, []);

  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    orgName: prefilledDiagnostic?.orgName || '',
    orgType: 'Asociación Civil (A.C.)',
    orgCity: '',
    orgState: 'Ciudad de México',
    orgCause: '',
    role: 'Director Ejecutivo',
    challenge: prefilledDiagnostic?.mainChallenge || 'Recursos y Sostenibilidad Financiera',
    date: defaultInitialDate,
    time: '10:30 AM',
    notes: prefilledDiagnostic ? `Diagnóstico previo: ${prefilledDiagnostic.score}/100` : '',
  });

  const [bookingConfirmation, setBookingConfirmation] = useState<BookingPayload | null>(null);

  const mexicanStates = [
    'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas',
    'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México',
    'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit',
    'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí',
    'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'
  ];

  // Calendar calculations
  const daysInMonth = useMemo(() => {
    return new Date(currentYear, currentMonth + 1, 0).getDate();
  }, [currentYear, currentMonth]);

  const firstDayIndex = useMemo(() => {
    return new Date(currentYear, currentMonth, 1).getDay();
  }, [currentYear, currentMonth]);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (dayNum: number) => {
    const formattedMonth = String(currentMonth + 1).padStart(2, '0');
    const formattedDay = String(dayNum).padStart(2, '0');
    setFormData((prev) => ({
      ...prev,
      date: `${currentYear}-${formattedMonth}-${formattedDay}`,
    }));
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const bookingId = 'EP-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const meetLink = generateMeetingLink(formData.orgName, bookingId);

    const payload: BookingPayload = {
      id: bookingId,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: formData.role || 'Directivo',
      orgName: formData.orgName,
      orgType: formData.orgType,
      orgCity: formData.orgCity,
      orgState: formData.orgState,
      orgCause: formData.orgCause,
      challenge: formData.challenge,
      date: formData.date,
      time: formData.time,
      notes: formData.notes,
      meetLink,
    };

    try {
      // 1. Save in Airtable & send Email in parallel
      await Promise.allSettled([
        saveBookingToAirtable(payload),
        sendBookingEmail(payload),
      ]);

      setBookingConfirmation(payload);
      setStep('success');
    } catch (err) {
      console.error('[SessionScheduler]', err);
      setBookingConfirmation(payload);
      setStep('success');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = () => {
    if (bookingConfirmation?.meetLink) {
      navigator.clipboard.writeText(bookingConfirmation.meetLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#2C3E50]/80 backdrop-blur-xs animate-in fade-in duration-200 font-outfit">
      <div className="relative w-full max-w-2xl bg-[#FDF9F3] rounded-2xl shadow-2xl border border-[#2C3E50]/20 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-[#2C3E50] text-[#FDF9F3] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <Logo variant="light" className="h-9" showSubtitle={false} />
            <div className="border-l border-[#FDF9F3]/20 pl-3">
              <div className="font-bold text-xs sm:text-sm tracking-tight text-[#FDF9F3]">
                AGENDA UNA SESIÓN ESTRATÉGICA
              </div>
              <div className="text-[11px] text-[#FDF9F3]/70 font-normal">
                30 Minutos • Videollamada con un Consultor Senior
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#FDF9F3]/70 hover:text-[#FDF9F3] hover:bg-[#FDF9F3]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-6 overflow-y-auto">
            <div className="p-4 rounded-xl bg-[#9B59B6]/10 border border-[#9B59B6]/25 text-xs text-[#2C3E50] flex items-start gap-3">
              <Shield className="w-4 h-4 text-[#9B59B6] shrink-0 mt-0.5" />
              <div className="font-normal leading-relaxed">
                <strong className="text-[#2C3E50] font-bold">Sesión 100% Personalizada:</strong> Al enviar tus datos, se reservará el horario en nuestro calendario y recibirás la liga de videollamada automáticamente.
              </div>
            </div>

            {/* Section 1: Contact Details */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] border-b border-[#2C3E50]/15 pb-2">
                1. Datos del Solicitante
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#2C3E50] mb-1">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Dra. María Fernández"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-sm focus:border-[#E67E22] focus:outline-none bg-white text-[#2C3E50]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C3E50] mb-1">
                    Correo Institucional *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="m.fernandez@fundacion.org"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-sm focus:border-[#E67E22] focus:outline-none bg-white text-[#2C3E50]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C3E50] mb-1">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+52 55 1234 5678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-sm focus:border-[#E67E22] focus:outline-none bg-white text-[#2C3E50]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C3E50] mb-1">
                    Cargo en la Organización
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-sm focus:border-[#E67E22] focus:outline-none bg-white text-[#2C3E50]"
                  >
                    <option value="Director Ejecutivo">Director Ejecutivo / General</option>
                    <option value="Presidente del Patronato">Presidente / Miembro del Patronato</option>
                    <option value="Fundador">Fundador</option>
                    <option value="Director de Procuración">Director de Procuración de Fondos</option>
                    <option value="Director de Comunicación">Director de Comunicación</option>
                    <option value="Coordinador de Proyectos">Coordinador de Proyectos</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Organization Info */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] border-b border-[#2C3E50]/15 pb-2">
                2. Organización
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#2C3E50] mb-1">
                    Nombre de la ONG / Fundación *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Fundación Educación Activa"
                    value={formData.orgName}
                    onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-sm focus:border-[#E67E22] focus:outline-none bg-white text-[#2C3E50]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C3E50] mb-1">
                    Ciudad *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Monterrey"
                    value={formData.orgCity}
                    onChange={(e) => setFormData({ ...formData, orgCity: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-sm focus:border-[#E67E22] focus:outline-none bg-white text-[#2C3E50]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C3E50] mb-1">
                    Estado *
                  </label>
                  <select
                    value={formData.orgState}
                    onChange={(e) => setFormData({ ...formData, orgState: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-sm focus:border-[#E67E22] focus:outline-none bg-white text-[#2C3E50]"
                  >
                    {mexicanStates.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#2C3E50] mb-1">
                    ¿A qué causa o temática atiende tu organización? *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Educación infantil, rescate ambiental, salud comunitaria..."
                    value={formData.orgCause}
                    onChange={(e) => setFormData({ ...formData, orgCause: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-sm focus:border-[#E67E22] focus:outline-none bg-white text-[#2C3E50]"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Challenge */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] border-b border-[#2C3E50]/15 pb-2">
                3. Desafío Principal
              </h3>

              <div>
                <label className="block text-xs font-semibold text-[#2C3E50] mb-1">
                  ¿Cuál es el desafío más urgente a tratar en la sesión?
                </label>
                <select
                  value={formData.challenge}
                  onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2C3E50]/20 text-sm focus:border-[#E67E22] focus:outline-none bg-white text-[#2C3E50]"
                >
                  <option value="Recursos y Sostenibilidad Financiera">1. Recursos y Sostenibilidad — Fondos insuficientes para operar y crecer</option>
                  <option value="Credibilidad e Institucionalidad Corporativa">2. Credibilidad e Institucionalidad — Ser más confiables ante donatarias y empresas</option>
                  <option value="Voluntariado y Comunidad Comprometida">3. Voluntariado y Alianzas — Atraer y retener voluntarios de alto impacto</option>
                  <option value="Visibilidad y Storytelling Estratégico">4. Visibilidad y Storytelling — Mejorar el posicionamiento y la difusión</option>
                  <option value="Automatización y Eficiencia Operativa">5. Automatización y Eficiencia — Reducir carga operativa y administrativa</option>
                </select>
              </div>
            </div>

            {/* Section 4: Interactive Calendar & Time Slot */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#2C3E50]/15 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2C3E50] flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-[#E67E22]" />
                  <span>4. Selecciona Fecha y Horario Disponible</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-white p-4 sm:p-5 rounded-2xl border border-[#2C3E50]/15 shadow-sm">
                {/* Visual Mini Calendar */}
                <div className="md:col-span-7 space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <span className="font-extrabold text-sm text-[#2C3E50]">
                      {MONTH_NAMES[currentMonth]} {currentYear}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-[#2C3E50] transition-colors cursor-pointer"
                        aria-label="Mes anterior"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-[#2C3E50] transition-colors cursor-pointer"
                        aria-label="Mes siguiente"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Days Header */}
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {DAY_NAMES.map((d, i) => (
                      <div
                        key={d}
                        className={`text-[11px] font-bold py-1 ${
                          i === 0 || i === 6 ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {d}
                      </div>
                    ))}
                  </div>

                  {/* Days Grid */}
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {/* Empty padding days */}
                    {Array.from({ length: firstDayIndex }).map((_, i) => (
                      <div key={`empty-${i}`} className="h-8" />
                    ))}

                    {/* Active days */}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const dayNum = i + 1;
                      const dateObj = new Date(currentYear, currentMonth, dayNum);
                      const isPast =
                        dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());
                      const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;

                      const formattedMonth = String(currentMonth + 1).padStart(2, '0');
                      const formattedDay = String(dayNum).padStart(2, '0');
                      const fullDateStr = `${currentYear}-${formattedMonth}-${formattedDay}`;
                      const isSelected = formData.date === fullDateStr;

                      const isDisabled = isPast || isWeekend;

                      return (
                        <button
                          key={`day-${dayNum}`}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => handleSelectDay(dayNum)}
                          className={`h-8 w-8 mx-auto rounded-xl text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${
                            isSelected
                              ? 'bg-[#E67E22] text-white shadow-md scale-105'
                              : isDisabled
                              ? 'text-slate-300 cursor-not-allowed'
                              : 'text-[#2C3E50] hover:bg-[#E67E22]/15 hover:text-[#E67E22]'
                          }`}
                        >
                          {dayNum}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots Column */}
                <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-5 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="text-xs font-bold text-[#2C3E50] flex items-center gap-1.5 mb-2.5">
                      <Clock className="w-3.5 h-3.5 text-[#E67E22]" />
                      <span>Horarios disponibles</span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                      {AVAILABLE_TIMES.map((timeSlot) => {
                        const isSelected = formData.time === timeSlot;
                        return (
                          <button
                            key={timeSlot}
                            type="button"
                            onClick={() => setFormData({ ...formData, time: timeSlot })}
                            className={`py-2 px-3 rounded-xl text-xs font-bold text-center transition-all cursor-pointer border ${
                              isSelected
                                ? 'bg-[#2C3E50] text-white border-[#2C3E50] shadow-sm'
                                : 'bg-slate-50 text-[#2C3E50] border-slate-200 hover:border-[#E67E22] hover:bg-[#E67E22]/5'
                            }`}
                          >
                            {timeSlot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                    <span className="font-semibold text-[#2C3E50]">Seleccionado:</span>{' '}
                    {formData.date} a las {formData.time} (30 min)
                  </div>
                </div>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-4 border-t border-[#2C3E50]/15 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl border border-[#2C3E50]/20 text-xs font-semibold text-[#2C3E50]/70 hover:bg-[#2C3E50]/5 cursor-pointer"
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3.5 rounded-xl bg-[#E67E22] text-[#FDF9F3] text-sm font-bold hover:bg-[#D35400] active:scale-95 shadow-md flex items-center gap-2 group cursor-pointer transition-all disabled:opacity-75"
              >
                {loading ? (
                  <span>Agendando y Creando Sala...</span>
                ) : (
                  <>
                    <span>Confirmar y Generar Videollamada</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Success Screen */
          <div className="p-6 sm:p-8 space-y-6 text-center animate-in zoom-in-95 duration-200 overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center font-bold shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1.5">
              <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-[#2C3E50]">
                ¡Sesión Estratégica Confirmada!
              </h2>
              <p className="text-sm text-[#2C3E50]/80 font-normal max-w-md mx-auto">
                Hemos registrado tu cita y enviado la invitación a <strong>{bookingConfirmation?.email}</strong>.
              </p>
            </div>

            {/* Confirmation Box Details */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#2C3E50]/15 text-left space-y-3.5 shadow-sm text-xs sm:text-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="font-bold text-[#2C3E50]/70 uppercase tracking-wider text-[11px]">
                  Código de Reserva:
                </span>
                <span className="font-mono font-extrabold text-[#E67E22] bg-[#E67E22]/10 px-2.5 py-0.5 rounded-md">
                  {bookingConfirmation?.id}
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-[#2C3E50]">
                <CalendarIcon className="w-4 h-4 text-[#E67E22] shrink-0" />
                <span>Fecha: <strong>{bookingConfirmation?.date}</strong></span>
              </div>

              <div className="flex items-center gap-2.5 text-[#2C3E50]">
                <Clock className="w-4 h-4 text-[#E67E22] shrink-0" />
                <span>Horario: <strong>{bookingConfirmation?.time}</strong> (30 min)</span>
              </div>

              <div className="flex items-center gap-2.5 text-[#2C3E50]">
                <Building className="w-4 h-4 text-[#E67E22] shrink-0" />
                <span>Organización: <strong>{bookingConfirmation?.orgName}</strong></span>
              </div>

              {/* Video Call Box */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-2 text-[#2C3E50] font-bold text-xs">
                  <Video className="w-4 h-4 text-[#9B59B6]" />
                  <span>Enlace de Videollamada (Sin instalación):</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="font-mono text-xs text-slate-700 truncate flex-1 select-all">
                    {bookingConfirmation?.meetLink}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors shrink-0 cursor-pointer"
                    title="Copiar enlace"
                  >
                    {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={bookingConfirmation?.meetLink}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-4 rounded-xl bg-[#E67E22] hover:bg-[#D35400] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 text-center"
              >
                <Video className="w-4 h-4" />
                <span>Abrir Videollamada</span>
              </a>

              <button
                type="button"
                onClick={() => bookingConfirmation && downloadIcsFile(bookingConfirmation)}
                className="py-3.5 px-4 rounded-xl bg-[#2C3E50] hover:bg-[#1A252F] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 text-center cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Guardar en Calendario (.ics)</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="text-xs text-slate-500 hover:text-[#2C3E50] font-semibold transition-colors cursor-pointer"
            >
              Cerrar ventana
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
