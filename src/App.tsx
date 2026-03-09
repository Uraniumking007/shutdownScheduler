import { useState, useEffect, useCallback } from 'react';
import { TimeInputs } from './components/TimeInput';
import { ScheduleButton } from './components/ScheduleButton';
import { TimerDisplay } from './components/TimerDisplay';
import { StatusIndicator } from './components/StatusIndicator';
import { useShutdown } from './hooks/useShutdown';
import { useTimer } from './hooks/useTimer';
import { toSeconds, validateTime } from './utils/time';

function App() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const { state: shutdownState, isLoading, error, scheduleShutdown, cancelShutdown, refreshStatus } = useShutdown();
  const { totalSeconds, isRunning, start: startTimer, stop: stopTimer } = useTimer();

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  useEffect(() => {
    if (shutdownState.isScheduled && shutdownState.scheduledSeconds > 0) {
      startTimer(shutdownState.scheduledSeconds);
    } else {
      stopTimer();
    }
  }, [shutdownState.isScheduled, shutdownState.scheduledSeconds, startTimer, stopTimer]);

  const handleSchedule = useCallback(async () => {
    if (!validateTime(hours, minutes, seconds)) {
      alert('Please enter a valid time (between 1 second and 24 hours)');
      return;
    }

    const success = await scheduleShutdown(hours, minutes, seconds);
    if (success) {
      const totalSec = toSeconds(hours, minutes, seconds);
      startTimer(totalSec);
    }
  }, [hours, minutes, seconds, scheduleShutdown, startTimer]);

  const handleCancel = useCallback(async () => {
    const success = await cancelShutdown();
    if (success) {
      stopTimer();
      setHours(0);
      setMinutes(0);
      setSeconds(0);
    }
  }, [cancelShutdown, stopTimer]);

  const isTimeValid = validateTime(hours, minutes, seconds);

  return (
    <div className="app">
      <div className="card">
        <header className="card-header">
          <h1 className="title">Shutdown Scheduler</h1>
          <p className="subtitle">Schedule a system shutdown with a countdown timer</p>
        </header>

        <StatusIndicator
          isScheduled={shutdownState.isScheduled}
          remainingSeconds={totalSeconds}
        />

        {error && <div className="error-message">{error}</div>}

        <div className="card-body">
          {shutdownState.isScheduled ? (
            <TimerDisplay totalSeconds={totalSeconds} isRunning={isRunning} />
          ) : (
            <>
              <div className="input-section">
                <label className="input-label">Set shutdown duration</label>
                <TimeInputs
                  hours={hours}
                  minutes={minutes}
                  seconds={seconds}
                  onHoursChange={setHours}
                  onMinutesChange={setMinutes}
                  onSecondsChange={setSeconds}
                  disabled={shutdownState.isScheduled}
                />
              </div>

              <div className="hint">
                Enter hours, minutes, and seconds until shutdown
              </div>
            </>
          )}
        </div>

        <footer className="card-footer">
          <ScheduleButton
            isScheduled={shutdownState.isScheduled}
            isLoading={isLoading}
            disabled={!shutdownState.isScheduled && !isTimeValid}
            onSchedule={handleSchedule}
            onCancel={handleCancel}
          />
        </footer>
      </div>

      {shutdownState.targetTime && (
        <div className="target-time">
          Shutdown at: {shutdownState.targetTime.toLocaleTimeString()}
        </div>
      )}
    </div>
  );
}

export default App;
