/* ------------------------------------------------------------------
   SITE CONTENT — replace every value marked PLACEHOLDER with the
   artist's real information. Nothing here is invented: every entry
   is an elegant, clearly-labelled placeholder.
------------------------------------------------------------------- */

export const artist = {
  // PLACEHOLDER: artist name
  name: 'Amara Voss',
  firstName: 'AMARA',
  lastName: 'VOSS',
  profession: 'Actor & Performer',
  location: 'London, United Kingdom', // PLACEHOLDER
  // PLACEHOLDER: short introduction
  introduction:
    'A storyteller of quiet intensity — moving between stage and screen with a presence that lingers long after the final frame.',
  // PLACEHOLDER: full biography
  biography: [
    'Her practice is rooted in stillness and detail — an approach shaped by years of stage work, where every gesture must carry across the room, and refined on screen, where a flicker of the eye can hold an entire scene.',
    'Between engagements she collaborates with photographers and directors on portrait and motion work, treating every frame as a study of character. Off camera she is a devoted reader of poetry, a collector of vinyl, and a slow, deliberate wanderer of cities.',
  ],
  email: 'hello@amaravoss.com', // PLACEHOLDER
  whatsappNumber: '440000000000', // PLACEHOLDER — digits only, international format
  whatsappDisplay: '+44 0000 000 000', // PLACEHOLDER — formatted for display
  instagram: 'https://instagram.com/', // PLACEHOLDER
  youtube: 'https://youtube.com/', // PLACEHOLDER
  languages: ['English — Native', 'French — Fluent', 'Spanish — Conversational'],
  interests: ['Method research', 'Poetry', 'Vinyl records', 'Analogue photography'],
};

export const heroImages = {
  main: 'https://images.pexels.com/photos/39452675/pexels-photo-39452675.jpeg?auto=compress&cs=tinysrgb&w=1200',
  secondary:
    'https://images.pexels.com/photos/41433676/pexels-photo-41433676.jpeg?auto=compress&cs=tinysrgb&w=900',
};

export const aboutImage =
  'https://images.pexels.com/photos/33846998/pexels-photo-33846998.jpeg?auto=compress&cs=tinysrgb&w=1200';

export const showreelImage =
  'https://images.pexels.com/photos/7513425/pexels-photo-7513425.jpeg?auto=compress&cs=tinysrgb&w=1600';

export type Project = {
  title: string;
  category: string;
  year: string;
  role: string;
  description: string;
  image: string;
  ratio: 'tall' | 'wide' | 'square';
};

/* PLACEHOLDER PROJECTS — acting credits with real titles, roles and
   descriptions must be supplied by the artist. */
export const projects: Project[] = [
  {
    title: 'Project Title One',
    category: 'Film',
    year: '20—',
    role: 'Lead',
    description:
      'A feature-length drama following a woman unravelling the memory of one long summer. PLACEHOLDER — replace with a real credit and synopsis.',
    image:
      'https://images.pexels.com/photos/39922349/pexels-photo-39922349.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ratio: 'tall',
  },
  {
    title: 'Project Title Two',
    category: 'Television',
    year: '20—',
    role: 'Series Regular',
    description:
      'A limited series set across two decades in one city. PLACEHOLDER — replace with a real credit and synopsis.',
    image:
      'https://images.pexels.com/photos/8910207/pexels-photo-8910207.jpeg?auto=compress&cs=tinysrgb&w=1400',
    ratio: 'wide',
  },
  {
    title: 'Project Title Three',
    category: 'Theatre',
    year: '20—',
    role: 'Principal',
    description:
      'A stage production staged in repertory, performed to full houses. PLACEHOLDER — replace with a real credit.',
    image:
      'https://images.pexels.com/photos/6899928/pexels-photo-6899928.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ratio: 'square',
  },
  {
    title: 'Project Title Four',
    category: 'Short Film',
    year: '20—',
    role: 'Lead',
    description:
      'A quiet two-hander shot in a single location over four days. PLACEHOLDER — replace with a real credit.',
    image:
      'https://images.pexels.com/photos/15432337/pexels-photo-15432337.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ratio: 'tall',
  },
  {
    title: 'Project Title Five',
    category: 'OTT / Streaming',
    year: '20—',
    role: 'Supporting',
    description:
      'A streaming anthology season produced for international release. PLACEHOLDER — replace with a real credit.',
    image:
      'https://images.pexels.com/photos/33936564/pexels-photo-33936564.jpeg?auto=compress&cs=tinysrgb&w=1400',
    ratio: 'wide',
  },
  {
    title: 'Project Title Six',
    category: 'Voice Work',
    year: '20—',
    role: 'Narrator',
    description:
      'A documentary narration recorded across two studios. PLACEHOLDER — replace with a real credit.',
    image:
      'https://images.pexels.com/photos/4716553/pexels-photo-4716553.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ratio: 'square',
  },
];

