import { ArrowUpRight, CalendarClock } from 'lucide-react';
import { formatDate, StatusBadge } from './ApplicationsTable.jsx';

export default function UpcomingInterviews({ interviews }) {
  return (
    <section className="panel interviews-panel" id="interviews" aria-labelledby="interviews-title">
      <div className="panel-heading">
        <div><h2 id="interviews-title">Upcoming interviews</h2><p>Your next scheduled steps</p></div>
      </div>
      {interviews.length === 0 ? (
        <div className="interview-empty"><CalendarClock size={20} /><span>No upcoming interviews scheduled.</span></div>
      ) : (
        <ul className="interview-list">
          {interviews.map((application) => (
            <li key={application._id}>
              <span className="interview-date"><strong>{new Date(application.interviewDate).toLocaleDateString(undefined, { day: '2-digit' })}</strong><small>{new Date(application.interviewDate).toLocaleDateString(undefined, { month: 'short' })}</small></span>
              <span className="interview-company"><strong>{application.companyName}</strong><small>{application.jobRole}</small></span>
              <StatusBadge status={application.status} />
              <ArrowUpRight size={16} className="interview-arrow" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
