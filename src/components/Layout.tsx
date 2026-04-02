import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const GlassCard = ({ children, className, hover = true }: GlassCardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, transition: { duration: 0.3 } } : {}}
      className={cn(
        "glass rounded-2xl overflow-hidden shadow-2xl",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const FloatingNav = ({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) => {
  const tabs = [
    { id: 'home', icon: 'Home', label: 'Home' },
    { id: 'library', icon: 'BookOpen', label: 'Library' },
    { id: 'account', icon: 'User', label: 'Account' },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.nav 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass flex items-center gap-2 p-2 rounded-full px-6 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "relative flex flex-col items-center gap-1 px-4 py-2 rounded-full transition-all duration-300",
              activeTab === tab.id ? "text-white" : "text-primary/50 hover:text-primary"
            )}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-white/10 rounded-full -z-10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="text-[10px] uppercase tracking-widest font-medium">{tab.label}</span>
          </button>
        ))}
      </motion.nav>
    </div>
  );
};
