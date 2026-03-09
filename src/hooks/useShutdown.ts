import { useState, useCallback } from 'react';
import { invoke } from '@tauri-apps/api/core';

interface ShutdownState {
  isScheduled: boolean;
  scheduledSeconds: number;
  targetTime?: Date;
}

interface UseShutdownReturn {
  state: ShutdownState;
  isLoading: boolean;
  error: string | null;
  scheduleShutdown: (hours: number, minutes: number, seconds: number) => Promise<boolean>;
  cancelShutdown: () => Promise<boolean>;
  refreshStatus: () => Promise<void>;
}

export const useShutdown = (): UseShutdownReturn => {
  const [state, setState] = useState<ShutdownState>({
    isScheduled: false,
    scheduledSeconds: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scheduleShutdown = useCallback(
    async (hours: number, minutes: number, seconds: number): Promise<boolean> => {
      setIsLoading(true);
      setError(null);

      try {
        await invoke<string>('schedule_shutdown', {
          hours,
          minutes,
          seconds,
        });

        const totalSeconds = hours * 3600 + minutes * 60 + seconds;
        const targetTime = new Date(Date.now() + totalSeconds * 1000);

        setState({
          isScheduled: true,
          scheduledSeconds: totalSeconds,
          targetTime,
        });

        return true;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : String(err);
        setError(errorMessage);
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const cancelShutdown = useCallback(async (): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      await invoke<string>('cancel_shutdown');
      setState({
        isScheduled: false,
        scheduledSeconds: 0,
      });
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshStatus = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const isScheduled = await invoke<boolean>('is_shutdown_scheduled');
      setState((prev) => ({
        ...prev,
        isScheduled,
      }));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    state,
    isLoading,
    error,
    scheduleShutdown,
    cancelShutdown,
    refreshStatus,
  };
};
