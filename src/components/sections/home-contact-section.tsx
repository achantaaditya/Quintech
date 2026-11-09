'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { company } from '@/config/company';

export function HomeContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [enquiryNumber, setEnquiryNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    service_interested: 'AI & Machine Learning Solutions',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        setErrorMessage(result.error || 'Something went wrong. Please reach out via email or phone directly.');
        return;
      }

      setEnquiryNumber(result.enquiryNumber || '');
      setIsSubmitted(true);
    } catch {
      setErrorMessage('Network connection error. Please contact us directly at quintech.info@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F5F5F7] dark:bg-[#0d0d0e] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <ScrollReveal>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0071E3]/10 text-[#0071E3] dark:bg-[#0071E3]/20 dark:text-cyan-400 mb-4 tracking-wide uppercase">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Let&apos;s Discuss Your Vision.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Whether you have an upcoming project, need technical consultation, or want to explore an enterprise partnership, our engineering team is here to help.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal delay={0.1}>
              <div className="bg-white dark:bg-[#161617] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-white/10 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  Direct Communications
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                  Fast response times from our core engineering desk.
                </p>

                <div className="space-y-4">
                  {/* Official Email */}
                  <a
                    href="mailto:quintech.info@gmail.com"
                    className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] hover:bg-slate-100 dark:hover:bg-white/[0.06] border border-slate-200/60 dark:border-white/5 transition-all group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#0071E3]/10 dark:bg-[#0071E3]/20 flex items-center justify-center flex-shrink-0 text-[#0071E3] group-hover:scale-105 transition-transform">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Official Email</p>
                      <p className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#0071E3] transition-colors truncate">
                        quintech.info@gmail.com
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Click to email us anytime</p>
                    </div>
                  </a>

                  {/* Official Phone */}
                  <a
                    href="tel:+919000631550"
                    className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] hover:bg-slate-100 dark:hover:bg-white/[0.06] border border-slate-200/60 dark:border-white/5 transition-all group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Official Contact</p>
                      <p className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        +91 90006 31550
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Mon – Sat, 9:00 AM – 6:00 PM IST</p>
                    </div>
                  </a>

                  {/* Office Location */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5">
                    <div className="w-11 h-11 rounded-xl bg-purple-500/10 dark:bg-purple-500/20 flex items-center justify-center flex-shrink-0 text-purple-600 dark:text-purple-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Headquarters</p>
                      <p className="text-base font-semibold text-slate-900 dark:text-white">
                        {company.contact.address || 'Hyderabad, Telangana, India'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Engineering & Operations Hub</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200/60 dark:border-white/10 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-400" /> Average response: &lt; 24h
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Confidential &amp; NDA
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Project Portal Callout Card */}
            <ScrollReveal delay={0.2}>
              <div className="bg-gradient-to-br from-slate-900 to-black text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                  <span className="text-xs uppercase font-semibold tracking-wider text-cyan-400">
                    Structured Project Registration
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1 mb-2">
                    Have Detailed Project Requirements?
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                    Submit your complete technical specifications, scope, timelines, and budget directly through our authenticated Project Request Portal.
                  </p>
                  <Link
                    href="/start-project"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] px-5 py-2.5 rounded-full transition-all"
                  >
                    <span>Open Project Portal</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Interactive Quick Inquiry Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.15}>
              <div className="bg-white dark:bg-[#161617] rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-white/10 shadow-sm">
                {isSubmitted ? (
                  <div className="py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      Message Sent Successfully
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto mb-6">
                      Thank you for contacting QUINTECH TECHNOLOGIES. Our team has received your message and will review it shortly.
                    </p>

                    {enquiryNumber && (
                      <div className="inline-block px-5 py-3 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-6">
                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Reference Number</p>
                        <p className="text-lg font-bold text-[#0071E3] dark:text-cyan-400 font-mono">{enquiryNumber}</p>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({
                            full_name: '',
                            email: '',
                            phone: '',
                            service_interested: 'AI & Machine Learning Solutions',
                            subject: '',
                            message: '',
                          });
                        }}
                        className="text-sm font-medium text-[#0071E3] hover:underline"
                      >
                        Send another message &rarr;
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        Send Us a Message
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Fill in the details below and we will get back to you promptly.
                      </p>
                    </div>

                    {errorMessage && (
                      <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-xs sm:text-sm text-red-600 dark:text-red-400">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.full_name}
                          onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                          placeholder="e.g., Satish Kumar"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50/50 dark:bg-black/30 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071E3] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Work Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50/50 dark:bg-black/30 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071E3] transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Contact Phone
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50/50 dark:bg-black/30 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071E3] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Service of Interest
                        </label>
                        <select
                          value={formData.service_interested}
                          onChange={(e) => setFormData({ ...formData, service_interested: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50/50 dark:bg-black/30 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071E3] transition-all"
                        >
                          <option value="AI & Machine Learning Solutions">AI & Machine Learning</option>
                          <option value="Custom Full-Stack Development">Custom Full-Stack Development</option>
                          <option value="Cloud Architecture & DevOps">Cloud Architecture & DevOps</option>
                          <option value="Mobile App Engineering">Mobile App Engineering</option>
                          <option value="Enterprise Digital Transformation">Enterprise Digital Transformation</option>
                          <option value="Technical Consulting & Auditing">Technical Consulting & Auditing</option>
                          <option value="Other Technology Enquiry">Other Technology Enquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Brief overview of your inquiry"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50/50 dark:bg-black/30 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071E3] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your project goals, timelines, or questions..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50/50 dark:bg-black/30 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071E3] transition-all resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-sm font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] disabled:opacity-50 transition-all shadow-sm"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>

                      <p className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-right">
                        Direct reply via <a href="mailto:quintech.info@gmail.com" className="text-[#0071E3] hover:underline font-medium">quintech.info@gmail.com</a>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
