'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Layers,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  User,
  Mail,
  Phone,
  Building,
  MapPin,
  ExternalLink,
  ChevronRight,
  Send,
  Shield,
  Loader2,
  Sparkles,
  ArrowLeft,
  Calendar,
  IndianRupee,
  Cpu,
  Download,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const STATUS_OPTIONS = [
  'Submitted',
  'Under Review',
  'Requirements Discussion',
  'Proposal Sent',
  'Approved',
  'In Progress',
  'Completed',
  'Rejected / Closed',
] as const;

interface AttachmentItem {
  id: string;
  file_name: string;
  file_path: string;
  file_size?: number;
  file_type?: string;
}

interface StatusHistoryItem {
  id: string;
  previous_status?: string;
  new_status: string;
  notes?: string;
  created_at: string;
}

interface UpdateItem {
  id: string;
  title: string;
  message: string;
  author_name: string;
  created_at: string;
}

interface NoteItem {
  id: string;
  note: string;
  author_name: string;
  created_at: string;
}

interface AdminProjectRequest {
  id: string;
  inquiry_number: string;
  user_id?: string;
  full_name: string;
  email: string;
  phone?: string;
  company_name?: string;
  designation?: string;
  country: string;
  city: string;
  project_name: string;
  category: string;
  description: string;
  problem_statement?: string;
  objectives?: string;
  target_audience?: string;
  expected_outcome?: string;
  technical_requirements?: string;
  preferred_technologies?: string[];
  integrations?: string;
  budget: string;
  timeline: string;
  priority: string;
  status: string;
  assigned_to?: string;
  additional_comments?: string;
  created_at: string;
  updated_at: string;
  project_attachments?: AttachmentItem[];
  project_status_history?: StatusHistoryItem[];
  project_updates?: UpdateItem[];
  internalNotes?: NoteItem[];
}

