export type Level = 'SD' | 'SMP' | 'SMA';

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface QuizData {
  title: string;
  level: Level;
  subject: string;
  topic: string;
  difficulty?: 'Mudah' | 'Sedang' | 'Sulit';
  questions: QuizQuestion[];
}

export interface QuizSubmission {
  selectedAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  isCompleted: boolean;
  score: number;
  timeSpentSeconds: number;
}

export interface AstroFrameworkFile {
  filename: string;
  path: string;
  language: string;
  description: string;
  content: string;
}
