import { useState, useEffect, useRef, useCallback } from 'react';

interface UseTimerReturn {
  totalSeconds: number;
  isRunning: boolean;
  start: (seconds: number) => void;
  stop: () => void;
  reset: () => void;
}

export const useTimer = (): UseTimerReturn => {
  const [totalSeconds, setTotalSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const intervalRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning || !targetTimeRef.current) {
      return;
    }

    intervalRef.current = window.setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, Math.floor((targetTimeRef.current! - now) / 1000));
      setTotalSeconds(remaining);

      if (remaining <= 0) {
        stop();
      }
    }, 1000);

    const remaining = Math.max(0, Math.floor((targetTimeRef.current - Date.now()) / 1000));
    setTotalSeconds(remaining);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  const start = useCallback((seconds: number) => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    targetTimeRef.current = Date.now() + seconds * 1000;
    setIsRunning(true);
    setTotalSeconds(seconds);
  }, []);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
    targetTimeRef.current = null;
    setTotalSeconds(0);
  }, []);

  const reset = useCallback(() => {
    stop();
    setTotalSeconds(0);
  }, [stop]);

  return {
    totalSeconds,
    isRunning,
    start,
    stop,
    reset,
  };
};
