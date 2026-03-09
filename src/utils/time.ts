export const toSeconds = (hours: number, minutes: number, seconds: number): number => {
  return hours * 3600 + minutes * 60 + seconds;
};

export const formatTime = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (num: number): string => num.toString().padStart(2, '0');

  return pad(hours) + ':' + pad(minutes) + ':' + pad(seconds);
};

export const formatRemaining = (totalSeconds: number): string => {
  if (totalSeconds <= 0) {
    return '00:00:00';
  }

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(hours.toString().padStart(2, '0'));
  }

  parts.push(minutes.toString().padStart(2, '0'));
  parts.push(seconds.toString().padStart(2, '0'));

  return parts.join(':');
};

export const validateTime = (hours: number, minutes: number, seconds: number): boolean => {
  const totalSeconds = toSeconds(hours, minutes, seconds);
  return totalSeconds >= 1 && totalSeconds <= 86400;
};

export const formatTimeDescription = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(hours + ' hour' + (hours > 1 ? 's' : ''));
  }

  if (minutes > 0) {
    parts.push(minutes + ' minute' + (minutes > 1 ? 's' : ''));
  }

  if (seconds > 0) {
    parts.push(seconds + ' second' + (seconds > 1 ? 's' : ''));
  }

  if (parts.length === 0) {
    return '0 seconds';
  }

  if (parts.length === 1) {
    return parts[0];
  }

  if (parts.length === 2) {
    return parts.join(' and ');
  }

  return parts.slice(0, -1).join(', ') + ', and ' + parts[parts.length - 1];
};
