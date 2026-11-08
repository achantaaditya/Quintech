'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, Search, Filter, Clock, CheckCircle, RefreshCw, ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Enquiry {
  id: string;
  enquiry_number: string;
  full_name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  service_interested?: string | null;
  budget?: string | null;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'in_progress' | 'responded' | 'closed';
  created_at: string;
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [isSupabaseConfigured, setIsSupabaseConfigured] = useState(false);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  async function fetchEnquiries() {
    setLoading(true);
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      
      const { data, error } = await supabase
        .from('contact_enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setEnquiries(data as Enquiry[]);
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

  const filteredEnquiries = enquiries.filter((item) => {
    const matchesSearch =
      item.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.enquiry_number?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <Badge variant="info">New</Badge>;
      case 'in_progress':
        return <Badge variant="warning">In Progress</Badge>;
      case 'responded':
        return <Badge variant="success">Responded</Badge>;
      case 'closed':
        return <Badge variant="default">Closed</Badge>;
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
                <Mail className="h-5 w-5 text-blue-400" />
                Contact Enquiries
              </h1>
              <p className="text-xs text-slate-400">View and manage messages submitted via /contact</p>
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={fetchEnquiries} leftIcon={<RefreshCw className="h-3.5 w-3.5" />}>
            Refresh
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isSupabaseConfigured && (
          <div className="mb-6 p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-blue-400">Database Configuration Notice</h3>
              <p className="text-xs text-slate-300 mt-1">
                Your website is ready to store enquiries directly into Supabase PostgreSQL. Once you add your Supabase credentials to <code className="text-cyan-300 font-mono">.env.local</code> or Vercel, submissions will appear here in real time.
              </p>
            </div>
            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors whitespace-nowrap"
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
              placeholder="Search by name, email, subject, or reference number..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-900 border border-slate-800 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'new', 'in_progress', 'responded', 'closed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-colors ${
                  statusFilter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {status.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Table / List */}
        <Card variant="glass" className="overflow-hidden p-0 border border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/90 text-xs text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-6 py-3.5">Ref #</th>
                  <th className="px-6 py-3.5">Sender</th>
                  <th className="px-6 py-3.5">Subject</th>
                  <th className="px-6 py-3.5">Service</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Date</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-slate-500">
                      Loading enquiries...
                    </td>
                  </tr>
                ) : filteredEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-slate-500">
                      No enquiries found. Submissions from the contact form will appear here.
                    </td>
                  </tr>
                ) : (
                  filteredEnquiries.map((enquiry) => (
                    <tr
                      key={enquiry.id}
                      className="hover:bg-slate-900/40 cursor-pointer transition-colors"
                      onClick={() => setSelectedEnquiry(enquiry)}
                    >
                      <td className="px-6 py-4 font-mono text-xs text-blue-400">{enquiry.enquiry_number}</td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-white">{enquiry.full_name}</div>
                        <div className="text-xs text-slate-500">{enquiry.email}</div>
                      </td>
                      <td className="px-6 py-4 max-w-xs truncate text-slate-300">{enquiry.subject}</td>
                      <td className="px-6 py-4 text-xs text-slate-400">{enquiry.service_interested || 'General'}</td>
                      <td className="px-6 py-4">{getStatusBadge(enquiry.status)}</td>
                      <td className="px-6 py-4 text-xs text-slate-500">
                        {enquiry.created_at ? new Date(enquiry.created_at).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEnquiry(enquiry);
                          }}
                          className="text-xs text-blue-400 hover:text-blue-300 font-medium"
                        >
                          View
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

      {/* Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-mono text-blue-400">{selectedEnquiry.enquiry_number}</span>
                <h3 className="text-xl font-bold text-white mt-1">{selectedEnquiry.subject}</h3>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-slate-400 hover:text-white text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-6 text-xs">
              <div>
                <span className="text-slate-500 block">Name:</span>
                <span className="text-white font-medium">{selectedEnquiry.full_name}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Email:</span>
                <a href={`mailto:${selectedEnquiry.email}`} className="text-blue-400 hover:underline">
                  {selectedEnquiry.email}
                </a>
              </div>
              <div>
                <span className="text-slate-500 block">Phone:</span>
                <span className="text-white">{selectedEnquiry.phone || '—'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Company:</span>
                <span className="text-white">{selectedEnquiry.company || '—'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Service Interested:</span>
                <span className="text-cyan-400">{selectedEnquiry.service_interested || 'General'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Budget:</span>
                <span className="text-white">{selectedEnquiry.budget || '—'}</span>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Message</h4>
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                {selectedEnquiry.message}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <a
                href={`mailto:${selectedEnquiry.email}?subject=Re: ${encodeURIComponent(selectedEnquiry.subject)}`}
                className="px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-500 transition-colors inline-flex items-center gap-1.5"
              >
                <Mail className="h-3.5 w-3.5" />
                Reply by Email
              </a>
              <Button size="sm" variant="outline" onClick={() => setSelectedEnquiry(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
