import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BriefcaseBusiness,
  CalendarDays,
  CircleCheck,
  Plus,
  Search,
  Send,
  Trophy,
  X,
} from 'lucide-react';
import ApplicationForm from '../components/ApplicationForm.jsx';
import ApplicationsTable from '../components/ApplicationsTable.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Sidebar from '../components/Sidebar.jsx';
import StatCard from '../components/StatCard.jsx';
import StatusChart from '../components/StatusChart.jsx';
import UpcomingInterviews from '../components/UpcomingInterviews.jsx';
import { applicationApi, getApiError } from '../services/api.js';

const emptyStats = {
  total: 0,
  statusCounts: { Applied: 0, Assessment: 0, Interview: 0, Offer: 0, Rejected: 0 },
  upcomingInterviews: [],
};

export default function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(emptyStats);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc');
  const [formApplication, setFormApplication] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteApplication, setDeleteApplication] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const filters = useMemo(
    () => ({ search: search.trim() || undefined, status, sortBy: 'applicationDate', sortOrder }),
    [search, status, sortOrder],
  );

  const refreshStats = useCallback(async () => {
    const nextStats = await applicationApi.stats();
    setStats(nextStats);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setPageError('');
    applicationApi
      .list(filters, { signal: controller.signal })
      .then(setApplications)
      .catch((error) => {
        if (error.code !== 'ERR_CANCELED') setPageError(getApiError(error));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [filters]);

  useEffect(() => {
    let active = true;
    applicationApi.stats()
      .then((result) => { if (active) setStats(result); })
      .catch((error) => { if (active) setPageError(getApiError(error)); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function openCreate() {
    setFormApplication(null);
    setFormOpen(true);
  }

  function openEdit(application) {
    setFormApplication(application);
    setFormOpen(true);
  }

  async function saveApplication(values) {
    setSaving(true);
    try {
      if (formApplication) {
        await applicationApi.update(formApplication._id, values);
        setToast({ type: 'success', message: 'Application updated successfully.' });
      } else {
        await applicationApi.create(values);
        setToast({ type: 'success', message: 'Application added successfully.' });
      }
      setFormOpen(false);
      await Promise.all([loadCurrentApplications(), refreshStats()]);
    } catch (error) {
      setToast({ type: 'error', message: getApiError(error) });
    } finally {
      setSaving(false);
    }
  }

  async function loadCurrentApplications() {
    try {
      setApplications(await applicationApi.list(filters));
      setPageError('');
    } catch (error) {
      setPageError(getApiError(error));
    }
  }

  async function confirmDelete() {
    setDeleting(true);
    try {
      await applicationApi.remove(deleteApplication._id);
      setDeleteApplication(null);
      setToast({ type: 'success', message: 'Application deleted.' });
      await Promise.all([loadCurrentApplications(), refreshStats()]);
    } catch (error) {
      setToast({ type: 'error', message: getApiError(error) });
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content" id="overview">
        <header className="topbar">
          <div><span className="breadcrumb">Workspace <span>/</span> Overview</span><p>Welcome back. Here’s your job search at a glance.</p></div>
          <button className="button button-primary top-add-button" onClick={openCreate} type="button"><Plus size={18} />Add application</button>
        </header>

        <div className="dashboard-content">
          <section className="page-title-row">
            <div><span className="page-eyebrow">YOUR JOB SEARCH</span><h1>Application overview</h1></div>
            <button className="button button-primary mobile-add-button" onClick={openCreate} type="button"><Plus size={18} />Add application</button>
          </section>

          {pageError && (
            <div className="api-alert" role="alert">
              <span><strong>Can’t load your workspace.</strong> {pageError} Start the API and check its database connection.</span>
              <button type="button" aria-label="Dismiss error" onClick={() => setPageError('')}><X size={17} /></button>
            </div>
          )}

          <section className="stats-grid" aria-label="Application statistics">
            <StatCard label="Total applications" value={stats.total} detail="Across your job search" icon={BriefcaseBusiness} tone="indigo" />
            <StatCard label="In progress" value={(stats.statusCounts.Applied ?? 0) + (stats.statusCounts.Assessment ?? 0)} detail="Applied or assessment" icon={Send} tone="blue" />
            <StatCard label="Interviews" value={stats.statusCounts.Interview ?? 0} detail="At the interview stage" icon={CalendarDays} tone="amber" />
            <StatCard label="Offers received" value={stats.statusCounts.Offer ?? 0} detail="A reason to celebrate" icon={Trophy} tone="green" />
          </section>

          <section className="insights-grid">
            <StatusChart counts={stats.statusCounts} />
            <UpcomingInterviews interviews={stats.upcomingInterviews ?? []} />
          </section>

          <section className="panel list-panel">
            <div className="list-toolbar">
              <label className="search-field">
                <Search size={17} />
                <span className="sr-only">Search company or role</span>
                <input onChange={(event) => setSearch(event.target.value)} placeholder="Search company or role…" type="search" value={search} />
              </label>
              <div className="toolbar-filters">
                <label className="sr-only" htmlFor="status-filter">Filter by application status</label>
                <select id="status-filter" onChange={(event) => setStatus(event.target.value)} value={status}>
                  <option value="all">All statuses</option>
                  <option>Applied</option><option>Assessment</option><option>Interview</option><option>Offer</option><option>Rejected</option>
                </select>
                <button className="button button-secondary sort-button" onClick={() => setSortOrder((current) => current === 'desc' ? 'asc' : 'desc')} type="button">
                  <CalendarDays size={15} /> Date {sortOrder === 'desc' ? 'newest' : 'oldest'}
                </button>
              </div>
            </div>
            <ApplicationsTable applications={applications} loading={loading} onDelete={setDeleteApplication} onEdit={openEdit} />
          </section>

          <footer className="page-footer"><CircleCheck size={14} /> Your applications are stored in your ApplyTrack database.</footer>
        </div>
      </main>

      {formOpen && <ApplicationForm application={formApplication} onClose={() => setFormOpen(false)} onSubmit={saveApplication} saving={saving} />}
      {deleteApplication && <ConfirmDialog application={deleteApplication} deleting={deleting} onCancel={() => setDeleteApplication(null)} onConfirm={confirmDelete} />}
      {toast && <div className={`toast toast-${toast.type}`} role={toast.type === 'error' ? 'alert' : 'status'}><span>{toast.message}</span><button aria-label="Dismiss notification" onClick={() => setToast(null)} type="button"><X size={16} /></button></div>}
    </div>
  );
}
