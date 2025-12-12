export type VideoType = 'youtube' | 'mp4';

export interface Show {
  id: string;
  title: string;
  description: string;
  category: 'Movie' | 'Series';
  posterUrl: string; // Vertical image for grid
  bannerUrl: string; // Horizontal image for hero
  runtime: string;
  rating: string;
  videoSource: {
    type: VideoType;
    src: string; // YouTube Video ID or MP4 filename/URL
  };
}

export type ViewState = 'home' | 'movies' | 'series';