import { useState, ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../services/api.ts";



export default function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await authAPI.login(email, password);
      const { role, token, name = email.split('@')[0] } = response.data;

      
      localStorage.setItem("user", JSON.stringify({ email, role, name }));
      localStorage.setItem("token", token);
navigate(role === "admin" ? "/admin" : "/dashboard");
    } catch (error: any) {
      alert(error.response?.data || "Login failed");
    }
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-slate-200">
      <div className="card-premium max-w-md w-full relative z-10">

        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-3">
            XPERI
          </h1>
          <p className="text-lg text-slate-600">
            Professional Training Portal
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">
              Account ID
            </label>

            <input
              className="input-field"
              placeholder="teacher@test.com"
              value={email}
              onChange={handleEmailChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">
              Secure Code
            </label>

            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={handlePasswordChange}
            />
          </div>

          <button
            className="btn-primary w-full py-4 mt-4 text-lg font-bold"
            onClick={handleLogin}
          >
            Access Portal
          </button>
        </div>
      </div>
    </div>
  );
}