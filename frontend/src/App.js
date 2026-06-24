import React from "react";
import "./App.css";

import IssueTable from "./components/IssueTable";
import IssueList from "./components/IssueList";
function App() {
  return (
    <div className="App">
      
      <IssueTable />
      <IssueList />
 </div>
  );
}

export default App;