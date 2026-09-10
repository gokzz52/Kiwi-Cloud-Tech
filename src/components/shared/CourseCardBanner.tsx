'use client';

import React from 'react';
import { Course } from '@/types';

interface CourseCardBannerProps {
  course: Pick<Course, 'id' | 'title' | 'category'>;
  className?: string;
}

const BANNER_MAP: Record<string, string> = {
  'aws-devops-mastery': '/course-banners/aws-devops.svg',
  'fullstack-nextjs-nodejs': '/course-banners/fullstack-engineering.svg',
  'generative-ai-data-science': '/course-banners/generative-ai-data.svg',
  'cybersecurity-cloud-defense': '/course-banners/cloud-cybersecurity.svg',
  'python-data-analytics-bi': '/course-banners/python-data-analytics.svg',
  'automation-qa-testing': '/course-banners/qa-automation-testing.svg',
};

const CATEGORY_MAP: Record<string, string> = {
  'Cloud & DevOps': '/course-banners/aws-devops.svg',
  'Full Stack': '/course-banners/fullstack-engineering.svg',
  'AI & Data': '/course-banners/generative-ai-data.svg',
  'Cybersecurity': '/course-banners/cloud-cybersecurity.svg',
  'Testing': '/course-banners/qa-automation-testing.svg',
};

export default function CourseCardBanner({ course, className = '' }: CourseCardBannerProps) {
  // Determine banner source by ID, category, or title keyword
  let bannerSrc = BANNER_MAP[course.id];
  if (!bannerSrc && course.category && CATEGORY_MAP[course.category]) {
    bannerSrc = CATEGORY_MAP[course.category];
  }
  if (!bannerSrc) {
    const titleLower = course.title.toLowerCase();
    if (titleLower.includes('aws') || titleLower.includes('devops') || titleLower.includes('cloud')) {
      bannerSrc = '/course-banners/aws-devops.svg';
    } else if (titleLower.includes('full stack') || titleLower.includes('react') || titleLower.includes('next.js')) {
      bannerSrc = '/course-banners/fullstack-engineering.svg';
    } else if (titleLower.includes('ai') || titleLower.includes('generative') || titleLower.includes('llm')) {
      bannerSrc = '/course-banners/generative-ai-data.svg';
    } else if (titleLower.includes('security') || titleLower.includes('cyber')) {
      bannerSrc = '/course-banners/cloud-cybersecurity.svg';
    } else if (titleLower.includes('analytics') || titleLower.includes('power bi')) {
      bannerSrc = '/course-banners/python-data-analytics.svg';
    } else if (titleLower.includes('qa') || titleLower.includes('testing') || titleLower.includes('selenium')) {
      bannerSrc = '/course-banners/qa-automation-testing.svg';
    } else {
      bannerSrc = '/course-banners/aws-devops.svg';
    }
  }

  return (
    <div 
      className={`relative w-full aspect-[16/5] overflow-hidden bg-slate-950 select-none ${className}`}
      aria-hidden="true"
    >
      {/* Banner Graphic with Subtle Hover Scale */}
      <img
        src={bannerSrc}
        alt={`${course.title} banner visual`}
        className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        loading="lazy"
      />

      {/* Subtle depth and lighting overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
      
      {/* Bottom subtle edge divider */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-200/20 to-transparent" />
    </div>
  );
}
