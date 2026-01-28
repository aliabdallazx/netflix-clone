export const TMDB_API_KEY = process.env.REACT_APP_TMDB_API_KEY || '';
export const TMDB_BASE_URL = process.env.REACT_APP_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE_URL = process.env.REACT_APP_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

export const MOVIE_CATEGORIES = [
  { id: 'trending', title: 'Trending Now', endpoint: '/trending/movie/week' },
  { id: 'popular', title: 'Popular on Netflix', endpoint: '/movie/popular' },
  { id: 'top_rated', title: 'Top Rated', endpoint: '/movie/top_rated' },
  { id: 'upcoming', title: 'Coming Soon', endpoint: '/movie/upcoming' },
  { id: 'now_playing', title: 'Now Playing', endpoint: '/movie/now_playing' },
];

export const IMAGE_SIZES = {
  backdrop: {
    small: 'w300',
    medium: 'w780',
    large: 'w1280',
    original: 'original',
  },
  poster: {
    small: 'w92',
    medium: 'w342',
    large: 'w500',
    original: 'original',
  },
  profile: {
    small: 'w45',
    medium: 'w185',
    large: 'h632',
    original: 'original',
  },
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'TV Shows', path: '/tv' },
  { label: 'Movies', path: '/movies' },
  { label: 'New & Popular', path: '/latest' },
  { label: 'My List', path: '/mylist' },
];