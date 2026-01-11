
import React, { useState, useEffect, useCallback } from 'react';

interface TimerProps {
  minutes: number;
  label: string;
  onComplete?: () => void;
}

const Timer: React.FC<TimerProps> = ({ minutes, label, onComplete }) => {
  const [secondsRemaining, setSecondsRemaining] = useState(minutes * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: number | undefined;
    if (isActive && secondsRemaining > 0) {
      interval = window.setInterval(() => {
        setSecondsRemaining((prev) => prev - 1);
      }, 1000);
    } else if (secondsRemaining === 0) {
      setIsActive(false);
      if (onComplete) onComplete();
      // Simple beep sound simulation
      try {
        const audio = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");
        audio.play();
      } catch (e) {
        console.warn("Audio playback failed", e);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, secondsRemaining, onComplete]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setSecondsRemaining(minutes * 60);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-3 bg-orange-50 border border-orange-200 p-3 rounded-xl shadow-sm">
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">Timer: {label}</span>
        <span className={`text-2xl font-mono font-bold ${secondsRemaining === 0 ? 'text-red-500 animate-pulse' : 'text-slate-800'}`}>
          {formatTime(secondsRemaining)}
        </span>
      </div>
      <div className="flex gap-1">
        <button
          onClick={toggleTimer}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            isActive ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' : 'bg-orange-600 text-white hover:bg-orange-700'
          }`}
        >
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetTimer}
          className="px-3 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-300 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Timer;
