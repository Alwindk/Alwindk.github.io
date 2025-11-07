import React from 'react';
import { QuestionTheme } from '../types';

export type TestMode = 
  | { type: 'EXAM' }
  | { type: 'QUICK' }
  | { type: 'ALL' }
  | { type: 'THEME', theme: QuestionTheme }
  | { type: 'REVIEW_INCORRECT' };

interface WelcomeScreenProps {
  onStartTest: (mode: TestMode) => void;
  onShowDashboard: () => void;
  totalQuestions: number;
  incorrectlyAnsweredCount: number;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartTest, onShowDashboard, totalQuestions, incorrectlyAnsweredCount }) => {
  return (
    <div className="text-center text-white w-full max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">VCA Basisveiligheid Oefentest</h1>
      <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto">
        Kies een modus om je kennis te testen en je voor te bereiden op het examen.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Test Modes */}
        <div className="bg-slate-800 p-6 rounded-xl shadow-2xl flex flex-col items-center">
          <h2 className="text-2xl font-bold text-brand-orange mb-4">Examen Simulatie</h2>
          <p className="text-slate-400 mb-6 flex-grow">Simuleer het echte examen: 40 vragen, 60 minuten de tijd.</p>
          <button
            onClick={() => onStartTest({ type: 'EXAM' })}
            className="w-full bg-brand-orange text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-orange-500 transition-transform transform hover:scale-105"
          >
            Start Proefexamen
          </button>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl shadow-2xl flex flex-col items-center">
          <h2 className="text-2xl font-bold text-brand-orange mb-4">Oefenmodus</h2>
          <p className="text-slate-400 mb-6 flex-grow">Leer met directe feedback. Kies een korte toets of een specifiek thema.</p>
          <div className="w-full space-y-3">
             <button
              onClick={() => onStartTest({ type: 'REVIEW_INCORRECT' })}
              className="w-full bg-yellow-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-yellow-500 transition disabled:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={incorrectlyAnsweredCount === 0}
            >
              Oefen Fout Gemaakte Vragen ({incorrectlyAnsweredCount})
            </button>
             <button
              onClick={() => onStartTest({ type: 'QUICK' })}
              className="w-full bg-sky-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-sky-500 transition"
            >
              Korte Oefentoets (20 vragen)
            </button>
            <div className="grid grid-cols-2 gap-3">
               <button onClick={() => onStartTest({ type: 'THEME', theme: 'A'})} className="bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-500 transition">Thema A</button>
               <button onClick={() => onStartTest({ type: 'THEME', theme: 'B'})} className="bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-500 transition">Thema B</button>
               <button onClick={() => onStartTest({ type: 'THEME', theme: 'C'})} className="bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-500 transition">Thema C</button>
               <button onClick={() => onStartTest({ type: 'THEME', theme: 'D'})} className="bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-500 transition">Thema D</button>
            </div>
            <button
              onClick={() => onStartTest({ type: 'ALL' })}
              className="w-full bg-sky-800 text-white font-semibold py-2 px-6 rounded-lg hover:bg-sky-700 transition"
            >
              Oefen alle {totalQuestions} vragen
            </button>
          </div>
        </div>
      </div>
       <div className="mt-8">
          <button
            onClick={onShowDashboard}
            className="text-slate-300 font-bold py-2 px-6 rounded-lg hover:bg-slate-700 transition"
          >
            Mijn Prestaties
          </button>
      </div>
    </div>
  );
};