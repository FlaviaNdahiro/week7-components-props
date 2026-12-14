/**
 * Displays the number of matching team members.
 *
 * @param {{ count: number }} props
 */
function MemberCount({ count }) {
  return (
    <p className="member-count" aria-live="polite">
      Showing {count} {count === 1 ? "team member" : "team members"}
    </p>
  );
}

export default MemberCount;
