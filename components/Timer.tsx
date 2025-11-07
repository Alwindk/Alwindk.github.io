import React, { useState, useEffect, useRef } from 'react';

interface TimerProps {
  initialMinutes: number;
  onTimeUp: () => void;
  isRunning: boolean;
}

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export const Timer: React.FC<TimerProps> = ({ initialMinutes, onTimeUp, isRunning }) => {
  const [seconds, setSeconds] = useState(initialMinutes * 60);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            onTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, onTimeUp]);
  
  useEffect(() => {
    setSeconds(initialMinutes * 60);
  }, [initialMinutes]);


  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  const timeColor = seconds < 60 ? 'text-red-400' : 'text-slate-300';

  return (
    <div className={`flex items-center font-mono text-lg font-bold p-2 rounded-md bg-slate-700/50 ${timeColor}`}>
        <ClockIcon />
        <span>{String(minutes).padStart(2, '0')}:{String(remainingSeconds).padStart(2, '0')}</span>
    </div>
  );
};
