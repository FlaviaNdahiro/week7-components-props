import "./App.css";
import StatusBadge from "./components/StatusBadge";
import Panel from "./components/Panel";
import MemberGrid from "./components/MemberGrid";
import teamMembers from "./data/teamMembers";

function App() {
  return (
    <main className="app">
      <h1>Week 7: Components & Props</h1>
      <p>Building a reusable Team Directory.</p>

      <Panel title="Team Member Status">
        <div className="status-list">
          <StatusBadge status="online" />
          <StatusBadge status="offline" />
          <StatusBadge status="busy" />
        </div>
      </Panel>

      <Panel title="Team Members">
        <MemberGrid members={teamMembers} />
      </Panel>
    </main>
  );
}

export default App;
