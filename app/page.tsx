"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result || data.text || JSON.stringify(data));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <header className="border-b border-white/10 px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center">
            <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">AI Diabetes Risk Calculator</h1>
            <p className="text-xs text-gray-400">Prediabetes & Type 2 risk assessment</p>
          </div>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/20 font-medium">red</span>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-10 flex flex-col gap-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Know Your Diabetes Risk Profile</h2>
          <p className="text-gray-400 text-base leading-relaxed max-w-xl mx-auto">
            Enter your health metrics, family history, lifestyle factors, and lab values. The AI will assess your risk for prediabetes and Type 2 diabetes using established risk models and provide actionable prevention guidance.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="input">
              Health Profile & Risk Factors
            </label>
            <textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Examples:\n• Age: 48, BMI: 29, Waist circumference: 102cm, Physical activity: sedentary\n• Fasting glucose: 115 mg/dL, HbA1c: 5.8%, Family history: mother Type 2\n• Blood pressure: 135/85, HDL: 42mg/dL, Triglycerides: 180mg/dL\n• Diet: high processed food, sleep: 5-6hrs/night, stress: moderate-high`}
              className="w-full min-h-[140px] rounded-xl bg-gray-800/60 border border-white/10 text-white placeholder-gray-500 px-4 py-3 text-sm resize-y focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 transition-colors"
              disabled={loading}
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-6 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 disabled:bg-red-500/30 disabled:text-gray-500 text-gray-900 font-semibold text-sm transition-colors cursor-pointer"
            >
              {loading ? "Calculating Risk..." : "Calculate Diabetes Risk"}
            </button>
            {input && (
              <button
                type="button"
                onClick={() => { setInput(""); setResult(""); setError(""); }}
                className="px-6 py-2.5 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 text-sm transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {error && (
          <div className="rounded-xl bg-red-900/20 border border-red-800/40 px-4 py-3 text-sm text-red-400">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="rounded-xl bg-gray-800/50 border border-white/10 overflow-hidden">
            <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-400"></div>
              <span className="text-sm font-medium text-gray-200">Risk Assessment</span>
            </div>
            <div className="px-5 py-4 text-sm text-gray-300 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
              {result}
            </div>
          </div>
        )}

        <div className="rounded-xl bg-red-900/10 border border-red-700/20 px-4 py-3 text-xs text-red-200/70 leading-relaxed">
          <strong>⚠️ Medical Disclaimer:</strong> This tool provides educational risk assessment only — not a medical diagnosis. It is not a substitute for laboratory testing or professional medical advice. Always consult your healthcare provider for proper screening, diagnosis, and treatment of diabetes.
        </div>
      </main>
    </div>
  );
}
