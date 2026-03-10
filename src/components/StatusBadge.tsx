import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  isScheduled: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  isScheduled,
}) => {
  return (
    <div className="flex items-center justify-center">
      <Badge
        variant={isScheduled ? "default" : "secondary"}
        className={cn(
          "gap-2 px-4 py-2 text-sm font-medium",
          "transition-all duration-300"
        )}
      >
        <Avatar className="size-3">
          <div
            className={cn(
              "size-full rounded-full",
              isScheduled && "animate-pulse"
            )}
            style={{
              backgroundColor: isScheduled
                ? "hsl(var(--primary))"
                : "hsl(var(--muted-foreground))",
            }}
          />
        </Avatar>
        <span className="text-xs">
          {isScheduled ? 'Shutdown Scheduled' : 'System Idle'}
        </span>
      </Badge>
    </div>
  );
};
