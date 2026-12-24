import { lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Toast } from './components/ui/Toast';
import { Chatbot } from './components/Chatbot';
import { DeferredSection } from './components/DeferredSection';

const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })));
const Skills = lazy(() => import('./components/Skills').then((m) => ({ default: m.Skills })));
const Projects = lazy(() => import('./components/Projects').then((m) => ({ default: m.Projects })));
const Journey = lazy(() => import('./components/Journey').then((m) => ({ default: m.Journey })));
const Contact = lazy(() => import('./components/Contact').then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));

export function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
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

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        <Hero onNotify={showToast} />
        <DeferredSection id="about" minHeight="520px">
          <About />
        </DeferredSection>
        <DeferredSection id="skills" minHeight="620px">
          <Skills />
        </DeferredSection>
        <DeferredSection id="projects" minHeight="1400px">
          <Projects onNotify={showToast} />
        </DeferredSection>
        <DeferredSection id="journey" minHeight="640px">
          <Journey />
        </DeferredSection>
        <DeferredSection id="contact" minHeight="420px">
          <Contact onNotify={showToast} />
        </DeferredSection>
      </main>

      {/* Footer */}
      <DeferredSection id="footer" minHeight="140px">
        <Footer />
      </DeferredSection>

      {/* Floating RAG AI Chatbot */}
      <Chatbot onNotify={showToast} />

      {/* Global Toast Feedback */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}

export default App;
