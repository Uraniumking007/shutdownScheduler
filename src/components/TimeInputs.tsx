import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface TimeInputsProps {
  hours: number;
  minutes: number;
  seconds: number;
  onHoursChange: (value: number) => void;
  onMinutesChange: (value: number) => void;
  onSecondsChange: (value: number) => void;
  disabled?: boolean;
}

interface TimeInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  min?: number;
  max?: number;
  autoFocus?: boolean;
}

const TimeInput: React.FC<TimeInputProps> = ({
  label,
  value,
  onChange,
  disabled = false,
  min = 0,
  max = 59,
  autoFocus = false,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (inputValue === '') {
      onChange(0);
      return;
    }

    const numValue = parseInt(inputValue, 10);
    if (!isNaN(numValue)) {
      onChange(Math.min(Math.max(numValue, min), max));
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <Input
        type="number"
        className={cn(
          "w-24 h-20 text-center text-3xl font-semibold tabular-nums",
          "focus:scale-105 transition-transform duration-200"
        )}
        value={value === 0 ? '' : value}
        onChange={handleChange}
        onFocus={handleFocus}
        disabled={disabled}
        min={min}
        max={max}
        placeholder="0"
        autoFocus={autoFocus}
      />
      <Label className="text-sm text-muted-foreground font-medium">{label}</Label>
    </div>
  );
};

export const TimeInputs: React.FC<TimeInputsProps> = ({
  hours,
  minutes,
  seconds,
  onHoursChange,
  onMinutesChange,
  onSecondsChange,
  disabled = false,
}) => {
  return (
    <div className="flex items-center justify-center gap-3">
      <TimeInput
        label="Hours"
        value={hours}
        onChange={onHoursChange}
        disabled={disabled}
        min={0}
        max={23}
      />
      <span className="text-3xl font-light text-muted-foreground pb-6">:</span>
      <TimeInput
        label="Minutes"
        value={minutes}
        onChange={onMinutesChange}
        disabled={disabled}
        min={0}
        max={59}
        autoFocus
      />
      <span className="text-3xl font-light text-muted-foreground pb-6">:</span>
      <TimeInput
        label="Seconds"
        value={seconds}
        onChange={onSecondsChange}
        disabled={disabled}
        min={0}
        max={59}
      />
    </div>
  );
};
