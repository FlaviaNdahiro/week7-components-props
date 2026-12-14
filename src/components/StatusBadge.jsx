const statusStyles = {
  online: "status-badge status-online",
  offline: "status-badge status-offline",
  busy: "status-badge status-busy",
};

/**
 * Displays a team member's availability.
 * @param {{ status: "online" | "offline" | "busy" }} props
 */
function StatusBadge({ status }) {
  const className = statusStyles[status] ?? statusStyles.offline;

  return (
    <span className={className}>
      <span className="status-dot" aria-hidden="true"></span>
      {status}
    </span>
  );
}

export default StatusBadge;
