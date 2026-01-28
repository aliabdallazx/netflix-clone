import React, { useRef } from 'react';
import Slider, { Settings } from 'react-slick';
import { Movie } from '../../types';
import MovieCard from '../MovieCard/MovieCard';
import styles from './MovieCarousel.module.scss';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
  onMovieClick?: (movie: Movie) => void;
  isLoading?: boolean;
}

const MovieCarousel: React.FC<MovieCarouselProps> = ({
  title,
  movies,
  onMovieClick,
  isLoading = false,
}) => {
  const sliderRef = useRef<Slider>(null);

  const settings: Settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 6,
    arrows: false,
    swipe: true,
    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const goNext = () => {
    sliderRef.current?.slickNext();
  };

  const goPrev = () => {
    sliderRef.current?.slickPrev();
  };

  if (isLoading) {
    return (
      <div className={styles.carouselContainer}>
        <h2 className={styles.carouselTitle}>{title}</h2>
        <div className={styles.loadingGrid}>
          {[...Array(6)].map((_, index) => (
            <div key={index} className={styles.skeletonCard}>
              <div className={styles.skeletonPoster}></div>
              <div className={styles.skeletonTitle}></div>
              <div className={styles.skeletonOverview}></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <div className={styles.carouselContainer}>
      <div className={styles.carouselHeader}>
        <h2 className={styles.carouselTitle}>{title}</h2>
        <div className={styles.carouselControls}>
          <button
            className={styles.controlButton}
            onClick={goPrev}
            aria-label="Previous slide"
          >
            <FaChevronLeft />
          </button>
          <button
            className={styles.controlButton}
            onClick={goNext}
            aria-label="Next slide"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className={styles.carouselWrapper}>
        <Slider ref={sliderRef} {...settings} className={styles.carousel}>
          {movies.map((movie) => (
            <div key={movie.id} className={styles.slide}>
              <MovieCard movie={movie} onClick={onMovieClick} size="medium" />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default MovieCarousel;