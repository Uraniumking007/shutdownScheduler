import React from 'react';
import { formatRemaining } from '../utils/time';

interface TimerDisplayProps {
  totalSeconds: number;
  isRunning: boolean;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ totalSeconds, isRunning }) => {
  const timerClass = 'timer-value ' + (isRunning ? 'running' : '');

  return (
    <div className="timer-display">
      <div className="timer-label">Shutdown in</div>
      <div className={timerClass}>
        {formatRemaining(totalSeconds)}
      </div>
      {isRunning && <div className="timer-status">Timer active</div>}
    </div>
  );
};
