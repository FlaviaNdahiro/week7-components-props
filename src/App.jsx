import "./App.css";
import StatusBadge from "./components/StatusBadge";
import Panel from "./components/Panel";

function App() {
  return (
    <main className="app">
      <h1>Week 7: Components & Props</h1>
      <p>Building reusable React components.</p>

      <Panel title="Team Member Status">
        <div className="status-list">
          <StatusBadge status="online" />
          <StatusBadge status="offline" />
          <StatusBadge status="busy" />
        </div>
      </Panel>

      <Panel title="About This Project">
        <p>
          This project demonstrates reusable components,
          props, children, and component composition in React.
        </p>
      </Panel>
    </main>
  );
}

export default App;
