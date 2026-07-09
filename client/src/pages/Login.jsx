import { useState } from "react";
import { useNavigate } from "react-router-dom";
import sprintLogo from "../assets/sprint-logo.png";
import {
  User,
  Lock,
  Headphones,
  ArrowRight,
  Shield,
  BarChart3,
  Building2,
} from "lucide-react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    localStorage.setItem(
  "approvalOffice",
  "Indian Oil Corporation Limited - Vadodara Divisional Office"
);
    e.preventDefault();

    if (!username || !password) {
      alert("Enter username and password");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-100">
      {/* Header */}
      <header className="h-16 bg-white border-b-4 border-ioclOrange shadow-md flex items-center justify-between px-10">
        <div className="flex items-center">
          <img
            src={sprintLogo}
            alt="Sprint"
            className="h-12 object-contain"
          />
        </div>

        <div className="text-right">
          <h2 className="text-xl font-bold text-ioclDark">
            Sponsorship Management Portal
          </h2>
          <p className="text-sm text-slate-500">
            Indian Oil Corporation Limited
          </p>
        </div>
      </header>

      {/* Main Layout */}
      <div className="h-[calc(100vh-64px)] flex">
        {/* Left Panel */}
        <div className="w-1/2 relative bg-gradient-to-br from-ioclBlue via-blue-900 to-ioclDark text-white overflow-hidden">
          
          {/* Background circles */}
          <div className="absolute top-20 right-20 w-72 h-72 border border-white/10 rounded-full"></div>
          <div className="absolute top-32 right-32 w-52 h-52 border border-white/10 rounded-full"></div>

          {/* Dot pattern */}
          <div className="absolute top-28 left-14 w-44 h-44 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:16px_16px]"></div>

          <div className="relative z-10 h-full flex flex-col justify-center px-16">
            <div className="mb-6">
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center">
                <Building2 size={30} className="text-orange-300" />
              </div>
            </div>

            <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-4">
              Indian Oil Corporation
            </h1>

            <h2 className="text-2xl font-semibold text-orange-300 mb-6">
              Sponsorship Management Portal
            </h2>

            <div className="w-24 h-1 bg-ioclOrange mb-8 rounded-full"></div>

            <p className="text-lg leading-8 text-slate-200 max-w-xl mb-10">
              Centralized sponsorship request creation, approval workflow,
              duplicate prevention, audit visibility, analytics, reporting,
              and compliance monitoring across all IOCL branches.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-3 gap-4 max-w-3xl">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-lg">
                <Shield className="mb-3 text-orange-300" size={28} />
                <p className="text-2xl font-bold">100%</p>
                <p className="text-sm text-slate-200">Audit Compliance</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-lg">
                <BarChart3 className="mb-3 text-orange-300" size={28} />
                <p className="text-2xl font-bold">Live</p>
                <p className="text-sm text-slate-200">Analytics Tracking</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-lg">
                <Lock className="mb-3 text-orange-300" size={28} />
                <p className="text-2xl font-bold">Secure</p>
                <p className="text-sm text-slate-200">Employee Access</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-1/2 bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 flex items-center justify-center px-10">
          <div className="w-[420px] rounded-3xl bg-white/80 backdrop-blur-2xl shadow-2xl border border-white p-8">
            
            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center shadow-lg">
                <User size={34} className="text-ioclBlue" />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-center text-ioclDark mb-2">
              Employee Login
            </h2>

            <p className="text-center text-slate-500 mb-8">
              Access the sponsorship management ecosystem
            </p>

            <form onSubmit={handleLogin}>
              {/* Username */}
              <div className="mb-5 relative">
                <User
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />

                <input
                  type="text"
                  placeholder="Enter employee ID / username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full border border-slate-300 rounded-2xl py-4 pl-14 pr-5 text-base focus:outline-none focus:ring-2 focus:ring-ioclBlue transition"
                />
              </div>

              {/* Password */}
              <div className="mb-6 relative">
                <Lock
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />

                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-slate-300 rounded-2xl py-4 pl-14 pr-5 text-base focus:outline-none focus:ring-2 focus:ring-ioclBlue transition"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-ioclOrange to-orange-500 hover:scale-[1.02] hover:shadow-[0_15px_35px_rgba(247,112,17,0.35)] transition-all duration-300 text-white py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-3"
              >
                Sign In
                <ArrowRight size={20} />
              </button>
            </form>

            {/* Footer Links */}
            <div className="flex justify-center gap-8 mt-6 text-ioclBlue text-sm font-medium">
              <button className="hover:text-blue-800 transition">
                Forgot Password?
              </button>

              <button className="flex items-center gap-2 hover:text-blue-800 transition">
                <Headphones size={16} />
                Contact IT Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;