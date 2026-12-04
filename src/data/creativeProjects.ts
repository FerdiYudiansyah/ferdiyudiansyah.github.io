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
    title: 'Pamflet Design',
    description: 'A Pamflet Design with minimal style',
    category: 'graphic-design',
    tools: ['Figma'],
    media: '/creative/graphic-design/PamfletDesign.png',
    mediaType: 'image',
    year: '2024',
  },
  {
    title: 'Zoom Background Design',
    description: 'A design for Zoom background',
    category: 'graphic-design',
    tools: ['Figma'],
    media: '/creative/graphic-design/ZoomBackgroundDesign.png',
    mediaType: 'image',
    year: '2024',
  },
  {
    title: 'Big Banner Design',
    description: 'An Instagram banner with 2x3 size',
    category: 'graphic-design',
    tools: ['Figma'],
    media: '/creative/graphic-design/BigBannerDesign.png',
    mediaType: 'image',
    year: '2024',
  },
  {
    title: 'Live Report Template',
    description: 'An Instagram template for live report as Instagram story',
    category: 'graphic-design',
    tools: ['Figma'],
    media: '/creative/graphic-design/LiveReportTemplate.png',
    mediaType: 'image',
    year: '2024',
  },
  {
    title: 'September IG Post Template',
    description: 'A template for Instagram posts with the theme of coffee and autumn season',
    category: 'graphic-design',
    tools: ['Figma'],
    media: '/creative/graphic-design/IGSeptemberPostTemplate.png',
    mediaType: 'image',
    year: '2024',
  },
  {
    title: 'September IG Banner',
    description: 'An Instagram banner that will be cut in 3 post with the theme of coffee and autumn season',
    category: 'graphic-design',
    tools: ['Figma'],
    media: '/creative/graphic-design/IGSeptemberBannerDesign.png',
    mediaType: 'image',
    year: '2024',
  },
  {
    title: 'Dragon Head 3D Model',
    description: 'A dragon head sculpted in Blender',
    category: '3d-design-and-animation',
    tools: ['Blender', 'Cycles'],
    media: '/creative/3d-design-and-animation/Dragon.mp4',
    mediaType: 'video',
    year: '2023',
  },
  {
    title: 'Minecraft Rotating Animation',
    description: 'A minecraft rotating animation pose of the character Steve and a cow',
    category: '3d-design-and-animation',
    tools: ['Blender', 'Cycles'],
    media: '/creative/3d-design-and-animation/MCRotatingAnimation.mp4',
    mediaType: 'video',
    year: '2026',
  },
  {
    title: 'City & Cars',
    description: '3D model of a city with houses, structures, and cars.',
    category: '3d-design-and-animation',
    tools: ['Blender', 'Cycles'],
    media: '/creative/3d-design-and-animation/CitynCars.png',
    mediaType: 'image',
    year: '2026',
  },
  {
    title: 'Satisfying Animation',
    description: 'A satisfying animation of 2 balls swinging perpendicularly without colliding with each other.',
    category: '3d-design-and-animation',
    tools: ['Blender', 'Cycles'],
    media: '/creative/3d-design-and-animation/LoopAnimation.mp4',
    mediaType: 'video',
    year: '2022',
  },
  {
    title: 'Minecraft Cow and Gun Edit',
    description: 'An edit of minecraft gameplay with guns and cow with the music Bang Bang Bang',
    category: 'video-editing',
    tools: ['Premiere Pro', 'After Effects'],
    media: '/creative/video-editing/TaczCowEdit.mp4',
    mediaType: 'video',
    year: '2026',
  },
];
