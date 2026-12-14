import "./App.css";
import StatusBadge from "./components/StatusBadge";
import Panel from "./components/Panel";
import MemberCard from "./components/MemberCard";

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
        <div className="member-grid">
          <MemberCard
            name="Alice Johnson"
            role="Frontend Developer"
            email="alice@example.com"
            status="online"
            avatar="AJ"
          />

          <MemberCard
            name="Brian Smith"
            role="Backend Developer"
            email="brian@example.com"
            status="busy"
            avatar="BS"
          />

          <MemberCard
            name="Clara Davis"
            role="UI/UX Designer"
            email="clara@example.com"
            status="offline"
            avatar="CD"
          />
        </div>
      </Panel>
    </main>
  );
}

export default App;