export type GalleryImage = {
  src: string;
  alt: string;
  ratio: string;
  span?: 'tall' | 'wide' | 'normal';
};

/* PLACEHOLDER GALLERY — portrait, editorial and behind-the-scenes frames */
export const galleryImages: GalleryImage[] = [
  {
    src: 'https://images.pexels.com/photos/39452675/pexels-photo-39452675.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Dramatic low-key portrait in a black dress',
    ratio: '3 / 4',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/7513425/pexels-photo-7513425.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Silhouette on a dimly lit film set',
    ratio: '3 / 2',
    span: 'wide',
  },
  {
    src: 'https://images.pexels.com/photos/21904524/pexels-photo-21904524.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Black and white studio portrait with a satin dress and fan',
    ratio: '3 / 4',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/13859647/pexels-photo-13859647.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Editorial portrait seated against a teal backdrop',
    ratio: '1 / 1',
  },
  {
    src: 'https://images.pexels.com/photos/6899928/pexels-photo-6899928.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Backstage view of actors in costume on a theatre stage',
    ratio: '3 / 2',
    span: 'wide',
  },
  {
    src: 'https://images.pexels.com/photos/37680000/pexels-photo-37680000.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Black and white portrait with curly hair in dramatic light',
    ratio: '3 / 4',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/21316136/pexels-photo-21316136.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Dramatic portrait under red studio lighting',
    ratio: '3 / 4',
  },
  {
    src: 'https://images.pexels.com/photos/5934960/pexels-photo-5934960.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Classic theatre interior with a camera crew setting up',
    ratio: '3 / 2',
    span: 'wide',
  },
  {
    src: 'https://images.pexels.com/photos/10147898/pexels-photo-10147898.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Elegant evening dress portrait in a studio',
    ratio: '3 / 4',
  },
];

export type TimelineItem = {
  year: string;
  title: string;
  detail: string;
};

/* PLACEHOLDER TIMELINE — years and credits are examples only and must be
   replaced with the artist's real history. */
export const timeline: TimelineItem[] = [
  {
    year: '20—',
    title: 'Training & Foundation',
    detail:
      'Formal training in drama and performance. PLACEHOLDER — replace with the real institution and years.',
  },
  {
    year: '20—',
    title: 'Early Stage Work',
    detail:
      'First professional stage appearances in repertory theatre. PLACEHOLDER — replace with real productions.',
  },
  {
    year: '20—',
    title: 'Breakout Screen Role',
    detail:
      'The role that marked a turning point. PLACEHOLDER — replace with the real production and director.',
  },
  {
    year: '20—',
    title: 'International Work',
    detail:
      'Work across international productions and collaborations. PLACEHOLDER — replace with real credits.',
  },
  {
    year: 'Today',
    title: 'Current Chapter',
    detail:
      'Currently developing new work across film and stage. PLACEHOLDER — describe the present focus.',
  },
];

export const collaborationCategories = [
  'Film & Television',
  'Theatre & Stage',
  'Brand Collaborations',
  'Editorial & Fashion',
  'Voice & Narration',
  'Events & Performances',
];

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const marqueeWords = [
  'Screen',
  'Stage',
  'Character',
  'Presence',
  'Story',
  'Craft',
];
