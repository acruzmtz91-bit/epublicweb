import React, { useState } from 'react';
import { DiagnosticQuestion } from '../types';
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw, Building, Send, Shield, AlertTriangle } from 'lucide-react';

interface OrganizationDiagnosticProps {
  onOpenBookingWithData: (diagData: any) => void;
}

export const OrganizationDiagnostic: React.FC<OrganizationDiagnosticProps> = ({ onOpenBookingWithData }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [orgName, setOrgName] = useState<string>('');
  const [orgType, setOrgType] = useState<string>('ONG');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [diagnosticResult, setDiagnosticResult] = useState<any>(null);

  const questions: DiagnosticQuestion[] = [
    {
      id: 1,
      category: 'recursos',
      title: '¿Cuál es la principal fuente de ingresos de tu organización actualmente?',
      options: [
        { label: 'Eventos esporádicos o convocatorias volátiles sin donantes recurrentes.', score: 1, description: 'Alta vulnerabilidad financiera.' },
        { label: 'Algunas becas internacionales o apoyo de fundaciones que expiran pronto.', score: 2, description: 'Riesgo de discontinuidad de programas.' },
        { label: 'Combinación de empresas y algunos donantes individuales.', score: 3, description: 'Sostenibilidad parcial.' },
        { label: 'Diversificada con más de 200 donantes recurrentes automatizados.', score: 4, description: 'Alta independencia financiera.' }
      ]
    },
    {
      id: 2,
      category: 'credibilidad',
      title: '¿Cómo presentan la organización cuando buscan alianzas corporativas?',
      options: [
        { label: 'Con una solicitud tradicional de apoyo o carta de donativo.', score: 1, description: 'Baja tracción comercial B2B.' },
        { label: 'Con una presentación general en PDF y algunos datos de proyectos.', score: 2, description: 'Falta de lenguaje ejecutivo ESG.' },
        { label: 'Con un dossier de responsabilidad social e indicadores cualitativos.', score: 3, description: 'Avance moderado.' },
        { label: 'Con un portafolio de inversión social, portal de transparencia auditado y retorno ESG.', score: 4, description: 'Posicionamiento institucional óptimo.' }
      ]
    },
    {
      id: 3,
      category: 'voluntarios',
      title: '¿Cómo gestionan el reclutamiento y permanencia de voluntarios?',
      options: [
        { label: 'Convocatorias abiertas en redes con alta tasa de abandono temprano.', score: 1, description: 'Desgaste operativo severo.' },
        { label: 'Procesos manuales por correo y llamadas telefónicas coordinadas por una sola persona.', score: 2, description: 'Cuello de botella en gestión.' },
        { label: 'Formularios web básicos con inducción presencial ocasional.', score: 3, description: 'Estructura básica.' },
        { label: 'Plataforma automatizada con filtro, capacitación en línea y programa de embajadores.', score: 4, description: 'Comunidad highly fidelizada.' }
      ]
    },
    {
      id: 4,
      category: 'visibilidad',
      title: '¿Cómo difunden el impacto y trabajo que realizan en campo?',
      options: [
        { label: 'Publicaciones ocasionales de eventos o boletines con pocos lectores.', score: 1, description: 'Invisibilidad ante financiadores.' },
        { label: 'Redes sociales activas pero enfocadas en fotos internas y datos frios.', score: 2, description: 'Comunicación técnica sin emoción.' },
        { label: 'Artículos de prensa y reportes impresos anuales.', score: 3, description: 'Alcance tradicional.' },
        { label: 'Estrategia de Storytelling documental multicanal con vocería en medios nacionales.', score: 4, description: 'Referente nacional en su causa.' }
      ]
    },
    {
      id: 5,
      category: 'automatizacion',
      title: '¿Qué herramientas digitales utilizan para la gestión operativa y de donantes?',
      options: [
        { label: 'Archivos de Excel aislados en las computadoras personales del equipo.', score: 1, description: 'Riesgo de pérdida de información y duplicidad.' },
        { label: 'Software gratuito disperso no conectado entre sí.', score: 2, description: 'Carga administrativa manual.' },
        { label: 'Un CRM básico utilizado solo por el área de procuración.', score: 3, description: 'Uso parcial.' },
        { label: 'CRM social integrado, automatización de recibos e Inteligencia Artificial en flujos.', score: 4, description: 'Máxima eficiencia operativa.' }
      ]
    }
  ];

  const handleSelectOption = (questionId: number, score: number) => {
    setAnswers({ ...answers, [questionId]: score });
  };

  const calculateDiagnostic = async () => {
    setIsLoading(true);
    
    // Calculate category breakdown
    const totalScore = (Object.values(answers) as number[]).reduce((a, b) => a + b, 0);
    const maxScore = questions.length * 4;
    const percentage = Math.round((totalScore / maxScore) * 100);

    // Primary bottleneck identification
    const lowestQuestionId = Object.entries(answers).sort((a, b) => Number(a[1]) - Number(b[1]))[0];
    const lowestCategory = questions.find(q => q.id === Number(lowestQuestionId?.[0]))?.category || 'recursos';

    const challengeNames: Record<string, string> = {
      recursos: 'Sostenibilidad y Recursos Financieros',
      credibilidad: 'Alcance de Poblaciones Objetivo',
      voluntarios: 'Voluntariado y Comunidad Comprometida',
      visibilidad: 'Credibilidad ante Fondos Privados e Internacionales',
      automatizacion: 'Disminuye Tiempo y Esfuerzo Administrativo'
    };

    try {
      const response = await fetch('/api/diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orgName: orgName || 'Tu Organización Social',
          orgType,
          mainChallenge: challengeNames[lowestCategory],
          annualBudget: 'Estándar',
        }),
      });

      const data = await response.json();
      if (data.success && data.diagnosis) {
        setDiagnosticResult({
          score: percentage,
          orgName: orgName || 'Tu Organización',
          mainChallenge: challengeNames[lowestCategory],
          category: lowestCategory,
          aiData: data.diagnosis
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#FDF9F3] py-16 min-h-screen font-outfit">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#9B59B6]/10 border border-[#9B59B6]/30 text-[#9B59B6] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#9B59B6]" />
            Herramienta Institucional
          </div>

          <h1 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2C3E50] tracking-tight">
            Diagnóstico de Madurez e Impacto Institucional
          </h1>

          <p className="text-base text-[#2C3E50]/80 max-w-2xl mx-auto leading-relaxed font-normal">
            Responde 5 preguntas clave sobre tu organización para identificar el cuello de botella prioritario y recibir una hoja de ruta estratégica recomendada.
          </p>
        </div>

        {/* Diagnostic Wizard Box */}
        {!diagnosticResult ? (
          <div className="bg-[#FDF9F3] rounded-2xl p-6 sm:p-10 border border-[#2C3E50]/15 shadow-xs space-y-8">
            
            {/* Step 0: Organization Info */}
            {currentStep === 0 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="border-b border-[#2C3E50]/10 pb-4">
                  <h2 className="text-xl font-playfair font-bold text-[#2C3E50]">
                    Paso 1 de 2: Datos de la Organización
                  </h2>
                  <p className="text-xs text-[#2C3E50]/70 mt-1 font-normal">
                    Esto nos permite contextualizar el pre-diagnóstico ejecutivo.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3E50] mb-2">
                      Nombre de la Organización *
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Fundación Educación y Futuro A.C."
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#2C3E50]/20 focus:border-[#E67E22] focus:outline-none text-sm bg-[#FDF9F3]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3E50] mb-2">
                      Tipo de Entidad
                    </label>
                    <select
                      value={orgType}
                      onChange={(e) => setOrgType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#2C3E50]/20 focus:border-[#E67E22] focus:outline-none text-sm bg-[#FDF9F3]"
                    >
                      <option value="Asociación Civil (A.C.)">Asociación Civil (A.C.)</option>
                      <option value="Institución de Asistencia Privada (I.A.P.)">Institución de Asistencia Privada (I.A.P.)</option>
                      <option value="Fundación Donataria Autorizada">Fundación Donataria Autorizada</option>
                      <option value="Red de Voluntariado / Colectivo">Red de Voluntariado / Colectivo</option>
                    </select>
                  </div>
                </div>

                <button
                  disabled={!orgName.trim()}
                  onClick={() => setCurrentStep(1)}
                  className="w-full py-4 rounded-xl bg-[#E67E22] text-[#FDF9F3] text-sm font-medium disabled:opacity-50 hover:bg-[#D35400] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Continuar a las Preguntas</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Step 1 to 5: Diagnostic Questions */}
            {currentStep > 0 && currentStep <= questions.length && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Progress Bar */}
                <div className="flex items-center justify-between text-xs font-bold text-[#2C3E50]/70 mb-2">
                  <span>Pregunta {currentStep} de {questions.length}</span>
                  <span>{Math.round((currentStep / questions.length) * 100)}% Completado</span>
                </div>
                <div className="w-full h-2 bg-[#2C3E50]/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E67E22] transition-all duration-300"
                    style={{ width: `${(currentStep / questions.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <div className="pt-2">
                  <h2 className="font-playfair font-bold text-2xl text-[#2C3E50] leading-snug">
                    {questions[currentStep - 1].title}
                  </h2>
                </div>

                {/* Options List */}
                <div className="space-y-3">
                  {questions[currentStep - 1].options.map((opt, i) => {
                    const isSelected = answers[currentStep] === opt.score;
                    return (
                      <button
                        key={i}
                        onClick={() => handleSelectOption(currentStep, opt.score)}
                        className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-[#2C3E50] text-[#FDF9F3] border-[#2C3E50] shadow-xs'
                            : 'bg-[#FDF9F3] border-[#2C3E50]/15 hover:bg-[#2C3E50]/5 hover:border-[#E67E22]'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'border-[#E67E22] bg-[#E67E22] text-[#FDF9F3]' : 'border-[#2C3E50]/30'
                        }`}>
                          {isSelected && <span className="w-2 h-2 rounded-full bg-[#FDF9F3]" />}
                        </div>
                        <div>
                          <div className={`text-sm font-semibold ${isSelected ? 'text-[#FDF9F3]' : 'text-[#2C3E50]'}`}>
                            {opt.label}
                          </div>
                          <div className={`text-xs mt-0.5 ${isSelected ? 'text-[#FDF9F3]/80' : 'text-[#2C3E50]/65'}`}>
                            {opt.description}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation Controls */}
                <div className="flex items-center justify-between pt-4 border-t border-[#2C3E50]/10">
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="text-xs font-semibold text-[#2C3E50]/70 hover:text-[#2C3E50]"
                  >
                    ← Pregunta Anterior
                  </button>

                  {currentStep < questions.length ? (
                    <button
                      disabled={!answers[currentStep]}
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="px-6 py-3 rounded-xl bg-[#2C3E50] text-[#FDF9F3] text-xs font-bold disabled:opacity-50 hover:bg-[#2C3E50]/90"
                    >
                      Siguiente Pregunta →
                    </button>
                  ) : (
                    <button
                      disabled={!answers[currentStep] || isLoading}
                      onClick={calculateDiagnostic}
                      className="px-8 py-3.5 rounded-xl bg-[#E67E22] text-[#FDF9F3] text-sm font-medium disabled:opacity-50 hover:bg-[#D35400] flex items-center gap-2 shadow-xs"
                    >
                      {isLoading ? 'Generando Informe...' : 'Generar Pre-Diagnóstico Executive'}
                    </button>
                  )}
                </div>

              </div>
            )}

          </div>
        ) : (
          /* Diagnostic Output Results */
          <div className="bg-[#FDF9F3] rounded-2xl p-8 sm:p-12 border border-[#2C3E50]/15 shadow-sm space-y-8 animate-in zoom-in-95 duration-300">
            
            {/* Top Score & Result Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-[#2C3E50]/10">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#9B59B6] mb-1">
                  Informe de Diagnóstico Estratégico
                </div>
                <h2 className="font-playfair font-bold text-3xl text-[#2C3E50]">
                  {diagnosticResult.orgName}
                </h2>
              </div>

              <div className="bg-[#2C3E50]/5 border border-[#2C3E50]/15 px-6 py-3 rounded-xl text-center">
                <div className="text-2xl font-outfit font-extrabold text-[#E67E22]">
                  {diagnosticResult.score} / 100
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#2C3E50]/70">
                  Índice de Madurez
                </div>
              </div>
            </div>

            {/* AI Diagnosis Insights */}
            {diagnosticResult.aiData && (
              <div className="space-y-6">
                
                <div className="p-6 rounded-xl bg-[#9B59B6]/10 border border-[#9B59B6]/25 text-sm text-[#2C3E50] space-y-2">
                  <div className="font-bold text-[#9B59B6] uppercase tracking-wider text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#9B59B6]" />
                    Causa Raíz Identificada
                  </div>
                  <p className="leading-relaxed font-normal">
                    {diagnosticResult.aiData.summary}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-xs uppercase tracking-wider text-[#2C3E50] mb-3">
                    Factores Estructurales que Generan el Cuello de Botella:
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#2C3E50]/80">
                    {diagnosticResult.aiData.rootCauseAnalysis.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22] mt-2 shrink-0" />
                        <span className="font-normal">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-xs uppercase tracking-wider text-[#2C3E50] mb-3">
                    Hoja de Ruta Sugerida:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {diagnosticResult.aiData.strategicRoadmap.map((r: any, i: number) => (
                      <div key={i} className="p-4 rounded-xl bg-[#2C3E50]/5 border border-[#2C3E50]/10 text-xs">
                        <div className="font-bold text-[#E67E22] mb-1">{r.phase}</div>
                        <div className="text-[#2C3E50]/80 leading-relaxed font-normal">{r.action}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Action Trigger */}
            <div className="pt-6 border-t border-[#2C3E50]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => {
                  setDiagnosticResult(null);
                  setCurrentStep(0);
                }}
                className="text-xs font-semibold text-[#2C3E50]/70 hover:text-[#2C3E50] flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar Diagnóstico</span>
              </button>

              <button
                onClick={() => onOpenBookingWithData(diagnosticResult)}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#E67E22] text-[#FDF9F3] text-sm font-medium hover:bg-[#D35400] shadow-xs flex items-center justify-center gap-3 group"
              >
                <span>Agenda una sesión con este diagnóstico</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
