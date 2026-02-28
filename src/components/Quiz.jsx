import { useState } from "react";

export default function Quiz({ module }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [passed, setPassed] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (qIndex, optionIndex) => {
    if (submitted) return;
    setAnswers({ ...answers, [qIndex]: optionIndex });
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setPassed(false);
    setScore(0);
  };

  const handleSubmit = () => {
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

    if (finalScore >= 60) {
      setPassed(true);
      if (module.status !== "Completed") {
        module.status = "Completed";
        module.completedAt = new Date().toISOString();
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
              {q.q}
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
                      ? "border-brand-600 bg-brand-50/50 text-brand-900 shadow-md shadow-brand-600/5"
                      : "border-slate-100 bg-white text-slate-500 hover:border-slate-200 hover:bg-slate-50"}
                  `}
                >
                  <div className={`
                    w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors
                    ${isSelected ? "border-brand-600 bg-brand-600" : "border-slate-200 bg-white"}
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
              {passed ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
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
                <p className="text-rose-500/60 font-medium max-w-xs">You need at least 60% to pass. Don't worry, you can retry as many times as you need.</p>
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