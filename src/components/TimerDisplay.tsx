import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { formatRemaining } from '@/utils/time';

interface TimerDisplayProps {
  totalSeconds: number;
  isRunning: boolean;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  totalSeconds,
  isRunning,
}) => {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-sm font-medium text-muted-foreground">
        Shutdown in
      </div>
      <div
        className={cn(
          "text-6xl font-bold tabular-nums tracking-tight",
          "transition-all duration-300",
          isRunning && "text-primary animate-pulse"
        )}
      >
        {formatRemaining(totalSeconds)}
      </div>
      {isRunning && (
        <Badge variant="outline" className="gap-1.5 text-xs">
          <div className="size-2 rounded-full bg-primary animate-pulse" />
          Timer active
        </Badge>
      )}
    </div>
  );
};
