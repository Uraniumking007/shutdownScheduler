import React from 'react';

interface ScheduleButtonProps {
  isScheduled: boolean;
  isLoading: boolean;
  disabled?: boolean;
  onSchedule: () => void;
  onCancel: () => void;
}

export const ScheduleButton: React.FC<ScheduleButtonProps> = ({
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

  const buttonClass = 'schedule-button ' + (isScheduled ? 'cancel' : 'schedule') + (isLoading ? ' loading' : '');

  return (
    <button
      className={buttonClass}
      onClick={handleClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <>
          <span className="button-icon loading-spinner">⏳</span>
          <span>Processing...</span>
        </>
      ) : isScheduled ? (
        <>
          <span className="button-icon">❌</span>
          <span>Cancel Shutdown</span>
        </>
      ) : (
        <>
          <span className="button-icon">⏰</span>
          <span>Schedule Shutdown</span>
        </>
      )}
    </button>
  );
};
