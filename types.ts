export interface Option {
  id: string;
  text: string;
}

export type QuestionType = 'single-choice' | 'multiple-choice' | 'ordering';
export type QuestionTheme = 'A' | 'B' | 'C' | 'D';

export interface Question {
  id: number;
  questionText: string;
  options: Option[];
  correctAnswerIds: string[];
  sourcePage: number;
  questionType: QuestionType;
  explanation: string;
  theme: QuestionTheme;
  image?: string; // SVG content for the question image
}

export interface ThemeScore {
  theme: QuestionTheme;
  score: number;
  total: number;
}

export interface TestResult {
  date: string;
  score: number;
  totalQuestions: number;
  themeScores: ThemeScore[];
}
