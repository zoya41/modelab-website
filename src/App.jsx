import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import Settings from "./pages/settings";
import "./App.css";
import Calendar from "./pages/Calendar";

function App() {
  const currentPath = window.location.pathname;

  return (
    <div className="app-container">
      <Sidebar currentPath={currentPath} />

      <main className="main-content">
        {currentPath === "/" && <Dashboard />}
        {currentPath === "/tasks" && <MyTasks />}
        {currentPath === "/settings" && <Settings />}
        {currentPath === "/calendar" && <Calendar />}
      </main>
    </div>
  );
}

export default App;