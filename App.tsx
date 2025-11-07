import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { VCA_QUESTIONS } from './constants/questions';
import { Question, QuestionTheme, TestResult, ThemeScore } from './types';
import { WelcomeScreen, TestMode } from './components/WelcomeScreen';
import { QuestionCard } from './components/QuestionCard';
import { OrderingQuestionCard } from './components/OrderingQuestionCard';
import { ResultsScreen } from './components/ResultsScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { Timer } from './components/Timer';
import { playCorrectSound, playIncorrectSound } from './utils/audio';
import { getTestResults, saveTestResult } from './utils/storage';
import { addIncorrectAnswer, getIncorrectlyAnsweredIds, removeCorrectAnswer } from './utils/errorTracking';

type ScreenState = 'welcome' | 'in_progress' | 'finished' | 'dashboard';
type FeedbackState = 'correct' | 'incorrect' | null;

interface TestConfig {
  questions: Question[];
  timeLimitMinutes: number | null;
  isExamMode: boolean;
}

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string[] }>({});
  const [score, setScore] = useState<number>(0);
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [testConfig, setTestConfig] = useState<TestConfig | null>(null);
  const [incorrectCount, setIncorrectCount] = useState<number>(0);

  useEffect(() => {
    // Load the initial count of incorrect questions when the app loads
    setIncorrectCount(getIncorrectlyAnsweredIds().length);
  }, []);

  const currentQuestions = useMemo(() => testConfig?.questions || [], [testConfig]);

  const updateIncorrectQuestions = (question: Question, isCorrect: boolean) => {
    if (isCorrect) {
      removeCorrectAnswer(question.id);
    } else {
      addIncorrectAnswer(question.id);
    }
  };
  
  const handleReturnToWelcome = () => {
    setIncorrectCount(getIncorrectlyAnsweredIds().length);
    setScreen('welcome');
  };

  const finishTest = useCallback(() => {
    if (!testConfig) return;

    let correctAnswers = 0;
    const themeScores: { [key in QuestionTheme]: { score: number, total: number } } = {
        A: { score: 0, total: 0 },
        B: { score: 0, total: 0 },
        C: { score: 0, total: 0 },
        D: { score: 0, total: 0 },
    };

    testConfig.questions.forEach(question => {
      const userAns = userAnswers[question.id] || [];
      const correctAns = question.correctAnswerIds;
      let isCorrect = false;

      if (question.questionType === 'ordering') {
        isCorrect = JSON.stringify(userAns) === JSON.stringify(correctAns);
      } else {
        isCorrect = JSON.stringify(userAns.sort()) === JSON.stringify([...correctAns].sort());
      }
      
      updateIncorrectQuestions(question, isCorrect);

      themeScores[question.theme].total++;
      if (isCorrect) {
        correctAnswers++;
        themeScores[question.theme].score++;
      }
    });
    
    const result: TestResult = {
      date: new Date().toISOString(),
      score: correctAnswers,
      totalQuestions: testConfig.questions.length,
      themeScores: (Object.keys(themeScores) as QuestionTheme[]).map(theme => ({
          theme,
          score: themeScores[theme].score,
          total: themeScores[theme].total
      })).filter(ts => ts.total > 0)
    };
    
    saveTestResult(result);
    setScore(correctAnswers);
    setScreen('finished');

  }, [userAnswers, testConfig]);


  const handleStartTest = useCallback((mode: TestMode) => {
    let questions: Question[] = [];
    let timeLimit: number | null = null;
    let isExam = false;

    const allQuestionsShuffled = [...VCA_QUESTIONS].sort(() => Math.random() - 0.5);

    switch (mode.type) {
      case 'EXAM':
        questions = allQuestionsShuffled.slice(0, 40);
        timeLimit = 60;
        isExam = true;
        break;
      case 'QUICK':
        questions = allQuestionsShuffled.slice(0, 20);
        break;
      case 'ALL':
        questions = allQuestionsShuffled;
        break;
      case 'THEME':
        questions = allQuestionsShuffled.filter(q => q.theme === mode.theme);
        break;
      case 'REVIEW_INCORRECT':
        const incorrectIds = getIncorrectlyAnsweredIds();
        questions = allQuestionsShuffled.filter(q => incorrectIds.includes(q.id));
        break;
    }

    setTestConfig({
      questions: questions,
      timeLimitMinutes: timeLimit,
      isExamMode: isExam
    });

    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setScore(0);
    setFeedback(null);
    setScreen('in_progress');
  }, []);

  const handleAnswerSelect = useCallback((optionId: string) => {
    if (feedback) return; 
    const currentQuestion = currentQuestions[currentQuestionIndex];
    const isMultipleChoice = currentQuestion.questionType === 'multiple-choice';
    const currentAnswers = userAnswers[currentQuestion.id] || [];

    let newAnswers: string[];

    if (isMultipleChoice) {
      newAnswers = currentAnswers.includes(optionId)
        ? currentAnswers.filter(id => id !== optionId)
        : [...currentAnswers, optionId];
    } else {
      newAnswers = [optionId];
    }
    
    setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: newAnswers }));
  }, [currentQuestionIndex, userAnswers, feedback, currentQuestions]);

  const handleOrderChange = useCallback((newOrder: string[]) => {
    if (feedback) return; 
    const currentQuestion = currentQuestions[currentQuestionIndex];
    setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: newOrder }));
  }, [currentQuestionIndex, feedback, currentQuestions]);


  const handleCheckAnswer = useCallback(() => {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    const userAns = userAnswers[currentQuestion.id] || [];
    const correctAns = currentQuestion.correctAnswerIds;
    let isCorrect = false;

    if (currentQuestion.questionType === 'ordering') {
      isCorrect = userAns.length > 0 && JSON.stringify(userAns) === JSON.stringify(correctAns);
    } else {
      isCorrect = userAns.length > 0 && JSON.stringify(userAns.sort()) === JSON.stringify([...correctAns].sort());
    }
    
    if (isCorrect) playCorrectSound();
    else playIncorrectSound();

    updateIncorrectQuestions(currentQuestion, isCorrect);
    setFeedback(isCorrect ? 'correct' : 'incorrect');
  }, [currentQuestionIndex, userAnswers, currentQuestions]);

  const handleGoToNextQuestion = useCallback(() => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setFeedback(null);
    } else {
      finishTest();
    }
  }, [currentQuestionIndex, finishTest, currentQuestions.length]);

  const handleExamNext = useCallback(() => {
     if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishTest();
    }
  }, [currentQuestionIndex, finishTest, currentQuestions.length]);


  const renderContent = () => {
    switch (screen) {
      case 'welcome':
        return <WelcomeScreen 
                  onStartTest={handleStartTest} 
                  onShowDashboard={() => setScreen('dashboard')} 
                  totalQuestions={VCA_QUESTIONS.length}
                  incorrectlyAnsweredCount={incorrectCount}
                />;
      case 'dashboard':
        return <DashboardScreen onBack={handleReturnToWelcome} />;
      case 'in_progress':
        if (!testConfig || currentQuestions.length === 0) return null;
        const currentQuestion = currentQuestions[currentQuestionIndex];
        const QuestionComponent = currentQuestion.questionType === 'ordering' ? OrderingQuestionCard : QuestionCard;
        
        const props = {
            question: currentQuestion,
            userAnswerIds: userAnswers[currentQuestion.id] || [],
            userOrder: userAnswers[currentQuestion.id] || [],
            onAnswerSelect: handleAnswerSelect,
            onOrderChange: handleOrderChange,
            feedback: feedback,
            currentQuestionIndex: currentQuestionIndex,
            isExamMode: testConfig.isExamMode
        };

        const isLastQuestion = currentQuestionIndex === currentQuestions.length - 1;

        return (
          <div className="w-full px-4 flex flex-col items-center">
             <div className="w-full max-w-3xl mb-6">
                <div className="flex justify-between items-center mb-1">
                    <div className="text-base font-medium text-blue-300">
                        <span>Voortgang: </span>
                        <span>{currentQuestionIndex + 1} / {currentQuestions.length}</span>
                    </div>
                    {testConfig.timeLimitMinutes && (
                      <Timer 
                        key={testConfig.questions[0].id} // Reset timer when questions change
                        initialMinutes={testConfig.timeLimitMinutes} 
                        onTimeUp={finishTest}
                        isRunning={screen === 'in_progress'}
                      />
                    )}
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2.5">
                    <div className="bg-brand-orange h-2.5 rounded-full" style={{ width: `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%` }}></div>
                </div>
            </div>
            
            <QuestionComponent {...props as any} />
            
            {!testConfig.isExamMode ? (
                 <button
                    onClick={feedback ? handleGoToNextQuestion : handleCheckAnswer}
                    className="mt-8 text-white font-bold py-3 px-12 rounded-lg text-lg transition-all transform hover:scale-105 bg-brand-orange hover:bg-orange-500"
                    >
                    {feedback ? (isLastQuestion ? 'Test afronden' : 'Volgende vraag') : 'Controleer antwoord'}
                </button>
            ) : (
                <button
                    onClick={handleExamNext}
                    className="mt-8 text-white font-bold py-3 px-12 rounded-lg text-lg transition-all transform hover:scale-105 bg-brand-blue hover:bg-blue-600"
                >
                    {isLastQuestion ? 'Test afronden' : 'Volgende vraag'}
                </button>
            )}
          </div>
        );
      case 'finished':
        const lastResult = getTestResults()[0];
        return <ResultsScreen 
            score={score} 
            totalQuestions={currentQuestions.length} 
            onRestart={handleReturnToWelcome} 
            questions={currentQuestions} 
            userAnswers={userAnswers}
            themeScores={lastResult?.themeScores || []}
          />;
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4">
      {renderContent()}
    </main>
  );
};

export default App;