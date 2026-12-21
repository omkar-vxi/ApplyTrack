import { BriefcaseBusiness, CalendarDays, MapPin, Pencil, Trash2 } from 'lucide-react';

export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
}

export default function ApplicationsTable({
  applications,
  loading,
  onEdit,
  onDelete,
}) {
  return (
    <section className="panel applications-panel" id="applications" aria-labelledby="applications-title">
      <div className="panel-heading applications-heading">
        <div>
          <h2 id="applications-title">Your applications</h2>
          <p>Keep every opportunity moving forward</p>
        </div>
        <span className="result-count">{applications.length} shown</span>
      </div>
      {loading ? (
        <div className="table-state" role="status"><span className="spinner" />Loading applications…</div>
      ) : applications.length === 0 ? (
        <div className="table-state empty-state">
          <span className="empty-icon"><BriefcaseBusiness size={22} /></span>
          <strong>No applications found</strong>
          <span>Add your first opportunity or adjust your search.</span>
        </div>
      ) : (
        <>
          <div className="desktop-table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Company &amp; role</th>
                  <th scope="col">Type</th>
                  <th scope="col">Applied</th>
                  <th scope="col">Status</th>
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {applications.map((application) => (
                  <tr key={application._id}>
                    <td>
                      <strong className="company-name">{application.companyName}</strong>
                      <span className="secondary-line">{application.jobRole}</span>
                      {application.location && <span className="secondary-line location-line"><MapPin size={12} />{application.location}</span>}
                    </td>
                    <td>{application.jobType || 'Full-time'}</td>
                    <td>{formatDate(application.applicationDate)}</td>
                    <td><StatusBadge status={application.status} /></td>
                    <td><RowActions application={application} onEdit={onEdit} onDelete={onDelete} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mobile-application-list">
            {applications.map((application) => (
              <article className="application-card" key={application._id}>
                <div className="application-card-top">
                  <div><strong className="company-name">{application.companyName}</strong><span className="secondary-line">{application.jobRole}</span></div>
                  <StatusBadge status={application.status} />
                </div>
                <div className="application-meta"><span><CalendarDays size={14} />{formatDate(application.applicationDate)}</span><span>{application.jobType}</span></div>
                <RowActions application={application} onEdit={onEdit} onDelete={onDelete} />
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export function StatusBadge({ status }) {
  const className = (status || 'Applied').toLowerCase();
  return <span className={`status-badge status-${className}`}>{status || 'Applied'}</span>;
}

function RowActions({ application, onEdit, onDelete }) {
  return (
    <div className="row-actions">
      <button className="icon-button" type="button" onClick={() => onEdit(application)} aria-label={`Edit ${application.companyName} application`}>
        <Pencil size={16} />
      </button>
      <button className="icon-button danger-action" type="button" onClick={() => onDelete(application)} aria-label={`Delete ${application.companyName} application`}>
        <Trash2 size={16} />
      </button>
    </div>
  );
}
