import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/sidebar";
import ProgressBar from "./components/ProgressBar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Settings from "./pages/settings";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div className="container">

        <Sidebar />

        <div className="content">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/history" element={<History />} />

            <Route path="/settings" element={<Settings />} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;
