'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  FileText,
  Upload,
  Building,
  User,
  Mail,
  Phone,
  Globe,
  MapPin,
  Cpu,
  Layers,
  Clock,
  IndianRupee,
  ShieldCheck,
  Loader2,
  Trash2,
  Check,
  ChevronRight,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { GradientBackground } from '@/components/ui/gradient-background';

const CATEGORIES = [
  'Website Development',
  'Web Application',
  'Mobile Application',
  'Artificial Intelligence / Machine Learning',
  'Generative AI / LLM Application',
  'Automation Solutions',
  'Cloud & SaaS Solutions',
  'Enterprise Software',
  'UI/UX Design',
  'Other',
];

const POPULAR_TECH = [
  'Next.js / React',
  'TypeScript',
  'Python',
  'FastAPI / Django',
  'Node.js / NestJS',
  'PostgreSQL / Supabase',
  'OpenAI / Anthropic LLMs',
  'Tailwind CSS',
  'Flutter / React Native',
  'AWS / Cloudflare',
  'Docker / Kubernetes',
  'TensorFlow / PyTorch',
];

const BUDGET_RANGES = [
  'Below ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  'Above ₹1,00,000',
  'Not Yet Decided',
];

const TIMELINES = [
  'Less than 2 Weeks',
  '2–4 Weeks',
  '1–2 Months',
  '3–6 Months',
  'More than 6 Months',
  'Flexible',
];

const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'] as const;

interface UploadedFile {
  fileName: string;
  filePath: string;
  fileSize: number;
  fileType: string;
}

