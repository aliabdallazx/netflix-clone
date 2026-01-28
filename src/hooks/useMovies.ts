import { useQuery } from '@tanstack/react-query';
import { tmdbService } from '../services';
import { MovieResponse } from '../types';

export const useMovies = {
  // Fetch trending movies
  useTrendingMovies: (timeWindow: 'day' | 'week' = 'week') => {
    return useQuery<MovieResponse, Error>({
      queryKey: ['movies', 'trending', timeWindow],
      queryFn: () => tmdbService.getTrendingMovies(timeWindow),
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 3,
    });
  },

  // Fetch movies by category
  useMoviesByCategory: (category: string, page: number = 1) => {
    return useQuery<MovieResponse, Error>({
      queryKey: ['movies', category, page],
      queryFn: () => tmdbService.getMoviesByCategory(category, page),
      staleTime: 1000 * 60 * 10, // 10 minutes
      retry: 2,
    });
  },

  // Fetch popular movies
  usePopularMovies: (page: number = 1) => {
    return useQuery<MovieResponse, Error>({
      queryKey: ['movies', 'popular', page],
      queryFn: () => tmdbService.getMoviesByCategory('popular', page),
      staleTime: 1000 * 60 * 10,
    });
  },

  // Fetch top rated movies
  useTopRatedMovies: (page: number = 1) => {
    return useQuery<MovieResponse, Error>({
      queryKey: ['movies', 'top_rated', page],
      queryFn: () => tmdbService.getMoviesByCategory('top_rated', page),
      staleTime: 1000 * 60 * 10,
    });
  },

  // Fetch upcoming movies
  useUpcomingMovies: (page: number = 1) => {
    return useQuery<MovieResponse, Error>({
      queryKey: ['movies', 'upcoming', page],
      queryFn: () => tmdbService.getMoviesByCategory('upcoming', page),
      staleTime: 1000 * 60 * 10,
    });
  },

  // Fetch movie details
  useMovieDetails: (movieId: number) => {
    return useQuery({
      queryKey: ['movie', 'details', movieId],
      queryFn: () => tmdbService.getMovieDetails(movieId),
      enabled: !!movieId,
      staleTime: 1000 * 60 * 10,
    });
  },

  // Search movies
  useSearchMovies: (query: string, page: number = 1) => {
    return useQuery<MovieResponse, Error>({
      queryKey: ['movies', 'search', query, page],
      queryFn: () => tmdbService.searchMovies(query, page),
      enabled: !!query && query.length > 2,
      staleTime: 1000 * 60 * 5,
    });
  },
};