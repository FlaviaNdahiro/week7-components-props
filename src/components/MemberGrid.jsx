import MemberCard from "./MemberCard";

/**
 * Displays a grid of team members.
 *
 * @param {{
 *   members: Array<{
 *     id: number,
 *     name: string,
 *     role: string,
 *     email: string,
 *     status: "online" | "offline" | "busy",
 *     avatar: string
 *   }>
 * }} props
 */
function MemberGrid({ members }) {
  if (members.length === 0) {
    return <p className="empty-message">No team members found.</p>;
  }

  return (
    <div className="member-grid">
      {members.map((member) => (
        <MemberCard key={member.id} {...member} />
      ))}
    </div>
  );
}

export default MemberGrid;
