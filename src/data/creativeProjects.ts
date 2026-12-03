export type CreativeCategory =
  | 'graphic-design'
  | '3d-design-and-animation'
  | 'video-editing';

export interface CreativeProject {
  title: string;
  description: string;
  category: CreativeCategory;
  tools: string[];
  /** Path to image/thumbnail in `public/creative/...` (e.g. '/creative/graphic-design/poster.jpg') or external URL */
  media: string;
  /** 'image' | 'video' (for .mp4/.webm in public/creative/) */
  mediaType?: 'image' | 'video';
  /** Optional external link (Behance, Dribbble, YouTube, Instagram, etc.) */
  link?: string;
  year?: string;
}

export const creativeCategories: {
  id: CreativeCategory;
  label: string;
  code: string;
  accent: string;
  description: string;
}[] = [
  {
    id: 'graphic-design',
    label: 'Graphic Design',
    code: '01',
    accent: 'from-violet-500 to-fuchsia-500',
    description: 'Brand identity, posters, social media visuals, and typography.',
  },
  {
    id: '3d-design-and-animation',
    label: '3D Design & Animation',
    code: '02',
    accent: 'from-cyan-400 to-blue-500',
    description: '3D modeling, texturing, lighting, renders, and motion.',
  },
  {
    id: 'video-editing',
    label: 'Video Editing',
    code: '03',
    accent: 'from-emerald-400 to-cyan-500',
    description: 'Cuts, color grading, pacing, and motion graphics.',
  },
];

/**
 * Add your creative projects here!
 * 1. Put your image or video files inside `public/creative/<category>/`
 *    (for example: `public/creative/graphic-design/my-poster.jpg`).
 * 2. Reference them with `/creative/<category>/my-poster.jpg`.
 */
export const creativeProjects: CreativeProject[] = [
  {
    title: 'Sample Graphic Design',
    description: 'Replace this with your own graphic design project.',
    category: 'graphic-design',
    tools: ['Photoshop', 'Illustrator'],
    media: 'https://picsum.photos/seed/graphic-design/800/500',
    mediaType: 'image',
    year: '2026',
  },
  {
    title: 'Sample 3D Render',
    description: 'Replace this with your own 3D design or animation.',
    category: '3d-design-and-animation',
    tools: ['Blender', 'Cycles'],
    media: 'https://picsum.photos/seed/3d-animation/800/500',
    mediaType: 'image',
    year: '2026',
  },
  {
    title: 'Sample Video Edit',
    description: 'Replace this with your own video editing project.',
    category: 'video-editing',
    tools: ['Premiere Pro', 'After Effects'],
    media: 'https://picsum.photos/seed/video-editing/800/500',
    mediaType: 'image',
    year: '2026',
  },
];
