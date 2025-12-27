import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="min-h-screen bg-[#e9e4df] p-3 md:p-6 flex">
      <Sidebar />
      <Dashboard />
    </div>
  );
}

export default App;
