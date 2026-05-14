import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Quiz from "../components/Quiz";

type ModuleApiResponse = {
  _id: string;
  title: string;
  description?: string;
  duration?: string;
  videoUrl?: string;
  questions?: Array<{
    question: string;
    options: string[];
    correctAnswer: number;
  }>;
};

type QuizModule = {
  title: string;
  duration: string;
  videoUrl: string;
  quiz: Array<{
    question: string;
    options: string[];
    answer: number;
  }>;
};

export default function ModulePage() {
  const { id } = useParams<{ id: string }>();

  const [module, setModule] = useState<ModuleApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // In current UI logic, quiz is unlocked only after marking the video watched.
  const [watched, setWatched] = useState(false);

  useEffect(() => {
        const fetchModule = async () => {
          try {
            setLoading(true);
            setNotFound(false);

            if (!id) {
              setNotFound(true);
              setModule(null);
              return;
            }

            const res = await fetch(`http://localhost:5000/api/modules/${id}`);

            if (res.status === 404) {
              setNotFound(true);
              setModule(null);
              return;
            }

            if (!res.ok) {
              throw new Error(`Failed to load module: ${res.status}`);
            }

            const data = (await res.json()) as ModuleApiResponse;
            console.log('Module data:', data);
            setModule(data);
          } catch {
            setNotFound(true);
            setModule(null);
          } finally {
            setLoading(false);
          }
        };


    fetchModule();
  }, [id]);

  const quizModule: QuizModule | null = useMemo(() => {
    if (!module) return null;

    const questions = module.questions ?? [];

    return {
      title: module.title,
      duration: module.duration ?? "",
      videoUrl: module.videoUrl ?? "",
      quiz: questions.map((q) => ({
        question: q.question,
        options: q.options,
        answer: q.correctAnswer,
      })),
    };
  }, [module]);

  const markWatched = () => {
    setWatched(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500 font-medium">Loading module...</p>
      </div>
    );
  }

  if (notFound || !module || !quizModule) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500 font-medium">Module not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 bg-slate-200 text-slate-900">
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link
              to="/dashboard"
              className="p-3 hover:bg-slate-100 rounded-2xl transition-all text-slate-400 hover:text-indigo-600 shadow-sm hover:shadow-md border border-transparent hover:border-indigo-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </Link>

            <h1 className="text-2xl font-black tracking-tight text-slate-900 truncate max-w-md">
              {module.title}
            </h1>
          </div>

          <span className="text-[10px] font-black tracking-[0.2em] uppercase px-4 py-2 rounded-xl border bg-slate-100 text-slate-600 border-slate-200">
            {watched ? "In Progress" : "Not Started"}
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 mt-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Video Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="card-premium overflow-hidden bg-slate-900 aspect-video relative">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={(() => {
                  const url = module.videoUrl ?? "";
                  // If already an embed URL, use as-is.
                  if (url.includes('youtube.com/embed/')) return url;

                  // Convert watch URL: https://www.youtube.com/watch?v=VIDEO_ID
                  const watchMatch = url.match(/[?&]v=([^&]+)/);
                  if (watchMatch?.[1]) {
                    return `https://www.youtube.com/embed/${watchMatch[1]}`;
                  }

                  // Convert youtu.be URL: https://youtu.be/VIDEO_ID
                  const shortMatch = url.match(/youtu\.be\/([^?&/]+)/);
                  if (shortMatch?.[1]) {
                    return `https://www.youtube.com/embed/${shortMatch[1]}`;
                  }

                  return url;
                })()}
                title="Training Video"
                allowFullScreen
              />
            </div>


            <div className="card-premium p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10 pb-10 border-b border-slate-100">
                <div>
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                    {module.title}
                  </h2>

                  <div className="flex items-center text-slate-400 font-bold text-sm mt-2">
                    {module.duration} Minutes of Content
                  </div>

                  {module.description && (
                    <p className="text-slate-500 leading-relaxed font-medium mt-4">
                      {module.description}
                    </p>
                  )}
                </div>

                {watched ? (
                  <div className="flex items-center bg-emerald-50 text-emerald-700 px-6 py-4 rounded-xl border border-emerald-100 font-bold text-sm">
                    Completed
                  </div>
                ) : (
                  <button
                    className="btn-primary px-8 py-4 text-sm uppercase tracking-widest"
                    onClick={markWatched}
                  >
                    Mark Watched
                  </button>
                )}
              </div>

              <div>
                <h4 className="text-lg font-black text-slate-900 mb-4">Module Overview</h4>
                <p className="text-slate-500 leading-relaxed font-medium">
                  In this session we explore important development concepts required for modern applications.
                  Watch the full training video and then complete the assessment to validate your understanding.
                </p>
              </div>
            </div>
          </div>

          {/* Quiz Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              {watched ? (
                <div className="card-premium p-8">
                  <h3 className="text-xl font-black mb-6">Quiz Assessment</h3>
                  <Quiz moduleId={id as string} module={quizModule as any} />

                </div>
              ) : (
                <div className="card-premium p-10 text-center border-dashed border-2 border-slate-200">
                  <h3 className="text-xl font-black text-slate-900 mb-3">Quiz Locked</h3>
                  <p className="text-slate-400 font-bold text-sm">Watch the training video to unlock the quiz.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

