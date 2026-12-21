import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ application, deleting, onCancel, onConfirm }) {
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && !deleting) onCancel();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleting, onCancel]);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && !deleting && onCancel()}>
      <section className="modal-card confirm-card" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-description">
        <span className="confirm-icon"><AlertTriangle size={22} /></span>
        <h2 id="delete-title">Delete this application?</h2>
        <p id="delete-description">“{application.companyName} — {application.jobRole}” will be permanently removed.</p>
        <div className="modal-actions">
          <button className="button button-secondary" disabled={deleting} onClick={onCancel} type="button">Cancel</button>
          <button className="button button-danger" disabled={deleting} onClick={onConfirm} type="button">{deleting ? 'Deleting…' : 'Delete application'}</button>
        </div>
      </section>
    </div>
  );
}
