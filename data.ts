import { Show } from './types';

// ==========================================
// EDIT THIS ARRAY TO ADD/REMOVE CONTENT
// ==========================================
// To add a YouTube video, use type: 'youtube' and the video ID (e.g., 'dQw4w9WgXcQ')
// To add a local file, use type: 'mp4' and the path (e.g., '/videos/my-movie.mp4')
// ==========================================

export const shows: Show[] = [
  {
    id: '1',
    title: 'Doraemon Stand By Me',
    description: 'Nobita Nobi is a grade school student in Tokyo who has a poor performance at school. His life changes when a cat-shaped robot named Doraemon appears.',
    category: 'Movie',
    runtime: '1h 35m',
    rating: 'PG',
    posterUrl: "https://res.cloudinary.com/duj55eee1/image/upload/v1765534488/Stand_by_Me_Doraemon_2014_manmpo.jpg",
    bannerUrl: "https://res.cloudinary.com/duj55eee1/image/upload/v1765534488/Stand_by_Me_Doraemon_2014_manmpo.jpg",
    videoSource: { type: 'youtube', src: 'LXb3EKWsInQ' }
  },
  {
    id: '2',
    title: 'Doraemon Stand By Me 2',
    description: 'Nobita travels to the future to show his beloved grandmother his bride, but adult Nobita has fled his own wedding.',
    category: 'Movie',
    runtime: '1h 36m',
    rating: 'PG',
    posterUrl: 'https://res.cloudinary.com/duj55eee1/image/upload/v1765534585/Stand_By_Me_Doraemon_2_ezkeab.jpg',
    bannerUrl: 'https://res.cloudinary.com/duj55eee1/image/upload/v1765534585/Stand_By_Me_Doraemon_2_ezkeab.jpg',
    videoSource: {
      type: 'youtube',
      src: 'qEVUtrk8_B4'
    }
  },
  {
    id: '3',
    title: 'Doraemon: Nobitas Dinosur ',
    description: 'Street racers compete for the ultimate prize in a city where speed is the only currency that matters.',
    category: 'Movie',
    runtime: '1h 50m',
    rating: 'PG-13',
    posterUrl: '',
    bannerUrl: '',
    videoSource: {
      type: 'mp4',
      src: 'https://www.w3schools.com/html/mov_bbb.mp4'
    }
  },
  {
    id: '4',
    title: 'Doraemon: Nobitas Treasure Island (2018)',
    description: 'Trapped on a failing space station, the crew must rely on a rogue AI to survive the incoming solar storm.',
    category: 'Movie',
    runtime: '1h 50m',
    rating: 'TV-14',
    posterUrl: 'http/picsum.photos/see300/450',
    bannerUrl: 'tps/picsum.photos/seed/space/1200/600',
    videoSource: {
      type: 'youtube',
      src: 'g4Hbz2jLxvQ'
    }
  },
  {
    id: '5',
    title: 'Season 1',
    description: 'A documentary series following the worlds most elusive street food chefs operating only after dark.',
    category: 'Series',
    runtime: '30m / ep',
    rating: 'TV-G',
    posterUrl: 'https://pim.photos/seed/food/300/450',
    bannerUrl: 'https://piphotos/seed/food/1200/600',
    videoSource: {
      type: 'youtube',
      src: 'w77zPAtVTuI'
    }
  },
  {
    id: '6',
    title: 'Season 18',
    description: 'When the simulation starts to break down, one woman notices the pixelation of reality.',
    category: 'Series',
    runtime: '30m / ep',
    rating: 'R',
    posterUrl: 'https://pisum.photos/seed/glitch/300/450',
    bannerUrl: 'https://picphotos/seed/glitch/1200/600',
    videoSource: {
      type: 'mp4',
      src: 'https://www.w3schools.com/html/movie.mp4'
    }
  }
];