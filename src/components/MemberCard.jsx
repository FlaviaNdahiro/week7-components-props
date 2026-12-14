import StatusBadge from "./StatusBadge";

/**
 * Displays an individual team member.
 * @param {{
 *   name: string,
 *   role: string,
 *   email: string,
 *   status: "online" | "offline" | "busy",
 *   avatar: string
 * }} props
 */
function MemberCard({ name, role, email, status, avatar }) {
  return (
    <article className="member-card">
      <div className="member-avatar" aria-hidden="true">
        {avatar}
      </div>

      <div className="member-info">
        <h3>{name}</h3>
        <p className="member-role">{role}</p>
        <p className="member-email">{email}</p>
        <StatusBadge status={status} />
      </div>
    </article>
  );
}

export default MemberCard;
