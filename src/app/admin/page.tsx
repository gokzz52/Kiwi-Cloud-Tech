'use client';

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Search, 
  Download, 
  RefreshCw, 
  MessageSquare, 
  ShieldCheck, 
  Briefcase, 
  GraduationCap, 
  Inbox,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  Loader2,
  AlertCircle,
  KeyRound,
  UserCheck,
  CheckCircle2
} from 'lucide-react';
import { InquiryRecord, SubscriberRecord } from '@/types/inquiry';
import { MemberProfile } from '@/types/member';
import CountUp from '@/components/shared/CountUp';

interface LeadsData {
  inquiries: InquiryRecord[];
  subscribers: SubscriberRecord[];
  members?: MemberProfile[];
  counts: {
    totalInquiries: number;
    totalSubscribers: number;
    totalMembers?: number;
    programs: number;
    consulting: number;
    hiring: number;
    referrals: number;
  };
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<LeadsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [activeTab, setActiveTab] = useState<'inquiries' | 'subscribers' | 'members'>('inquiries');

  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const handleStatusChange = async (id: string, newStatus: 'NEW' | 'CONTACTED' | 'ENROLLED' | 'ARCHIVED') => {
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      if (res.ok) {
        setData((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            inquiries: prev.inquiries.map((i) => i.id === id ? { ...i, status: newStatus } : i),
          };
        });
      }
    } catch (e) {
      console.error('Failed to update status', e);
    }
  };

  const fetchLeads = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/leads', { cache: 'no-store' });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (e) {
      console.error('Failed to fetch leads', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    async function checkAuthAndLoad() {
      try {
        const checkRes = await fetch('/api/admin/check', { cache: 'no-store' });
        const checkJson = await checkRes.json();
        if (ignore) return;

        if (checkJson.authenticated) {
          setIsAuthenticated(true);
          const leadsRes = await fetch('/api/admin/leads', { cache: 'no-store' });
          if (!ignore && leadsRes.ok) {
            const leadsJson = await leadsRes.json();
            if (leadsJson.success) setData(leadsJson.data);
          }
        } else {
          setIsAuthenticated(false);
        }
      } catch (err) {
        if (!ignore) {
          setIsAuthenticated(false);
          console.error('Session check failed', err);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    checkAuthAndLoad();
    return () => {
      ignore = true;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        setLoginError(json.error || 'Invalid credentials. Please verify your username and password.');
      } else {
        setIsAuthenticated(true);
        fetchLeads();
      }
    } catch {
      setLoginError('Unable to connect to the server. Please check your network connection.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch (err) {
      console.error('Logout error', err);
    } finally {
      setIsAuthenticated(false);
      setData(null);
      setPassword('');
    }
  };

  const exportInquiriesToCSV = () => {
    if (!data?.inquiries || data.inquiries.length === 0) return;

    const headers = ['ID', 'Date (UTC)', 'Name', 'Email', 'Phone', 'Category', 'Program', 'Experience', 'Message', 'Source Page'];
    const rows = data.inquiries.map((i) => [
      i.id,
      i.createdAt,
      `"${(i.name || '').replace(/"/g, '""')}"`,
      i.email,
      `"${i.phone}"`,
      `"${(i.type || i.subject || '').replace(/"/g, '""')}"`,
      `"${(i.program || '').replace(/"/g, '""')}"`,
      `"${(i.experience || '').replace(/"/g, '""')}"`,
      `"${(i.message || '').replace(/"/g, '""')}"`,
      i.sourcePage || ''
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `KiwiCloudTech_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportMembersToCSV = () => {
    if (!data?.members || data.members.length === 0) return;

    const headers = ['Member ID', 'Name', 'Email', 'Phone', 'Interest Track', 'Status', 'Registered Date'];
    const rows = data.members.map((m) => [
      m.id,
      `"${(m.name || '').replace(/"/g, '""')}"`,
      m.email,
      `"${m.phone}"`,
      `"${(m.interestTrack || '').replace(/"/g, '""')}"`,
      m.status,
      m.createdAt,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `KiwiCloudTech_Registered_Members_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredInquiries = (data?.inquiries || []).filter((inq) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      inq.name.toLowerCase().includes(term) ||
      inq.email.toLowerCase().includes(term) ||
      inq.phone.includes(term) ||
      (inq.program && inq.program.toLowerCase().includes(term)) ||
      (inq.message && inq.message.toLowerCase().includes(term));

    const category = (inq.type || inq.subject || '').toLowerCase();
    const matchesCategory = 
      selectedCategory === 'All' ||
      (selectedCategory === 'Programs' && (category.includes('program') || category.includes('course'))) ||
      (selectedCategory === 'Consulting' && category.includes('consult')) ||
      (selectedCategory === 'Hiring' && category.includes('hire')) ||
      (selectedCategory === 'Referrals' && category.includes('referral'));

    const inqStatus = inq.status || 'NEW';
    const matchesStatus = selectedStatus === 'All' || inqStatus === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const filteredSubscribers = (data?.subscribers || []).filter((sub) => {
    return sub.email.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const filteredMembers = (data?.members || []).filter((m) => {
    const term = searchTerm.toLowerCase();
    return (
      m.name.toLowerCase().includes(term) ||
      m.email.toLowerCase().includes(term) ||
      m.phone.includes(term) ||
      (m.interestTrack && m.interestTrack.toLowerCase().includes(term))
    );
  });

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-sky-600 animate-spin" />
          <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase">Verifying Ops Portal Session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#f8fafc] via-sky-50/30 to-[#f8fafc] flex flex-col items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] p-8 sm:p-10">
            {/* Header */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-3.5">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-50 to-sky-100/80 text-sky-600 border border-sky-200/80 shadow-xs">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div className="absolute -bottom-1.5 -right-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white ring-2 ring-white shadow-xs">
                  <Lock className="w-3 h-3 text-sky-400" />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider mb-2.5">
                <span>Restricted Access</span>
              </div>

              <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">Admin Login</h1>
              <p className="text-xs text-slate-500 mt-1">
                Authorized Kiwi Cloud Tech personnel only
              </p>
            </div>

            {/* Error Message */}
            {loginError && (
              <div className="mt-6 flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200/80 text-red-700 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Admin Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. vinothravi2819@gmail.com"
                  required
                  autoFocus
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-sky-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Admin Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    required
                    className="w-full px-4 py-3 pr-10 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-sky-600 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-sky-700 hover:from-sky-700 hover:to-sky-800 disabled:opacity-60 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition flex items-center justify-center gap-2 mt-2"
              >
                {loginLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    <span>Sign In as Admin</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 bg-[#f8fafc] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200">
                <ShieldCheck className="w-3.5 h-3.5" /> Internal Operations Portal
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-1 tracking-tight">
              Admissions & Lead Management
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Live database of student inquiries, corporate consulting requests, and newsletter subscribers.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={fetchLeads}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-xs transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-sky-600' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              onClick={
                activeTab === 'members'
                  ? exportMembersToCSV
                  : exportInquiriesToCSV
              }
              disabled={
                activeTab === 'members'
                  ? !data?.members?.length
                  : !data?.inquiries?.length
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-xs font-bold text-white shadow-xs transition disabled:opacity-50 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {activeTab === 'members'
                  ? 'Export Members CSV'
                  : 'Export Leads CSV'}
              </span>
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-100/80 text-xs font-semibold text-rose-700 shadow-xs transition"
              title="Sign out of Ops Portal"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Total Leads</span>
              <Inbox className="w-4 h-4 text-sky-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              <CountUp end={data?.counts.totalInquiries ?? 0} duration={1500} />
            </p>
            <span className="text-[11px] text-slate-400">All captured inquiries</span>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Members</span>
              <UserCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              <CountUp end={data?.counts.totalMembers ?? data?.members?.length ?? 0} duration={1500} />
            </p>
            <span className="text-[11px] text-slate-400">Student accounts</span>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Consult / Hire</span>
              <Briefcase className="w-4 h-4 text-sky-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              <CountUp end={(data?.counts.consulting ?? 0) + (data?.counts.hiring ?? 0)} duration={1500} />
            </p>
            <span className="text-[11px] text-slate-400">Enterprise pipelines</span>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Subscribers</span>
              <Mail className="w-4 h-4 text-sky-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              <CountUp end={data?.counts.totalSubscribers ?? 0} duration={1500} />
            </p>
            <span className="text-[11px] text-slate-400">Newsletter audience</span>
          </div>
        </div>

        {/* Tab & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex flex-wrap items-center gap-1 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Inquiries & Leads ({data?.inquiries.length ?? 0})
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === 'members'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Registered Members ({data?.members?.length ?? 0})
            </button>
            <button
              onClick={() => setActiveTab('subscribers')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === 'subscribers'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Subscribers ({data?.subscribers.length ?? 0})
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {activeTab === 'inquiries' && (
              <>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  aria-label="Filter inquiries by category"
                  className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-700 focus:outline-none focus:border-sky-600"
                >
                  <option value="All">All Categories</option>
                  <option value="Programs">Programs & Cohorts</option>
                  <option value="Consulting">Corporate Consulting</option>
                  <option value="Hiring">Hire Talent</option>
                  <option value="Referrals">Referral Hub</option>
                </select>

                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  aria-label="Filter inquiries by status"
                  className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-700 focus:outline-none focus:border-sky-600"
                >
                  <option value="All">All Statuses</option>
                  <option value="NEW">New Leads</option>
                  <option value="CONTACTED">In Touch</option>
                  <option value="ENROLLED">Enrolled</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </>
            )}

            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, email, phone..."
                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-sky-600 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Content Table */}
        {activeTab === 'inquiries' ? (
          <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
            {filteredInquiries.length === 0 ? (
              <div className="py-16 text-center text-slate-500">
                <Inbox className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-sm font-semibold">No inquiries match your current filter.</p>
                <p className="text-xs text-slate-400 mt-1">New leads submitted from the website forms will appear here in real-time.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold text-[10px] tracking-wider">
                    <tr>
                      <th className="px-5 py-3.5">Candidate / Lead</th>
                      <th className="px-5 py-3.5">Contact Details</th>
                      <th className="px-5 py-3.5">Category & Program</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Experience & Query</th>
                      <th className="px-5 py-3.5">Received</th>
                      <th className="px-5 py-3.5 text-right">Quick Follow-Up</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredInquiries.map((inq) => {
                      const cleanPhone = inq.phone.replace(/[^0-9]/g, '');
                      const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                        `Hi ${inq.name}, thank you for reaching out to Kiwi Cloud Tech regarding ${inq.type || inq.program || 'our programs'}. How can we assist you?`
                      )}`;

                      return (
                        <tr key={inq.id} className="hover:bg-sky-50/40 transition">
                          <td className="px-5 py-4">
                            <strong className="block text-slate-950 font-bold text-xs">{inq.name}</strong>
                            <span className="text-[10px] text-slate-400 block font-mono">{inq.id}</span>
                          </td>
                          <td className="px-5 py-4 space-y-0.5">
                            <a href={`mailto:${inq.email}`} className="text-sky-700 hover:underline block font-medium">
                              {inq.email}
                            </a>
                            <span className="text-slate-600 block">{inq.phone}</span>
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-block px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 font-bold text-[11px] border border-sky-100">
                              {inq.type || inq.subject || 'General'}
                            </span>
                            {inq.program && (
                              <span className="block text-slate-600 text-[11px] mt-1 font-medium">
                                {inq.program}
                              </span>
                            )}
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={inq.status || 'NEW'}
                              onChange={(e) => handleStatusChange(inq.id, e.target.value as 'NEW' | 'CONTACTED' | 'ENROLLED' | 'ARCHIVED')}
                              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border cursor-pointer focus:outline-none transition ${
                                inq.status === 'ENROLLED'
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                  : inq.status === 'CONTACTED'
                                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                                  : inq.status === 'ARCHIVED'
                                  ? 'bg-slate-100 text-slate-600 border-slate-300'
                                  : 'bg-sky-50 text-sky-800 border-sky-300'
                              }`}
                            >
                              <option value="NEW">New Lead</option>
                              <option value="CONTACTED">In Touch</option>
                              <option value="ENROLLED">Enrolled</option>
                              <option value="ARCHIVED">Archived</option>
                            </select>
                          </td>
                          <td className="px-5 py-4 max-w-xs">
                            {inq.experience && (
                              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                                {inq.experience}
                              </span>
                            )}
                            {inq.message ? (
                              <p className="text-slate-600 text-[11px] truncate mt-0.5" title={inq.message}>
                                {inq.message}
                              </p>
                            ) : (
                              <span className="text-slate-400 italic text-[11px]">No additional message</span>
                            )}
                          </td>
                          <td className="px-5 py-4 text-slate-500 text-[11px] whitespace-nowrap">
                            {new Date(inq.createdAt).toLocaleDateString('en-IN', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                              timeZone: 'Asia/Kolkata'
                            })}
                          </td>
                          <td className="px-5 py-4 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] shadow-xs transition"
                                title="Open WhatsApp Chat"
                              >
                                <MessageSquare className="w-3 h-3" />
                                <span>WhatsApp</span>
                              </a>
                              <a
                                href={`mailto:${inq.email}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold text-[11px] transition"
                                title="Send Email"
                              >
                                <Mail className="w-3 h-3 text-slate-500" />
                              </a>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : activeTab === 'members' ? (
          <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
            {filteredMembers.length === 0 ? (
              <div className="py-16 text-center text-slate-500">
                <UserCheck className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-sm font-semibold">No registered members match your search.</p>
                <p className="text-xs text-slate-400 mt-1">Users who register at /register will be stored in this dedicated section in real-time.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold text-[10px] tracking-wider">
                    <tr>
                      <th className="px-5 py-3.5">Member</th>
                      <th className="px-5 py-3.5">Contact Details</th>
                      <th className="px-5 py-3.5">Interest Track</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Registered At</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredMembers.map((member) => {
                      const cleanPhone = (member.phone || '').replace(/[^0-9]/g, '');
                      const whatsappUrl = `https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}?text=${encodeURIComponent(
                        `Hi ${member.name}, welcome to Kiwi Cloud Tech! Our team is reaching out regarding your ${member.interestTrack} journey.`
                      )}`;

                      return (
                        <tr key={member.id} className="hover:bg-slate-50/80 transition">
                          <td className="px-5 py-4">
                            <div className="font-bold text-slate-900 text-sm">{member.name}</div>
                            <div className="font-mono text-[10px] text-slate-400 mt-0.5">{member.id}</div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="font-semibold text-slate-800">{member.email}</div>
                            <div className="text-slate-500 text-[11px] mt-0.5">{member.phone}</div>
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                              {member.interestTrack}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {member.status}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-slate-500 text-[11px] whitespace-nowrap">
                            {new Date(member.createdAt).toLocaleDateString('en-IN', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                              timeZone: 'Asia/Kolkata'
                            })}
                          </td>
                          <td className="px-5 py-4 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] shadow-xs transition"
                                title="Open WhatsApp Chat"
                              >
                                <MessageSquare className="w-3 h-3" />
                                <span>WhatsApp</span>
                              </a>
                              <a
                                href={`mailto:${member.email}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold text-[11px] transition"
                                title="Send Email"
                              >
                                <Mail className="w-3 h-3 text-slate-500" />
                              </a>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
            {filteredSubscribers.length === 0 ? (
              <div className="py-16 text-center text-slate-500">
                <Mail className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-sm font-semibold">No subscribers yet.</p>
                <p className="text-xs text-slate-400 mt-1">Visitors subscribing from the website footer will appear here.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold text-[10px] tracking-wider">
                    <tr>
                      <th className="px-5 py-3.5">Subscriber ID</th>
                      <th className="px-5 py-3.5">Email Address</th>
                      <th className="px-5 py-3.5">Subscribed Date</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSubscribers.map((sub) => (
                      <tr key={sub.id} className="hover:bg-slate-50/80 transition">
                        <td className="px-5 py-3.5 font-mono text-slate-400 text-[11px]">{sub.id}</td>
                        <td className="px-5 py-3.5 font-bold text-slate-950">{sub.email}</td>
                        <td className="px-5 py-3.5 text-slate-500 text-[11px]">
                          {new Date(sub.subscribedAt).toLocaleDateString('en-IN', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            timeZone: 'Asia/Kolkata'
                          })}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <a
                            href={`mailto:${sub.email}`}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold text-[11px]"
                          >
                            <Mail className="w-3 h-3 text-slate-500" />
                            <span>Email</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
