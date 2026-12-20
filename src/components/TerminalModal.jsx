import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const COMMAND_HELP = [
  'Available commands:',
  '  whoami     - View Rahul Verma profile summary',
  '  skills     - List core AI, GenAI, MCP, Cloud & Full-Stack skills',
  '  journey    - Show career progression (2017 - Present)',
  '  goto <sec> - Jump to home | about | skills | ai-cloud | projects | experience | contact',
  '  clear      - Clear terminal output',
  '  exit       - Close terminal',
];

export default function TerminalModal({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    'Rahul Verma Interactive CLI v1.0 [System Online]',
    'Type "help" to list available commands.',
  ]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  const runCommand = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    const output = [`$ ${cmd}`];

    if (lower === 'help') {
      output.push(...COMMAND_HELP);
    } else if (lower === 'whoami') {
      output.push(
        `${portfolioData.name} — ${portfolioData.profession}`,
        `Education: ${portfolioData.education.summary}`,
        `Focus: ${portfolioData.additionalExpertise.join(', ')}`
      );
    } else if (lower === 'skills') {
      output.push(
        'GenAI & LLMs: OpenAI, LLaMA-3.1/3.2, LangChain, LangGraph, RAG, FLUX.2',
        'Agentic & MCP: Model Context Protocol (MCP), ReAct & SQL Agents',
        'Cloud & Infra: AWS (S3, Lambda, SageMaker, OpenSearch), Docker, Kafka, Redis',
        'Full-Stack: React.js, Next.js, Node.js, Express, FastAPI, PostgreSQL, MongoDB'
      );
    } else if (lower === 'journey') {
      portfolioData.experienceTimeline.forEach((step) => {
        output.push(`[${step.period}] ${step.title}`);
      });
    } else if (lower.startsWith('goto ')) {
      const target = lower.replace('goto ', '').trim();
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        output.push(`Navigating to #${target}...`);
        onClose();
      } else {
        output.push(`Section "${target}" not found.`);
      }
    } else if (lower === 'clear') {
      setHistory([]);
      return;
    } else if (lower === 'exit' || lower === 'quit') {
      onClose();
      return;
    } else {
      output.push(`Command not found: "${cmd}". Type "help" for options.`);
    }

    setHistory((prev) => [...prev, ...output]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-premium-dark rounded-2xl border border-accent/35 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--edge-1)] bg-bg-sub/80">
              <div className="flex items-center gap-2 font-mono text-xs text-accent">
                <Terminal className="w-4 h-4" />
                <span>rahul_verma@cli:~</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CLI"
                className="p-1 rounded-lg text-text-muted hover:text-accent cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 h-72 overflow-y-auto font-mono text-xs space-y-1.5 bg-[var(--well)] text-text-muted">
              {history.map((line, i) => (
                <div
                  key={i}
                  className={line.startsWith('$') ? 'text-accent font-semibold' : 'text-text-muted'}
                >
                  {line}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 border-t border-[var(--edge-1)] bg-bg-sub/70"
            >
              <span className="font-mono text-xs text-secondary font-bold">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type "help", "whoami", "skills", or "goto projects"...'
                className="flex-1 bg-transparent font-mono text-xs text-text-base placeholder:text-text-muted/60 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
