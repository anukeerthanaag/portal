import { modules } from "../api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const completedModules = modules.filter(m => m.status === "Completed").length;
  const totalModules = modules.length;
  const progressPercent = Math.round((completedModules / totalModules) * 100);

  const statusStyles = (status) => {
    if (status === "Completed") return "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200";
    if (status === "In Progress") return "bg-amber-100 text-amber-700 ring-1 ring-amber-200";
    return "bg-slate-100 text-slate-600 ring-1 ring-slate-200";
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-50/50">
      {/* Premium Navigation */}
      <nav className="glass-effect sticky top-0 z-30 px-6 py-4 border-b border-white/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-600/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M12 14l9-5-9-5-9 5 9 5z" />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">XPERI</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-right">
              <p className="text-sm font-bold text-slate-900 leading-none">{user.name}</p>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">{user.role}</p>
            </div>
            <div className="w-12 h-12 bg-slate-200 rounded-2xl border-2 border-white shadow-sm flex items-center justify-center text-slate-500 font-bold overflow-hidden">
              <img src={`https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff&bold=true`} alt="avatar" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-10">
        <header className="mb-12 animate-fade-up">
          <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
            Welcome back, <br />
            <span className="text-brand-600">{user.name.split(' ')[0]}</span>
          </h1>
          <p className="text-lg text-slate-500 font-medium max-w-2xl">
            You've completed <span className="text-slate-900 font-bold">{completedModules} of {modules.length}</span> modules.
            Keep up the great work to reach your 2024 training goals.
          </p>
        </header>

        {/* Dynamic Progress Card */}
        <div className="card-premium p-8 mb-16 animate-fade-up animate-stagger-1 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-100 rounded-full blur-3xl -mr-32 -mt-32 opacity-50 group-hover:opacity-80 transition-opacity"></div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <span className="w-2 h-2 bg-brand-600 rounded-full mr-3 animate-ping"></span>
                Overall Learning Progress
              </h3>
              <div className="mb-4 flex items-end justify-between">
                <span className="text-6xl font-black text-slate-900 tracking-tighter">{progressPercent}%</span>
                <span className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">Completion Rate</span>
              </div>
              <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden p-1 border border-slate-200/50">
                <div
                  className="h-full bg-brand-600 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-brand-600/30"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-effect p-6 rounded-3xl text-center">
                <p className="text-3xl font-black text-slate-900 mb-1">{completedModules}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Completed</p>
              </div>
              <div className="glass-effect p-6 rounded-3xl text-center">
                <p className="text-3xl font-black text-slate-900 mb-1">{modules.length - completedModules}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Remaining</p>
              </div>
            </div>
          </div>
        </div>

        {/* Module Grid */}
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-8">Training Catalog</h3>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, index) => (
              <Link
                key={m.id}
                to={`/module/${m.id}`}
                className={`card card-hover flex flex-col p-8 group animate-fade-up`}
                style={{ animationDelay: `${0.1 * (index + 3)}s` }}
              >
                <div className="flex justify-between items-start mb-6">
                  <span className={`text-[10px] font-black tracking-[0.2em] uppercase px-3 py-1 rounded-lg border ${statusStyles(m.status)}`}>
                    {m.status}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                <h2 className="font-extrabold text-xl text-slate-900 group-hover:text-brand-600 transition-colors mb-4 leading-tight">
                  {m.title}
                </h2>

                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center text-slate-400 text-sm font-bold">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {m.duration} mins
                  </div>
                  {m.completedAt && (
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 font-black uppercase tracking-widest">
                      {new Date(m.completedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}