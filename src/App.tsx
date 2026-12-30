import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { ProjectItem } from './data/portfolio';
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
import { ProjectModal } from './components/ProjectModal';
import { InquiryModal } from './components/InquiryModal';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState('');

  const handleOpenInquiry = (topic = '') => {
    setInquiryTopic(topic);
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

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onStartSimilar={(name) => handleOpenInquiry(name)}
        />

        <InquiryModal
          open={inquiryOpen}
          initialTopic={inquiryTopic}
          onClose={() => setInquiryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
