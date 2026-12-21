import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const jobTypes = ['Full-time', 'Internship', 'Part-time', 'Contract'];
const statuses = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

function dateInput(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}

function initialValues(application) {
  return {
    companyName: application?.companyName ?? '',
    jobRole: application?.jobRole ?? '',
    location: application?.location ?? '',
    jobType: application?.jobType ?? 'Full-time',
    status: application?.status ?? 'Applied',
    applicationDate: dateInput(application?.applicationDate) || new Date().toISOString().slice(0, 10),
    interviewDate: dateInput(application?.interviewDate),
    jobUrl: application?.jobUrl ?? '',
    notes: application?.notes ?? '',
  };
}

export default function ApplicationForm({ application, saving, onClose, onSubmit }) {
  const [values, setValues] = useState(() => initialValues(application));

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && !saving) onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, saving]);

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    const payload = { ...values };
    if (!payload.interviewDate) payload.interviewDate = null;
    if (!payload.jobUrl) payload.jobUrl = '';
    onSubmit(payload);
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && !saving && onClose()}>
      <section className="modal-card form-modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-heading">
          <div><span className="modal-kicker">{application ? 'UPDATE OPPORTUNITY' : 'NEW OPPORTUNITY'}</span><h2 id="form-title">{application ? 'Edit application' : 'Add application'}</h2></div>
          <button type="button" className="icon-button" onClick={onClose} disabled={saving} aria-label="Close form"><X size={19} /></button>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <label className="field full-field">Company name <span aria-hidden="true">*</span>
              <input autoFocus autoComplete="organization" maxLength="120" name="companyName" onChange={update} required value={values.companyName} />
            </label>
            <label className="field full-field">Job role <span aria-hidden="true">*</span>
              <input autoComplete="organization-title" maxLength="120" name="jobRole" onChange={update} required value={values.jobRole} />
            </label>
            <label className="field">Location
              <input autoComplete="address-level2" maxLength="120" name="location" onChange={update} value={values.location} />
            </label>
            <label className="field">Job type
              <select name="jobType" onChange={update} value={values.jobType}>{jobTypes.map((type) => <option key={type}>{type}</option>)}</select>
            </label>
            <label className="field">Status
              <select name="status" onChange={update} value={values.status}>{statuses.map((status) => <option key={status}>{status}</option>)}</select>
            </label>
            <label className="field">Application date
              <input name="applicationDate" onChange={update} required type="date" value={values.applicationDate} />
            </label>
            <label className="field">Interview date
              <input name="interviewDate" onChange={update} type="date" value={values.interviewDate} />
            </label>
            <label className="field">Job URL
              <input maxLength="2048" name="jobUrl" onChange={update} placeholder="https://…" type="url" value={values.jobUrl} />
            </label>
            <label className="field full-field">Notes
              <textarea maxLength="2000" name="notes" onChange={update} rows="3" value={values.notes} />
            </label>
          </div>
          <div className="modal-actions">
            <button className="button button-secondary" disabled={saving} onClick={onClose} type="button">Cancel</button>
            <button className="button button-primary" disabled={saving} type="submit">{saving ? 'Saving…' : application ? 'Save changes' : 'Add application'}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
