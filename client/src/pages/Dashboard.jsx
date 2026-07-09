import { useNavigate } from "react-router-dom";
import { useState } from "react";


import {
  LayoutDashboard,
  FilePlus,
  FileText,
  BarChart3,
  LogOut,
  UserCircle2,
  Building2,
  IndianRupee,
  Home,
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();
const [searchTerm, setSearchTerm] = useState("");
  const handleLogout = () => {
    navigate("/");
  };

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;

  const financialYear =
    month >= 4
      ? `FY ${year}-${String(year + 1).slice(-2)}`
      : `FY ${year - 1}-${String(year).slice(-2)}`;

  return (
    <div className="h-screen flex bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-gradient-to-b from-ioclBlue via-blue-900 to-ioclDark text-white shadow-2xl flex flex-col">
        {/* Logo */}
        <div className="h-20 border-b border-white/10 flex items-center px-6">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mr-4">
            <Building2 className="text-orange-300" size={28} />
          </div>

          <div>
            <h2 className="font-bold text-lg">IOCL Portal</h2>
            <p className="text-xs text-slate-300">
              Sponsorship Management
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-5 py-8 space-y-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/10 hover:bg-white/20 transition"
          >
            <LayoutDashboard size={22} />
            Dashboard
          </button>

          <button
            onClick={() => navigate("/new-entry")}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition"
          >
            <FilePlus size={22} />
            New Sponsorship
          </button>

          <button
            onClick={() => navigate("/all-entries")}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition"
          >
            <FileText size={22} />
            All Entries
          </button>

          <button
            onClick={() => navigate("/analytics")}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition"
          >
            <BarChart3 size={22} />
            Analytics
          </button>
        </nav>

        {/* Bottom User */}
        <div className="p-5 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <UserCircle2 size={40} className="text-orange-300" />
            <div>
              <p className="font-semibold">Employee User</p>
              <p className="text-sm text-slate-300">IOCL Employee</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 bg-ioclOrange hover:bg-orange-600 transition py-3 rounded-xl font-semibold"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-slate-100">
        {/* Top Navbar */}
        <header className="h-20 bg-white shadow-md flex items-center justify-between px-8 flex-shrink-0 z-20">
          <div>
            <h1 className="text-3xl font-bold text-ioclDark">
              Dashboard
            </h1>
            <p className="text-slate-500">
              Sponsorship Management Overview
            </p>
          </div>

          <div className="flex items-center gap-5">
  <input
    type="text"
    placeholder="Search Vendor, Event, Category, Office..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Enter") {
        navigate(
          `/all-entries?search=${encodeURIComponent(searchTerm)}`
        );
      }
    }}
    className="w-96 px-5 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
  />

  <button
    onClick={() => navigate("/dashboard")}
    className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-4 py-3 rounded-xl transition"
  >
    <Home size={20} />
    Home
  </button>

  <div className="flex items-center gap-3">
    <UserCircle2 size={42} className="text-ioclBlue" />
    <div>
      <p className="font-semibold text-ioclDark">
        Employee User
      </p>
      <p className="text-sm text-slate-500">
        Marketing Department
      </p>
    </div>
  </div>
</div>
        </header>

        {/* Dashboard Body */}
        <div className="flex-1 overflow-y-auto p-8 pt-10">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-ioclBlue to-blue-900 rounded-3xl p-8 text-white shadow-xl mb-8">
            <h2 className="text-4xl font-bold mb-3">
              Welcome to Sponsorship Management Portal
            </h2>
            <p className="text-lg text-slate-200 max-w-3xl">
              Manage sponsorship requests
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-4">
                <FileText className="text-ioclBlue" size={26} />
              </div>

              <h3 className="text-3xl font-bold text-ioclDark">
                128
              </h3>

              <p className="text-slate-500 mt-2">
                Total Entries
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center mb-4">
                <IndianRupee className="text-ioclOrange" size={26} />
              </div>

              <h3 className="text-3xl font-bold text-ioclDark">
                ₹42L
              </h3>

              <p className="text-slate-500 mt-2">
                Total Sponsorship Value ({financialYear})
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-ioclDark mb-6">
              Quick Actions
            </h2>

            <div className="grid grid-cols-3 gap-6">
              <button
                onClick={() => navigate("/new-entry")}
                className="p-6 rounded-2xl bg-blue-50 hover:bg-blue-100 transition text-left"
              >
                <FilePlus className="text-ioclBlue mb-4" size={28} />
                <h3 className="font-bold text-lg">Create New Request</h3>
                <p className="text-slate-500">
                  Raise a new sponsorship request
                </p>
              </button>

              <button
                onClick={() => navigate("/all-entries")}
                className="p-6 rounded-2xl bg-orange-50 hover:bg-orange-100 transition text-left"
              >
                <FileText className="text-ioclOrange mb-4" size={28} />
                <h3 className="font-bold text-lg">View All Entries</h3>
                <p className="text-slate-500">
                  Review all sponsorship requests
                </p>
              </button>

              <button
                onClick={() => navigate("/analytics")}
                className="p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition text-left"
              >
                <BarChart3 className="text-green-600 mb-4" size={28} />
                <h3 className="font-bold text-lg">Analytics Dashboard</h3>
                <p className="text-slate-500">
                  View trends and reports
                </p>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;