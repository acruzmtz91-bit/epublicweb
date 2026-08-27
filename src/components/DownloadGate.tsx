import React, { useState, useEffect } from 'react';
import { Download, Loader2, Mail, CheckCircle2, AlertCircle, Lock } from 'lucide-react';
import { isRegistered, registerAndDeliver, getStoredName } from '../services/leadService';

interface DownloadGateProps {
  resourceId: string;
  resourceTitle: string;
  downloadUrl: string;
  /** Label shown on the final download button */
  buttonLabel?: string;
}

type GateState = 'form' | 'loading' | 'success' | 'error' | 'direct';

export const DownloadGate: React.FC<DownloadGateProps> = ({
  resourceId,
  resourceTitle,
  downloadUrl,
  buttonLabel = 'Descargar PDF',
}) => {
  const [state, setState] = useState<GateState>('form');
  const [errorMsg, setErrorMsg] = useState('');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [puesto, setPuesto] = useState('');
  const [organizacion, setOrganizacion] = useState('');

  const [nombreError, setNombreError] = useState('');
  const [correoError, setCorreoError] = useState('');
  const [puestoError, setPuestoError] = useState('');
  const [orgError, setOrgError] = useState('');

  // On mount: if user is already registered, skip the form
  useEffect(() => {
    if (isRegistered()) {
      setState('direct');
    }
  }, []);

  const validate = (): boolean => {
    let valid = true;

    if (!nombre.trim()) {
      setNombreError('Ingresa tu nombre completo.');
      valid = false;
    } else {
      setNombreError('');
    }

    if (!correo.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      setCorreoError('Ingresa un correo electrónico válido.');
      valid = false;
    } else {
      setCorreoError('');
    }

    if (!puesto.trim()) {
      setPuestoError('Ingresa tu puesto o rol.');
      valid = false;
    } else {
      setPuestoError('');
    }

    if (!organizacion.trim()) {
      setOrgError('Ingresa el nombre de tu organización.');
      valid = false;
    } else {
      setOrgError('');
    }

    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setState('loading');
    setErrorMsg('');

    try {
      await registerAndDeliver(
        nombre.trim(),
        correo.trim(),
        puesto.trim(),
        organizacion.trim(),
        resourceTitle,
        downloadUrl
      );
      setState('success');
    } catch (err) {
      console.error('[DownloadGate]', err);
      setErrorMsg('Ocurrió un problema al procesar el registro. Por favor intenta de nuevo.');
      setState('error');
    }
  };

  const handleDownload = () => {
    window.open(downloadUrl, '_blank', 'noopener,noreferrer');
  };

  // ── Already registered: show download button immediately ────────────────────
  if (state === 'direct') {
    return (
      <div className="pt-6 border-t border-slate-200 space-y-4">
        <div className="flex items-center gap-2 text-emerald-600">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <p className="text-sm font-bold">
            ¡Hola{getStoredName() ? `, ${getStoredName()}` : ''}! Ya tienes acceso desbloqueado.
          </p>
        </div>
        <button
          onClick={handleDownload}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FA8028] hover:bg-[#E6711B] active:scale-95 text-white font-extrabold text-sm tracking-wide transition-all shadow-sm hover:shadow-md inline-flex items-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>{buttonLabel}</span>
        </button>
      </div>
    );
  }

  // ── Success: registered this session ────────────────────────────────────────
  if (state === 'success') {
    return (
      <div className="pt-6 border-t border-slate-200 space-y-4">
        <div className="flex items-start gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-extrabold text-emerald-800">¡Registro exitoso!</p>
            <p className="text-xs text-emerald-700 leading-relaxed">
              Hemos registrado tus datos y te enviamos el enlace de descarga a <strong>{correo}</strong>.
            </p>
          </div>
        </div>
        <button
          onClick={handleDownload}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FA8028] hover:bg-[#E6711B] active:scale-95 text-white font-extrabold text-sm tracking-wide transition-all shadow-sm hover:shadow-md inline-flex items-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>{buttonLabel}</span>
        </button>
      </div>
    );
  }

  // ── Loading ─────────────────────────────────────────────────────────────────
  if (state === 'loading') {
    return (
      <div className="pt-6 border-t border-slate-200 space-y-4">
        <div className="flex items-center gap-3 text-[#FA8028]">
          <Loader2 className="w-5 h-5 animate-spin shrink-0" />
          <p className="text-sm font-bold">Procesando tu registro y enviando el correo…</p>
        </div>
      </div>
    );
  }

  // ── Form (default state) ─────────────────────────────────────────────────────
  return (
    <div className="pt-6 border-t border-slate-200 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Lock className="w-4 h-4 text-slate-500 shrink-0" />
        <p className="text-sm font-extrabold text-[#121E2B]">
          Regístrate para descargar gratis
        </p>
      </div>
      <p className="text-xs text-slate-500 -mt-2 leading-relaxed">
        Ingresa tus datos para recibir el enlace directo de descarga en tu correo.
      </p>

      {/* Error banner */}
      {state === 'error' && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
          <p className="text-xs text-red-700">{errorMsg}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Nombre */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-[#121E2B]">
              Nombre completo <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
              placeholder="Tu nombre y apellido"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                nombreError
                  ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-300'
                  : 'border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#FA8028]/40 focus:border-[#FA8028]'
              }`}
            />
            {nombreError && <p className="text-[11px] text-red-500 font-medium">{nombreError}</p>}
          </div>

          {/* Correo */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-[#121E2B]">
              Correo electrónico <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={correo}
              onChange={e => setCorreo(e.target.value)}
              placeholder="correo@organizacion.org"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                correoError
                  ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-300'
                  : 'border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#FA8028]/40 focus:border-[#FA8028]'
              }`}
            />
            {correoError && <p className="text-[11px] text-red-500 font-medium">{correoError}</p>}
          </div>

          {/* Puesto / Rol */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-[#121E2B]">
              Puesto o Rol <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={puesto}
              onChange={e => setPuesto(e.target.value)}
              placeholder="Ej. Directora de Alianzas"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                puestoError
                  ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-300'
                  : 'border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#FA8028]/40 focus:border-[#FA8028]'
              }`}
            />
            {puestoError && <p className="text-[11px] text-red-500 font-medium">{puestoError}</p>}
          </div>

          {/* Organización */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-[#121E2B]">
              Organización <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={organizacion}
              onChange={e => setOrganizacion(e.target.value)}
              placeholder="Nombre de la OSC o fundación"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                orgError
                  ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-300'
                  : 'border-slate-200 bg-slate-50 focus:ring-2 focus:ring-[#FA8028]/40 focus:border-[#FA8028]'
              }`}
            />
            {orgError && <p className="text-[11px] text-red-500 font-medium">{orgError}</p>}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full mt-2 px-6 py-3 rounded-xl bg-[#121E2B] hover:bg-[#1e2f42] active:scale-95 text-white font-extrabold text-sm tracking-wide transition-all shadow-sm hover:shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>Registrarme y descargar</span>
        </button>

        <p className="text-[10px] text-slate-400 text-center leading-relaxed pt-1">
          No spam. Solo recursos de valor estratégico para tu organización.
        </p>
      </form>
    </div>
  );
};

