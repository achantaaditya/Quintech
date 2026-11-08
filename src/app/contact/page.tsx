'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { GradientBackground } from '@/components/ui/gradient-background';
import { company } from '@/config/company';
import { servicesData } from '@/config/services-data';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [enquiryNumber, setEnquiryNumber] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        if (result.errors) {
          setErrors(result.errors);
        }
        return;
      }

      setEnquiryNumber(result.enquiryNumber || '');
      setIsSubmitted(true);
    } catch {
      setErrors({ form: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <GradientBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-4">Contact Us</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent">
                Let&apos;s Start a
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Conversation.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              Have a project idea, a business enquiry, or just want to learn more about QUINTECH TECHNOLOGIES? We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>

                <div className="space-y-4">
                  {company.contact.email && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                        <Mail className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Email</p>
                        <a href={`mailto:${company.contact.email}`} className="text-white hover:text-blue-400 transition-colors">
                          {company.contact.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {company.contact.phone && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                        <Phone className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Phone</p>
                        <a href={`tel:${company.contact.phone}`} className="text-white hover:text-blue-400 transition-colors">
                          {company.contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {company.contact.address && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Address</p>
                        <p className="text-white">{company.contact.address}</p>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={0.1}>
                <Card variant="gradient" className="p-8">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                      <p className="text-slate-400 mb-4">
                        Your enquiry has been submitted successfully.
                      </p>
                      {enquiryNumber && (
                        <div className="inline-block px-4 py-2 rounded-xl bg-slate-800/50 border border-slate-700">
                          <p className="text-xs text-slate-500 mb-1">Reference Number</p>
                          <p className="text-lg font-bold text-blue-400">{enquiryNumber}</p>
                        </div>
                      )}
                      <p className="text-sm text-slate-500 mt-4">
                        We&apos;ll get back to you within 1-2 business days.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <h3 className="text-xl font-bold text-white mb-2">Send Us a Message</h3>

                      {errors.form && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                          {errors.form}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input name="full_name" label="Full Name *" placeholder="John Doe" error={errors.full_name} required />
                        <Input name="email" label="Email *" type="email" placeholder="john@example.com" error={errors.email} required />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input name="phone" label="Phone" placeholder="+1 (555) 000-0000" error={errors.phone} />
                        <Input name="company" label="Company" placeholder="Your Company" error={errors.company} />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select
                          name="service_interested"
                          label="Service Interested In"
                          placeholder="Select a service"
                          options={servicesData.map(s => ({ value: s.title, label: s.title }))}
                        />
                        <Input name="budget" label="Budget (Optional)" placeholder="e.g., \$5,000 - \$10,000" />
                      </div>

                      <Input name="subject" label="Subject *" placeholder="How can we help you?" error={errors.subject} required />
                      <Textarea name="message" label="Message *" placeholder="Tell us about your project or enquiry..." error={errors.message} required />

                      <Button type="submit" size="lg" isLoading={isSubmitting} rightIcon={<Send className="h-4 w-4" />}>
                        Send Enquiry
                      </Button>
                    </form>
                  )}
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
