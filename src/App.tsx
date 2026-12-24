import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Toast } from './components/ui/Toast';
import { Chatbot } from './components/Chatbot';
import { DeferredSection } from './components/DeferredSection';
import type { ProjectItem } from './data/portfolioData';

const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })));
const Skills = lazy(() => import('./components/Skills').then((m) => ({ default: m.Skills })));
const Projects = lazy(() => import('./components/Projects').then((m) => ({ default: m.Projects })));
const Journey = lazy(() => import('./components/Journey').then((m) => ({ default: m.Journey })));
const Contact = lazy(() => import('./components/Contact').then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));
const ProjectDetailModal = lazy(() => import('./components/ProjectDetailModal'));

export function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
      toastTimerRef.current = null;
    }, 4000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#060709] text-slate-100 flex flex-col selection:bg-[#e5c17d]/30 selection:text-[#faeed1] relative overflow-x-hidden">
      {/* Sticky/Fixed Navigation */}
      <Navbar onNotify={showToast} />

      {/* Main Content — Exactly Six Sections */}
      <main className="flex-1 w-full">
        <Hero onNotify={showToast} />
        <DeferredSection id="about" minHeight="440px">
          <About />
        </DeferredSection>
        <DeferredSection id="skills" minHeight="560px">
          <Skills />
        </DeferredSection>
        <DeferredSection id="projects" minHeight="1100px">
          <Projects onNotify={showToast} onSelectProject={setActiveProject} />
        </DeferredSection>
        <DeferredSection id="journey" minHeight="620px">
          <Journey />
        </DeferredSection>
        <DeferredSection id="contact" minHeight="320px">
          <Contact onNotify={showToast} />
        </DeferredSection>
      </main>

      {/* Footer */}
      <DeferredSection id="footer" minHeight="120px">
        <Footer />
      </DeferredSection>

      {/* Lazy-Loaded Project Deep-Dive Modal */}
      {activeProject && (
        <Suspense fallback={null}>
          <ProjectDetailModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        </Suspense>
      )}

      {/* Floating RAG AI Chatbot */}
      <Chatbot onNotify={showToast} />

      {/* Global Toast Feedback */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}

export default App;
