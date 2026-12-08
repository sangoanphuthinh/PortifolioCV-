import { useState } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ContactFooter } from './sections/ContactFooter';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactModal } from './components/ContactModal';
import { EditorToolbar } from './components/EditorToolbar';

function PortfolioContent() {
  const { data } = usePortfolio();
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const selectedProject =
    selectedProjectIndex !== null ? data.projects[selectedProjectIndex] ?? null : null;

  return (
    <main
      className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A]"
      style={{
        overflowX: 'clip',
        textAlign: data.typography.textAlign,
        fontSize: `${data.typography.bodyScale * 100}%`,
        ['--heading-scale' as string]: data.typography.headingScale,
      }}
    >
      <HeroSection onOpenContact={() => setIsContactOpen(true)} />
      <AboutSection onOpenContact={() => setIsContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection
        onSelectProject={(project) => {
          const idx = data.projects.findIndex((p) => p.number === project.number && p.name === project.name);
          setSelectedProjectIndex(idx >= 0 ? idx : null);
        }}
      />
      <ContactFooter onOpenContact={() => setIsContactOpen(true)} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProjectIndex(null)}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      <EditorToolbar />
    </main>
  );
}

export function App() {
  return (
    <PortfolioProvider>
      <PortfolioContent />
    </PortfolioProvider>
  );
}

export default App;
