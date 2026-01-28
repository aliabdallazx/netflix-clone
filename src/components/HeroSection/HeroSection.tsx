import React, { useState, useEffect } from 'react';
import { Movie } from '../../types';
import { getImageUrl } from '../../utils/helpers';
import styles from './HeroSection.module.scss';

interface HeroSectionProps {
  featuredMovie: Movie | null;
}

const HeroSection: React.FC<HeroSectionProps> = ({ featuredMovie }) => {
  const [isMuted, setIsMuted] = useState(true);

  const backdropUrl = getImageUrl(
    featuredMovie?.backdrop_path,
    'original',
    'backdrop'
  );

  const handlePlayClick = () => {
    console.log('Playing movie:', featuredMovie?.title);
    // Implement play functionality
  };

  const handleInfoClick = () => {
    console.log('Showing info for:', featuredMovie?.title);
    // Implement info modal
  };

  return (
    <section className={styles.heroSection}>
      {/* Background Image */}
      <div className={styles.backdrop}>
        <img
          src={backdropUrl}
          alt={featuredMovie?.title || 'Featured Movie'}
          className={styles.backdropImage}
        />
        <div className={styles.gradientOverlay} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.movieInfo}>
          <h1 className={styles.title}>
            {featuredMovie?.title || 'Netflix Clone'}
          </h1>

          <div className={styles.meta}>
            <span className={styles.rating}>
              ⭐ {featuredMovie?.vote_average?.toFixed(1) || 'N/A'}
            </span>
            <span className={styles.year}>
              {featuredMovie?.release_date
                ? new Date(featuredMovie.release_date).getFullYear()
                : '2024'}
            </span>
            <span className={styles.quality}>HD</span>
            <span className={styles.duration}>2h 14m</span>
          </div>

          <p className={styles.description}>
            {featuredMovie?.overview ||
              'Experience the best movies and TV shows. Watch anywhere. Cancel anytime.'}
          </p>

          <div className={styles.actions}>
            <button
              className={`${styles.button} ${styles.playButton}`}
              onClick={handlePlayClick}
            >
              <span className={styles.buttonIcon}>▶</span>
              Play
            </button>
            <button
              className={`${styles.button} ${styles.infoButton}`}
              onClick={handleInfoClick}
            >
              <span className={styles.buttonIcon}>ⓘ</span>
              More Info
            </button>
            <button
              className={styles.volumeButton}
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
          </div>
        </div>

        <div className={styles.ageRating}>
          <span className={styles.ratingBadge}>16+</span>
        </div>
      </div>

      {/* Bottom Fade Effect */}
      <div className={styles.bottomFade} />
    </section>
  );
};

export default HeroSection;