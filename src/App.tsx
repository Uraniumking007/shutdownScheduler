import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { HugeiconsIcon } from '@hugeicons/react';
import { AlertCircleIcon } from '@hugeicons/core-free-icons';
import { TimeInputs } from './components/TimeInputs';
import { ScheduleActionBtn } from './components/ScheduleActionBtn';
import { TimerDisplay } from './components/TimerDisplay';
import { StatusBadge } from './components/StatusBadge';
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
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-xl">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-bold">Shutdown Scheduler</CardTitle>
          <CardDescription className="text-base">
            Schedule a system shutdown with a countdown timer
          </CardDescription>
        </CardHeader>

        <Separator />

        <CardContent className="space-y-6 pt-6">
          <StatusBadge
            isScheduled={shutdownState.isScheduled}
          />

          {error && (
            <Alert variant="destructive">
              <HugeiconsIcon icon={AlertCircleIcon} className="size-4" data-icon="inline-start" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {shutdownState.isScheduled ? (
            <TimerDisplay totalSeconds={totalSeconds} isRunning={isRunning} />
          ) : (
            <div className="space-y-4">
              <div className="space-y-2 text-center">
                <p className="text-sm font-medium text-foreground">
                  Set shutdown duration
                </p>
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

              <p className="text-xs text-center text-muted-foreground">
                Enter hours, minutes, and seconds until shutdown
              </p>
            </div>
          )}
        </CardContent>

        <Separator />

        <CardFooter className="pt-6">
          <ScheduleActionBtn
            isScheduled={shutdownState.isScheduled}
            isLoading={isLoading}
            disabled={!shutdownState.isScheduled && !isTimeValid}
            onSchedule={handleSchedule}
            onCancel={handleCancel}
          />
        </CardFooter>
      </Card>

      {shutdownState.targetTime && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2">
          <div className="bg-muted/50 backdrop-blur-sm border border-border rounded-lg px-4 py-2 text-sm">
            Shutdown at: {shutdownState.targetTime.toLocaleTimeString()}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
