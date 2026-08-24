import React, { useState, useEffect } from 'react';
import { QuizData, QuizQuestion } from '../types';
import {
  CheckCircle,
  XCircle,
  Clock,
  Award,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Share2,
  Check,
} from 'lucide-react';

interface QuizPlayerProps {
  quizData: QuizData;
  onReset: () => void;
  onFinish: (result: {
    selectedAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>;
    score: number;
    timeSpentSeconds: number;
  }) => void;
}

export const QuizPlayer: React.FC<QuizPlayerProps> = ({ quizData, onReset, onFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [seconds, setSeconds] = useState<number>(0);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQ: QuizQuestion = quizData.questions[currentQuestionIndex];
  const totalQuestions = quizData.questions.length;

  const handleSelectOption = (optKey: 'A' | 'B' | 'C' | 'D') => {
    if (selectedAnswers[currentQuestionIndex]) return; // prevent changing answer

    const nextAnswers = {
      ...selectedAnswers,
      [currentQuestionIndex]: optKey,
    };
    setSelectedAnswers(nextAnswers);
  };

  const correctCount = quizData.questions.filter(
    (q, idx) => selectedAnswers[idx] && selectedAnswers[idx] === q.correctAnswer
  ).length;

  const currentAnswer = selectedAnswers[currentQuestionIndex];
  const hasAnsweredCurrent = !!currentAnswer;
  const isCurrentCorrect = currentAnswer === currentQ.correctAnswer;

  const handleFinishQuiz = () => {
    const score = Math.round((correctCount / totalQuestions) * 100);
    onFinish({
      selectedAnswers,
      score,
      timeSpentSeconds: seconds,
    });
  };

  const handleCopyQuestion = () => {
    const text = `Soal ${currentQuestionIndex + 1}: ${currentQ.question}\nA. ${currentQ.options.A}\nB. ${currentQ.options.B}\nC. ${currentQ.options.C}\nD. ${currentQ.options.D}\nKunci: ${currentQ.correctAnswer}\nPembahasan: ${currentQ.explanation}`;
    navigator.clipboard.writeText(text);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Quiz Top Info Bar */}
      <div className="bg-white border border-[#D0C9C0] rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6EAD3]">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#5F7161] text-white">
                Jenjang: {quizData.level}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E6EAD3] text-[#5F7161] border border-[#D0C9C0]">
                {quizData.subject}
              </span>
              {quizData.difficulty && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#A68A64]/15 text-[#6D4C3D] border border-[#A68A64]/30">
                  {quizData.difficulty}
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#5F7161] tracking-tight">
              {quizData.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#6D4C3D] mt-0.5">Topik: {quizData.topic}</p>
          </div>

          {/* Live Score & Timer Metrics */}
          <div className="flex items-center gap-4 sm:gap-6 bg-[#FDFBF7] px-5 py-3 rounded-2xl border border-[#D0C9C0] self-start sm:self-auto shadow-inner">
            <div className="flex items-center gap-2.5 text-[#6D4C3D]">
              <Clock className="w-4 h-4 text-[#5F7161]" />
              <div>
                <div className="text-[10px] text-[#A68A64] uppercase font-bold tracking-wider">Waktu</div>
                <div className="text-xs sm:text-sm font-mono font-bold text-[#2D2A26]">{formatTime(seconds)}</div>
              </div>
            </div>

            <div className="h-8 w-px bg-[#D0C9C0]" />

            <div className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-[#5F7161]" />
              <div>
                <div className="text-[10px] text-[#A68A64] uppercase font-bold tracking-wider">Skor Saat Ini</div>
                <div className="text-xs sm:text-sm font-black text-[#5F7161]">
                  {correctCount} / {totalQuestions}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Question Selector Pills */}
        <div className="pt-4 flex items-center justify-between gap-2 overflow-x-auto pb-1">
          <div className="flex items-center gap-2">
            {quizData.questions.map((q, idx) => {
              const ans = selectedAnswers[idx];
              const isAnswered = !!ans;
              const isAnsCorrect = ans === q.correctAnswer;
              const isCurrent = idx === currentQuestionIndex;

              let pillClass = 'bg-[#FDFBF7] border-[#D0C9C0] text-[#6D4C3D] hover:border-[#5F7161] hover:bg-white';
              if (isCurrent) {
                pillClass = 'ring-2 ring-[#5F7161] bg-[#E6EAD3] text-[#5F7161] font-bold border-[#5F7161]';
              }
              if (isAnswered) {
                if (isAnsCorrect) {
                  pillClass = isCurrent
                    ? 'ring-2 ring-[#5F7161] bg-[#5F7161] text-white font-bold border-[#5F7161]'
                    : 'bg-[#E6EAD3] text-[#5F7161] border-[#5F7161] font-bold';
                } else {
                  pillClass = isCurrent
                    ? 'ring-2 ring-rose-500 bg-rose-500 text-white font-bold border-rose-500'
                    : 'bg-rose-50 text-rose-800 border-rose-300 font-bold';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border text-xs sm:text-sm flex items-center justify-center transition-all relative ${pillClass}`}
                >
                  <span>{idx + 1}</span>
                  {isAnswered && (
                    <span
                      className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border border-white ${
                        isAnsCorrect ? 'bg-[#5F7161]' : 'bg-rose-500'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#6D4C3D] hover:text-[#5F7161] px-3.5 py-2 rounded-xl bg-[#FDFBF7] border border-[#D0C9C0] hover:bg-white transition shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ganti Topik</span>
          </button>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-white border border-[#D0C9C0] rounded-3xl p-6 sm:p-8 shadow-sm">
        {/* Question Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="px-3.5 py-1 rounded-full bg-[#5F7161] text-white font-bold text-xs uppercase tracking-wider">
              SOAL {currentQuestionIndex + 1} / {totalQuestions}
            </span>
            {quizData.difficulty && (
              <span className="px-3 py-1 rounded-full bg-[#E6EAD3] text-[#5F7161] font-bold text-xs uppercase">
                {quizData.difficulty}
              </span>
            )}
            {hasAnsweredCurrent && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
                  isCurrentCorrect
                    ? 'bg-[#E6EAD3] text-[#5F7161] border border-[#5F7161]'
                    : 'bg-rose-50 text-rose-800 border border-rose-300'
                }`}
              >
                {isCurrentCorrect ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-[#5F7161]" /> Jawaban Benar! 🎉
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5 text-rose-600" /> Jawaban Salah
                  </>
                )}
              </span>
            )}
          </div>

          <button
            onClick={handleCopyQuestion}
            title="Salin soal ini"
            className="text-xs text-[#6D4C3D] hover:text-[#5F7161] flex items-center gap-1.5 bg-[#FDFBF7] border border-[#D0C9C0] px-3 py-1.5 rounded-xl hover:bg-white transition shadow-sm"
          >
            {copiedNotification ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#5F7161]" />
                <span className="text-[#5F7161] font-bold">Tersalin!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Salin Soal</span>
              </>
            )}
          </button>
        </div>

        {/* Question Text */}
        <div className="text-xl sm:text-2xl font-serif font-medium text-[#2D2A26] leading-snug mb-8">
          {currentQ.question}
        </div>

        {/* Options Grid (A, B, C, D) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
            const optionText = currentQ.options[optKey];
            const isSelected = currentAnswer === optKey;
            const isCorrectAnswer = currentQ.correctAnswer === optKey;

            let cardStyles =
              'border-2 border-[#D0C9C0] bg-[#FDFBF7] hover:border-[#5F7161] hover:bg-white text-[#2D2A26] cursor-pointer';
            let keyBadgeStyles = 'bg-[#D0C9C0] text-white';

            if (hasAnsweredCurrent) {
              if (isCorrectAnswer) {
                // Correct Answer highlighted with Sage Green & Soft Background
                cardStyles =
                  'border-2 border-[#5F7161] bg-[#E6EAD3] text-[#2D2A26] ring-2 ring-[#5F7161] shadow-sm font-semibold';
                keyBadgeStyles = 'bg-[#5F7161] text-white';
              } else if (isSelected && !isCorrectAnswer) {
                // Wrong user pick highlighted rose
                cardStyles =
                  'border-2 border-rose-500 bg-rose-50 text-rose-950 ring-2 ring-rose-400 shadow-sm';
                keyBadgeStyles = 'bg-rose-500 text-white';
              } else {
                // Other options faded
                cardStyles = 'border-[#D0C9C0] bg-[#FDFBF7] opacity-60 text-[#6D4C3D] cursor-default';
                keyBadgeStyles = 'bg-[#D0C9C0] text-[#6D4C3D]';
              }
            }

            return (
              <button
                key={optKey}
                type="button"
                id={`q${currentQuestionIndex}-opt-${optKey}`}
                disabled={hasAnsweredCurrent}
                onClick={() => handleSelectOption(optKey)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl transition-all flex items-start gap-4 ${cardStyles}`}
              >
                <div
                  className={`w-8 h-8 rounded-lg font-bold text-sm flex items-center justify-center flex-shrink-0 transition-transform ${keyBadgeStyles}`}
                >
                  {optKey}
                </div>

                <div className="flex-1 text-base leading-relaxed pt-0.5">
                  {optionText}
                </div>

                {hasAnsweredCurrent && (
                  <div className="flex-shrink-0 pt-0.5">
                    {isCorrectAnswer && <CheckCircle className="w-5 h-5 text-[#5F7161]" />}
                    {isSelected && !isCorrectAnswer && <XCircle className="w-5 h-5 text-rose-600" />}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Real-time Explanation Card */}
        {hasAnsweredCurrent && (
          <div
            className={`mt-8 p-6 rounded-r-2xl border-y border-r border-l-4 transition-all animate-fadeIn ${
              isCurrentCorrect
                ? 'bg-[#FDFBF7] border-l-[#5F7161] border-[#D0C9C0]/60'
                : 'bg-[#FFF9F5] border-l-[#A68A64] border-[#D0C9C0]/60'
            }`}
          >
            <div className="flex items-center gap-2 mb-2 font-bold text-sm">
              <Sparkles className={`w-4 h-4 ${isCurrentCorrect ? 'text-[#5F7161]' : 'text-[#A68A64]'}`} />
              <span className={isCurrentCorrect ? 'text-[#5F7161]' : 'text-[#A68A64]'}>
                {isCurrentCorrect
                  ? 'Pembahasan (Jawaban Anda Benar):'
                  : `Pembahasan (Kunci Jawaban: ${currentQ.correctAnswer}):`}
              </span>
            </div>
            <p className="text-[#6D4C3D] text-sm leading-relaxed">
              {currentQ.explanation}
            </p>
          </div>
        )}

        {/* Bottom Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-[#E6EAD3] flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={currentQuestionIndex === 0}
            onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
            className={`flex items-center gap-1.5 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition ${
              currentQuestionIndex === 0
                ? 'opacity-40 bg-[#D0C9C0] text-[#6D4C3D] cursor-not-allowed'
                : 'bg-[#D0C9C0] text-[#6D4C3D] hover:bg-[#c4bcb1]'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <div className="flex items-center gap-3">
            {currentQuestionIndex < totalQuestions - 1 ? (
              <button
                type="button"
                id="btn-next-question"
                onClick={() => setCurrentQuestionIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                className="flex items-center gap-1.5 px-7 py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#5F7161] hover:bg-[#4A574C] text-white shadow-md transition"
              >
                <span>Soal Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                id="btn-finish-quiz"
                onClick={handleFinishQuiz}
                className="flex items-center gap-1.5 px-8 py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#5F7161] hover:bg-[#4A574C] text-white shadow-md hover:shadow-lg transition scale-102"
              >
                <Award className="w-4 h-4" />
                <span>Lihat Hasil Kuis</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
