import './StatusBadge.css';

const LABELS = {
    PENDING: 'Pending',
    SIGNED: 'Signed',
    FORCE_MAJEURE: 'Force Majeure',
};

export default function StatusBadge({ status }) {
    return (
        <span className={`status-badge status-badge--${status}`}>
      {LABELS[status] || status}
    </span>
    );
}
