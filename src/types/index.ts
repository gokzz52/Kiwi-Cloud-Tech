export interface Course {
  id: string;
  title: string;
  slug: string;
  category: 'Cloud & DevOps' | 'Full Stack' | 'AI & Data' | 'Cybersecurity' | 'Testing';
  tag: string;
  duration: string;
  mode: 'Live Online' | 'Hybrid Bootcamp' | 'Weekend Cohort';
  level: 'Beginner to Pro' | 'Intermediate' | 'Advanced';
  rating: number;
  reviewsCount: number;
  description: string;
  skills: string[];
  modules: {
    title: string;
    topics: string[];
  }[];
  realWorldProjects: string[];
  careerRoles: string[];
  featured?: boolean;
  upcomingBatch: string;
  priceINR?: number;
  originalPriceINR?: number;
}

export interface ReferralJob {
  id: string;
  company: string;
  logo: string;
  logoUrl?: string;
  role: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Remote' | 'Hybrid';
  experienceRequired: string;
  salaryRange: string;
  verifiedReferrers: number;
  postedAgo: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  role: string;
  company: string;
  pastRole: string;
  previousCompany: string;
  hike: string;
  track: string;
  story: string;
  verifiedLinkedin?: boolean;
}

export interface Partner {
  name: string;
  type: 'academic' | 'hiring' | 'cloud';
  category?: string;
  logoText: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'Courses' | 'Referrals' | 'Hiring';
}
