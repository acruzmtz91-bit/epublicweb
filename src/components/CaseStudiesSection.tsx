import React, { useState } from 'react';
import { CaseStudy } from '../types';
import { Quote, ArrowRight, TrendingUp, CheckCircle, Award } from 'lucide-react';

interface CaseStudiesSectionProps {
  onOpenBooking: () => void;
  fullPage?: boolean;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onOpenBooking, fullPage = false }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const cases: CaseStudy[] = [
    {
      id: "fundacion-educacion",
      organization: "Fundación Educación Activa",
      orgType: "Asociación Civil",
      challengeCategory: "recursos",
      initialProblem: "Dependían en un 85% de una sola beca internacional que finalizaba en 6 meses. La organización corría riesgo real de cerrar operaciones.",
      process: "Desarrollamos una estrategia de Inbound Fundraising para donantes recurrentes individuales, acompañada de un rediseño del sitio web y un sistema automatizado de correos de impacto.",
      result: "+320% en donantes recurrentes mensuales en 8 meses, cubriendo el 60% de la operación fija sin depender de la beca saliente.",
      metrics: [
        { label: "Crecimiento Recurrente", value: "+320%" },
        { label: "Independencia Operativa", value: "60%" },
        { label: "Tiempo de Retorno", value: "90 días" }
      ],
      quote: "Espacio Público no nos dio una página web; nos construyó la columna vertebral financiera que hoy nos permite planificar el futuro con serenidad.",
      author: "Dra. Sofía Morales",
      role: "Directora Ejecutiva",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "asociacion-habitat",
      organization: "Asociación Hábitat Sustentable",
      orgType: "Fundación",
      challengeCategory: "credibilidad",
      initialProblem: "Llevaban 2 años intentando conseguir alianzas con empresas locales sin éxito. Todas las propuestas eran archivadas sin respuesta por falta de lenguaje B2B.",
      process: "Reestructuramos su propuesta de valor a un lenguaje de Sostenibilidad Corporativa (ESG), rediseñamos el dossier ejecutivo y creamos un sitio de transparencia auditado.",
      result: "Cierre de 4 alianzas estratégicas corporativas plurianuales en menos de 5 meses, multiplicando por 5 su presupuesto de proyectos comunitarios.",
      metrics: [
        { label: "Alianzas Cerradas", value: "4 Corporativos" },
        { label: "Incremento Presupuestal", value: "5x" },
        { label: "Tasa de Respuesta B2B", value: "70%" }
      ],
      quote: "El cambio de lenguaje fue drástico. De pronto las empresas dejaron de vernos como una causa que pide apoyo para vernos como un socio de inversión social.",
      author: "Lic. Roberto Garza",
      role: "Presidente del Patronato",
      imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "red-apoyo",
      organization: "Red de Apoyo Comunitario",
      orgType: "ONG",
      challengeCategory: "voluntarios",
      initialProblem: "Perdían el 75% de sus voluntarios registrados antes de completar el primer mes por procesos manuales lentos y falta de seguimiento.",
      process: "Implementamos una plataforma automatizada de reclutamiento e inducción digital, reduciendo la fricción de ingreso a 3 clics y creando un programa de líderes.",
      result: "+240% de retención de voluntarios a 6 meses y ahorro de 25 horas semanales de trabajo administrativo en coordinación.",
      metrics: [
        { label: "Retención a 6 Meses", value: "82%" },
        { label: "Horas Ahorradas", value: "25 hrs/sem" },
        { label: "Voluntarios Activos", value: "450+" }
      ],
      quote: "Pasamos de batallar para juntar 10 personas a tener listas de espera para participar en nuestras brigadas.",
      author: "Mtra. Carmen Treviño",
      role: "Coordinadora de Operaciones",
      imageUrl: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "fundacion-bosques",
      organization: "Fundación Conservación y Bosques",
      orgType: "Asociación Civil",
      challengeCategory: "visibilidad",
      initialProblem: "A pesar de proteger 5,000 hectáreas de bosque, no tenían presencia relevante en medios ni canales digitales para atraer grandes financiadores.",
      process: "Diseñamos una campaña de Storytelling Transmedia con minidocumentales en campo, renovación de sitio web institucional y estrategia de vocería en prensa.",
      result: "+500% en alcance digital orgánico, cobertura en 12 medios nacionales y atracción de 2 grandes donantes institucionales.",
      metrics: [
        { label: "Alcance Digital", value: "+500%" },
        { label: "Impacto en Medios", value: "12 Medios" },
        { label: "Donantes Atraídos", value: "2 Globales" }
      ],
      quote: "Logramos que la causa saliera del anonimato. Hoy somos el referente obligatorio en conservación forestal en la región.",
      author: "Ing. Mateo Alarcón",
      role: "Director de Proyectos",
      imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const filteredCases = selectedCategory === 'all' 
    ? cases 
    : cases.filter(c => c.challengeCategory === selectedCategory);

  return (
    <section className="py-24 bg-[#FDF9F3] border-b border-[#2C3E50]/15 relative font-outfit">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#9B59B6]/10 border border-[#9B59B6]/30 text-[#9B59B6] text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-[#9B59B6]" />
            Transformación Real
          </div>

          <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#2C3E50] leading-tight">
            Casos de Éxito
          </h2>

          <p className="text-base sm:text-lg text-[#2C3E50]/80 leading-relaxed font-normal">
            No mostramos únicamente métricas superficiales. Mostramos el proceso completo de transformación institucional.
          </p>
        </div>

        {/* Filter Category Tabs */}
        {fullPage && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {[
              { id: 'all', label: 'Todos los Casos' },
              { id: 'recursos', label: 'Recursos y Finanzas' },
              { id: 'credibilidad', label: 'Credibilidad B2B' },
              { id: 'voluntarios', label: 'Voluntariado' },
              { id: 'visibilidad', label: 'Visibilidad' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-[#2C3E50] text-[#FDF9F3] shadow-xs'
                    : 'bg-[#FDF9F3] text-[#2C3E50] border border-[#2C3E50]/20 hover:bg-[#2C3E50]/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Cases List */}
        <div className="space-y-12 mb-16">
          {filteredCases.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#FDF9F3] border border-[#2C3E50]/15 p-6 sm:p-10 shadow-xs hover:border-[#E67E22] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              
              {/* Left Column: Image & Metrics */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#2C3E50]/15 shadow-inner">
                  <img
                    src={item.imageUrl}
                    alt={item.organization}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#2C3E50]/90 backdrop-blur-md px-3 py-1 rounded-full text-[#FDF9F3] text-[11px] font-semibold uppercase tracking-wider">
                    {item.orgType}
                  </div>
                </div>

                {/* Quantifiable Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 bg-[#2C3E50]/5 p-4 rounded-xl border border-[#2C3E50]/10">
                  {item.metrics.map((m, i) => (
                    <div key={i} className="text-center">
                      <div className="font-outfit text-xl sm:text-2xl font-extrabold text-[#E67E22]">
                        {m.value}
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#2C3E50]/70 mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Transformation Narrative */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="font-playfair font-bold text-2xl sm:text-3xl text-[#2C3E50] leading-tight mb-2">
                    {item.organization}
                  </h3>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#9B59B6]">
                    Transformación en {item.challengeCategory.toUpperCase()}
                  </div>
                </div>

                {/* Problem -> Process -> Result Breakdown */}
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-[#2C3E50]/5 border border-[#2C3E50]/15 text-xs sm:text-sm text-[#2C3E50]">
                    <span className="font-bold text-[#2C3E50] block uppercase tracking-wider text-[11px] mb-1">
                      Problema Inicial:
                    </span>
                    {item.initialProblem}
                  </div>

                  <div className="p-4 rounded-xl bg-[#9B59B6]/10 border border-[#9B59B6]/20 text-xs sm:text-sm text-[#2C3E50]">
                    <span className="font-bold text-[#9B59B6] block uppercase tracking-wider text-[11px] mb-1">
                      Proceso Estratégico:
                    </span>
                    {item.process}
                  </div>

                  <div className="p-4 rounded-xl bg-[#E67E22]/10 border border-[#E67E22]/25 text-xs sm:text-sm text-[#2C3E50] font-medium">
                    <span className="font-bold text-[#E67E22] block uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      Resultado Cuantificable:
                    </span>
                    {item.result}
                  </div>
                </div>

                {/* Testimonial Quote */}
                <div className="p-4 rounded-xl bg-[#FDF9F3] border border-[#2C3E50]/15 relative">
                  <Quote className="w-6 h-6 text-[#9B59B6]/40 absolute -top-3 left-4 bg-[#FDF9F3] px-1" />
                  <p className="text-xs sm:text-sm italic text-[#2C3E50] leading-relaxed pt-1 font-normal">
                    "{item.quote}"
                  </p>
                  <div className="mt-2 text-xs font-bold text-[#2C3E50] flex items-center justify-between">
                    <span>— {item.author}</span>
                    <span className="text-[#2C3E50]/60 font-normal">{item.role}</span>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Closing Conversion CTA */}
        <div className="text-center bg-[#FDF9F3] rounded-2xl p-8 border border-[#2C3E50]/15 max-w-3xl mx-auto shadow-xs">
          <h3 className="font-playfair font-bold text-2xl text-[#2C3E50] mb-2">
            ¿Quieres que tu organización sea nuestro próximo caso de éxito?
          </h3>
          <p className="text-sm text-[#2C3E50]/80 mb-6 font-normal">
            Evaluamos la factibilidad de tu caso en una sesión estratégica de 30 minutos sin compromisos.
          </p>
          <button
            onClick={onOpenBooking}
            className="px-8 py-4 rounded-xl bg-[#E67E22] text-[#FDF9F3] text-base font-medium hover:bg-[#D35400] active:scale-[0.98] transition-all shadow-xs inline-flex items-center gap-3 group"
          >
            <span>Agenda una sesión</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
