/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, 
  Download, 
  Terminal, 
  Copy, 
  Check, 
  ChevronRight, 
  Cpu, 
  Layers, 
  ShieldCheck,
  Github,
  Monitor
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Distro = 'deb' | 'rpm';

interface CodeStep {
  title: string;
  command: string;
}

const DEB_STEPS: CodeStep[] = [
  {
    title: "1. Add the repository to sources.list.d",
    command: `sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://us-central1-apt.pkg.dev/doc/repo-signing-key.gpg | \\
  sudo gpg --dearmor --yes -o /etc/apt/keyrings/antigravity-repo-key.gpg
echo "deb [signed-by=/etc/apt/keyrings/antigravity-repo-key.gpg] https://us-central1-apt.pkg.dev/projects/antigravity-auto-updater-dev/ antigravity-debian main" | \\
  sudo tee /etc/apt/sources.list.d/antigravity.list > /dev/null`
  },
  {
    title: "2. Update the package cache",
    command: "sudo apt update"
  },
  {
    title: "3. Install the package",
    command: "sudo apt install antigravity"
  }
];

const RPM_STEPS: CodeStep[] = [
  {
    title: "1. Add the repository to /etc/yum.repos.d",
    command: `sudo tee /etc/yum.repos.d/antigravity.repo << EOL
[antigravity-rpm]
name=Antigravity RPM Repository
baseurl=https://us-central1-yum.pkg.dev/projects/antigravity-auto-updater-dev/antigravity-rpm
enabled=1
gpgcheck=0
EOL`
  },
  {
    title: "2. Update the package cache",
    command: "sudo dnf makecache"
  },
  {
    title: "3. Install the package",
    command: "sudo dnf install antigravity"
  }
];

const CodeBlock = ({ command }: { command: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block group">
      <button 
        onClick={handleCopy}
        className="copy-button"
        title="Copy to clipboard"
      >
        {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
      </button>
      <pre className="text-zinc-300 whitespace-pre-wrap break-all">
        <code>{command}</code>
      </pre>
    </div>
  );
};

export default function App() {
  const [activeDistro, setActiveDistro] = useState<Distro>('deb');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-bottom border-zinc-800 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <Cpu className="text-black" size={20} />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">Antigravity</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium hover:text-white transition-colors">Documentation</a>
              <a href="#" className="text-sm font-medium hover:text-white transition-colors">Changelog</a>
              <a href="#" className="text-sm font-medium hover:text-white transition-colors">Community</a>
              <button className="p-2 text-zinc-400 hover:text-white">
                <Github size={20} />
              </button>
            </div>

            <div className="md:hidden">
              <button className="p-2 text-zinc-400">
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Hero Section */}
        <div className="mb-16 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Download for <span className="text-emerald-400">Linux</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mb-8">
              Experience zero-latency automation with Antigravity. 
              Optimized for performance, built for the modern Linux desktop.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar / Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <ShieldCheck size={18} className="text-emerald-400" />
                Verified Repository
              </h3>
              <p className="text-sm leading-relaxed">
                Our packages are signed and hosted on Google Cloud Artifact Registry for maximum security and reliability.
              </p>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Layers size={18} className="text-emerald-400" />
                System Requirements
              </h3>
              <ul className="text-sm space-y-3">
                <li className="flex items-center gap-2">
                  <ChevronRight size={14} className="text-zinc-600" />
                  64-bit Linux Distribution
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight size={14} className="text-zinc-600" />
                  Minimum 2GB RAM
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight size={14} className="text-zinc-600" />
                  Glibc 2.27 or newer
                </li>
              </ul>
            </div>

            <div className="p-6 border border-emerald-500/20 bg-emerald-500/5 rounded-xl">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-emerald-500/20 rounded-lg">
                  <Monitor className="text-emerald-400" size={20} />
                </div>
                <div>
                  <h4 className="text-emerald-400 font-medium mb-1 text-sm">Auto-Updater Included</h4>
                  <p className="text-xs text-zinc-500">Antigravity stays up to date automatically via your system package manager.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content / Installation */}
          <div className="lg:col-span-8">
            <div className="glass-card overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-zinc-800">
                <button
                  onClick={() => setActiveDistro('deb')}
                  className={`flex-1 py-4 text-sm font-medium transition-all relative ${
                    activeDistro === 'deb' ? 'text-white bg-zinc-800/30' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  DEB-based
                  <span className="block text-[10px] opacity-60 font-normal">Debian, Ubuntu, Mint</span>
                  {activeDistro === 'deb' && (
                    <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />
                  )}
                </button>
                <button
                  onClick={() => setActiveDistro('rpm')}
                  className={`flex-1 py-4 text-sm font-medium transition-all relative ${
                    activeDistro === 'rpm' ? 'text-white bg-zinc-800/30' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  RPM-based
                  <span className="block text-[10px] opacity-60 font-normal">Fedora, RHEL, SUSE</span>
                  {activeDistro === 'rpm' && (
                    <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />
                  )}
                </button>
              </div>

              {/* Steps Content */}
              <div className="p-6 md:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDistro}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-8"
                  >
                    {(activeDistro === 'deb' ? DEB_STEPS : RPM_STEPS).map((step, idx) => (
                      <div key={idx} className="space-y-4">
                        <h4 className="text-white font-medium flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-xs text-zinc-400">
                            {idx + 1}
                          </span>
                          {step.title}
                        </h4>
                        <CodeBlock command={step.command} />
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer Info */}
              <div className="px-8 py-4 bg-zinc-950/50 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Terminal size={14} />
                  <span>Requires sudo privileges</span>
                </div>
                <div className="flex items-center gap-4">
                  <a href="#" className="text-xs text-emerald-400 hover:underline">Troubleshooting Guide</a>
                  <a href="#" className="text-xs text-zinc-500 hover:text-zinc-300">View Source</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2 opacity-50 grayscale">
              <Cpu size={16} />
              <span className="font-bold tracking-tight">Antigravity</span>
            </div>
            <div className="flex gap-8 text-xs text-zinc-600">
              <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400">Terms of Service</a>
              <a href="#" className="hover:text-zinc-400">Security</a>
            </div>
            <div className="text-xs text-zinc-600">
              © 2026 Antigravity Systems. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
