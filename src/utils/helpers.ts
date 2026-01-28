import { IMAGE_SIZES, TMDB_IMAGE_BASE_URL } from './constants';

export const getImageUrl = (
  path: string | null,
  size: string = IMAGE_SIZES.poster.medium,
  type: 'poster' | 'backdrop' | 'profile' = 'poster'
): string => {
  if (!path) {
    return `https://via.placeholder.com/342x513/1a1a1a/ffffff?text=No+Image`;
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

export const formatDate = (dateString: string): string => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getYearFromDate = (dateString: string): string => {
  if (!dateString) return 'N/A';
  return new Date(dateString).getFullYear().toString();
};

export const formatRuntime = (minutes: number): string => {
  if (!minutes) return 'N/A';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};