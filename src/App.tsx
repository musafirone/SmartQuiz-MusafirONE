/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Level, QuizData, QuizSubmission } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuizForm } from './components/QuizForm';
import { QuizPlayer } from './components/QuizPlayer';
import { QuizResult } from './components/QuizResult';
import { AstroFrameworkViewer } from './components/AstroFrameworkViewer';
import { AlertCircle, Sparkles, CheckCircle2, Cloud, ArrowRight, Code2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'quiz' | 'framework'>('quiz');
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [submission, setSubmission] = useState<QuizSubmission | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerateQuiz = async (params: {
    level: Level;
    subject: string;
    topic: string;
    difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  }) => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error || 'Terjadi kesalahan saat membuat soal kuis.');
      }

      setQuizData(json.data);
      setSubmission(null);
      setActiveTab('quiz');
    } catch (err: any) {
      console.error('Quiz Generation Error:', err);
      setErrorMsg(err.message || 'Gagal menghubungi Gemini AI.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishQuiz = (result: {
    selectedAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>;
    score: number;
    timeSpentSeconds: number;
  }) => {
    setSubmission({
      selectedAnswers: result.selectedAnswers,
      isCompleted: true,
      score: result.score,
      timeSpentSeconds: result.timeSpentSeconds,
    });
  };

  const handleResetQuiz = () => {
    setQuizData(null);
    setSubmission(null);
    setErrorMsg(null);
  };

  const handleRetrySameQuiz = () => {
    setSubmission(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D2A26] flex flex-col antialiased selection:bg-[#5F7161] selection:text-white font-sans">
      {/* Navbar with Profile Logo */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        hasActiveQuiz={!!quizData && !submission}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Error Alert if any */}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-sm flex items-start gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <strong className="block font-bold text-rose-950">Terjadi Kesalahan:</strong>
              <span className="text-rose-800">{errorMsg}</span>
            </div>
            <button
              onClick={() => setErrorMsg(null)}
              className="text-xs px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-semibold transition"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Tab 1: Interactive Live Quiz View */}
        {activeTab === 'quiz' && (
          <div className="space-y-6">
            {!quizData ? (
              <QuizForm onGenerate={handleGenerateQuiz} isLoading={isLoading} />
            ) : !submission ? (
              <QuizPlayer
                quizData={quizData}
                onReset={handleResetQuiz}
                onFinish={handleFinishQuiz}
              />
            ) : (
              <QuizResult
                quizData={quizData}
                selectedAnswers={submission.selectedAnswers}
                score={submission.score}
                timeSpentSeconds={submission.timeSpentSeconds}
                onRetry={handleRetrySameQuiz}
                onNewQuiz={handleResetQuiz}
              />
            )}
          </div>
        )}

        {/* Tab 2: Astro.js & Cloudflare Workers Framework Files & Docs */}
        {activeTab === 'framework' && <AstroFrameworkViewer />}
      </main>

      {/* Footer with Developer Attribution @wargaminiofficial */}
      <Footer />
    </div>
  );
}
