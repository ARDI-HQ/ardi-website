import type { ImageMetadata } from 'astro';
import fieldnote from '../assets/samples/fieldnote.svg';
import hum from '../assets/samples/hum.svg';
import tidewatch from '../assets/samples/tidewatch.svg';

export interface Project {
  name: string;
  discipline: string;
  summary: string;
  cover: ImageMetadata;
  coverAlt: string;
  /** Invented project, used only to show the design. */
  sample?: boolean;
}

const projects: Project[] = [
  {
    name: 'Tidewatch',
    discipline: 'Game Development',
    summary: 'Keep a lighthouse running while the sea rises around it.',
    cover: tidewatch,
    coverAlt: 'A lighthouse shining across a night sea towards a small boat.',
    sample: true,
  },
  {
    name: 'Fieldnote',
    discipline: 'Digital Products',
    summary: 'Pin notes, photos, and sketches to the places they belong.',
    cover: fieldnote,
    coverAlt: 'A phone showing a map with three pinned notes.',
    sample: true,
  },
  {
    name: 'Hum',
    discipline: 'Creative Technology',
    summary: 'A wall of light that answers when people sing to it.',
    cover: hum,
    coverAlt: 'A person standing before tall, glowing columns of light.',
    sample: true,
  },
];

/** Samples appear in `npm run dev` and `npm run build:samples`, never on the live site. */
export const featuredProjects = projects.filter(
  (project) => !project.sample || import.meta.env.MODE !== 'production',
);
