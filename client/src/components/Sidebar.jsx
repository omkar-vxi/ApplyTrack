import {
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  LayoutDashboard,
} from 'lucide-react';

const links = [
  { label: 'Overview', href: '#overview', icon: LayoutDashboard },
  { label: 'Applications', href: '#applications', icon: BriefcaseBusiness },
  { label: 'Interviews', href: '#interviews', icon: CalendarDays },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="brand" href="#overview" aria-label="ApplyTrack home">
        <span className="brand-mark"><ChartNoAxesCombined size={21} /></span>
        <span>Apply<span>Track</span></span>
      </a>
      <p className="sidebar-label">WORKSPACE</p>
      <nav aria-label="Main navigation">
        {links.map(({ label, href, icon: Icon }, index) => (
          <a
            className={`nav-link${index === 0 ? ' active' : ''}`}
            href={href}
            key={label}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="profile-avatar" aria-hidden="true">AT</div>
        <div><strong>My workspace</strong><span>Personal account</span></div>
      </div>
    </aside>
  );
}
