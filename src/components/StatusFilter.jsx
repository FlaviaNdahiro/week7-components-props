/**
 * Filters team members by availability.
 *
 * @param {{
 *   selectedStatus: string,
 *   onStatusChange: (status: string) => void
 * }} props
 */
function StatusFilter({ selectedStatus, onStatusChange }) {
  const statuses = ["all", "online", "offline", "busy"];

  return (
    <div className="filter-container">
      <label htmlFor="status-filter">Filter by status</label>

      <select
        id="status-filter"
        value={selectedStatus}
        onChange={(event) => onStatusChange(event.target.value)}
      >
        {statuses.map((status) => (
          <option key={status} value={status}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}

export default StatusFilter;
