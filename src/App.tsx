/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Menu, ArrowRight, Download, BookOpen, Bookmark, Share2, ZoomIn, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ISSUES, MagazineIssue } from '@/constants';
import { GlassCard, FloatingNav } from '@/components/Layout';

const Navbar = ({ title }: { title?: string }) => (
  <nav className="fixed top-0 w-full z-50 bg-background/60 backdrop-blur-xl flex justify-between items-center px-8 h-20 border-b border-white/5">
    <div className="flex items-center gap-6">
      <Menu className="w-5 h-5 text-primary/70 cursor-pointer hover:text-primary transition-colors" />
      <span className="hidden md:block font-sans uppercase tracking-[0.2em] text-[10px] font-medium text-primary/40">Edition No. 42 — Winter</span>
    </div>
    <h1 className="text-xl font-bold tracking-tighter text-white uppercase">{title || "ARCHIMAGZ"}</h1>
    <div className="flex items-center gap-6">
      <span className="hidden md:block font-sans uppercase tracking-[0.2em] text-[10px] font-medium text-primary/40">Curated Architecture</span>
      <Search className="w-5 h-5 text-primary/70 cursor-pointer hover:text-primary transition-colors" />
    </div>
  </nav>
);

const HomeScreen = ({ onReadIssue }: { onReadIssue: (issue: MagazineIssue) => void }) => {
  const featured = ISSUES[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-32 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <section className="mb-24 flex flex-col md:flex-row gap-12 items-end">
        <div className="w-full md:w-2/3 aspect-[4/5] relative group cursor-pointer" onClick={() => onReadIssue(featured)}>
          <GlassCard className="w-full h-full" hover={false}>
            <img 
              src={featured.coverImage} 
              alt={featured.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 editorial-gradient" />
            <div className="absolute bottom-12 left-12 right-12">
              <motion.span 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-sans tracking-[0.2em] uppercase text-[10px] font-bold text-secondary mb-4 block"
              >
                Current Issue
              </motion.span>
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8 leading-none"
              >
                {featured.title}
              </motion.h2>
              <motion.button 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="px-8 py-4 bg-white text-background font-bold tracking-widest text-xs uppercase hover:bg-primary transition-colors"
              >
                Read Issue
              </motion.button>
            </div>
          </GlassCard>
        </div>
        <div className="w-full md:w-1/3 pb-12">
          <p className="text-primary/70 leading-relaxed text-xl italic border-l-2 border-secondary pl-6 font-serif">
            "Architecture is the learned game, correct and magnificent, of forms assembled in the light."
          </p>
          <p className="mt-4 text-[10px] font-sans tracking-[0.3em] uppercase text-primary/40 pl-6">— Le Corbusier</p>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-baseline mb-12">
          <h3 className="text-[10px] font-sans tracking-[0.4em] uppercase text-primary/40">Latest Issues</h3>
          <div className="h-px flex-grow mx-8 bg-white/10" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {ISSUES.slice(1).map((issue) => (
            <div key={issue.id} className="group cursor-pointer" onClick={() => onReadIssue(issue)}>
              <div className="aspect-[3/4] mb-6 overflow-hidden rounded-xl">
                <img 
                  src={issue.coverImage} 
                  alt={issue.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h5 className="text-xs font-bold tracking-widest uppercase mb-1">{issue.title}</h5>
              <p className="text-[9px] text-primary/40 tracking-widest uppercase font-medium">{issue.edition}</p>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

const ReaderScreen = ({ issue, onBack }: { issue: MagazineIssue, onBack: () => void, key?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="fixed inset-0 z-[60] bg-background overflow-y-auto hide-scrollbar"
    >
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 h-20 bg-background/60 backdrop-blur-xl">
        <button onClick={onBack} className="flex items-center gap-2 text-primary/70 hover:text-primary transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-[10px] uppercase tracking-widest font-bold">Back</span>
        </button>
        <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary/40">
          {issue.edition}
        </div>
        <Share2 className="w-5 h-5 text-primary/70 cursor-pointer" />
      </nav>

      <div className="pt-32 pb-48 max-w-4xl mx-auto px-6">
        <div className="mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-secondary font-bold mb-4 block">Feature Essay</span>
          <h1 className="text-6xl md:text-8xl font-serif italic font-light text-white leading-tight tracking-tight mb-12">
            The Silent<br/>Structure
          </h1>
          <div className="aspect-video rounded-2xl overflow-hidden mb-12">
            <img src={issue.coverImage} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <div className="border-l border-secondary/30 pl-8 space-y-6">
                <p className="text-[10px] uppercase tracking-widest text-secondary font-bold">Concept</p>
                <p className="text-xl font-serif italic text-primary/60 leading-relaxed">
                  "Architecture is the learned game, correct and magnificent, of forms assembled in the light."
                </p>
              </div>
            </div>
            <div className="md:col-span-8 space-y-8">
              <p className="text-xl leading-relaxed text-primary/90 first-letter:text-7xl first-letter:font-serif first-letter:mr-4 first-letter:float-left first-letter:text-secondary">
                The intersection of raw materiality and digital precision defines the modern architectural landscape. In this exclusive feature, we explore the silent corridors of the Setouchi Retreat, where concrete is not merely a structural necessity but a canvas for light and shadow.
              </p>
              <p className="text-xl leading-relaxed text-primary/90">
                The design philosophy centers on the removal of the superfluous, a stripping away that reveals the essential soul of the structure. As we navigate through the seamless transitions from exterior to interior, the boundaries between nature and artifice begin to blur.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <div className="glass flex items-center gap-8 p-2 rounded-full px-8 py-3 shadow-2xl">
          <ZoomIn className="w-5 h-5 text-primary/70 cursor-pointer hover:text-primary" />
          <BookOpen className="w-5 h-5 text-primary/70 cursor-pointer hover:text-primary" />
          <div className="px-4 border-l border-r border-white/10 flex flex-col items-center">
            <span className="text-[10px] font-bold text-white tracking-widest">84 — 85</span>
            <span className="text-[8px] text-secondary uppercase tracking-widest font-bold">Reading</span>
          </div>
          <Bookmark className="w-5 h-5 text-secondary cursor-pointer" />
          <Share2 className="w-5 h-5 text-primary/70 cursor-pointer hover:text-primary" />
        </div>
      </div>
    </motion.div>
  );
};

const AccountScreen = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="pt-32 pb-40 px-6 md:px-12 max-w-7xl mx-auto"
  >
    <div className="max-w-3xl">
      <span className="text-[10px] uppercase tracking-[0.4em] text-secondary font-bold mb-4 block">Membership</span>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight text-white">
        Elevate Your <br/>Architectural Vision.
      </h1>
      <p className="text-xl text-primary/60 font-light leading-relaxed mb-16">
        Join a global community of aesthetic purists. Gain access to exclusive monographs, high-fidelity technical blueprints, and the full ArchiMagz archive.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
      <GlassCard className="p-12 flex flex-col">
        <div className="flex justify-between items-start mb-12">
          <div>
            <h3 className="text-2xl font-bold tracking-tight mb-2 text-white">ArchiMagz Pro</h3>
            <p className="text-primary/40 text-sm font-light">Flexible creative access</p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold text-white">$12</span>
            <span className="text-primary/40 text-[10px] block uppercase tracking-widest mt-1">/ Month</span>
          </div>
        </div>
        <div className="space-y-6 mb-16 flex-grow">
          {['Offline Access', 'Exclusive Content', 'High-Res PDFs'].map((feature) => (
            <div key={feature} className="flex items-center gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="text-xs tracking-[0.2em] font-medium uppercase text-primary/70">{feature}</span>
            </div>
          ))}
        </div>
        <button className="w-full py-5 bg-white/10 text-white font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-white/20 transition-all">
          Subscribe Now
        </button>
      </GlassCard>

      <GlassCard className="p-12 flex flex-col border-secondary/30">
        <div className="absolute -top-4 right-8 bg-secondary px-4 py-1 rounded-full">
          <span className="text-[8px] font-bold text-background uppercase tracking-widest">Recommended</span>
        </div>
        <div className="flex justify-between items-start mb-12">
          <div>
            <h3 className="text-2xl font-bold tracking-tight mb-2 text-white">Lifetime</h3>
            <p className="text-primary/40 text-sm font-light">Permanent creative legacy</p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold text-white">$199</span>
            <span className="text-primary/40 text-[10px] block uppercase tracking-widest mt-1">Once</span>
          </div>
        </div>
        <div className="space-y-6 mb-16 flex-grow">
          {['Offline Access', 'Exclusive Content', 'High-Res PDFs', 'Infinite Archives'].map((feature) => (
            <div key={feature} className="flex items-center gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="text-xs tracking-[0.2em] font-medium uppercase text-primary/70">{feature}</span>
            </div>
          ))}
        </div>
        <button className="w-full py-5 bg-secondary text-background font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-secondary/80 transition-all">
          Unlock Forever
        </button>
      </GlassCard>
    </div>
  </motion.div>
);

const LibraryScreen = ({ onReadIssue }: { onReadIssue: (issue: MagazineIssue) => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-32 pb-40 px-6 md:px-12 max-w-7xl mx-auto"
  >
    <div className="flex justify-between items-baseline mb-12">
      <h3 className="text-[10px] font-sans tracking-[0.4em] uppercase text-primary/40">Your Library</h3>
      <div className="h-px flex-grow mx-8 bg-white/10" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      {ISSUES.map((issue) => (
        <div key={issue.id} className="group cursor-pointer" onClick={() => onReadIssue(issue)}>
          <div className="aspect-[16/9] mb-8 overflow-hidden rounded-2xl relative">
            <img 
              src={issue.coverImage} 
              alt={issue.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {issue.isDownloaded && (
              <div className="absolute top-6 right-6 glass px-3 py-1 rounded-full">
                <span className="text-[8px] tracking-widest uppercase font-bold text-white">Downloaded</span>
              </div>
            )}
          </div>
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-2xl font-bold tracking-tight mb-2 text-white">{issue.title}</h4>
              <p className="text-sm text-primary/40 font-sans tracking-wide">{issue.edition}</p>
            </div>
            <button className="text-[10px] font-sans tracking-[0.2em] uppercase text-secondary hover:text-white transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [readingIssue, setReadingIssue] = useState<MagazineIssue | null>(null);

  return (
    <div className="min-h-screen bg-background selection:bg-secondary/30">
      <Navbar title={readingIssue ? readingIssue.title : undefined} />
      
      <AnimatePresence mode="wait">
        {readingIssue ? (
          <ReaderScreen 
            key="reader"
            issue={readingIssue} 
            onBack={() => setReadingIssue(null)} 
          />
        ) : (
          <div key="main-content">
            {activeTab === 'home' && <HomeScreen onReadIssue={setReadingIssue} />}
            {activeTab === 'library' && <LibraryScreen onReadIssue={setReadingIssue} />}
            {activeTab === 'account' && <AccountScreen />}
            <FloatingNav activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        )}
      </AnimatePresence>

      {/* Ambient Depth Decoration */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-background/40" />
    </div>
  );
}
