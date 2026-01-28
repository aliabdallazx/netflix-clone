import { api } from './api';
import { MovieResponse, GenreResponse, MovieDetails } from '../types';

export const tmdbService = {
  // Get trending movies
  getTrendingMovies: async (timeWindow: 'day' | 'week' = 'week'): Promise<MovieResponse> => {
    try {
      return await api.get(`/trending/movie/${timeWindow}`);
    } catch (error) {
      throw new Error(`Failed to fetch trending movies: ${error}`);
    }
  },

  // Get movies by category
  getMoviesByCategory: async (category: string, page: number = 1): Promise<MovieResponse> => {
    try {
      return await api.get(`/movie/${category}`, { params: { page } });
    } catch (error) {
      throw new Error(`Failed to fetch ${category} movies: ${error}`);
    }
  },

  // Get movie details
  getMovieDetails: async (movieId: number): Promise<MovieDetails> => {
    try {
      return await api.get(`/movie/${movieId}`, {
        params: { append_to_response: 'credits,videos,images' },
      });
    } catch (error) {
      throw new Error(`Failed to fetch movie details: ${error}`);
    }
  },

  // Get movie genres
  getGenres: async (): Promise<GenreResponse> => {
    try {
      return await api.get('/genre/movie/list');
    } catch (error) {
      throw new Error(`Failed to fetch genres: ${error}`);
    }
  },

  // Search movies
  searchMovies: async (query: string, page: number = 1): Promise<MovieResponse> => {
    try {
      return await api.get('/search/movie', {
        params: { query, page },
      });
    } catch (error) {
      throw new Error(`Failed to search movies: ${error}`);
    }
  },

  // Discover movies
  discoverMovies: async (params?: Record<string, any>): Promise<MovieResponse> => {
    try {
      return await api.get('/discover/movie', { params });
    } catch (error) {
      throw new Error(`Failed to discover movies: ${error}`);
    }
  },
};

export default tmdbService;