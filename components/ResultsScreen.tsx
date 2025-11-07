import React from 'react';
import { Question, ThemeScore, QuestionTheme } from '../types';
import { ExplanationAccordion } from './ExplanationAccordion';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
  questions: Question[];
  userAnswers: { [key: number]: string[] };
  themeScores: ThemeScore[];
}

const THEME_NAMES: Record<QuestionTheme, string> = {
  A: 'Thema A: Voorbereiden & Inspecteren',
  B: 'Thema B: Werkzaamheden Uitvoeren',
  C: 'Thema C: Specifieke Gevaren',
  D: 'Thema D: Incidenten & Noodsituaties',
};

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-green-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const CrossIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart, questions, userAnswers, themeScores }) => {
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  const isAnswerCorrect = (question: Question) => {
    const userAns = userAnswers[question.id] || [];
    const correctAns = question.correctAnswerIds;
    if (question.questionType === 'ordering') {
      return JSON.stringify(userAns) === JSON.stringify(correctAns);
    }
    return JSON.stringify(userAns.sort()) === JSON.stringify([...correctAns].sort());
  };
  
  return (
    <div className="text-white w-full max-w-4xl mx-auto px-4 py-8">
      <div className="bg-slate-800 p-8 rounded-xl shadow-2xl text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Test Voltooid!</h2>
        <p className="text-slate-300 text-lg mb-4">Jouw score:</p>
        <p className={`text-6xl font-bold mb-2 ${percentage >= 70 ? 'text-green-400' : 'text-red-400'}`}>
          {percentage}%
        </p>
        <p className="text-slate-300 text-xl">{score} van de {totalQuestions} vragen correct</p>
        {percentage < 70 && <p className="text-yellow-400 mt-2">Je hebt minimaal 70% nodig om te slagen.</p>}
        <button
          onClick={onRestart}
          className="mt-8 bg-brand-orange text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-orange-500 transition-transform transform hover:scale-105"
        >
          Nieuwe Toets
        </button>
      </div>

      <div className="bg-slate-800 p-6 rounded-xl shadow-2xl mb-8">
          <h2 className="text-2xl font-bold mb-4 text-center">Score per Thema</h2>
          <div className="space-y-4">
              {themeScores.map(({ theme, score, total }) => {
                 const themePercentage = total > 0 ? Math.round((score / total) * 100) : 0;
                 return (
                    <div key={theme}>
                        <div className="flex justify-between mb-1">
                            <span className="text-base font-medium text-slate-300">{THEME_NAMES[theme]} ({score}/{total})</span>
                            <span className={`text-sm font-medium ${themePercentage >= 70 ? 'text-green-400' : 'text-yellow-400'}`}>{themePercentage}%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2.5">
                            <div
                            className={`${themePercentage >= 70 ? 'bg-green-500' : 'bg-yellow-500'} h-2.5 rounded-full`}
                            style={{ width: `${themePercentage}%` }}
                            ></div>
                        </div>
                    </div>
                )})}
            </div>
      </div>


      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-center mb-4">Antwoordoverzicht</h3>
        {questions.map((q, index) => {
          const correct = isAnswerCorrect(q);
          const userAnsIds = userAnswers[q.id] || [];
          return (
            <div key={q.id} className="bg-slate-800 p-6 rounded-lg border-l-4 border-slate-700">
              <div className="flex justify-between items-start">
                  <p className="text-lg font-semibold text-slate-200 mb-4 flex-1">{index + 1}. {q.questionText}</p>
                  {correct ? <CheckIcon /> : <CrossIcon />}
              </div>

              {q.image && (
                <div 
                    className="my-4 p-2 bg-white rounded-lg flex justify-center items-center max-h-24 w-24"
                    dangerouslySetInnerHTML={{ __html: q.image }}
                />
              )}
              
              {q.questionType === 'ordering' ? (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <h4 className="font-semibold text-slate-300 mb-2">Jouw volgorde:</h4>
                        <ol className="list-decimal list-inside space-y-2">
                            {userAnsIds.map((id, idx) => {
                                const option = q.options.find(o => o.id === id);
                                const isCorrectPosition = q.correctAnswerIds[idx] === id;
                                return (
                                  <li key={id} className={`p-2 rounded ${isCorrectPosition ? 'bg-green-900/30' : 'bg-red-900/30'}`}>
                                    {option?.text}
                                  </li>
                                );
                            })}
                        </ol>
                    </div>
                    {!correct && (
                      <div>
                          <h4 className="font-semibold text-green-300 mb-2">Correcte volgorde:</h4>
                          <ol className="list-decimal list-inside space-y-2">
                              {q.correctAnswerIds.map(id => {
                                  const option = q.options.find(o => o.id === id);
                                  return <li key={id} className="p-2 bg-slate-700 rounded">{option?.text}</li>
                              })}
                          </ol>
                      </div>
                    )}
                </div>
              ) : (
                <div className="space-y-2">
                  {q.options.map(opt => {
                    const isUserAnswer = userAnsIds.includes(opt.id);
                    const isCorrectAnswer = q.correctAnswerIds.includes(opt.id);
                    
                    let styles = "border-slate-600";
                    if (isCorrectAnswer) styles = "border-green-500 bg-green-900/30";
                    if (isUserAnswer && !isCorrectAnswer) styles = "border-red-500 bg-red-900/30";

                    return (
                      <div key={opt.id} className={`p-3 rounded border-2 ${styles}`}>
                        <p className="text-slate-300">{opt.text}</p>
                      </div>
                    );
                  })}
                </div>
              )}
               <ExplanationAccordion explanation={q.explanation} />
            </div>
          )
        })}
      </div>
    </div>
  );
};
