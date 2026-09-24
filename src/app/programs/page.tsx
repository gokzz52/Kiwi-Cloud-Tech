'use client';

import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle2, 
  ArrowRight, 
  Download,
  QrCode,
  Sparkles
} from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import ConsultationModal from '@/components/shared/ConsultationModal';
import CoursePaymentModal from '@/components/shared/CoursePaymentModal';
import CurriculumDrawer from '@/components/shared/CurriculumDrawer';
import CourseCardBanner from '@/components/shared/CourseCardBanner';
import { COURSES } from '@/data/mockData';
import { Course } from '@/types';

export default function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [selectedProgramTitle, setSelectedProgramTitle] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerCourse, setDrawerCourse] = useState<Course | null>(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentCourse, setPaymentCourse] = useState<Course | null>(null);

  const categories = ['All', 'Cloud & DevOps', 'Full Stack', 'AI & Data', 'Cybersecurity', 'Testing'];

  const filteredCourses = COURSES.filter((course) => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleEnrollClick = (title: string) => {
    setSelectedProgramTitle(title);
    setConsultModalOpen(true);
  };

  const handleOpenDrawer = (course: Course) => {
    setDrawerCourse(course);
    setDrawerOpen(true);
  };

  const handleOpenPayment = (course: Course) => {
    setPaymentCourse(course);
    setPaymentModalOpen(true);
  };

  return (
    <div className="py-12 sm:py-16 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          pill="Career Bootcamps"
          title="Mentor-Led Technical"
          highlight="Certification Programs"
          description="Live interactive cohorts designed to take you from foundational understanding to production-grade architecture. Includes direct access to our Employee Referral Marketplace."
        />

        {/* Filter and Search Bar */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-sm">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by skill (AWS, Next.js, Python)..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-sky-600 focus:bg-white"
            />
          </div>

        </div>

        {/* Courses Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden"
            >
              {/* Professional Course Banner */}
              <CourseCardBanner course={course} />

              <div className="p-6 sm:p-8 pt-5 sm:pt-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
                      {course.category} • {course.tag}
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

                  <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Key Details Strip */}
                  <div className="mt-5 grid grid-cols-3 gap-2 py-3 px-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-semibold">Duration</span>
                      <strong>{course.duration}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-semibold">Format</span>
                      <strong>{course.mode}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-semibold">Target Level</span>
                      <strong>{course.level}</strong>
                    </div>
                  </div>

                  {/* Skills Chips */}
                  <div className="mt-5">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Key Competencies</p>
                    <div className="flex flex-wrap gap-1.5">
                      {course.skills.map((skill) => (
                        <span key={skill} className="px-2.5 py-1 rounded-lg bg-sky-50/70 border border-sky-100 text-sky-900 text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Modules Preview */}
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Curriculum Highlights</p>
                    <div className="space-y-2">
                      {course.modules.slice(0, 2).map((mod, i) => (
                        <div key={i} className="text-xs text-slate-700 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                          <div>
                            <strong>{mod.title}</strong>
                            <p className="text-slate-500 text-[11px] mt-0.5">{mod.topics.join(', ')}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-2">
                  <button
                    onClick={() => handleOpenPayment(course)}
                    className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-2 cursor-pointer group"
                  >
                    <QrCode className="w-4 h-4 text-emerald-200 group-hover:scale-110 transition-transform" />
                    <span>Pay & Enroll (UPI QR)</span>
                  </button>
                  <button
                    onClick={() => handleEnrollClick(course.title)}
                    className="w-full sm:w-auto px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Consult</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleOpenDrawer(course)}
                    className="w-full sm:w-auto px-3.5 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-500" />
                    <span>Syllabus</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Curriculum Details Drawer */}
      <CurriculumDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        course={drawerCourse}
        onEnroll={handleEnrollClick}
        onPay={handleOpenPayment}
      />

      {/* Course Payment Modal with UPI QR */}
      <CoursePaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        course={paymentCourse}
      />

      {/* Consultation Inquiry Modal */}
      <ConsultationModal
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
        defaultProgram={selectedProgramTitle}
        defaultType="Program Enrollment"
      />
    </div>
  );
}
