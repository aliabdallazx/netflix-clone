import React, { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MovieCarousel from './components/MovieCarousel';
import Footer from './components/Footer';
import { useMovies } from './hooks';
import { Movie } from './types';
import './App.scss';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const AppContent: React.FC = () => {
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null);

  // Fetch movie data
  const { data: trendingData, isLoading: trendingLoading } = useMovies.useTrendingMovies('week');
  const { data: popularData, isLoading: popularLoading } = useMovies.usePopularMovies();
  const { data: topRatedData, isLoading: topRatedLoading } = useMovies.useTopRatedMovies();
  const { data: upcomingData, isLoading: upcomingLoading } = useMovies.useUpcomingMovies();

  useEffect(() => {
    if (trendingData?.results[0]) {
      setFeaturedMovie(trendingData.results[0]);
    }
  }, [trendingData]);

  const handleMovieClick = (movie: Movie) => {
    setFeaturedMovie(movie);
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Header />
      
      <main>
        <HeroSection featuredMovie={featuredMovie} />
        
        <div className="content">
          <div className="carousels-section">
            <MovieCarousel
              title="Trending Now"
              movies={trendingData?.results || []}
              onMovieClick={handleMovieClick}
              isLoading={trendingLoading}
            />
            
            <MovieCarousel
              title="Popular on Netflix"
              movies={popularData?.results || []}
              onMovieClick={handleMovieClick}
              isLoading={popularLoading}
            />
            
            <MovieCarousel
              title="Top Rated"
              movies={topRatedData?.results || []}
              onMovieClick={handleMovieClick}
              isLoading={topRatedLoading}
            />
            
            <MovieCarousel
              title="Coming Soon"
              movies={upcomingData?.results || []}
              onMovieClick={handleMovieClick}
              isLoading={upcomingLoading}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
};

export default App;