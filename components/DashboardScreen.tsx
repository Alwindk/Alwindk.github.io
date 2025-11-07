import React, { useEffect, useState } from 'react';
import { getTestResults } from '../utils/storage';
import { TestResult, QuestionTheme } from '../types';

interface DashboardScreenProps {
  onBack: () => void;
}

const THEME_NAMES: Record<QuestionTheme, string> = {
  A: 'Thema A: Voorbereiden & Inspecteren',
  B: 'Thema B: Werkzaamheden Uitvoeren',
  C: 'Thema C: Specifieke Gevaren',
  D: 'Thema D: Incidenten & Noodsituaties',
};

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ onBack }) => {
  const [results, setResults] = useState<TestResult[]>([]);

  useEffect(() => {
    setResults(getTestResults());
  }, []);

  const calculateOverallAverages = () => {
    const themeTotals: { [key in QuestionTheme]: { score: number; total: number } } = {
      A: { score: 0, total: 0 },
      B: { score: 0, total: 0 },
      C: { score: 0, total: 0 },
      D: { score: 0, total: 0 },
    };

    results.forEach(result => {
      result.themeScores.forEach(themeScore => {
        themeTotals[themeScore.theme].score += themeScore.score;
        themeTotals[themeScore.theme].total += themeScore.total;
      });
    });

    return (Object.keys(themeTotals) as QuestionTheme[]).map(theme => {
      const { score, total } = themeTotals[theme];
      const average = total > 0 ? Math.round((score / total) * 100) : 0;
      return { theme, average, totalQuestions: total };
    });
  };

  const overallAverages = calculateOverallAverages();

  return (
    <div className="text-white w-full max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">Mijn Prestaties</h1>
        <button
          onClick={onBack}
          className="bg-slate-700 text-white font-bold py-2 px-6 rounded-lg hover:bg-slate-600 transition"
        >
          &larr; Terug
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Overall Averages Per Theme */}
        <div className="bg-slate-800 p-6 rounded-xl shadow-2xl">
          <h2 className="text-2xl font-bold mb-4">Gemiddelde Score per Thema</h2>
          {results.length === 0 ? (
            <p className="text-slate-400">Nog geen toetsen gemaakt. Maak een toets om je voortgang te zien!</p>
          ) : (
            <div className="space-y-4">
              {overallAverages.map(({ theme, average, totalQuestions }) => (
                <div key={theme}>
                  <div className="flex justify-between mb-1">
                    <span className="text-base font-medium text-slate-300">{THEME_NAMES[theme]}</span>
                    <span className={`text-sm font-medium ${average >= 70 ? 'text-green-400' : 'text-yellow-400'}`}>{average}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2.5">
                    <div
                      className={`${average >= 70 ? 'bg-green-500' : 'bg-yellow-500'} h-2.5 rounded-full`}
                      style={{ width: `${average}%` }}
                    ></div>
                  </div>
                   <span className="text-xs font-medium text-slate-500">({totalQuestions} vragen in totaal)</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Test Scores */}
        <div className="bg-slate-800 p-6 rounded-xl shadow-2xl">
          <h2 className="text-2xl font-bold mb-4">Recente Toetsen</h2>
          {results.length === 0 ? (
             <p className="text-slate-400">Hier verschijnen de scores van je laatste 10 toetsen.</p>
          ) : (
            <ul className="space-y-3">
              {results.map((result, index) => {
                const percentage = Math.round((result.score / result.totalQuestions) * 100);
                return (
                  <li key={index} className="flex justify-between items-center bg-slate-700 p-3 rounded-md">
                    <span className="text-slate-400 text-sm">{new Date(result.date).toLocaleDateString('nl-NL')}</span>
                    <span className="text-slate-300">{result.score} / {result.totalQuestions}</span>
                    <span className={`font-bold text-lg ${percentage >= 70 ? 'text-green-400' : 'text-red-400'}`}>{percentage}%</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
