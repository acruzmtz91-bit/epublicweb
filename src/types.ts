export type ViewMode = 
  | 'home' 
  | 'solution-center' 
  | 'case-studies' 
  | 'case-result-detail'
  | 'library' 
  | 'about' 
  | 'diagnostic' 
  | 'booking'
  | 'resource-detail'
  | 'privacy';

export interface Strategy {
  id: string;
  title: string;
  whatItSolves: string; // Qué resuelve
  whenItWorks: string;  // Cuándo funciona
  howWeWork: string;    // Cómo trabajamos
  relatedCaseId?: string;
  relatedCaseTitle?: string;
}

export interface CaseStudy {
  id: string;
  organization: string;
  orgType: string;
  challengeCategory: string; // e.g. "recursos", "credibilidad", etc.
  initialProblem: string;   // Problema inicial
  process: string;          // Proceso
  result: string;           // Resultado
  metrics: { label: string; value: string }[];
  quote: string;            // Testimonio
  author: string;
  role: string;
  imageUrl?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SolutionCenterData {
  id: string;
  cardTitle: string;        // E.g. "¿Tu organización no tiene recursos suficientes?"
  cardSubtitle: string;     // E.g. "Objetivo: Construir ingresos sostenibles."
  heroTitle: string;
  heroSubtitle: string;
  empathyText: string;      // Empatía
  whyItHappens: string[];   // ¿Por qué ocurre?
  strategies: Strategy[];   // Estrategias
  howWeWorkSteps: { step: string; title: string; description: string }[];
  cases: CaseStudy[];
  faqs: FAQ[];
}

export interface ResourceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  readTime: string;
  format: 'Guía Ejecutiva' | 'Playbook' | 'Plantilla' | 'Caso de Estudio';
  highlights: string[];
}

export interface DiagnosticQuestion {
  id: number;
  category: 'recursos' | 'credibilidad' | 'voluntarios' | 'visibilidad' | 'automatizacion';
  title: string;
  options: {
    label: string;
    score: number;
    description: string;
  }[];
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  orgName: string;
  orgType: string;
  orgCity: string;
  orgState: string;
  orgCause: string;
  role: string;
  challenge: string;
  date: string;
  time: string;
  notes?: string;
}