export default function StartProjectPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedInquiryId, setSubmittedInquiryId] = useState<string | null>(null);

  // Form State - Section A: Client Information
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [designation, setDesignation] = useState('');
  const [country, setCountry] = useState('India');
  const [city, setCity] = useState('');

  // Section B: Project Information
  const [projectName, setProjectName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [objectives, setObjectives] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [expectedOutcome, setExpectedOutcome] = useState('');

  // Section C: Technical Requirements
  const [preferredTechnologies, setPreferredTechnologies] = useState<string[]>([]);
  const [customTechInput, setCustomTechInput] = useState('');
  const [technicalRequirements, setTechnicalRequirements] = useState('');
  const [integrations, setIntegrations] = useState('');
  const [referenceWebsites, setReferenceWebsites] = useState('');
  const [additionalTechnicalNotes, setAdditionalTechnicalNotes] = useState('');

  // Section D: Budget & Timeline
  const [budget, setBudget] = useState(BUDGET_RANGES[2]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [priority, setPriority] = useState<(typeof PRIORITIES)[number]>('Medium');

  // Section E: Additional Information & Files
  const [additionalComments, setAdditionalComments] = useState('');
  const [attachments, setAttachments] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  // Section F: Confirmation
  const [confirmAccurate, setConfirmAccurate] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [authorizeContact, setAuthorizeContact] = useState(false);

  // Prefill from authenticated Supabase profile
  useEffect(() => {
    async function loadUserData() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            const u = data.user;
            if (u.full_name) setFullName(u.full_name);
            if (u.email) setEmail(u.email);
            if (u.phone) setPhone(u.phone);
          } else {
            // Not authenticated, redirect to login
            router.push('/login?next=/start-project&notice=start_project');
          }
        } else {
          router.push('/login?next=/start-project&notice=start_project');
        }
      } catch {
        router.push('/login?next=/start-project&notice=start_project');
      } finally {
        setIsLoadingProfile(false);
      }
    }

    loadUserData();
  }, [router]);

  const toggleTech = (tech: string) => {
    setPreferredTechnologies((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const addCustomTech = () => {
    const trimmed = customTechInput.trim();
    if (trimmed && !preferredTechnologies.includes(trimmed)) {
      setPreferredTechnologies((prev) => [...prev, trimmed]);
      setCustomTechInput('');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      setUploadError('File size exceeds the 15MB limit.');
      return;
    }

    setIsUploading(true);
    setUploadError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/project-requests/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || 'Failed to upload file.');
        return;
      }

      setAttachments((prev) => [
        ...prev,
        {
          fileName: data.fileName,
          filePath: data.filePath,
          fileSize: data.fileSize,
          fileType: data.fileType,
        },
      ]);
    } catch {
      setUploadError('Network error while uploading file.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!fullName.trim() || !email.trim() || !phone.trim() || !country.trim() || !city.trim()) {
      setError('Please fill in all required client information in Section A.');
      setCurrentStep(1);
      return;
    }

    if (!projectName.trim() || !description.trim()) {
      setError('Please provide a Project Name and detailed Description in Section B.');
      setCurrentStep(2);
      return;
    }

    if (description.trim().length < 20) {
      setError('Project description must be at least 20 characters long.');
      setCurrentStep(2);
      return;
    }

    if (!confirmAccurate || !agreeTerms || !authorizeContact) {
      setError('Please check all three confirmation checkboxes before submitting.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        fullName,
        email,
        phone,
        companyName,
        designation,
        country,
        city,
        projectName,
        category,
        description,
        problemStatement,
        objectives,
        targetAudience,
        expectedOutcome,
        preferredTechnologies,
        technicalRequirements,
        integrations,
        referenceWebsites,
        additionalTechnicalNotes,
        budget,
        timeline,
        priority,
        additionalComments,
        attachments,
        confirmAccurate,
        agreeTerms,
        authorizeContact,
      };

      const res = await fetch('/api/project-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to submit project request. Please check your inputs.');
        return;
      }

      setSubmittedInquiryId(data.inquiryNumber);
    } catch {
      setError('A network error occurred. Please verify your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#0071E3]" />
          <p className="text-xs text-slate-500 font-medium">Preparing Project Portal...</p>
        </div>
      </div>
    );
  }

  // Confirmation Success View
  if (submittedInquiryId) {
    return (
      <div className="relative min-h-screen bg-[#F5F5F7] dark:bg-black text-[#1D1D1F] dark:text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-xl text-center">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
              Your project request has been successfully submitted!
            </h1>

            <p className="text-base text-slate-600 dark:text-slate-400 mb-8 max-w-lg mx-auto leading-relaxed">
              Thank you for considering Quintech Technologies. Our team will review your requirements and contact you within 24–48 business hours.
            </p>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-slate-800 mb-8 inline-block w-full max-w-md">
              <p className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-1">
                Project Inquiry Reference ID
              </p>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-[#0071E3] dark:text-blue-400">
                {submittedInquiryId}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
                A confirmation email has been dispatched to <strong>{email}</strong>.
              </p>
            </div>

            <div className="space-y-3 max-w-sm mx-auto">
              <Button
                variant="primary"
                fullWidth
                size="lg"
                onClick={() => router.push('/dashboard?tab=requests')}
                className="bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full py-3"
              >
                Track in My Dashboard
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>

              <Button
                variant="outline"
                fullWidth
                size="lg"
                onClick={() => router.push('/')}
                className="rounded-full py-3 border-slate-300 dark:border-slate-700"
              >
                Return to Homepage
              </Button>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 space-y-1">
              <p>Need immediate adjustments to your submission?</p>
              <p>
                Email:{' '}
                <a href="mailto:quintech.info@gmail.com" className="text-[#0071E3] hover:underline font-semibold">
                  quintech.info@gmail.com
                </a>{' '}
                &bull; Phone:{' '}
                <a href="tel:+919000631550" className="text-[#0071E3] hover:underline font-semibold">
                  +91 90006 31550
                </a>
              </p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#F5F5F7] dark:bg-black text-[#1D1D1F] dark:text-white pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0071E3] dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Project Registration Portal</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Start Your Project
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Tell us about your product vision, engineering challenges, or technology requirements. Our solution architects will review your project and prepare an execution proposal.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="mb-10 p-2 sm:p-3 rounded-2xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-sm flex items-center justify-between overflow-x-auto text-xs font-medium">
          {[
            { step: 1, label: 'Client Info' },
            { step: 2, label: 'Project Scope' },
            { step: 3, label: 'Technical' },
            { step: 4, label: 'Budget & Time' },
            { step: 5, label: 'Review & Submit' },
          ].map((item) => (
            <button
              key={item.step}
              type="button"
              onClick={() => setCurrentStep(item.step)}
              className={`flex-1 py-2 px-3 rounded-xl transition-all whitespace-nowrap flex items-center justify-center gap-2 ${
                currentStep === item.step
                  ? 'bg-[#0071E3] text-white shadow-sm'
                  : currentStep > item.step
                  ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center ${
                  currentStep === item.step
                    ? 'bg-white text-[#0071E3]'
                    : currentStep > item.step
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {currentStep > item.step ? '✓' : item.step}
              </span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Global Error Banner */}
        {error && (
          <div className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-400 flex items-start gap-3 text-sm">
            <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
            <p className="font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* STEP 1: SECTION A - CLIENT INFORMATION */}
          {currentStep === 1 && (
            <Card className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-lg space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <User className="h-5 w-5 text-[#0071E3]" />
                  <span>Section A &mdash; Client Information</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Primary point of contact for project communications and technical updates.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <Input
                    label="Full Name *"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aditya Sharma"
                    required
                  />
                </div>

                <div>
                  <Input
                    label="Email Address *"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    required
                  />
                </div>

                <div>
                  <Input
                    label="Phone Number *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 90006 31550"
                    required
                  />
                </div>

                <div>
                  <Input
                    label="Company / Organization Name"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Quintech Innovations"
                  />
                </div>

                <div>
                  <Input
                    label="Your Designation / Role"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Founder, CTO, Product Manager"
                  />
                </div>

                <div>
                  <Input
                    label="Country *"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g. India"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <Input
                    label="City *"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Hyderabad, Bengaluru, Mumbai"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => setCurrentStep(2)}
                  className="bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full px-7"
                >
                  Continue to Project Scope
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </Card>
          )}

          {/* STEP 2: SECTION B - PROJECT INFORMATION */}
          {currentStep === 2 && (
            <Card className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-lg space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="h-5 w-5 text-[#0071E3]" />
                  <span>Section B &mdash; Project Information</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Define your product goals, target audience, and expected business outcomes.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <Input
                    label="Project Name *"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="e.g. BharatAI Health Diagnostic Portal"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Project Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-black/60 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Textarea
                    label="Project Description * (At least 20 characters)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the core concept, architecture requirements, user journeys, and key capabilities..."
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <Textarea
                    label="Problem You Want to Solve"
                    value={problemStatement}
                    onChange={(e) => setProblemStatement(e.target.value)}
                    placeholder="What specific pain point or bottleneck does this software address?"
                    rows={2}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Textarea
                      label="Main Project Objectives"
                      value={objectives}
                      onChange={(e) => setObjectives(e.target.value)}
                      placeholder="e.g. Launch MVP within 6 weeks, automate client invoicing"
                      rows={2}
                    />
                  </div>

                  <div>
                    <Textarea
                      label="Target Audience"
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      placeholder="e.g. Enterprise HR departments, B2B retail stores"
                      rows={2}
                    />
                  </div>
                </div>

                <div>
                  <Textarea
                    label="Expected Project Outcome"
                    value={expectedOutcome}
                    onChange={(e) => setExpectedOutcome(e.target.value)}
                    placeholder="What does success look like upon project completion?"
                    rows={2}
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep(1)}
                  className="rounded-full px-6"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>

                <Button
                  type="button"
                  variant="primary"
                  onClick={() => setCurrentStep(3)}
                  className="bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full px-7"
                >
                  Continue to Technical Specs
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </Card>
          )}

          {/* STEP 3: SECTION C - TECHNICAL REQUIREMENTS */}
          {currentStep === 3 && (
            <Card className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-lg space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-[#0071E3]" />
                  <span>Section C &mdash; Technical Requirements</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Specify technologies, third-party integrations, and performance expectations.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Preferred Technologies (Select all that apply)
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {POPULAR_TECH.map((tech) => {
                      const selected = preferredTechnologies.includes(tech);
                      return (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => toggleTech(tech)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                            selected
                              ? 'bg-[#0071E3] text-white shadow-sm'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3 inline mr-1" />}
                          {tech}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex gap-2">
                    <Input
                      value={customTechInput}
                      onChange={(e) => setCustomTechInput(e.target.value)}
                      placeholder="Add custom library or framework (e.g. GraphQL, LangChain, Kafka)..."
                      className="text-xs"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addCustomTech();
                        }
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addCustomTech}
                      className="rounded-xl px-4 text-xs"
                    >
                      Add
                    </Button>
                  </div>
                </div>

                <div>
                  <Textarea
                    label="Required Features & Scope"
                    value={technicalRequirements}
                    onChange={(e) => setTechnicalRequirements(e.target.value)}
                    placeholder="List specific functionality, authentication methods, admin workflows, reports, etc."
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Textarea
                      label="Third-Party Integrations"
                      value={integrations}
                      onChange={(e) => setIntegrations(e.target.value)}
                      placeholder="e.g. Stripe, Razorpay, Twilio, Salesforce, Google Maps API"
                      rows={2}
                    />
                  </div>

                  <div>
                    <Textarea
                      label="Reference Websites or Applications"
                      value={referenceWebsites}
                      onChange={(e) => setReferenceWebsites(e.target.value)}
                      placeholder="Links to products or competitors whose UX or features you admire"
                      rows={2}
                    />
                  </div>
                </div>

                <div>
                  <Textarea
                    label="Additional Technical Notes"
                    value={additionalTechnicalNotes}
                    onChange={(e) => setAdditionalTechnicalNotes(e.target.value)}
                    placeholder="Specific security, compliance, hosting or database preferences"
                    rows={2}
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep(2)}
                  className="rounded-full px-6"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>

                <Button
                  type="button"
                  variant="primary"
                  onClick={() => setCurrentStep(4)}
                  className="bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full px-7"
                >
                  Continue to Budget &amp; Timeline
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </Card>
          )}

          {/* STEP 4: SECTION D & E - BUDGET, TIMELINE & ATTACHMENTS */}
          {currentStep === 4 && (
            <Card className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-lg space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Clock className="h-5 w-5 text-[#0071E3]" />
                  <span>Section D &amp; E &mdash; Budget, Timeline &amp; Attachments</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Help us estimate delivery schedule, resource allocation, and project priority.
                </p>
              </div>

              <div className="space-y-6">
                {/* Budget */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Estimated Budget *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {BUDGET_RANGES.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`p-3 rounded-2xl border text-xs font-medium text-left transition-all ${
                          budget === b
                            ? 'border-[#0071E3] bg-blue-500/10 text-[#0071E3] dark:text-blue-300 font-bold shadow-sm'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-black/40 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Expected Timeline *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {TIMELINES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTimeline(t)}
                        className={`p-3 rounded-2xl border text-xs font-medium text-left transition-all ${
                          timeline === t
                            ? 'border-[#0071E3] bg-blue-500/10 text-[#0071E3] dark:text-blue-300 font-bold shadow-sm'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-black/40 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Project Priority *
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {PRIORITIES.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`p-3 rounded-2xl border text-xs font-medium text-center transition-all ${
                          priority === p
                            ? 'border-[#0071E3] bg-[#0071E3] text-white font-bold shadow-sm'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-black/40 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Attachments Section */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Upload Project Documents &amp; Wireframes (Optional)
                  </label>
                  <p className="text-[11px] text-slate-500 mb-3">
                    Accepted formats: PDF, DOCX, PPTX, PNG, JPG (Max 15MB each)
                  </p>

                  <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-6 text-center hover:border-[#0071E3] transition-colors bg-slate-50/50 dark:bg-black/20">
                    <input
                      type="file"
                      id="project-file-upload"
                      className="hidden"
                      onChange={handleFileUpload}
                      disabled={isUploading}
                      accept=".pdf,.doc,.docx,.ppt,.pptx,.png,.jpg,.jpeg,.webp"
                    />
                    <label
                      htmlFor="project-file-upload"
                      className="cursor-pointer flex flex-col items-center justify-center gap-2"
                    >
                      {isUploading ? (
                        <Loader2 className="h-8 w-8 animate-spin text-[#0071E3]" />
                      ) : (
                        <Upload className="h-8 w-8 text-slate-400" />
                      )}
                      <span className="text-xs font-medium text-[#0071E3] dark:text-blue-400 hover:underline">
                        {isUploading ? 'Uploading document...' : 'Click to upload files or documents'}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        Files are encrypted and stored in private cloud storage.
                      </span>
                    </label>
                  </div>

                  {uploadError && (
                    <p className="text-xs text-red-500 mt-2 font-medium">{uploadError}</p>
                  )}

                  {/* Uploaded File List */}
                  {attachments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {attachments.map((att, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <FileText className="h-4 w-4 text-[#0071E3] flex-shrink-0" />
                            <span className="font-medium truncate">{att.fileName}</span>
                            <span className="text-slate-400 text-[10px]">
                              ({Math.round(att.fileSize / 1024)} KB)
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeAttachment(i)}
                            className="text-red-500 hover:text-red-700 p-1"
                            title="Remove file"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <Textarea
                    label="Additional Comments or Questions"
                    value={additionalComments}
                    onChange={(e) => setAdditionalComments(e.target.value)}
                    placeholder="Any other details you want our engineering team to know..."
                    rows={2}
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep(3)}
                  className="rounded-full px-6"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>

                <Button
                  type="button"
                  variant="primary"
                  onClick={() => setCurrentStep(5)}
                  className="bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full px-7"
                >
                  Review &amp; Confirmation
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </Card>
          )}

          {/* STEP 5: SECTION F - REVIEW & CONFIRMATION */}
          {currentStep === 5 && (
            <Card className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 shadow-lg space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#0071E3]" />
                  <span>Section F &mdash; Review &amp; Confirmation</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Please review your submission details and authorize project processing.
                </p>
              </div>

              {/* Summary Box */}
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-slate-800 space-y-3 text-xs leading-relaxed">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-400">Client:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">{fullName}</strong> ({email})
                  </div>
                  <div>
                    <span className="text-slate-400">Phone:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">{phone}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Project:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">{projectName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Category:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">{category}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Budget:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">{budget}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Timeline:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">{timeline}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Priority:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">{priority}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Attachments:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">{attachments.length} file(s)</strong>
                  </div>
                </div>

                {preferredTechnologies.length > 0 && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-slate-400">Selected Tech:</span>{' '}
                    <span className="text-slate-700 dark:text-slate-300">
                      {preferredTechnologies.join(', ')}
                    </span>
                  </div>
                )}
              </div>

              {/* Mandatory Checkboxes */}
              <div className="space-y-4 pt-2">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={confirmAccurate}
                    onChange={(e) => setConfirmAccurate(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0071E3] focus:ring-[#0071E3] accent-[#0071E3]"
                  />
                  <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal">
                    I confirm that the information submitted is accurate and represents our genuine project scope.
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0071E3] focus:ring-[#0071E3] accent-[#0071E3]"
                  />
                  <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal">
                    I agree to the{' '}
                    <Link
                      href="/terms-and-conditions"
                      target="_blank"
                      className="text-[#0071E3] dark:text-blue-400 underline font-semibold"
                    >
                      Terms &amp; Conditions
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      className="text-[#0071E3] dark:text-blue-400 underline font-semibold"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={authorizeContact}
                    onChange={(e) => setAuthorizeContact(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0071E3] focus:ring-[#0071E3] accent-[#0071E3]"
                  />
                  <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal">
                    I authorize Quintech Technologies to contact me regarding this project inquiry via email or phone.
                  </span>
                </label>
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-slate-200 dark:border-slate-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep(4)}
                  className="rounded-full px-6"
                  disabled={isSubmitting}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting || !confirmAccurate || !agreeTerms || !authorizeContact}
                  className="bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full px-8 py-3 font-semibold shadow-md"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      Submit Project Request
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </Card>
          )}
        </form>
      </div>
    </div>
  );
}
