import { useQuery } from '@tanstack/react-query';
import { tmdbService } from '../services';
import { GenreResponse } from '../types';

export const useGenres = () => {
  return useQuery<GenreResponse, Error>({
    queryKey: ['genres'],
    queryFn: tmdbService.getGenres,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
};

export default useGenres;