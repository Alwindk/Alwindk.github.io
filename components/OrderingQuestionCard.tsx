import React, { useState, useEffect, useRef } from 'react';
import { Question, Option } from '../types';
import { ExplanationAccordion } from './ExplanationAccordion';

interface OrderingQuestionCardProps {
  question: Question;
  userOrder: string[];
  onOrderChange: (newOrder: string[]) => void;
  feedback: 'correct' | 'incorrect' | null;
  currentQuestionIndex: number;
  isExamMode: boolean;
}

const DragHandleIcon = () => (
    <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const CrossIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


export const OrderingQuestionCard: React.FC<OrderingQuestionCardProps> = ({ question, userOrder, onOrderChange, feedback, currentQuestionIndex, isExamMode }) => {
  const [items, setItems] = useState<Option[]>([]);
  const draggedItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);
  const showFeedback = feedback && !isExamMode;

  useEffect(() => {
    let initialItems;
    if (userOrder.length > 0) {
      initialItems = userOrder.map(id => question.options.find(opt => opt.id === id)!);
    } else {
      // Shuffle for the first time
      initialItems = [...question.options].sort(() => Math.random() - 0.5);
    }
    setItems(initialItems.filter(Boolean)); // Filter out undefined items
    if(userOrder.length === 0) {
        onOrderChange(initialItems.map(i => i.id));
    }
  }, [question.options]);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, position: number) => {
    if (showFeedback) return;
    draggedItem.current = position;
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, position: number) => {
    if (showFeedback) return;
    dragOverItem.current = position;
  };

  const handleDragEnd = () => {
    if (showFeedback) return;
    if (draggedItem.current === null || dragOverItem.current === null) return;

    const newItems = [...items];
    const draggedItemContent = newItems.splice(draggedItem.current, 1)[0];
    newItems.splice(dragOverItem.current, 0, draggedItemContent);
    draggedItem.current = null;
    dragOverItem.current = null;
    setItems(newItems);
    onOrderChange(newItems.map(item => item.id));
  };
  
  return (
    <div className="bg-slate-800 p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-3xl animate-fade-in">
        <p className="text-sm font-semibold text-brand-orange mb-2">Vraag {currentQuestionIndex + 1} (Pag. {question.sourcePage})</p>
        <h2 className="text-xl md:text-2xl font-bold text-white mb-6">{question.questionText}</h2>
        <p className="text-slate-400 mb-4">Sleep de items in de juiste volgorde.</p>
        <div className="space-y-3">
            {items.map((item, index) => {
                const isCorrectPosition = question.correctAnswerIds[index] === item.id;
                let feedbackBorder = 'border-slate-600';
                if (showFeedback) {
                    feedbackBorder = isCorrectPosition ? 'border-green-500' : 'border-red-500';
                }

                return (
                    <div
                        key={item.id}
                        className={`flex items-center justify-between bg-slate-700 p-4 rounded-lg border-2 ${feedbackBorder} ${!showFeedback ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'}`}
                        draggable={!showFeedback}
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragEnter={(e) => handleDragEnter(e, index)}
                        onDragOver={(e) => e.preventDefault()}
                        onDragEnd={handleDragEnd}
                    >
                        <div className="flex items-center">
                            {!showFeedback && <DragHandleIcon />}
                            <span className="ml-4 text-slate-200 text-lg">{item.text}</span>
                        </div>
                        {showFeedback && (isCorrectPosition ? <CheckIcon /> : <CrossIcon />)}
                    </div>
                );
            })}
        </div>
        {showFeedback && <ExplanationAccordion explanation={question.explanation} />}
    </div>
  );
};
