import React from 'react';
import { Button } from '@/components/ui/button';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Clock01Icon,
  Delete01Icon,
  Loading02Icon,
} from '@hugeicons/core-free-icons';
import { cn } from '@/lib/utils';

interface ScheduleActionBtnProps {
  isScheduled: boolean;
  isLoading: boolean;
  disabled?: boolean;
  onSchedule: () => void;
  onCancel: () => void;
}

export const ScheduleActionBtn: React.FC<ScheduleActionBtnProps> = ({
  isScheduled,
  isLoading,
  disabled = false,
  onSchedule,
  onCancel,
}) => {
  const handleClick = () => {
    if (isLoading) return;
    if (isScheduled) {
      onCancel();
    } else {
      onSchedule();
    }
  };

  const iconSize = 20;

  return (
    <Button
      variant={isScheduled ? "destructive" : "default"}
      size="lg"
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={cn(
        "w-full gap-2 font-semibold transition-all duration-200",
        "hover:scale-[1.02] active:scale-[0.98]"
      )}
    >
      {isLoading ? (
        <>
          <HugeiconsIcon
            icon={Loading02Icon}
            size={iconSize}
            className="animate-spin"
            data-icon="inline-start"
          />
          <span>Processing...</span>
        </>
      ) : isScheduled ? (
        <>
          <HugeiconsIcon
            icon={Delete01Icon}
            size={iconSize}
            data-icon="inline-start"
          />
          <span>Cancel Shutdown</span>
        </>
      ) : (
        <>
          <HugeiconsIcon
            icon={Clock01Icon}
            size={iconSize}
            data-icon="inline-start"
          />
          <span>Schedule Shutdown</span>
        </>
      )}
    </Button>
  );
};
