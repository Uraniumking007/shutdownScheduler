

interface StatusIndicatorProps {
  isScheduled: boolean;
  remainingSeconds?: number;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  isScheduled,
}) => {
  const statusClass = 'status-indicator ' + (isScheduled ? 'scheduled' : 'idle');
  const dotClass = 'status-dot ' + (isScheduled ? 'pulse' : '');

  return (
    <div className={statusClass}>
      <div className={dotClass} />
      <span className="status-text">
        {isScheduled ? 'Shutdown Scheduled' : 'System Idle'}
      </span>
    </div>
  );
};
