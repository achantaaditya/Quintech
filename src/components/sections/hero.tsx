'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-white dark:bg-black pt-20 pb-16">
      {/* Subtle Apple-style radial spotlight glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[600px] sm:w-[900px] h-[500px] bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-3xl opacity-70" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-white/10 mb-8"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#0071E3]" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 tracking-wide">
            Intelligent Software &amp; AI Systems Architecture
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] max-w-5xl mx-auto mb-6"
        >
          Engineering Tomorrow.{' '}
          <span className="text-[#0071E3] dark:text-blue-400">
            Building Intelligence.
          </span>
        </motion.h1>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-normal leading-relaxed max-w-3xl mx-auto mb-10"
        >
          Quintech Technologies transforms ideas into intelligent digital solutions through software engineering, artificial intelligence, and innovative technology.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 max-w-md mx-auto"
        >
          <Link
            href="/start-project"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] transition-all shadow-sm hover:shadow-md hover:scale-[1.01]"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-medium text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-300 dark:border-white/10 transition-all"
          >
            Explore Our Services
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </Link>
        </motion.div>

        {/* Trust & Quality Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 sm:mt-20 pt-10 border-t border-slate-200/60 dark:border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-left max-w-4xl mx-auto"
        >
          <div>
            <p className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              AI-First
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Neural architectures &amp; LLM foundations
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Enterprise
            </p>
            <p className="text-xs text-slate-500 mt-1">
              PostgreSQL RLS &amp; Cloud security
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Full-Stack
            </p>
            <p className="text-xs text-slate-500 mt-1">
              High-concurrency modern software
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Production
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Mission-critical reliability &amp; speed
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
