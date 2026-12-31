import { lazy, Suspense, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROJECT_TYPES, type InquiryDraft, type ProjectItem } from './data/portfolio';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StudioIntro } from './components/StudioIntro';
import { SelectedProjects } from './components/SelectedProjects';
import { Capabilities } from './components/Capabilities';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);
const InquiryModal = lazy(() =>
  import('./components/InquiryModal').then((m) => ({ default: m.InquiryModal }))
);

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [draft, setDraft] = useState<InquiryDraft>({
    selectedType: PROJECT_TYPES[0],
    name: '',
    email: '',
    brief: '',
  });

  const handleOpenInquiry = (topic = '') => {
    if (topic) {
      setDraft((prev) => ({
        ...prev,
        brief: `Interested in discussing a build similar to ${topic}.`,
      }));
    }
    setInquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#101114] text-[#F4F2ED] relative">
        <ScrollProgress />
        <Navbar onOpenInquiry={() => handleOpenInquiry()} />

        <main>
          <Hero onOpenInquiry={() => handleOpenInquiry()} />
          <StudioIntro />
          <SelectedProjects onSelectProject={setSelectedProject} />
          <Capabilities />
          <AboutSection />
          <ProcessSection />
          <ContactSection onOpenInquiry={() => handleOpenInquiry()} />
        </main>

        <Footer />

        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onStartSimilar={(name) => handleOpenInquiry(name)}
          />

          <InquiryModal
            open={inquiryOpen}
            draft={draft}
            onChangeDraft={setDraft}
            onClose={() => setInquiryOpen(false)}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
