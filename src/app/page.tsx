'use client';

import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  GraduationCap, 
  Users, 
  Layers, 
  TrendingUp, 
  ShieldCheck, 
  Bot, 
  FileText, 
  Clock, 
  Laptop,
  Search,
  Download,
  MapPin,
  Mail,
  Phone,
  ChevronDown,
  DollarSign,
  Send,
  AlertCircle,
  Loader2,
  Briefcase,
  Target,
  QrCode
} from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import ConsultationModal from '@/components/shared/ConsultationModal';
import CoursePaymentModal from '@/components/shared/CoursePaymentModal';
import CareerHikeCalculator from '@/components/shared/CareerHikeCalculator';
import CurriculumDrawer from '@/components/shared/CurriculumDrawer';
import SpotlightCard from '@/components/shared/SpotlightCard';
import CountUp from '@/components/shared/CountUp';
import AmbientAurora from '@/components/shared/AmbientAurora';
import CourseCardBanner from '@/components/shared/CourseCardBanner';
import HeroSpotlightBackground from '@/components/shared/HeroSpotlightBackground';
import TechnologyGlobe from '@/components/shared/TechnologyGlobe';
import HeroJourneyProgression from '@/components/shared/HeroJourneyProgression';
import { 
  COURSES, 
  REFERRAL_JOBS, 
  TESTIMONIALS, 
  HIRING_PARTNERS, 
  ACADEMIC_PARTNERS, 
  STATS, 
  FAQS 
} from '@/data/mockData';
import { Course } from '@/types';

