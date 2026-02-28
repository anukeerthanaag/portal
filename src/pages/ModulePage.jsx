import { useParams, Link } from "react-router-dom";
import { modules } from "../api";
import Quiz from "../components/Quiz";
import { useState } from "react";

export default function ModulePage() {
  const { id } = useParams();
  const module = modules.find(m => m.id === parseInt(id));
  const [watched, setWatched] = useState(module.status !== "Not Started");

  const markWatched = () => {
    if (module.status === "Not Started") {
      module.status = "In Progress";
    }
    setWatched(true);
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-50/50">
      {/* Premium Header */}
      <header className="glass-effect sticky top-0 z-30 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link
              to="/dashboard"
              className="p-3 hover:bg-white rounded-2xl transition-all text-slate-400 hover:text-brand-600 shadow-sm hover:shadow-md border border-transparent hover:border-brand-100"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 truncate max-w-md">
              {module.title}
            </h1>
          </div>

          <div className={`text-[10px] font-black tracking-[0.2em] uppercase px-4 py-2 rounded-xl border ${module.status === "Completed" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-brand-50 text-brand-600 border-brand-100"}`}>
            {module.status}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 mt-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main Video Section */}
          <div className="lg:col-span-2 space-y-8 animate-fade-up">
            <div className="card-premium overflow-hidden bg-slate-900 aspect-video relative shadow-2xl shadow-slate-900/20">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={module.videoUrl}
                title="YouTube video"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>

            <div className="card-premium p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10 pb-10 border-b border-slate-100">
                <div className="space-y-3">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                    {module.title}
                  </h2>
                  <div className="flex items-center text-slate-400 font-bold text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {module.duration} Minutes of Content
                  </div>
                </div>

                <div>
                  {watched ? (
                    <div className="flex items-center space-x-3 bg-emerald-50 text-emerald-700 px-6 py-4 rounded-[1.5rem] border border-emerald-100 font-black text-sm uppercase tracking-widest">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Completed</span>
                    </div>
                  ) : (
                    <button
                      className="btn-primary flex items-center space-x-3 px-8 py-4 text-sm uppercase tracking-widest"
                      onClick={markWatched}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Mark Watched</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="prose prose-slate max-w-none">
                <h4 className="text-lg font-black text-slate-900 mb-4">Module Overview</h4>
                <p className="text-slate-500 leading-relaxed font-medium">
                  In this comprehensive session, we'll dive deep into the core concepts and patterns that drive professional development.
                  Follow along carefully and ensure you understand the architecture before proceeding to the knowledge check.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar / Quiz Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6 animate-fade-up animate-stagger-1">
              {watched ? (
                <div className="card-premium p-8">
                  <div className="flex items-center space-x-3 mb-8 text-brand-600">
                    <div className="p-3 bg-brand-50 rounded-2xl">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-black tracking-tight">Quiz Assessment</h3>
                  </div>
                  <Quiz module={module} />
                </div>
              ) : (
                <div className="card-premium p-10 text-center border-dashed border-2 border-slate-200 bg-slate-50/50">
                  <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm text-slate-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-3">Quiz Restricted</h3>
                  <p className="text-slate-400 font-bold text-sm leading-relaxed">
                    Finish the educational session above to unlock your certification quiz.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}