import { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { progressAPI } from "../services/api";
import { ModuleName } from "../constants";
import { moduleAPI } from "../services/moduleAPI";


interface ProgressRecord {
  _id: string;
  courseName?: ModuleName; // temporary/backward compatibility
  moduleId?: string | { _id?: string };
  progress: number;
  completed: boolean;
  createdAt: string;
}


interface DisplayModule {
  courseName: ModuleName;
  progress: number;
  completed: boolean;
  date: string;
  moduleId: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [progressRecords, setProgressRecords] = useState<ProgressRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setProgressRecords([]);
    navigate('/');
  };
  
  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;
  const user = {
    name: parsedUser?.name || parsedUser?.email?.split("@")[0] || "Guest User",
    role: parsedUser?.role || "Trainee"
  } as any;

  const [modules, setModules] = useState<Array<{ _id?: string; id?: string; title?: string }>>([]);

  useEffect(() => {


    const fetchData = async () => {
      try {
        setLoading(true);
        const [progressRes, modulesRes] = await Promise.all([
          progressAPI.getMyProgress(),
          moduleAPI.getAllModules(),
        ]);

        console.log('Modules:', modulesRes.data);
        console.log('Teacher dashboard progress data:', progressRes.data);


        setProgressRecords(progressRes.data);
        setModules(modulesRes.data);
        setError('');
      } catch (err: any) {
        console.error('Failed to load progress:', err);
        setError('Failed to load progress');
        setProgressRecords([]);
        setModules([]);
      } finally {
        setLoading(false);
      }

    };

    fetchData();
  }, []);


  const progressMap = new Map(
    progressRecords.map((p) => {
      const moduleIdVal = (p as any).moduleId as any;
      // Prefer strict moduleId matching. Fallback to courseName only for legacy records.
      const key = (() => {
        if (moduleIdVal && typeof moduleIdVal === 'object') {
          return String(moduleIdVal?._id ?? moduleIdVal?.id ?? '');
        }
        if (moduleIdVal) return String(moduleIdVal);
        return String((p as any).courseName ?? '');
      })();

      return [key, p];
    })
  );





  const displayModules: DisplayModule[] = modules.map((moduleData: any) => {
    const moduleId = String(moduleData._id ?? moduleData.id);
    const progress = progressMap.get(moduleId) ?? progressMap.get((moduleData as any).title ?? '');
    return {
      courseName: (moduleData.title ?? '') as ModuleName, // kept for backward compatibility with UI text
      progress: progress ? progress.progress : 0,
      completed: progress ? progress.completed : false,
      date: progress ? new Date(progress.createdAt).toLocaleDateString() : 'Not started',
      moduleId: moduleId,
    };
  });



  const completedModules = displayModules.filter(m => m.completed).length;
  const totalModules = displayModules.length;
  const progressPercent = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;


  const statusStyles = (completed: boolean) => completed 
    ? "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200" 
    : "bg-slate-100 text-slate-600 ring-1 ring-slate-200";

  if (loading) return <div className="min-h-screen flex items-center justify-center p-8 text-lg">Loading your progress...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center p-8 text-lg text-red-500">Failed to load progress. <button onClick={() => window.location.reload()}>Retry</button></div>;

  return (
    <div className="min-h-screen pb-20 bg-slate-200 text-slate-900">


<nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30 px-6 py-4">


        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-sm">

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

            <div className="w-12 h-12 bg-gray-100 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-center text-slate-500 font-bold overflow-hidden">
              <img src={`https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff&bold=true`} alt="avatar" />
            </div>
            <button 
              onClick={handleLogout}
              className="btn-danger px-4 py-2 text-sm font-bold rounded-lg hover:shadow-md transition-all"
              title="Logout"
            >
              🚪
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-10">
        <header className="mb-12">
          <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
            Welcome back, <br />
            <span className="text-indigo-600">{user.name.split(" ")[0]}</span>

          </h1>

          <p className="text-lg text-slate-500 font-medium max-w-2xl">
            You've completed <span className="text-slate-900 font-bold">{completedModules} of {totalModules}</span> courses.
            Keep up the great work to reach your training goals.
          </p>
        </header>

        <div className="card-premium p-8 mb-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Overall Learning Progress</h3>

              <div className="mb-4 flex items-end justify-between">
                <span className="text-6xl font-black text-slate-900">{progressPercent}%</span>
                <span className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">Completion Rate</span>
              </div>

              <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden p-1">
                <div className="h-full bg-indigo-600 rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm text-center">
                <p className="text-3xl font-black text-slate-900 mb-1">{completedModules}</p>
                <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide">Completed</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm text-center">
                <p className="text-3xl font-black text-slate-900 mb-1">{totalModules - completedModules}</p>
                <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide">Remaining</p>
              </div>

            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-8">Your Progress</h3>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayModules.map((m) => (
              <Link to={`/module/${m.moduleId}`} className="card card-hover flex flex-col p-8 group">
                <span className={`text-[10px] font-black tracking-[0.2em] uppercase px-3 py-1 rounded-lg border ${statusStyles(m.completed)}`}>
                  {m.completed ? 'Completed' : (m.progress > 0 ? 'In Progress' : 'Not Started')}
                </span>

                <h2 className="font-extrabold text-xl text-slate-900 mt-4 mb-4">
                  {m.courseName}
                </h2>

                <div className="mt-auto flex items-center justify-between">
                  <span className="text-slate-400 text-sm font-bold">
                    Progress: {Math.round(m.progress)}%
                  </span>

                  <span className="text-sm text-slate-500">
                    {m.date}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
