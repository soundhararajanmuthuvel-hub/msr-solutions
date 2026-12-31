import { lazy, Suspense, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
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
  const [projectModalMounted, setProjectModalMounted] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryModalMounted, setInquiryModalMounted] = useState(false);
  const [draft, setDraft] = useState<InquiryDraft>({
    selectedType: PROJECT_TYPES[0],
    name: '',
    email: '',
    brief: '',
  });

  const handleSelectProject = (project: ProjectItem) => {
    setProjectModalMounted(true);
    setSelectedProject(project);
  };

  const handleOpenInquiry = (topic = '') => {
    if (topic) {
      const lower = topic.toLowerCase();
      const matchedType = lower.includes('infiniknit')
        ? PROJECT_TYPES[2]
        : lower.includes('erp') || lower.includes('core')
        ? PROJECT_TYPES[1]
        : PROJECT_TYPES[0];

      setDraft((prev) => ({
        ...prev,
        selectedType: matchedType,
        brief: `Interested in discussing a build similar to ${topic}.`,
      }));
    }
    setInquiryModalMounted(true);
    setInquiryOpen(true);
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#101114] text-[#F4F2ED] relative">
          <ScrollProgress />
          <Navbar onOpenInquiry={() => handleOpenInquiry()} />

          <main>
            <Hero onOpenInquiry={() => handleOpenInquiry()} />
            <StudioIntro />
            <SelectedProjects onSelectProject={handleSelectProject} />
            <Capabilities />
            <AboutSection />
            <ProcessSection />
            <ContactSection onOpenInquiry={() => handleOpenInquiry()} />
          </main>

          <Footer />

          <Suspense fallback={null}>
            {projectModalMounted && (
              <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
                onStartSimilar={(name) => handleOpenInquiry(name)}
              />
            )}

            {inquiryModalMounted && (
              <InquiryModal
                open={inquiryOpen}
                draft={draft}
                onChangeDraft={setDraft}
                onClose={() => setInquiryOpen(false)}
              />
            )}
          </Suspense>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
