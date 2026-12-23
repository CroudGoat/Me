export type RouteView = 'works' | 'profile' | 'social';
export type WorkId = 'baphomet' | 'goatmerge' | 'intelligence-archive';

export interface WorkDetail {
  id: WorkId;
  title: string;
  summary: string[];
  githubUrl?: string;
  externalUrl?: string;
}

export const WORKS: WorkDetail[] = [
  {
    id: 'baphomet',
    title: 'Baphomet',
    summary: [
      'A family of 4B linear task-arithmetic merge models built on top of Qwen3.5-4B.',
      'Combines multiple community fine-tunes using normalized and rescaled task vectors produced with GoatMerge.',
    ],
    githubUrl: 'https://github.com/CroudGoat/Baphomet',
  },
  {
    id: 'goatmerge',
    title: 'GoatMerge',
    summary: [
      'A streaming task-arithmetic merge engine designed to merge large language models without calling torch.stack.',
      'Streams one delta at a time with Chunk Merge support, keeping peak RAM far below mergekit GTA while retaining numerical parity.',
    ],
    githubUrl: 'https://github.com/CroudGoat/GoatMerge',
  },
  {
    id: 'intelligence-archive',
    title: 'intelligence-archive',
    summary: [],
    externalUrl: 'https://intelligence-archive.cld.f5.si',
  },
];

export const PROFILE_PARAGRAPHS: string[] = [
  'I am a student LLM developer based in Japan. My\nwork and research focus on efficient architectures,\nsmall language models, and model merging.',
  'Beyond model development, I also engage in\ngraphic design as a hobby. While I am certainly not\nat a professional level, it is something I truly enjoy.',
];

export type SocialId = 'github' | 'huggingface' | 'x';

export interface SocialLink {
  id: SocialId;
  name: string;
  handle: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@CroudGoat',
    href: 'https://github.com/CroudGoat',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    handle: '@CloudGoat',
    href: 'https://huggingface.co/CloudGoat',
  },
  {
    id: 'x',
    name: 'X',
    handle: '@croudgoat',
    href: 'https://x.com/croudgoat',
  },
];
