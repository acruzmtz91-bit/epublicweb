import React, { useState, useEffect } from 'react';
import { ViewMode } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ProblemCards } from './components/ProblemCards';
import { WhyUs } from './components/WhyUs';
import { Methodology } from './components/Methodology';
import { FaqSection } from './components/FaqSection';
import { NonprofitFutureSection } from './components/NonprofitFutureSection';
import { SolutionCenterDetail } from './components/SolutionCenterDetail';
import { OrganizationDiagnostic } from './components/OrganizationDiagnostic';
import { ResourceLibrary } from './components/ResourceLibrary';
import { AboutUs } from './components/AboutUs';
import { CaseResultSingapur } from './components/CaseResultSingapur';
import { SessionScheduler } from './components/SessionScheduler';
import { TrainingHostModal } from './components/TrainingHostModal';
import { ResourceDetail } from './components/ResourceDetail';
import { AiStrategicAssistant } from './components/AiStrategicAssistant';
import { PodcastFloatingWidget } from './components/PodcastFloatingWidget';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { SOLUTION_CENTERS } from './data/solutionsData';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedCenterId, setSelectedCenterId] = useState<string>('recursos');
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [trainingOpen, setTrainingOpen] = useState<boolean>(false);
  const [selectedResourceId, setSelectedResourceId] = useState<string>('pb-1');
  const [selectedCaseResultId, setSelectedCaseResultId] = useState<string>('5');
  const [prefilledDiagnosticData, setPrefilledDiagnosticData] = useState<any>(null);

  const handleNavigate = (view: ViewMode, centerId?: string, targetSectionId?: string) => {
    setCurrentView(view);
    if (centerId) {
      setSelectedCenterId(centerId);
    }
    if (targetSectionId) {
      setTimeout(() => {
        const element = document.getElementById(targetSectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenBooking = () => {
    setPrefilledDiagnosticData(null);
    setBookingOpen(true);
  };

  const handleOpenTraining = () => {
    setTrainingOpen(true);
  };

  const handleNavigateResource = (resourceId: string) => {
    setSelectedResourceId(resourceId);
    handleNavigate('resource-detail');
  };

  const handleSelectCaseResult = (caseId: string) => {
    setSelectedCaseResultId(caseId);
    handleNavigate('case-result-detail');
  };

  const handleOpenBookingWithData = (diagData: any) => {
    setPrefilledDiagnosticData(diagData);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#18181B] font-sans selection:bg-[#18181B] selection:text-white">
      
      {/* Sticky Top Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <Hero
              onOpenBooking={handleOpenBooking}
              onNavigateDiagnostic={() => handleNavigate('diagnostic')}
            />
            <ProblemCards
              onSelectCenter={(id) => handleNavigate('solution-center', id)}
              onOpenBooking={handleOpenBooking}
            />
            <Methodology
              onOpenBooking={handleOpenBooking}
              onNavigateAboutMethodology={() => handleNavigate('about', undefined, 'nuestra-metodologia')}
            />
            <FaqSection
              onNavigateProjects={() => handleNavigate('about', undefined, 'resultados-aliados')}
            />
            <WhyUs
              onOpenBooking={handleOpenBooking}
            />
            <NonprofitFutureSection
              onOpenBooking={handleOpenBooking}
            />
          </>
        )}

        {currentView === 'solution-center' && (
          <SolutionCenterDetail
            data={SOLUTION_CENTERS[selectedCenterId] || SOLUTION_CENTERS['recursos']}
            onOpenBooking={handleOpenBooking}
            onNavigateDiagnostic={() => handleNavigate('diagnostic')}
          />
        )}

        {currentView === 'case-studies' && (
          <AboutUs
            onOpenBooking={handleOpenBooking}
            onOpenTraining={handleOpenTraining}
            onSelectCaseResult={handleSelectCaseResult}
          />
        )}

        {currentView === 'diagnostic' && (
          <OrganizationDiagnostic
            onOpenBookingWithData={handleOpenBookingWithData}
          />
        )}

        {currentView === 'library' && (
          <ResourceLibrary
            onOpenBooking={handleOpenBooking}
            onNavigateResource={handleNavigateResource}
          />
        )}

        {currentView === 'resource-detail' && (
          <ResourceDetail
            resourceId={selectedResourceId}
            onBack={() => handleNavigate('library')}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentView === 'about' && (
          <AboutUs
            onOpenBooking={handleOpenBooking}
            onOpenTraining={handleOpenTraining}
            onSelectCaseResult={handleSelectCaseResult}
          />
        )}

        {currentView === 'case-result-detail' && selectedCaseResultId === '5' && (
          <CaseResultSingapur
            onBack={() => handleNavigate('about', undefined, 'resultados-aliados')}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentView === 'privacy' && (
          <PrivacyPolicy
            onNavigateHome={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      {/* Session Scheduler Modal */}
      <SessionScheduler
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        prefilledDiagnostic={prefilledDiagnosticData}
      />

      {/* Training Host Modal */}
      <TrainingHostModal
        isOpen={trainingOpen}
        onClose={() => setTrainingOpen(false)}
      />

      {/* AI Assistant Floating Widget */}
      <AiStrategicAssistant
        onOpenBookingWithData={handleOpenBookingWithData}
      />

      {/* Floating Podcast Widget on Home */}
      {currentView === 'home' && (
        <PodcastFloatingWidget episodeId="7xRGIPoyPoiSPnWM5MyoXf" />
      )}


    </div>
  );
}

