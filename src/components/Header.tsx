import React, { useState } from 'react';
import { ViewMode } from '../types';
import { Logo } from './Logo';
import { ChevronDown, Menu, X, ArrowRight, Sparkles, Building2, HeartHandshake, Eye, Cpu, Coins } from 'lucide-react';

interface HeaderProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode, centerId?: string) => void;
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate, onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);

  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);

  const solutionCenters = [
    { id: 'recursos', title: 'Recursos y Sostenibilidad Financiera', desc: 'Obtén donativos y patrocinios para tu causa', icon: Coins },
    { id: 'credibilidad', title: 'Alcance de poblaciones objetivo', desc: 'Capta a poblaciones que realmente necesitan de tu activismo', icon: Building2 },
    { id: 'voluntarios', title: 'Voluntariado y comunidad comprometida', desc: 'Recluta aliados comprometidos con tu causa', icon: HeartHandshake },
    { id: 'visibilidad', title: 'Credibilidad ante fondos privados e internacionales', desc: 'Mejora tu imagen y atrae financiamiento', icon: Eye },
    { id: 'automatizacion', title: 'Disminuye tiempo y esfuerzo administrativo', desc: 'Evoluciona a una organización inteligente', icon: Cpu },
  ];

  const handleSelectSolution = (id: string) => {
    setSolutionsDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate('solution-center', id);
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent font-outfit">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
        
        {/* Left Section: Mobile Menu Button + Logo */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#FA8028] hover:bg-white/10 transition-colors flex items-center justify-center"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="group focus:outline-none flex items-center"
          >
            <Logo variant="light" className="h-10 sm:h-14" />
          </button>
        </div>

        {/* Right Section: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {/* Dashed line nav group containing Nosotros, Soluciones, Comunidad */}
          <div className="flex items-center gap-8 border-b-2 border-dashed border-[#A855F7] pb-1 px-1">
            <button
              onClick={() => onNavigate('about')}
              className={`text-base font-bold transition-colors cursor-pointer ${
                currentView === 'about' || currentView === 'case-result-detail'
                  ? 'text-white'
                  : 'text-[#FA8028] hover:text-white'
              }`}
            >
              Nosotros
            </button>

            {/* Soluciones Dropdown / Link */}
            <div 
              className="relative"
              onMouseEnter={() => setSolutionsDropdownOpen(true)}
              onMouseLeave={() => setSolutionsDropdownOpen(false)}
            >
              <button
                onClick={() => {
                  setSolutionsDropdownOpen(!solutionsDropdownOpen);
                }}
                className={`flex items-center gap-1.5 text-base font-bold transition-colors py-0.5 cursor-pointer ${
                  currentView === 'solution-center' ? 'text-white' : 'text-[#FA8028] hover:text-white'
                }`}
              >
                <span>Soluciones</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${solutionsDropdownOpen ? 'rotate-180 text-white' : 'text-[#FA8028]'}`} />
              </button>

              {/* Dropdown Menu */}
              {solutionsDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 bg-[#FDF9F3] rounded-2xl shadow-2xl border border-[#2C3E50]/15 p-2 mt-3 space-y-1 animate-in fade-in duration-200 z-50">
                  <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#9B59B6]">
                    Nuestras Soluciones
                  </div>
                  {solutionCenters.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectSolution(item.id)}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-[#2C3E50]/5 transition-colors flex items-start gap-3 group/item cursor-pointer"
                      >
                        <div className="p-1.5 rounded-lg bg-[#2C3E50] text-[#FDF9F3] mt-0.5 shrink-0">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-[#2C3E50] group-hover/item:text-[#FA8028] transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs text-[#2C3E50]/70 mt-0.5 font-normal leading-snug">
                            {item.desc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              onClick={() => onNavigate('library')}
              className={`text-base font-bold transition-colors cursor-pointer ${
                currentView === 'library' ? 'text-white' : 'text-[#FA8028] hover:text-white'
              }`}
            >
              Comunidad
            </button>
          </div>

          {/* Purple Pill CTA Button */}
          <button
            onClick={onOpenBooking}
            className="px-6 py-2 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-base font-bold shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer"
          >
            Agendar
          </button>
        </nav>

        {/* Mobile Right Agendar Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={onOpenBooking}
            className="px-4 py-2 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold"
          >
            Agendar
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#283848]/95 backdrop-blur-md border-b border-white/10 px-4 pt-4 pb-6 space-y-4 animate-in slide-in-from-top duration-200 text-white">
          <div className="space-y-1">
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('home'); }}
              className="w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-white hover:bg-white/10"
            >
              Inicio
            </button>

            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('about'); }}
              className="w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-white hover:bg-white/10"
            >
              Nosotros
            </button>

            {/* Mobile Soluciones Accordion */}
            <div className="space-y-1">
              <button
                onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                className="w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-white hover:bg-white/10 flex items-center justify-between cursor-pointer"
              >
                <span>Soluciones</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileSolutionsOpen ? 'rotate-180 text-[#FA8028]' : 'text-white/70'}`} />
              </button>

              {mobileSolutionsOpen && (
                <div className="pl-3 pr-1 py-1 space-y-1 bg-black/20 rounded-xl my-1 border border-white/5">
                  {solutionCenters.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectSolution(item.id)}
                        className="w-full text-left p-2 rounded-lg hover:bg-white/10 transition-colors flex items-start gap-2.5 cursor-pointer"
                      >
                        <div className="p-1 rounded-md bg-[#FA8028] text-white mt-0.5 shrink-0">
                          <IconComp className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-white/70 leading-tight mt-0.5 font-normal">
                            {item.desc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('library'); }}
              className="w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-white hover:bg-white/10"
            >
              Comunidad
            </button>
          </div>

          <div className="pt-2 border-t border-white/10">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
              className="w-full py-3.5 rounded-full bg-[#A855F7] text-white text-sm font-bold text-center hover:bg-[#9333EA]"
            >
              Agendar
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
