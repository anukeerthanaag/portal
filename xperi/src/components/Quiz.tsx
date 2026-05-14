import { useState } from "react";
import { progressAPI } from "../services/api";
import type { ModuleData } from "../modules";

interface QuizProps {
  moduleId: string;
  module: ModuleData;
}

export default function Quiz({ moduleId, module }: QuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const [submitted, setSubmitted] = useState(false);
  const [passed, setPassed] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (qIndex: number, optionIndex: number) => {
    if (submitted) return;
    setAnswers({ ...answers, [qIndex]: optionIndex });
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setPassed(false);
    setScore(0);
  };

  const handleSubmit = async () => {
    const totalQuestions = module.quiz.length;
    const answeredCount = Object.keys(answers).length;

    if (answeredCount < totalQuestions) {
      alert("Please answer all questions before submitting.");
      return;
    }

    const correct = module.quiz.filter((q, i) => answers[i] === q.answer).length;
    const finalScore = Math.round((correct / totalQuestions) * 100);

    setScore(finalScore);
    setSubmitted(true);

    setScore(finalScore);
    setSubmitted(true);

    if (finalScore >= 60) {
      setPassed(true);
      // Save to backend (completed module)
      try {
        const payload = {
          moduleId,
          progress: 100,
          completed: true,
        };

        const res = await progressAPI.saveProgress(payload);
        console.log('Progress POST response:', res.data);
      } catch (error) {
        console.error('Failed to save progress', error);
      }
    } else {
      setPassed(false);
    }
  };


  return (
    <div className="space-y-10">
      {module.quiz.map((q, i) => (
        <div key={i} className="card-premium p-8 animate-fade-up" style={{ animationDelay: `${0.1 * i}s` }}>
          <div className="flex items-start space-x-5 mb-8">
            <span className="flex-shrink-0 w-10 h-10 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center font-black text-sm shadow-inner">
              {i + 1}
            </span>
            <p className="text-xl font-bold text-slate-900 leading-tight pt-1">
              {q.question}
            </p>
          </div>

          <div className="space-y-3">
            {q.options.map((opt, j) => {
              const isSelected = answers[i] === j;
              return (
                <label
                  key={j}
                  className={`
                    flex items-center p-5 rounded-2xl border-2 cursor-pointer transition-all active:scale-[0.99]
                    ${isSelected
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900 shadow-md shadow-indigo-600/10"
                      : "border-slate-100 bg-white text-slate-500 hover:border-slate-200 hover:bg-slate-50"}

                  `}
                >
                  <div className={`
                    w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors
                    ${isSelected ? "border-indigo-600 bg-indigo-600" : "border-slate-200 bg-white"}

                  `}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white shadow-sm"></div>}
                  </div>

                  <input
                    type="radio"
                    name={`q-${i}`}
                    className="hidden"
                    checked={isSelected}
                    onChange={() => handleSelect(i, j)}
                    disabled={submitted}
                  />

                  <span className="font-bold tracking-tight">{opt}</span>
                </label>
              );
            })}
          </div>
        </div>
      ))}

      <div className="pt-10">
        {!submitted ? (
          <button
            className="btn-primary w-full py-5 text-lg font-black tracking-widest uppercase"
            onClick={handleSubmit}
          >
            Submit Assessment
          </button>
        ) : (
          <div className={`
            p-10 rounded-[2rem] border-2 bg-white flex flex-col items-center text-center gap-8 shadow-2xl
            ${passed ? "border-emerald-100 shadow-emerald-500/5" : "border-rose-100 shadow-rose-500/5"}
          `}>
            <div className={`
              w-24 h-24 rounded-[2rem] flex items-center justify-center text-white float-animation
              ${passed ? "bg-emerald-500 shadow-xl shadow-emerald-500/40" : "bg-rose-500 shadow-xl shadow-rose-500/40"}
            `}>
              {passed ? "✓" : "✕"}
            </div>

            <div className="space-y-4">
              <h3 className={`text-4xl font-black tracking-tighter ${passed ? "text-slate-900" : "text-rose-900"}`}>
                {passed ? "Assessment Passed" : "Keep Learning"}
              </h3>

              <p className={`text-lg font-bold ${passed ? "text-slate-500" : "text-rose-600"}`}>
                Final Score: <span className="text-3xl font-black text-slate-900"> {score}%</span>
              </p>

              {passed ? (
                <p className="text-slate-400 font-medium">You've successfully mastered this module!</p>
              ) : (
                <p className="text-rose-500/60 font-medium max-w-xs">
                  You need at least 60% to pass. Don't worry, you can retry.
                </p>
              )}
            </div>

            {!passed && (
              <button
                onClick={handleRetry}
                className="btn-primary px-12 py-4 bg-rose-600 shadow-rose-600/30 hover:shadow-rose-600/40"
              >
                Retry Assessment
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}