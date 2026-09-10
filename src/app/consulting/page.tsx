'use client';

import React, { useState } from 'react';
import { 
  CloudLightning, 
  Bot, 
  Database, 
  Terminal, 
  Users, 
  ArrowRight, 
  CheckCircle2
} from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import ConsultationModal from '@/components/shared/ConsultationModal';

export default function ConsultingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('Consulting Inquiry');

  const services = [
    {
      icon: CloudLightning,
      title: 'Cloud Architecture & AWS Migration',
      desc: 'Seamless migration of legacy workloads to AWS / Azure with multi-tier high availability, microservices containerization, and cost optimization.',
      deliverables: ['AWS Well-Architected Review', 'Docker & Kubernetes (EKS) Setup', 'Multi-Region Failover Architecture', 'Terraform IaC Standardization']
    },
    {
      icon: Bot,
      title: 'Generative AI & LLM Agent Integration',
      desc: 'Harness LLMs for internal workflows. Build enterprise RAG knowledge engines, automated document processors, and autonomous agent systems.',
      deliverables: ['Custom RAG Knowledge Bases', 'Fine-Tuned Open-Source LLMs (Llama 3)', 'LangChain & Vector DB Pipelines', 'Enterprise Security & Data Privacy Guardrails']
    },
    {
      icon: Database,
      title: 'Modern Data Warehousing & Analytics',
      desc: 'Transform fragmented business data into actionable executive insights. Design clean data lakes, ETL pipelines, and high-performance BI reporting.',
      deliverables: ['PostgreSQL & Snowflake Warehousing', 'Airflow & DBT Pipeline Orchestration', 'DAX & Power BI Executive Dashboards', 'Predictive Modeling & Customer LTV Engines']
    },
    {
      icon: Terminal,
      title: 'DevOps & SRE Automation',
      desc: 'Eliminate manual deployment friction. Implement zero-downtime CI/CD, GitOps with ArgoCD, and end-to-end observability stacks.',
      deliverables: ['GitHub Actions & Jenkins CI/CD', 'Prometheus & Grafana Observability', 'ArgoCD GitOps Implementations', 'Security Compliance & Vulnerability Scanning']
    },
    {
      icon: Users,
      title: 'Corporate Cohort Upskilling',
      desc: 'Tailored technical bootcamps to upgrade your existing developer teams into Cloud DevOps, Next.js Full Stack, or Generative AI specialists.',
      deliverables: ['Custom Curriculum Aligned to Your Tech Stack', 'Hands-on Sandbox Lab Environments', 'Weekly Milestone Reviews by Principal Engineers', 'Post-Training Capstone Evaluations']
    }
  ];

  return (
    <div className="py-12 sm:py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          pill="Enterprise Solutions"
          title="Practical Cloud & AI Consulting"
          highlight="Grounded in Production Reality"
          description="We partner with growing startups, mid-market enterprises, and corporate teams to modernize cloud infrastructure, integrate generative AI, and eliminate operational bottlenecks."
        />

        {/* Hero CTA Block */}
        <div 
          data-reveal="up"
          data-reveal-delay="50"
          className="mt-12 rounded-3xl bg-slate-950 p-8 sm:p-12 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl"
        >
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Consulting Leadership</span>
            <h3 className="text-2xl sm:text-3xl font-bold">Have a technical bottleneck or modernization initiative?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Schedule a 45-minute confidential architecture discussion with our Principal Cloud & AI Architects.
            </p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="shrink-0 px-8 py-4 rounded-2xl bg-sky-600 hover:bg-sky-500 font-bold text-xs text-white shadow-lg transition flex items-center justify-center gap-2"
          >
            <span>Book Architecture Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Services Grid */}
        <div 
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          data-reveal-group
          data-reveal-stagger="80"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                data-reveal="up"
                className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition h-full"
              >
                <div>
                  <div className="h-12 w-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-200/60 mb-5">
                    <Icon className="w-6 h-6" />
                  </div>


                  <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">{service.desc}</p>

                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">Key Capabilities</p>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    onClick={() => {
                      setModalType(`Consulting: ${service.title}`);
                      setModalOpen(true);
                    }}
                    className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-800 hover:border-sky-600 hover:text-sky-700 font-bold text-xs transition"
                  >
                    Request Proposal
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Engagement Models */}
        <div className="mt-20 rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Flexible Delivery</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mt-1">How We Engage With Your Organization</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">Select the engagement structure tailored to your timeline, internal team maturity, and deliverables.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-sky-700 uppercase">Model 01</span>
              <h4 className="text-lg font-bold text-slate-950 mt-1">Dedicated Engineering Pods</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Full-stack or DevOps pods led by a Kiwi Principal Architect working directly inside your sprint cycles.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-sky-700 uppercase">Model 02</span>
              <h4 className="text-lg font-bold text-slate-950 mt-1">Fixed-Scope Project Delivery</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Defined deliverables (e.g. AWS migration, EKS deployment, GenAI chatbot) with guaranteed milestones and SLA guarantees.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-sky-700 uppercase">Model 03</span>
              <h4 className="text-lg font-bold text-slate-950 mt-1">Architectural Advisory & Upskilling</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Monthly retainer providing senior architecture reviews, security posture audits, and weekly mentor clinics for your engineering staff.
              </p>
            </div>
          </div>
        </div>

      </div>

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProgram={modalType}
        defaultType="Consulting Inquiry"
      />
    </div>
  );
}
