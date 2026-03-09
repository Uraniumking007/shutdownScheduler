import React from 'react';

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
}

const TimeInput: React.FC<TimeInputProps> = ({
  label,
  value,
  onChange,
  disabled = false,
  min = 0,
  max = 59,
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
    <div className="time-input-wrapper">
      <input
        type="number"
        className="time-input"
        value={value === 0 ? '' : value}
        onChange={handleChange}
        onFocus={handleFocus}
        disabled={disabled}
        min={min}
        max={max}
        placeholder="0"
      />
      <span className="time-input-label">{label}</span>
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
    <div className="time-inputs">
      <TimeInput
        label="Hours"
        value={hours}
        onChange={onHoursChange}
        disabled={disabled}
        min={0}
        max={23}
      />
      <span className="time-separator">:</span>
      <TimeInput
        label="Minutes"
        value={minutes}
        onChange={onMinutesChange}
        disabled={disabled}
        min={0}
        max={59}
      />
      <span className="time-separator">:</span>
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