export default function AdminProjectRequestsPage() {
  const router = useRouter();
  const [requests, setRequests] = useState<AdminProjectRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedRequest, setSelectedRequest] = useState<AdminProjectRequest | null>(null);

  // Status Update Form State
  const [newStatus, setNewStatus] = useState<string>('');
  const [statusNote, setStatusNote] = useState('');
  const [assignedToInput, setAssignedToInput] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Client-Visible Update Form State
  const [updateTitle, setUpdateTitle] = useState('');
  const [updateMessage, setUpdateMessage] = useState('');
  const [isPostingUpdate, setIsPostingUpdate] = useState(false);

  // Internal Note Form State
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/project-requests');
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          router.push('/admin/login');
          return;
        }
        throw new Error('Failed to fetch requests');
      }
      const data = await res.json();
      setRequests(data.requests || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    async function initRequests() {
      try {
        const res = await fetch('/api/project-requests');
        if (!active) return;
        if (!res.ok) {
          if (res.status === 401 || res.status === 403) {
            router.push('/admin/login');
            return;
          }
          throw new Error('Failed to fetch requests');
        }
        const data = await res.json();
        if (active) {
          setRequests(data.requests || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    initRequests();
    return () => {
      active = false;
    };
  }, [router]);

  const selectRequest = async (req: AdminProjectRequest) => {
    setSelectedRequest(req);
    setNewStatus(req.status);
    setAssignedToInput(req.assigned_to || '');
    setStatusNote('');
    setStatusMessage(null);

    // Fetch full details including internal notes
    try {
      const res = await fetch(`/api/project-requests/${req.id}`);
      if (res.ok) {
        const data = await res.json();
        if (data.request) {
          setSelectedRequest(data.request);
          setNewStatus(data.request.status);
          setAssignedToInput(data.request.assigned_to || '');
        }
      }
    } catch {
      // Fallback to initial
    }
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest) return;

    setIsUpdatingStatus(true);
    setStatusMessage(null);

    try {
      const res = await fetch(`/api/project-requests/${selectedRequest.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          assignedTo: assignedToInput,
          statusNotes: statusNote,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatusMessage({ type: 'error', text: data.error || 'Failed to update status.' });
      } else {
        setStatusMessage({ type: 'success', text: 'Status and assignment updated successfully.' });
        setStatusNote('');
        fetchRequests();
        selectRequest({ ...selectedRequest, status: newStatus, assigned_to: assignedToInput });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Network error updating request.' });
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handlePostClientUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest || !updateTitle.trim() || !updateMessage.trim()) return;

    setIsPostingUpdate(true);
    try {
      const res = await fetch(`/api/project-requests/${selectedRequest.id}/updates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: updateTitle,
          message: updateMessage,
          authorName: 'Quintech Project Board',
        }),
      });

      if (res.ok) {
        setUpdateTitle('');
        setUpdateMessage('');
        selectRequest(selectedRequest);
      }
    } catch {
      // Error
    } finally {
      setIsPostingUpdate(false);
    }
  };

  const handleAddInternalNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest || !newNote.trim()) return;

    setIsAddingNote(true);
    try {
      const res = await fetch(`/api/project-requests/${selectedRequest.id}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          note: newNote,
          authorName: 'Admin',
        }),
      });

      if (res.ok) {
        setNewNote('');
        selectRequest(selectedRequest);
      }
    } catch {
      // Error
    } finally {
      setIsAddingNote(false);
    }
  };

  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const matchesSearch =
        searchTerm === '' ||
        r.inquiry_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.project_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchesCategory = categoryFilter === 'All' || r.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [requests, searchTerm, statusFilter, categoryFilter]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="bg-slate-900/80 border-b border-slate-800 px-6 py-4 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#0071E3]" />
                <span>Project Requests &amp; Inquiries</span>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-blue-500/10 text-cyan-400 border border-blue-500/20">
                  {requests.length} Total
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                Review client specifications, adjust lifecycle statuses, and issue project proposals.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              Admin Dashboard
            </Link>
            <Link
              href="/start-project"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] rounded-xl transition-all"
            >
              <span>Test Client Form</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filter & Search Bar */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Inquiry ID (PRJ-2026-...), project, client, or email..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
            />
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
            >
              <option value="All">All Statuses ({requests.length})</option>
              {STATUS_OPTIONS.map((stg) => (
                <option key={stg} value={stg}>
                  {stg}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
            >
              <option value="All">All Categories</option>
              <option value="Website Development">Website Development</option>
              <option value="Web Application">Web Application</option>
              <option value="Mobile Application">Mobile Application</option>
              <option value="Artificial Intelligence / Machine Learning">AI / ML</option>
              <option value="Generative AI / LLM Application">Generative AI / LLM</option>
              <option value="Automation Solutions">Automation Solutions</option>
              <option value="Cloud & SaaS Solutions">Cloud &amp; SaaS</option>
              <option value="Enterprise Software">Enterprise Software</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Content Layout: Inquiries Table + Detail Drawer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Table List (7 cols or full width) */}
          <div className={selectedRequest ? 'lg:col-span-7 space-y-3' : 'lg:col-span-12 space-y-3'}>
            {loading ? (
              <div className="p-16 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#0071E3] mx-auto mb-2" />
                <p className="text-xs text-slate-400">Loading project inquiries...</p>
              </div>
            ) : filteredRequests.length === 0 ? (
              <Card className="p-12 text-center bg-slate-900/60 border border-slate-800 rounded-2xl">
                <p className="text-sm font-semibold text-slate-300">No project inquiries match your filters</p>
                <p className="text-xs text-slate-500 mt-1">Try resetting the search or category filter.</p>
              </Card>
            ) : (
              filteredRequests.map((req) => {
                const isSelected = selectedRequest?.id === req.id;
                return (
                  <Card
                    key={req.id}
                    onClick={() => selectRequest(req)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-slate-900 border-[#0071E3] ring-1 ring-[#0071E3]'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-cyan-400">
                            {req.inquiry_number}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                            {req.category}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                            {req.priority}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-white">{req.project_name}</h3>
                        <p className="text-xs text-slate-400">
                          Client: <strong className="text-white">{req.full_name}</strong> &bull; {req.email} &bull; {req.city}, {req.country}
                        </p>
                      </div>

                      <div className="text-right flex flex-col items-end gap-1 flex-shrink-0">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-cyan-300 border border-blue-500/20">
                          {req.status}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {new Date(req.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </Card>
                );
              })
            )}
          </div>

          {/* Selected Request Detail Drawer (5 cols) */}
          {selectedRequest && (
            <div className="lg:col-span-5 space-y-6">
              <Card className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6 sticky top-24">
                {/* Header */}
                <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      {selectedRequest.inquiry_number}
                    </span>
                    <h2 className="text-base font-bold text-white mt-0.5">
                      {selectedRequest.project_name}
                    </h2>
                    <p className="text-[11px] text-slate-400">
                      Category: {selectedRequest.category} &bull; Priority: {selectedRequest.priority}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedRequest(null)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Close
                  </button>
                </div>

                {/* Client Contact Details */}
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1.5 text-xs">
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    Client Information
                  </p>
                  <p className="text-white font-medium">
                    {selectedRequest.full_name}
                    {selectedRequest.designation && ` (${selectedRequest.designation})`}
                  </p>
                  <p className="text-slate-400 flex items-center gap-1.5">
                    <Mail className="h-3 w-3 text-cyan-400" />
                    <a href={`mailto:${selectedRequest.email}`} className="hover:underline">
                      {selectedRequest.email}
                    </a>
                  </p>
                  {selectedRequest.phone && (
                    <p className="text-slate-400 flex items-center gap-1.5">
                      <Phone className="h-3 w-3 text-cyan-400" />
                      <a href={`tel:${selectedRequest.phone}`} className="hover:underline">
                        {selectedRequest.phone}
                      </a>
                    </p>
                  )}
                  {selectedRequest.company_name && (
                    <p className="text-slate-400 flex items-center gap-1.5">
                      <Building className="h-3 w-3 text-cyan-400" />
                      <span>{selectedRequest.company_name}</span>
                    </p>
                  )}
                  <p className="text-slate-400 flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 text-cyan-400" />
                    <span>{selectedRequest.city}, {selectedRequest.country}</span>
                  </p>
                </div>

                {/* Budget & Timeline */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Budget</span>
                    <p className="font-bold text-white mt-0.5">{selectedRequest.budget}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Timeline</span>
                    <p className="font-bold text-white mt-0.5">{selectedRequest.timeline}</p>
                  </div>
                </div>

                {/* Project Description & Specs */}
                <div className="space-y-2 text-xs">
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    Project Description
                  </p>
                  <p className="text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                    {selectedRequest.description}
                  </p>

                  {selectedRequest.technical_requirements && (
                    <>
                      <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider pt-2">
                        Technical Scope &amp; Notes
                      </p>
                      <p className="text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800 whitespace-pre-line">
                        {selectedRequest.technical_requirements}
                      </p>
                    </>
                  )}
                </div>

                {/* Status Updater Form */}
                <form onSubmit={handleUpdateStatus} className="pt-4 border-t border-slate-800 space-y-3">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Update Lifecycle Status
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-slate-500">Status</label>
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                      >
                        {STATUS_OPTIONS.map((stg) => (
                          <option key={stg} value={stg}>
                            {stg}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-500">Assignee</label>
                      <input
                        type="text"
                        value={assignedToInput}
                        onChange={(e) => setAssignedToInput(e.target.value)}
                        placeholder="Team Lead / Engineer"
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    placeholder="Status update notes / reasons (recorded in audit history)..."
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                  />

                  {statusMessage && (
                    <p
                      className={`text-xs ${
                        statusMessage.type === 'success' ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {statusMessage.text}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    fullWidth
                    disabled={isUpdatingStatus}
                    className="bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-xl text-xs"
                  >
                    {isUpdatingStatus ? 'Updating...' : 'Save Status & Assignment'}
                  </Button>
                </form>

                {/* Post Client-Visible Update */}
                <form onSubmit={handlePostClientUpdate} className="pt-4 border-t border-slate-800 space-y-2">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Post Client-Visible Update
                  </p>
                  <input
                    type="text"
                    value={updateTitle}
                    onChange={(e) => setUpdateTitle(e.target.value)}
                    placeholder="Update Title (e.g. Architecture Blueprint Ready)"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                    required
                  />
                  <Textarea
                    value={updateMessage}
                    onChange={(e) => setUpdateMessage(e.target.value)}
                    placeholder="Message visible on client's dashboard..."
                    rows={2}
                    className="text-xs"
                    required
                  />
                  <Button
                    type="submit"
                    variant="outline"
                    size="sm"
                    fullWidth
                    disabled={isPostingUpdate}
                    className="rounded-xl text-xs border-slate-700 hover:bg-slate-800"
                  >
                    {isPostingUpdate ? 'Posting...' : 'Post Client Update'}
                  </Button>
                </form>

                {/* Internal Notes */}
                <form onSubmit={handleAddInternalNote} className="pt-4 border-t border-slate-800 space-y-2">
                  <p className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                    Confidential Admin Notes (Internal Only)
                  </p>
                  <Textarea
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Private notes, cost estimations, engineering risks..."
                    rows={2}
                    className="text-xs"
                    required
                  />
                  <Button
                    type="submit"
                    variant="secondary"
                    size="sm"
                    fullWidth
                    disabled={isAddingNote}
                    className="rounded-xl text-xs bg-amber-500/10 text-amber-300 border border-amber-500/20"
                  >
                    {isAddingNote ? 'Saving...' : 'Add Internal Note'}
                  </Button>

                  {selectedRequest.internalNotes && selectedRequest.internalNotes.length > 0 && (
                    <div className="space-y-1.5 mt-2 max-h-36 overflow-y-auto">
                      {selectedRequest.internalNotes.map((n) => (
                        <div key={n.id} className="p-2 rounded bg-amber-500/5 border border-amber-500/10 text-[11px] text-amber-200">
                          <p>{n.note}</p>
                          <span className="text-[9px] text-slate-500">{new Date(n.created_at).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </form>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
