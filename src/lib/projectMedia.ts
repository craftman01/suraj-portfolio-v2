import brahmaHero from '../assets/projects/brahma-23-hero.jpg';
import songBotHero from '../assets/projects/song-chatbot-hero.jpg';

export const projectMedia = {
  'brahma-hero': brahmaHero,
  'song-bot-hero': songBotHero,
} as const;

export type ProjectMediaKey = keyof typeof projectMedia;