export default function HomePage() {
  // Navigation & Modals
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProgram, setModalProgram] = useState('');
  const [modalType, setModalType] = useState<'Program Enrollment' | 'Consulting Inquiry' | 'Hire Talent' | 'Referral Provider'>('Program Enrollment');

  // Course payment modal state
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentCourse, setPaymentCourse] = useState<Course | null>(null);

  const handleOpenPayment = (course: Course) => {
    setPaymentCourse(course);
    setPaymentModalOpen(true);
  };

  // Programs state
  const [selectedCourseCategory, setSelectedCourseCategory] = useState<string>('All');
  const [courseSearch, setCourseSearch] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerCourse, setDrawerCourse] = useState<Course | null>(null);

  // Workflow tabs state
  const [activeWorkflowTab, setActiveWorkflowTab] = useState<'training' | 'consulting' | 'referrals' | 'hiring'>('training');

  // Referrals filtering state
  const [referralSearch, setReferralSearch] = useState('');
  const [referralType, setReferralType] = useState('All');

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Course Enrollment & Syllabus',
    message: '',
    honeypot: '',
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Open consultation modal helper
  const openModal = (programTitle = '', type: 'Program Enrollment' | 'Consulting Inquiry' | 'Hire Talent' | 'Referral Provider' = 'Program Enrollment') => {
    setModalProgram(programTitle);
    setModalType(type);
    setModalOpen(true);
  };

  const handleRoadmapClaim = (details: { track: string; background: string; currentCtc: number; projectedCtc: string }) => {
    setModalProgram(`${details.track} [${details.background} -> ${details.projectedCtc}]`);
    setModalType('Program Enrollment');
    setModalOpen(true);
  };

  const handleOpenCurriculum = (course: Course) => {
    setDrawerCourse(course);
    setDrawerOpen(true);
  };

  // Filtered courses
  const courseCategories = ['All', 'Cloud & DevOps', 'Full Stack', 'AI & Data', 'Cybersecurity', 'Testing'];
  const filteredCourses = COURSES.filter((course) => {
    const matchesCategory = selectedCourseCategory === 'All' || course.category === selectedCourseCategory;
    const matchesSearch = course.title.toLowerCase().includes(courseSearch.toLowerCase()) ||
                          course.description.toLowerCase().includes(courseSearch.toLowerCase()) ||
                          course.skills.some(s => s.toLowerCase().includes(courseSearch.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Filtered referral jobs
  const filteredJobs = REFERRAL_JOBS.filter((job) => {
    const matchesSearch = job.company.toLowerCase().includes(referralSearch.toLowerCase()) ||
                          job.role.toLowerCase().includes(referralSearch.toLowerCase()) ||
                          job.tags.some(t => t.toLowerCase().includes(referralSearch.toLowerCase()));
    const matchesType = referralType === 'All' || job.type === referralType;
    return matchesSearch && matchesType;
  });

  // Contact form submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitting(true);
    setContactError(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          phone: contactForm.phone,
          subject: contactForm.subject,
          message: contactForm.message,
          sourcePage: '/',
          honeypot: contactForm.honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setContactSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setContactError(msg);
    } finally {
      setContactSubmitting(false);
    }
  };

  const workflowData = {
    training: {
      title: 'Training Bootcamps',
      badge: 'For Freshers & Engineers',
      description: 'Structured, live mentor-led journeys moving learners from zero to production-grade architectures with 1-on-1 guidance.',
      steps: [
        { num: '01', name: 'Master', desc: 'Live sessions by senior tech leads in Cloud, AI, and Full Stack.' },
        { num: '02', name: 'Build', desc: 'Develop real-world capstone projects with code reviews on GitHub.' },
        { num: '03', name: 'Certify', desc: 'Clear rigorous capstone benchmarks and receive digital QR credentials.' },
      ],
      deliverables: ['Live Interactive Cohorts', '1-on-1 Doubt Clearing', 'Real Git Repositories', 'AI Mock Interview Prep']
    },
    consulting: {
      title: 'Enterprise Consulting',
      badge: 'For Companies & Startups',
      description: 'Consulting solutions across cloud architecture, modern data engineering, AI agent integrations, and DevOps pipelines.',
      steps: [
        { num: '01', name: 'Assess', desc: 'Audit existing cloud infrastructure, bottlenecks, and team capability.' },
        { num: '02', name: 'Design', desc: 'Architect resilient, scalable microservices or AI-driven systems.' },
        { num: '03', name: 'Execute', desc: 'Implement production deployments with automated CI/CD and observability.' },
      ],
      deliverables: ['AWS/Azure Cloud Migration', 'GenAI Agent Pipelines', 'Infrastructure as Code', 'Corporate Upskilling']
    },
    referrals: {
      title: 'Referral Marketplace',
      badge: 'Bypass The ATS Blackhole',
      description: 'Pairs vetted graduates with verified working professionals at top tech companies for direct employee referral submissions.',
      steps: [
        { num: '01', name: 'Qualify', desc: 'Clear internal capstone evaluations and achieve referral-ready status.' },
        { num: '02', name: 'Match', desc: 'Internal alumni & verified employee referrers review candidate projects.' },
        { num: '03', name: 'Submit', desc: 'Direct employee referral submitted into company internal ATS portals.' },
      ],
      deliverables: ['100+ Enterprise Hiring Network', 'Direct Recruiter Review', '4-8 Day Response Rate', 'Zero Placement Fee to Student']
    },
    hiring: {
      title: 'Hire Pre-Vetted Talent',
      badge: 'Zero-Fee Recruiter Portal',
      description: 'Pre-assessed candidates skilled in production Cloud DevOps, Next.js, and GenAI, ready to contribute from Day 1.',
      steps: [
        { num: '01', name: 'Share Stack', desc: 'Specify engineering requirements, seniority, and tech stack.' },
        { num: '02', name: 'Shortlist', desc: 'Receive vetted candidate profiles with live GitHub projects within 24h.' },
        { num: '03', name: 'Onboard', desc: 'Interview and hire without traditional recruitment agency commission.' },
      ],
      deliverables: ['Pre-Screened Code Repositories', 'Zero-Fee Direct Drives', 'Immediate Joining Candidates', 'Custom Train-to-Hire']
    }
  };

  return (
    <div className="space-y-0">
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative scroll-mt-20">
        <HeroSpotlightBackground className="pt-4 sm:pt-6 pb-10 sm:pb-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Desktop 2-Column Grid / Mobile Stacked */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center">
              
              {/* LEFT COLUMN: Eyebrow, Dominant Headline, Description, CTAs, Feature Trust Badges */}
              <div className="lg:col-span-7 text-center lg:text-left">
                {/* Eyebrow Pill Badge */}
                <div 
                  data-reveal="down"
                  data-reveal-delay="0"
                  className="inline-flex items-center gap-2 rounded-full border border-sky-600/25 bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-sky-800 shadow-xs backdrop-blur-md mb-6 transition-all hover:border-sky-400 hover:shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
                  <span>BUILD • LEARN • GROW</span>
                </div>

                {/* Strong Headline */}
                <h1 
                  data-reveal="up"
                  data-reveal-delay="60"
                  className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.15rem] font-extrabold tracking-[-0.03em] text-slate-950 leading-[1.12]"
                >
                  Build the Skills That{' '}
                  <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
                    Build the Future.
                  </span>
                </h1>

                {/* Supporting Paragraph */}
                <p 
                  data-reveal="up"
                  data-reveal-delay="120"
                  className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
                >
                  Kiwi Cloud Tech bridges live mentor-led cloud &amp; software bootcamps with India&apos;s proprietary <strong className="text-slate-900 font-semibold">Employee Referral Marketplace</strong>. Build real production capstones, get certified by industry architects, and step into top-tier roles.
                </p>

                {/* CTAs */}
                <div 
                  data-reveal="up"
                  data-reveal-delay="180"
                  className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                >
                  <a
                    href="#programs"
                    className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-sky-700 px-8 py-4 text-xs font-bold text-white shadow-lg shadow-sky-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-600/35 hover:from-sky-600 hover:to-sky-800 cursor-pointer"
                  >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
                    <span>Explore Certification Bootcamps</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                  </a>

                  <a
                    href="#referrals"
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-sky-900/15 bg-white/95 px-8 py-4 text-xs font-bold text-slate-800 shadow-xs hover:border-sky-600 hover:text-sky-700 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                  >
                    <Users className="w-4 h-4 text-sky-600 transition-transform duration-300 group-hover:scale-110" />
                    <span>Employee Referral Marketplace</span>
                  </a>
                </div>

                {/* Quick Trust Pillars */}
                <div 
                  data-reveal="up"
                  data-reveal-delay="210"
                  className="mt-6 pt-4 border-t border-slate-200/60 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-xs text-slate-500 font-medium"
                >
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Live Architecture Labs</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Direct ATS Referrals</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>1:1 Mentor Reviews</span>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Interactive AI Globe + 5 Floating Cards + Learn -> Build -> Certify -> Career Journey */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center relative mt-2 lg:mt-0">
                <div data-reveal="up" data-reveal-delay="150" className="w-full flex justify-center">
                  <TechnologyGlobe />
                </div>
                <div data-reveal="up" data-reveal-delay="240" className="w-full">
                  <HeroJourneyProgression />
                </div>
              </div>

            </div>

            {/* Key Trust Metrics */}
            <div 
              className="mt-8 sm:mt-10 pt-6 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-left"
              data-reveal-group
              data-reveal-stagger="75"
            >
              {STATS.map((stat) => (
                <div key={stat.label} data-reveal="up">
                  <SpotlightCard 
                    maxTilt={4}
                    className="p-4 sm:p-5 rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 hover:border-sky-300"
                  >
                    <span className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight block">
                      <CountUp value={stat.value} duration={2000} />
                    </span>
                    <span className="text-xs font-bold text-slate-700 block mt-0.5">
                      {stat.label}
                    </span>
                    <span className="text-[11px] text-slate-500 block mt-0.5">
                      {stat.subtext}
                    </span>
                  </SpotlightCard>
                </div>
              ))}
            </div>

            {/* Minimal Scroll Indicator */}
            <div className="mt-6 sm:mt-8 flex flex-col items-center justify-center">
              <a
                href="#programs"
                className="group inline-flex flex-col items-center gap-1.5 text-slate-400 hover:text-sky-600 transition-colors duration-200"
                aria-label="Scroll to explore certification bootcamps"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Scroll to explore</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5 animate-bounce text-sky-500/80" />
              </a>
            </div>

          </div>
        </HeroSpotlightBackground>
      </section>

      {/* 2. THE 3-PILLAR INTEGRATED ECOSYSTEM */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            pill="Integrated Ecosystem"
            title="A Connected 3-Stage Platform for"
            highlight="Accelerated Career Mobility"
            description="Traditional EdTech stops at pre-recorded videos. Kiwi Cloud Tech connects live mentor learning, real enterprise architecture, and verified internal employee referrals."
          />

          <div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
            data-reveal-group
            data-reveal-stagger="90"
          >
            
            {/* Pillar 1 */}
            <div data-reveal="up">
              <SpotlightCard className="rounded-3xl border border-sky-900/10 bg-[#f8fafc] p-8 shadow-sm hover:shadow-lg transition h-full">
                <div className="h-12 w-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-100 mb-6">
                  <Laptop className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 block mb-1">Stage 01</span>
                <h3 className="text-xl font-bold text-slate-950">Mentor-Led Bootcamps</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                  Live interactive cohorts taught by senior architects. Build containerized CI/CD pipelines, full stack microservices, and generative AI agents.
                </p>
                <ul className="mt-5 space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Live Weekend & Evening Batches</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Real Production AWS/K8s Sandboxes</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> 1-on-1 Code Reviews on GitHub</li>
                </ul>
              </SpotlightCard>
            </div>

            {/* Pillar 2 */}
            <div data-reveal="up">
              <SpotlightCard className="rounded-3xl border border-sky-900/10 bg-[#f8fafc] p-8 shadow-sm hover:shadow-lg transition h-full">
                <div className="h-12 w-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-100 mb-6">
                  <Briefcase className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 block mb-1">Stage 02</span>
                <h3 className="text-xl font-bold text-slate-950">Enterprise Consulting</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                  We design and optimize real-world infrastructure for businesses. Our curricula stay razor-sharp because our instructors solve active enterprise engineering challenges.
                </p>
                <ul className="mt-5 space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Cloud Migration & Well-Architected Audits</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Enterprise GenAI / RAG Integration</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Corporate Team Upskilling Programs</li>
                </ul>
              </SpotlightCard>
            </div>

            {/* Pillar 3 */}
            <div data-reveal="up">
              <SpotlightCard 
                spotlightColor="rgba(14, 165, 233, 0.22)"
                className="rounded-3xl border border-sky-600/30 bg-gradient-to-b from-sky-50/50 to-white p-8 shadow-sm hover:shadow-lg transition h-full"
              >
                <div className="h-12 w-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center shadow-md mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-extrabold uppercase tracking-wider mb-1">
                  <Sparkles className="w-3 h-3" /> Flagship Differentiator
                </div>
                <h3 className="text-xl font-bold text-slate-950">Referral Marketplace</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                  Skip automated ATS rejections. Eligible graduates get submitted directly through internal employee referral portals of working engineers at top tech companies.
                </p>
                <ul className="mt-5 space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Verified Tech Insiders at AWS, Deloitte, Swiggy</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Direct Recruiter Visibility Guaranteed</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> Real-time 5-Stage Referral Tracking</li>
                </ul>
              </SpotlightCard>
            </div>

          </div>


        </div>
      </section>

      {/* 3. INTERACTIVE 4-STREAM WORKFLOW TABS */}
      <section className="py-20 bg-[#f8fafc] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            pill="Platform Workflows"
            title="Engineered For"
            highlight="Learners, Referrers & Enterprises"
            description="Toggle through our streamlined operational pipelines to discover how Kiwi Cloud Tech accelerates each stakeholder."
          />

          {/* Workflow Toggle Buttons */}
          <div 
            data-reveal="up"
            data-reveal-delay="50"
            className="mt-12 flex flex-wrap items-center justify-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs max-w-2xl mx-auto"
          >
            {(['training', 'referrals', 'consulting', 'hiring'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveWorkflowTab(tab)}
                className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs font-bold transition capitalize ${
                  activeWorkflowTab === tab
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {tab === 'training' ? 'Bootcamps' : tab === 'referrals' ? 'Referral Hub' : tab === 'consulting' ? 'Consulting' : 'Hire Talent'}
              </button>
            ))}
          </div>

          {/* Active Tab Card */}
          <div 
            data-reveal="up"
            data-reveal-delay="90"
            className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm"
          >
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                {workflowData[activeWorkflowTab].badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-1">
                {workflowData[activeWorkflowTab].title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                {workflowData[activeWorkflowTab].description}
              </p>
            </div>

            <div 
              className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
              data-reveal-group
              data-reveal-stagger="75"
            >
              {workflowData[activeWorkflowTab].steps.map((step) => (
                <div key={step.num} data-reveal="up" className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                  <div>
                    <span className="text-2xl font-black text-sky-600/40">{step.num}</span>
                    <h4 className="text-base font-bold text-slate-950 mt-1">{step.name}</h4>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {workflowData[activeWorkflowTab].deliverables.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-semibold border border-sky-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" /> {item}
                  </span>
                ))}
              </div>
              <button
                onClick={() => openModal(workflowData[activeWorkflowTab].title)}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-sky-700 transition"
              >
                <span>Get Started with {workflowData[activeWorkflowTab].title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 4. COMPREHENSIVE PROGRAMS & CERTIFICATION BOOTCAMPS */}
      <section id="programs" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            pill="Certification Programs"
            title="Production-Grade Cloud &"
            highlight="Full Stack Bootcamps"
            description="Live mentor-led cohorts covering AWS, Kubernetes, Next.js, and GenAI. Built with code reviews, enterprise capstones, and employee referral preparation."
          />

          {/* Course Search & Filter Bar */}
          <div 
            data-reveal="up"
            data-reveal-delay="50"
            className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50 p-3 sm:p-4 rounded-2xl border border-slate-200"
          >
            <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
              {courseCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCourseCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    selectedCourseCategory === cat
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder="Search skill (AWS, Next.js, Python)..."
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          {/* Courses Grid */}
          <div 
            className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8"
            data-reveal-group
            data-reveal-stagger="80"
          >
            {filteredCourses.map((course) => (
              <div key={course.id} data-reveal="up" className="h-full">
                <SpotlightCard
                  maxTilt={3}
                  className="group rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition flex flex-col justify-between h-full overflow-hidden"
                >
                  {/* Professional Course Banner */}
                  <CourseCardBanner course={course} />

                  <div className="p-6 sm:p-8 pt-5 sm:pt-6 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
                          {course.category} • {course.tag}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Live Cohort
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-slate-950 mt-4 tracking-tight">
                        {course.title}
                      </h3>

                      {/* Pricing & Quick Pay Strip */}
                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-black text-slate-950">
                            ₹{(course.priceINR || 24999).toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-slate-400 line-through font-medium">
                            ₹{(course.originalPriceINR || 34999).toLocaleString('en-IN')}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                            Save ₹{((course.originalPriceINR || 34999) - (course.priceINR || 24999)).toLocaleString('en-IN')}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOpenPayment(course)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200/80 text-xs font-bold transition cursor-pointer"
                        >
                          <QrCode className="w-3.5 h-3.5 text-sky-600" />
                          <span>Instant UPI QR</span>
                        </button>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                        {course.description}
                      </p>

                      {/* Details Strip */}
                      <div className="mt-5 grid grid-cols-3 gap-2 py-2.5 px-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">Duration</span>
                          <strong className="text-xs">{course.duration}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">Format</span>
                          <strong className="text-xs">{course.mode}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">Target Level</span>
                          <strong className="text-xs">{course.level}</strong>
                        </div>
                      </div>

                      {/* Skills Chips */}
                      <div className="mt-5">
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Core Tools & Technologies</span>
                        <div className="flex flex-wrap gap-1.5">
                          {course.skills.slice(0, 6).map((skill) => (
                            <span key={skill} className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-900 text-[11px] font-medium border border-sky-100">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-2">
                      <button
                        onClick={() => handleOpenPayment(course)}
                        className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-2 cursor-pointer group"
                      >
                        <QrCode className="w-4 h-4 text-emerald-200 group-hover:scale-110 transition-transform" />
                        <span>Pay & Enroll (UPI QR)</span>
                      </button>
                      <button
                        onClick={() => openModal(course.title, 'Program Enrollment')}
                        className="w-full sm:w-auto px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Consult</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleOpenCurriculum(course)}
                        className="w-full sm:w-auto px-3.5 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-slate-500" />
                        <span>Syllabus</span>
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>


        </div>
      </section>

      {/* 5. INTERACTIVE CAREER HIKE & ROI CALCULATOR */}
      <section id="calculator" className="relative overflow-hidden py-20 bg-[#f8fafc] border-y border-slate-200/80 scroll-mt-20">
        <AmbientAurora intensity="subtle" showGrid={false} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal="up">
          <CareerHikeCalculator onClaimRoadmap={handleRoadmapClaim} />
        </div>
      </section>

      {/* 6. PROPRIETARY EMPLOYEE REFERRAL MARKETPLACE */}
      <section id="referrals" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            pill="Proprietary Marketplace"
            title="Skip The ATS Blackhole."
            highlight="Get Referred By Working Tech Insiders."
            description="Our platform connects certified engineers with verified internal employees at Amazon, Microsoft, Swiggy, and 100+ partner tech companies for guaranteed recruiter review."
          />

          {/* 5-Stage Lifecycle Tracker */}
          <div 
            data-reveal="up"
            data-reveal-delay="50"
            className="mt-14 rounded-3xl border border-slate-200 bg-slate-50/50 p-6 sm:p-10 shadow-xs"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Transparency First</span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mt-1">Real-Time Referral Lifecycle Tracking</h3>
              </div>
              <span className="text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs">
                Average turnaround: 4-8 Business Days
              </span>
            </div>

            <div 
              className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6"
              data-reveal-group
              data-reveal-stagger="65"
            >
              {[
                { status: '01. Profile Verified', desc: 'Internal capstone & GitHub review cleared' },
                { status: '02. Matched', desc: 'Employee referrer at target company notified' },
                { status: '03. Submitted', desc: 'Internal referral logged in company portal' },
                { status: '04. Screening', desc: 'HR recruiter schedules technical interview' },
                { status: '05. Offer & Joining', desc: 'Offer finalized & reward points credited' },
              ].map((s) => (
                <div key={s.status} data-reveal="up" className="p-4 rounded-2xl bg-white border border-sky-100 shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-sky-600 block mb-2" />
                  <h4 className="text-xs font-bold text-slate-950">{s.status}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Search & Filter Referral Jobs */}
          <div 
            data-reveal="up"
            data-reveal-delay="70"
            className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-200"
          >
            <div className="flex gap-2">
              {['All', 'Remote', 'Hybrid', 'On-Site'].map((type) => (
                <button
                  key={type}
                  onClick={() => setReferralType(type)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                    referralType === type
                      ? 'bg-sky-600 text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={referralSearch}
                onChange={(e) => setReferralSearch(e.target.value)}
                placeholder="Search company or role (AWS, Swiggy)..."
                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          {/* Referral Jobs Grid */}
          <div 
            className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-reveal-group
            data-reveal-stagger="75"
          >
            {filteredJobs.slice(0, 6).map((job) => (
              <div key={job.id} data-reveal="up" className="h-full">
                <SpotlightCard 
                  maxTilt={3}
                  className="p-6 rounded-3xl border border-slate-200 bg-white shadow-xs hover:shadow-xl transition flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
                          {job.company}
                        </span>
                        <h4 className="text-base font-bold text-slate-950 mt-2">{job.role}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{job.department}</p>
                      </div>
                      <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0 relative overflow-hidden">
                        {job.logoUrl ? (
                          <img src={job.logoUrl} alt={job.company} className="h-full w-full object-contain bg-white p-1" />
                        ) : (
                          job.logo
                        )}
                      </div>
                    </div>

                    <div className="mt-4 space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span className="truncate">{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-3.5 h-3.5 text-sky-600" />
                        <strong className="text-slate-900">{job.salaryRange}</strong>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 font-semibold">{job.verifiedReferrers} Verified Referrers</span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1">
                      {job.tags.map((t) => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => openModal(`Referral Match for ${job.role} at ${job.company}`, 'Referral Provider')}
                      className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition flex items-center justify-center gap-1.5"
                    >
                      <span>Request Referral Match</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 7. ENTERPRISE CONSULTING & SOLUTIONS */}
      <section id="consulting" className="py-20 bg-[#f8fafc] border-y border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            pill="Enterprise Advisory"
            title="End-to-End Cloud, AI &"
            highlight="Engineering Consulting"
            description="Helping scale-ups and corporations architect resilient multi-cloud systems, automate zero-downtime CI/CD pipelines, and implement production GenAI systems."
          />

          <div 
            className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            data-reveal-group
            data-reveal-stagger="75"
          >
            {[
              {
                title: 'Cloud Architecture & Migration',
                desc: 'Auditing legacy workloads, architecting scalable AWS/Azure VPCs, and automating zero-downtime migrations.',
                icon: Laptop
              },
              {
                title: 'GenAI & LLM Integration',
                desc: 'Deploying secure Retrieval-Augmented Generation (RAG) agents, custom fine-tuned models, and vector search pipelines.',
                icon: Bot
              },
              {
                title: 'DevOps & SRE Automation',
                desc: 'Terraform Infrastructure as Code, Kubernetes clusters, GitOps pipelines with ArgoCD, and Grafana observability.',
                icon: Layers
              },
              {
                title: 'Corporate Team Upskilling',
                desc: 'Bespoke corporate training cohorts designed specifically for your engineering team’s modernization roadmap.',
                icon: Users
              }
            ].map((service) => (
              <div key={service.title} data-reveal="up" className="p-6 rounded-3xl border border-slate-200 bg-white shadow-xs flex flex-col justify-between h-full">
                <div>
                  <div className="h-12 w-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center mb-5 border border-sky-100">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-slate-950">{service.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{service.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => openModal(service.title, 'Consulting Inquiry')}
                    className="text-xs font-bold text-sky-700 hover:text-sky-800 flex items-center gap-1"
                  >
                    <span>Request Advisory Proposal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. HIRE TALENT / RECRUITER GATEWAY */}
      <section id="hire-talent" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            pill="Recruiter Gateway"
            title="Hire Pre-Vetted, Day-1 Ready"
            highlight="Software & Cloud Engineers"
            description="Cut down on 40+ hours of first-round screening. Our graduates have cleared production-grade benchmarks in AWS, DevOps, Next.js, and AI with zero placement commission."
          />

          <div 
            data-reveal="up"
            data-reveal-delay="50"
            className="mt-12 rounded-3xl bg-gradient-to-r from-sky-950 via-slate-900 to-sky-900 p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Zero Placement Commission</span>
              <h3 className="text-2xl sm:text-3xl font-bold">Looking to hire for immediate engineering openings?</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Receive a curated shortlist of evaluated candidates matching your exact tech stack within 24 hours.
              </p>
            </div>
            <button
              onClick={() => openModal('Pre-Vetted Candidate Shortlist Request', 'Hire Talent')}
              className="shrink-0 px-8 py-4 rounded-2xl bg-sky-600 hover:bg-sky-500 font-bold text-xs text-white shadow-lg transition flex items-center justify-center gap-2"
            >
              <span>Request Candidate Shortlist</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div 
            className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6"
            data-reveal-group
            data-reveal-stagger="80"
          >
            {[
              {
                title: 'Production Evaluated',
                desc: 'Every candidate code-reviewed on GitHub with containerized builds, CI/CD, and live API implementations.',
                icon: ShieldCheck
              },
              {
                title: 'Immediate Joiners',
                desc: 'Available for immediate remote, hybrid, or on-site joining across Bangalore, Chennai, Hyderabad, and Pune.',
                icon: Clock
              },
              {
                title: 'Train-to-Hire Model',
                desc: 'Have a custom niche stack? We can train a dedicated cohort tailored precisely to your internal enterprise tools.',
                icon: GraduationCap
              }
            ].map((pillar) => (
              <div key={pillar.title} data-reveal="up" className="p-6 rounded-2xl bg-slate-50 border border-slate-200 h-full">
                <pillar.icon className="w-6 h-6 text-sky-600 mb-3" />
                <h4 className="text-sm font-bold text-slate-950">{pillar.title}</h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 9. ALUMNI TRANSFORMATIONS & SUCCESS STORIES */}
      <section id="stories" className="py-20 bg-[#f8fafc] border-y border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            pill="Proof of Impact"
            title="Real Alumni Transformations &"
            highlight="Verifiable Career Jumps"
            description="Read how engineers from non-tech, manual testing, support, and tier-3 colleges launched high-paying careers in Cloud, AI, and Full Stack."
          />

          <div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14"
            data-reveal-group
            data-reveal-stagger="90"
          >
            {TESTIMONIALS.map((alumni) => (
              <div
                key={alumni.id}
                data-reveal="up"
                className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs hover:shadow-md transition flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
                      {alumni.hike}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <ShieldCheck className="w-4 h-4 text-sky-600" />
                      <span>Verified Alumni</span>
                    </div>
                  </div>

                  <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">Previous Role</span>
                      <strong className="text-slate-800">{alumni.pastRole}</strong>
                      <p className="text-[11px] text-slate-500">at {alumni.previousCompany}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-sky-600 shrink-0" />
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">Placed Role</span>
                      <strong className="text-sky-700">{alumni.role}</strong>
                      <p className="text-[11px] font-semibold text-slate-900">at {alumni.company}</p>
                    </div>
                  </div>

                  <p className="mt-5 text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                    &ldquo;{alumni.story}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
                      {alumni.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-950">{alumni.name}</h4>
                      <p className="text-xs text-slate-500">Track: {alumni.track}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Hiring Partners Logo Strip */}
          <div 
            data-reveal="up"
            data-reveal-delay="70"
            className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-xs text-center"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Enterprise Network</span>
            <h4 className="text-xl font-bold text-slate-950 mt-1">Where Kiwi Alumni Work Today</h4>
            <div 
              className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3"
              data-reveal-group
              data-reveal-stagger="45"
            >
              {HIRING_PARTNERS.map((p) => (
                <div key={p.name} data-reveal="up" className="h-16 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center p-3 font-bold text-xs text-slate-800">
                  {p.logoText}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 10. PROPRIETARY AI TOOLS BENTO GRID */}
      <section className="py-20 bg-[#090d16] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            dark
            pill="AI-Native Innovation"
            title="Proprietary AI Career Tools"
            highlight="Built Directly Into Your Journey"
            description="Accelerate your preparation with cutting-edge AI assistants built specifically to simulate real Google, AWS, and Microsoft technical screening rounds."
          />

          <div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14"
            data-reveal-group
            data-reveal-stagger="80"
          >
            
            {/* Tool 1 */}
            <div data-reveal="up" className="h-full">
              <SpotlightCard 
                spotlightColor="rgba(56, 189, 248, 0.22)" 
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md shadow-lg h-full"
              >
                <div className="h-12 w-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-400/30 mb-5">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">AI Technical Mock Interviewer</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  Practice real-time coding rounds, system design challenges, and behavioral questions with instant AI scoring and guidance.
                </p>
                <span className="mt-4 inline-block text-[11px] font-semibold text-sky-400 bg-sky-950/80 border border-sky-800/60 px-2.5 py-1 rounded-full">
                  Instant Scoring & Guidance
                </span>
              </SpotlightCard>
            </div>

            {/* Tool 2 */}
            <div data-reveal="up" className="h-full">
              <SpotlightCard 
                spotlightColor="rgba(56, 189, 248, 0.22)" 
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md shadow-lg h-full"
              >
                <div className="h-12 w-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-400/30 mb-5">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">AI Resume Scorer & ATS Optimizer</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  Benchmark your CV against specific job descriptions to flag missing keywords, optimize project bullets, and maximize shortlist rates.
                </p>
                <span className="mt-4 inline-block text-[11px] font-semibold text-sky-400 bg-sky-950/80 border border-sky-800/60 px-2.5 py-1 rounded-full">
                  ATS Compatibility 95%+
                </span>
              </SpotlightCard>
            </div>

            {/* Tool 3 */}
            <div data-reveal="up" className="h-full">
              <SpotlightCard 
                spotlightColor="rgba(56, 189, 248, 0.22)" 
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md shadow-lg h-full"
              >
                <div className="h-12 w-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-400/30 mb-5">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">AI Placement & Salary Predictor</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  Evaluates project complexity, GitHub commit consistency, and evaluation scores to forecast your CTC range and matched hiring companies.
                </p>
                <span className="mt-4 inline-block text-[11px] font-semibold text-sky-400 bg-sky-950/80 border border-sky-800/60 px-2.5 py-1 rounded-full">
                  Data-Driven Compensation Forecast
                </span>
              </SpotlightCard>
            </div>

          </div>

        </div>
      </section>

      {/* 11. ABOUT US & REGIONAL OPERATIONAL HEADQUARTERS */}
      <section id="about" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            pill="About Kiwi Cloud Tech"
            title="Bridging High-Demand Capability with"
            highlight="Direct Career Pathways"
            description="Founded by senior cloud architects and software leaders to eliminate the gap between traditional syllabus theory and production deployment requirements."
          />

          {/* Mission Box */}
          <div 
            data-reveal="up"
            data-reveal-delay="50"
            className="mt-12 rounded-3xl bg-slate-950 p-8 sm:p-12 text-white shadow-xl relative overflow-hidden"
          >
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">Our Core Thesis</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                &ldquo;Learning tech is only half the battle. Getting your skills in front of the right engineering manager is the other half.&rdquo;
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Thousands of qualified engineers are filtered out by automated scanners every month. Meanwhile, tech firms struggle to find engineers who understand actual containerization, CI/CD, and scalable frameworks. Kiwi Cloud Tech solves both sides under one ecosystem.
              </p>
            </div>
          </div>

          {/* 3 Core Values */}
          <div 
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
            data-reveal-group
            data-reveal-stagger="80"
          >
            <div data-reveal="up" className="p-6 rounded-3xl border border-slate-200 bg-slate-50">
              <Target className="w-6 h-6 text-sky-600 mb-3" />
              <h4 className="text-base font-bold text-slate-950">Production Grounded</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                We do not teach syntax in isolation. Every learner builds containerized applications, manages infrastructure as code, and benchmarks under load.
              </p>
            </div>

            <div data-reveal="up" className="p-6 rounded-3xl border border-slate-200 bg-slate-50">
              <Users className="w-6 h-6 text-sky-600 mb-3" />
              <h4 className="text-base font-bold text-slate-950">The Referral Bridge</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Our active alumni and senior engineer partners inside top companies submit employee referrals directly on our graduates’ behalf.
              </p>
            </div>

            <div data-reveal="up" className="p-6 rounded-3xl border border-slate-200 bg-slate-50">
              <ShieldCheck className="w-6 h-6 text-sky-600 mb-3" />
              <h4 className="text-base font-bold text-slate-950">Zero False Promises</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Measurable evaluations, honest career guidance, mock interviews mirroring real FAANG rounds, and cryptographically verifiable digital certificates.
              </p>
            </div>
          </div>

          {/* Academic Collaborations */}
          <div 
            data-reveal="up"
            data-reveal-delay="60"
            className="mt-14 rounded-3xl border border-slate-200 bg-slate-50/50 p-6 sm:p-10"
          >
            <div className="max-w-2xl mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Institutional Ties</span>
              <h4 className="text-xl font-bold text-slate-950 mt-1">Academic & University Collaborations</h4>
              <p className="text-xs text-slate-500 mt-1">
                Partnering with prominent engineering institutions across Tamil Nadu and South India to run cloud labs and project incubation hubs.
              </p>
            </div>

            <div 
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
              data-reveal-group
              data-reveal-stagger="50"
            >
              {ACADEMIC_PARTNERS.map((p) => (
                <div key={p.name} data-reveal="up" className="h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center p-3 text-center font-bold text-xs text-slate-800 shadow-2xs">
                  {p.logoText}
                </div>
              ))}
            </div>
          </div>

          {/* Regional Operations Block */}
          <div 
            data-reveal="up"
            data-reveal-delay="70"
            className="mt-10 rounded-3xl bg-gradient-to-r from-sky-950 via-slate-900 to-sky-900 text-white p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-400">Headquarters & Cloud Labs</span>
              <h4 className="text-2xl font-bold">Coimbatore & Pollachi, Tamil Nadu</h4>
              <p className="text-xs text-slate-300 max-w-xl">
                Operating student technical centers, campus incubator labs, and enterprise consulting delivery hubs across India and global remote cohorts.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <a
                href="https://wa.me/918073556931"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>WhatsApp: +91 80735 56931</span>
              </a>
              <a
                href="mailto:info@kiwicloudtech.co.in"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>info@kiwicloudtech.co.in</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 12. DIRECT CONTACT, ADMISSIONS INQUIRY & FAQ */}
      <section id="contact" className="py-20 bg-[#f8fafc] border-t border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            pill="Admissions & Contact"
            title="Accelerate Your Tech Pivot."
            highlight="Speak With Our Team Today."
            description="Have questions regarding upcoming batch timings, syllabus modules, or how the Employee Referral Marketplace works? Submit an inquiry below for a fast response."
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Direct Info */}
            <div 
              data-reveal="right"
              data-reveal-delay="50"
              className="lg:col-span-5 space-y-6"
            >
              <div className="p-8 rounded-3xl bg-slate-950 text-white shadow-xl space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Direct Inquiries</span>
                  <h3 className="text-2xl font-bold mt-1">Kiwi Cloud Tech Pvt Ltd</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                    Coimbatore & Pollachi, Tamil Nadu, India
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-white text-xs">Admissions & General Email</strong>
                      <a href="mailto:info@kiwicloudtech.co.in" className="text-sky-400 text-xs hover:underline">info@kiwicloudtech.co.in</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-white text-xs">WhatsApp / Student Support</strong>
                      <a href="https://wa.me/918073556931" target="_blank" rel="noopener noreferrer" className="text-slate-300 text-xs hover:text-sky-400 transition">
                        +91 80735 56931
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-white text-xs">Support Hours</strong>
                      <span className="text-slate-300 text-xs">Monday - Sunday: 9:00 AM - 8:30 PM IST</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp Card */}
              <div className="p-6 rounded-3xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-950 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-emerald-900">Need Instant Assistance?</h4>
                  <p className="text-xs text-emerald-700 mt-0.5">Chat directly with a counselor on WhatsApp.</p>
                </div>
                <a
                  href="https://wa.me/918073556931"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shrink-0"
                >
                  Chat Now
                </a>
              </div>
            </div>

            {/* Right Column: Live Inquiry Form */}
            <div 
              data-reveal="left"
              data-reveal-delay="80"
              className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm"
            >
              {contactSubmitted ? (
                <div className="py-12 text-center space-y-4 animate-in zoom-in-95 duration-200">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-950">Inquiry Sent Successfully!</h3>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong>{contactForm.name}</strong>. A senior admissions or solutions advisor will connect with you on <strong>{contactForm.email}</strong> within 2 hours.
                  </p>
                  <button
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactError(null);
                      setContactForm({ name: '', email: '', phone: '', subject: 'Course Enrollment & Syllabus', message: '', honeypot: '' });
                    }}
                    className="rounded-xl bg-sky-600 px-6 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-sky-700 transition"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Send an Inquiry</span>
                  <h3 className="text-2xl font-bold text-slate-950 mt-1">How can we assist you today?</h3>

                  {contactError && (
                    <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <div className="flex-1">{contactError}</div>
                    </div>
                  )}

                  <form onSubmit={handleContactSubmit} className="mt-6 space-y-4 text-xs">
                    {/* Honeypot hidden input */}
                    <input
                      type="text"
                      name="bot_protection_field"
                      value={contactForm.honeypot}
                      onChange={(e) => setContactForm({ ...contactForm, honeypot: e.target.value })}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden pointer-events-none"
                    />

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="e.g. Ramesh Kumar"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="ramesh@example.com"
                          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Primary Purpose *</label>
                      <select
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600 bg-white"
                      >
                        <option>Course Enrollment & Syllabus</option>
                        <option>Referral Marketplace Access</option>
                        <option>Corporate Team Training</option>
                        <option>Enterprise Cloud/AI Consulting</option>
                        <option>Hire Kiwi Graduates</option>
                        <option>Academic College Tie-Up</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Your Message or Query (Optional)</label>
                      <textarea
                        rows={3}
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Share your current background, preferred cohort timing, or questions..."
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={contactSubmitting}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 py-3.5 text-xs font-bold text-white shadow-md hover:from-sky-600 hover:to-sky-800 disabled:opacity-60 transition"
                      >
                        {contactSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Inquiry</span>
                            <Send className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                      We respect your privacy. No promotional spam.
                    </p>
                  </form>
                </div>
              )}
            </div>

          </div>

          {/* Frequently Asked Questions Accordion */}
          <div className="mt-20 max-w-4xl mx-auto">
            <SectionHeading
              pill="Got Questions?"
              title="Frequently Asked"
              highlight="Questions & Clarifications"
              description="Common answers regarding our training delivery, scholarship eligibility, and the Employee Referral Marketplace."
            />

            <div 
              className="mt-10 space-y-3"
              data-reveal-group
              data-reveal-stagger="55"
            >
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    data-reveal="up"
                    className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left text-xs sm:text-sm font-bold text-slate-900 hover:text-sky-700 transition gap-4"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-sky-600' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in duration-150">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>


      {/* Curriculum Details Drawer */}
      <CurriculumDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        course={drawerCourse}
        onEnroll={(title) => openModal(title, 'Program Enrollment')}
        onPay={handleOpenPayment}
      />

      {/* Course Payment Modal with UPI QR */}
      <CoursePaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        course={paymentCourse}
      />

      {/* Shared Consultation & Inquiry Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProgram={modalProgram}
        defaultType={modalType}
      />
    </div>
  );
}
