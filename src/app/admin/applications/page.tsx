'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Briefcase, Search, Download, ExternalLink, RefreshCw } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Application {
  id: string;
  reference_id: string;
  full_name: string;
  email: string;
  phone: string;
  college?: string | null;
  education?: string | null;
  department?: string | null;
  technical_skills?: string[] | null;
  position: string;
  linkedin_url?: string | null;
  github_url?: string | null;
  resume_url: string;
  cover_letter?: string | null;
  status: 'received' | 'under_review' | 'shortlisted' | 'interview_scheduled' | 'selected' | 'rejected';
  created_at: string;
}

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [isSupabaseConfigured, setIsSupabaseConfigured] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, []);

  async function fetchApplications() {
    setLoading(true);
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();

      const { data, error } = await supabase
        .from('job_applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setApplications(data as Application[]);
        setIsSupabaseConfigured(true);
      } else {
        setIsSupabaseConfigured(false);
      }
    } catch {
      setIsSupabaseConfigured(false);
    } finally {
      setLoading(false);
    }
  }

  const filteredApps = applications.filter((item) => {
    const matchesSearch =
      item.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.position?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.reference_id?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'received':
        return <Badge variant="info">Received</Badge>;
      case 'under_review':
        return <Badge variant="warning">Under Review</Badge>;
      case 'shortlisted':
        return <Badge variant="success">Shortlisted</Badge>;
      case 'selected':
        return <Badge variant="success">Selected</Badge>;
      case 'rejected':
        return <Badge variant="error">Rejected</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-cyan-400" />
                Job Applications &amp; Recruitment
              </h1>
              <p className="text-xs text-slate-400">Review candidate submissions, skills, and resumes</p>
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={fetchApplications} leftIcon={<RefreshCw className="h-3.5 w-3.5" />}>
            Refresh
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isSupabaseConfigured && (
          <div className="mb-6 p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-cyan-400">Database &amp; Storage Notice</h3>
              <p className="text-xs text-slate-300 mt-1">
                Candidate applications and resumes are securely sent to Supabase PostgreSQL and private Supabase Storage bucket <code className="text-cyan-300 font-mono">resumes</code>. Connect your Supabase keys to manage live applications.
              </p>
            </div>
            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-cyan-600 rounded-lg hover:bg-cyan-500 transition-colors whitespace-nowrap"
            >
              Open Supabase
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by candidate name, email, position, or reference..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-900 border border-slate-800 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'received', 'under_review', 'shortlisted', 'rejected'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-colors ${
                  statusFilter === status
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {status.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <Card variant="glass" className="overflow-hidden p-0 border border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/90 text-xs text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-6 py-3.5">Ref #</th>
                  <th className="px-6 py-3.5">Candidate</th>
                  <th className="px-6 py-3.5">Position</th>
                  <th className="px-6 py-3.5">College / Education</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Date</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-slate-500">
                      Loading applications...
                    </td>
                  </tr>
                ) : filteredApps.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-slate-500">
                      No applications found. Candidates applying via /careers will be displayed here.
                    </td>
                  </tr>
                ) : (
                  filteredApps.map((app) => (
                    <tr
                      key={app.id}
                      className="hover:bg-slate-900/40 cursor-pointer transition-colors"
                      onClick={() => setSelectedApp(app)}
                    >
                      <td className="px-6 py-4 font-mono text-xs text-cyan-400">{app.reference_id}</td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-white">{app.full_name}</div>
                        <div className="text-xs text-slate-500">{app.email}</div>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-200">{app.position}</td>
                      <td className="px-6 py-4 text-xs text-slate-400">{app.college || app.education || '—'}</td>
                      <td className="px-6 py-4">{getStatusBadge(app.status)}</td>
                      <td className="px-6 py-4 text-xs text-slate-500">
                        {app.created_at ? new Date(app.created_at).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedApp(app);
                          }}
                          className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </main>

      {/* Candidate Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-mono text-cyan-400">{selectedApp.reference_id}</span>
                <h3 className="text-xl font-bold text-white mt-1">{selectedApp.full_name}</h3>
                <p className="text-sm text-cyan-400 font-medium">{selectedApp.position}</p>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-slate-400 hover:text-white text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-6 text-xs">
              <div>
                <span className="text-slate-500 block">Email:</span>
                <a href={`mailto:${selectedApp.email}`} className="text-cyan-400 hover:underline">
                  {selectedApp.email}
                </a>
              </div>
              <div>
                <span className="text-slate-500 block">Phone:</span>
                <span className="text-white">{selectedApp.phone}</span>
              </div>
              <div>
                <span className="text-slate-500 block">College:</span>
                <span className="text-white">{selectedApp.college || '—'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Education:</span>
                <span className="text-white">{selectedApp.education || '—'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">LinkedIn:</span>
                {selectedApp.linkedin_url ? (
                  <a href={selectedApp.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                    View LinkedIn
                  </a>
                ) : '—'}
              </div>
              <div>
                <span className="text-slate-500 block">GitHub:</span>
                {selectedApp.github_url ? (
                  <a href={selectedApp.github_url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                    View GitHub
                  </a>
                ) : '—'}
              </div>
            </div>

            {/* Skills */}
            {selectedApp.technical_skills && selectedApp.technical_skills.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Technical Skills</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedApp.technical_skills.map((skill) => (
                    <span key={skill} className="px-2.5 py-1 text-xs rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Cover Letter */}
            {selectedApp.cover_letter && (
              <div className="mb-6">
                <h4 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Cover Letter</h4>
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                  {selectedApp.cover_letter}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              {selectedApp.resume_url && (
                <a
                  href={`/api/resumes?path=${encodeURIComponent(selectedApp.resume_url)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-medium text-white bg-cyan-600 rounded-xl hover:bg-cyan-500 transition-colors inline-flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>
              )}
              <Button size="sm" variant="outline" onClick={() => setSelectedApp(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
