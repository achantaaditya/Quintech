'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, MessageSquare } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';

export function CTASection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black transition-colors duration-200">
      <div className="max-w-6xl mx-auto rounded-3xl bg-black dark:bg-[#161617] text-white p-10 sm:p-16 lg:p-20 text-center relative overflow-hidden shadow-2xl border border-white/10">
        {/* Subtle radial glow */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-[500px] h-[300px] bg-[#0071E3]/20 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <ScrollReveal>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-cyan-300 border border-white/15">
              <Sparkles className="h-3 w-3" />
              Start Your Project With Quintech
            </span>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight mt-4">
              Ready to Build What&apos;s Next?
            </h2>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
              Collaborate directly with our senior software engineers and solution architects to turn your technical vision into scalable, intelligent software.
            </p>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/start-project"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] transition-all shadow-md hover:scale-[1.01]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-medium text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-all"
              >
                <MessageSquare className="h-4 w-4 text-slate-400" />
                <span>Contact Our Team</span>
              </Link>
            </div>

            <p className="text-xs text-slate-400 pt-6">
              Official Email:{' '}
              <a href="mailto:quintech.info@gmail.com" className="text-cyan-400 hover:underline">
                quintech.info@gmail.com
              </a>{' '}
              &bull; Official Phone:{' '}
              <a href="tel:+919000631550" className="text-cyan-400 hover:underline">
                +91 90006 31550
              </a>
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
