import React from 'react';
import { Question, Option } from '../types';
import { ExplanationAccordion } from './ExplanationAccordion';

interface QuestionCardProps {
  question: Question;
  userAnswerIds: string[];
  onAnswerSelect: (optionId: string) => void;
  feedback: 'correct' | 'incorrect' | null;
  currentQuestionIndex: number;
  isExamMode: boolean;
}

const CheckIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M20 6L9 17L4 12" />
    </svg>
);


export const QuestionCard: React.FC<QuestionCardProps> = ({ question, userAnswerIds, onAnswerSelect, feedback, currentQuestionIndex, isExamMode }) => {
  const isMultipleChoice = question.questionType === 'multiple-choice';
  const showFeedback = feedback && !isExamMode;

  const handleSelect = (optionId: string) => {
    onAnswerSelect(optionId);
  };

  return (
    <div className="bg-slate-800 p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-3xl animate-fade-in">
      <p className="text-sm font-semibold text-brand-orange mb-2">Vraag {currentQuestionIndex + 1} (Pag. {question.sourcePage})</p>
      
      {question.image && (
        <div 
            className="my-4 p-4 bg-white rounded-lg flex justify-center items-center max-h-48"
            dangerouslySetInnerHTML={{ __html: question.image }}
        />
      )}

      <h2 className={`text-xl md:text-2xl font-bold text-white ${isMultipleChoice ? 'mb-2' : 'mb-6'}`}>{question.questionText}</h2>
      {isMultipleChoice && (
        <p className="text-sm text-slate-400 mb-6 italic">(Meerdere antwoorden mogelijk)</p>
      )}
      <div className="space-y-4">
        {question.options.map((option) => {
          const isSelected = userAnswerIds.includes(option.id);
          const isCorrect = question.correctAnswerIds.includes(option.id);

          let feedbackClasses = '';
          if (showFeedback) {
            if (isCorrect) {
              feedbackClasses = 'bg-green-900/50 border-green-500'; // Correct answer
            } else if (isSelected && !isCorrect) {
              feedbackClasses = 'bg-red-900/50 border-red-500'; // User selected, but wrong
            } else {
              feedbackClasses = 'bg-slate-700 border-slate-600 opacity-70'; // Not selected, and not correct
            }
          } else {
            feedbackClasses = isSelected ? 'bg-blue-900/50 border-brand-orange' : 'bg-slate-700 border-slate-600 hover:bg-slate-600/50';
          }

          return (
            <label
              key={option.id}
              className={`flex items-center p-4 rounded-lg border-2 transition-all duration-200 ${feedbackClasses} ${!!showFeedback ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <div className="flex items-center">
                <div className={`w-6 h-6 flex-shrink-0 flex items-center justify-center border-2 ${isMultipleChoice ? 'rounded' : 'rounded-full'} ${isSelected && !showFeedback ? 'bg-brand-orange border-brand-orange text-white' : 'border-slate-400'}`}>
                   {isSelected && !showFeedback && (isMultipleChoice ? <CheckIcon/> : <div className="w-3 h-3 bg-white rounded-full"></div>)}
                </div>

                <input
                    type={isMultipleChoice ? 'checkbox' : 'radio'}
                    name={`question-${question.id}`}
                    value={option.id}
                    checked={isSelected}
                    onChange={() => handleSelect(option.id)}
                    disabled={!!showFeedback}
                    className="opacity-0 w-0 h-0"
                />
                <span className="ml-4 text-slate-200 text-lg">{option.text}</span>
              </div>
            </label>
          );
        })}
      </div>
      {showFeedback && <ExplanationAccordion explanation={question.explanation} />}
    </div>
  );
};
