import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toast } from './components/ui/Toast';
import { Chatbot } from './components/Chatbot';

export function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#060709] text-slate-100 flex flex-col selection:bg-[#e5c17d]/30 selection:text-[#faeed1] relative overflow-x-hidden">
      {/* Sticky/Fixed Navigation */}
      <Navbar onNotify={showToast} />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        <Hero onNotify={showToast} />
        <About />
        <Skills />
        <Projects onNotify={showToast} />
        <Journey />
        <Contact onNotify={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating RAG AI Chatbot */}
      <Chatbot onNotify={showToast} />

      {/* Global Toast Feedback */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}

export default App;
