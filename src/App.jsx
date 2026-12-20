import { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import AICloud from './components/AICloud';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TerminalModal from './components/TerminalModal';

export default function App() {
  const [isLight, setIsLight] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.add('light-mode');
      root.setAttribute('data-theme', 'light');
    } else {
      root.classList.remove('light-mode');
      root.removeAttribute('data-theme');
    }
  }, [isLight]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen w-full bg-bg-base text-text-base flex flex-col relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-[#0c0f15] font-mono text-xs"
      >
        Skip to main content
      </a>

      <Navbar
        isLight={isLight}
        onToggleTheme={() => setIsLight((prev) => !prev)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <AICloud />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />

      {/* Floating CLI Launcher Button */}
      <button
        type="button"
        onClick={() => setTerminalOpen(true)}
        aria-label="Open Interactive CLI Console"
        title="Open Terminal (Ctrl + K)"
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full glass-premium border border-primary/40 flex items-center justify-center text-primary hover:text-accent hover:border-accent hover:shadow-[0_0_15px_rgba(12,251,255,0.35)] transition duration-300 z-40 cursor-pointer shadow-lg"
      >
        <Terminal className="w-5 h-5" />
      </button>

      <TerminalModal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}
