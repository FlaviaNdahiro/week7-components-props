import "./App.css";
import StatusBadge from "./components/StatusBadge";

function App() {
  return (
    <main className="app">
      <h1>Week 7: Components & Props</h1>
      <p>Our first reusable React component.</p>

      <section className="demo-section">
        <h2>Team Member Status</h2>

        <div className="status-list">
          <StatusBadge status="online" />
          <StatusBadge status="offline" />
          <StatusBadge status="busy" />
        </div>
      </section>
    </main>
  );
}

export default App;
