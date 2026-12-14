import { useState } from "react";
import "./App.css";
import StatusBadge from "./components/StatusBadge";
import Panel from "./components/Panel";
import MemberGrid from "./components/MemberGrid";
import SearchBar from "./components/SearchBar";
import teamMembers from "./data/teamMembers";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMembers = teamMembers.filter((member) => {
    const searchValue = searchTerm.toLowerCase();

    return (
      member.name.toLowerCase().includes(searchValue) ||
      member.role.toLowerCase().includes(searchValue) ||
      member.email.toLowerCase().includes(searchValue)
    );
  });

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
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <MemberGrid members={filteredMembers} />
      </Panel>
    </main>
  );
}

export default App;
