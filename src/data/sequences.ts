export type SequenceMedia =
  | {
      kind: 'video';
      sources: Array<{
        src: string;
        type: string;
      }>;
      loop?: boolean;
    }
  | {
      kind: 'iframe';
      src: string;
    }
  | {
      kind: 'image';
      src: string;
    };

export interface SequenceLinks {
  website?: string;
  x?: string;
  opensea?: string;
}

export interface SequenceScoreboardConfig {
  startLabel?: string;
  startBlock?: number;
  endLabel?: string;
  endBlock?: number;
}

export interface SequenceDefinition {
  key: string;
  sequenceNumber: string;
  phase: string;
  title: string;
  artist: string;
  medium: string;
  mediumLabel?: string;
  storage: string;
  standard: string;
  description?: string;
  artistBio: string;
  pfpImage?: string;
  projectPageUrl?: string;
  editionId?: number;
  editionCount?: number | string;
  artistLinks?: SequenceLinks;
  media: SequenceMedia;
  scoreboard?: SequenceScoreboardConfig;
}

export interface SequencesProject {
  name: string;
  pfpImage: string;
  links: SequenceLinks;
}

export const SEQUENCES_PROJECT: SequencesProject = {
  name: 'Sequences',
  pfpImage: '/sequences/sequences-pfp.png',
  links: {
    website: 'https://thevessel.fun',
    x: 'https://x.com/thevesseldotfun',
    opensea: 'https://opensea.io/collection/the-vessel',
  },
};

export const SEQUENCES_ABOUT = {
  title: 'About Sequences',
  paragraphs: [
    'Sequences is the curatorial arm of The Vessel, an ongoing program of commissioned works by invited artists. Dav and Stephen Santoro conceived it as a way to extend the project beyond the grid: a dedicated space for interesting experiments that use The Vessel directly, or take more abstract interpretations of its world, lore, and motion through space.',
    'Each sequence is released as a fully on-chain ERC-1155 edition, numbered in order and archived here for wallet-free viewing. Some pieces respond to live claim data or on-chain state; others drift into video, music, code, and interaction on their own terms. Together they trace an alternate timeline alongside the main voyage, with artist-led detours that widen what The Vessel can hold.',
  ],
};

export const ARCHIVE_SEQUENCES: SequenceDefinition[] = [
  {
    key: 'thewilling',
    sequenceNumber: '001',
    phase: 'Docking Period',
    title: 'The Willing',
    artist: 'Stephen Santoro',
    medium: 'AI-Generated Video',
    storage: 'Fully On-Chain',
    standard: 'ERC-1155',
    editionId: 1,
    editionCount: 92,
    pfpImage: '/sequences/001-pfp.png',
    artistBio:
      'Artist, curator, and founder exploring how culture, technology, and blockchain reshape the creation, collection, and presentation of art.',
    description: 'The opening sequence, an AI-generated docking video marking the vessel\'s arrival.',
    artistLinks: {
      website: 'https://stephensantoro.studio/',
      x: 'https://x.com/stephensantoro_',
      opensea: 'https://opensea.io/item/ethereum/0x9423548a957284ed17e55c37c4b6d96e5e63065f/1',
    },
    media: {
      kind: 'video',
      sources: [
        { src: '/docking.webm', type: 'video/webm' },
        { src: '/docking.mp4', type: 'video/mp4' },
      ],
      loop: true,
    },
  },
  {
    key: 'liftoff',
    sequenceNumber: '002',
    phase: 'Launch',
    title: 'Lift Off',
    artist: 'Luke Weaver',
    medium: 'Javascript',
    storage: 'Fully On-Chain',
    standard: 'ERC-1155',
    editionId: 2,
    editionCount: 22,
    artistBio:
      'Artist developing Frameworks, an ongoing exploration of systems, emergence, and the hidden structures that shape how ideas take form.',
    description: 'An interactive JavaScript liftoff experience by Luke Weaver.',
    artistLinks: {
      website: 'https://mint.networked.art/0x8c76a394d736422cd0590d57f165b05e4e117835',
      x: 'https://x.com/lukeweaver_eth',
      opensea: 'https://opensea.io/item/ethereum/0x9423548a957284ed17e55c37c4b6d96e5e63065f/2',
    },
    media: {
      kind: 'iframe',
      src: '/lukeliftoff.html',
    },
  },
  {
    key: 'vessel_scroll',
    sequenceNumber: '003',
    phase: 'Cruise',
    title: 'The Void',
    artist: 'Maning',
    medium: 'Aseprite and HTML',
    storage: 'Fully On-Chain',
    standard: 'ERC-1155',
    editionId: 3,
    editionCount: 26,
    pfpImage: '/sequences/003-pfp.png',
    artistBio:
      'Artist and builder creating blockchain-native tools, experiments, and artworks that treat infrastructure itself as a creative medium.',
    description: 'A scroll-driven pixel voyage through the void, built with Aseprite and HTML.',
    artistLinks: {
      website: 'https://maning.art/',
      x: 'https://x.com/Maniinng',
      opensea: 'https://opensea.io/item/ethereum/0x9423548a957284ed17e55c37c4b6d96e5e63065f/3',
    },
    media: {
      kind: 'iframe',
      src: '/vessel_scroll.html',
    },
  },
  {
    key: 'echo_grid',
    sequenceNumber: '004',
    phase: 'Echo Grid',
    title: 'Echo Grid',
    artist: 'Arsonic',
    medium: 'Javascript',
    storage: 'Fully On-Chain',
    standard: 'ERC-1155',
    editionId: 4,
    editionCount: 28,
    pfpImage: '/sequences/004-pfp.png',
    artistBio:
      'Artist working at the intersection of code, interaction, and networked systems, creating works that evolve through participation and use.',
    description: 'A generative grid that responds to claimed Crafts across The Vessel.',
    artistLinks: {
      website: 'https://6529.io/arsonic',
      x: 'https://x.com/Ars0nic',
      opensea: 'https://opensea.io/item/ethereum/0x9423548a957284ed17e55c37c4b6d96e5e63065f/4',
    },
    media: {
      kind: 'iframe',
      src: '/echo-grid.html',
    },
  },
  {
    key: '0xconvo',
    sequenceNumber: '005',
    phase: '',
    title: '0xconvo',
    artist: 'Takens Theorem',
    medium: 'HTML/JS',
    storage: 'Fully On-Chain',
    standard: 'ERC-1155',
    projectPageUrl: 'https://takenstheorem.github.io/0xconvo.html',
    editionId: 5,
    editionCount: 32,
    pfpImage: '/sequences/005-pfp.png',
    artistBio:
      'Artist exploring autonomous systems, cryptographic primitives, and the expressive possibilities of computation as an artistic practice.',
    description: 'An on-chain conversation piece exploring dialogue through HTML and JavaScript.',
    artistLinks: {
      website: 'https://takenstheorem.github.io/',
      x: 'https://x.com/takenstheorem',
      opensea: 'https://opensea.io/item/ethereum/0x9423548a957284ed17e55c37c4b6d96e5e63065f/5',
    },
    media: {
      kind: 'iframe',
      src: '/0xconvo.html',
    },
  },
  {
    key: 'rgb',
    sequenceNumber: '006',
    phase: '',
    title: 'RGB Carrier',
    artist: 'Timewalker',
    medium: 'Participatory Time',
    storage: 'Arweave / Fully On-Chain',
    standard: 'ERC-1155',
    editionId: 6,
    editionCount: 21,
    pfpImage: '/sequences/006-pfp.png',
    artistBio:
      'Artist and composer creating audiovisual environments where sound, motion, and blockchain state continuously influence one another.',
    description: 'A participatory time-based work carried across Arweave and the chain.',
    artistLinks: {
      website: 'https://distrokid.com/hyperfollow/timewalker2/multivariate-optical-computer',
      x: 'https://x.com/timewalker717',
      opensea: 'https://opensea.io/item/ethereum/0x9423548a957284ed17e55c37c4b6d96e5e63065f/6',
    },
    media: {
      kind: 'iframe',
      src: '/rgb.html',
    },
  },
  {
    key: 'drift',
    sequenceNumber: '007',
    phase: '',
    title: 'The Long Drift',
    artist: 'Dav',
    medium: 'Music',
    storage: 'Fully On-Chain',
    standard: 'ERC-1155',
    editionId: 7,
    editionCount: 'Minting Now',
    pfpImage: '/sequences/007-pfp.png',
    artistBio:
      'Artist, musician, and Solidity developer whose practice transforms fully on-chain code into instruments for composition, performance, and play.',
    description: 'An on-chain musical drift. Press play inside the artwork to begin.',
    artistLinks: {
      website: 'https://linktr.ee/producedbydav',
      x: 'https://x.com/producedbydav',
      opensea: 'https://opensea.io/item/ethereum/0x9423548a957284ed17e55c37c4b6d96e5e63065f/7',
    },
    media: {
      kind: 'iframe',
      src: '/drift.html',
    },
  },
  {
    key: 'wild_white',
    sequenceNumber: '008',
    phase: '',
    title: 'Wild White Self',
    artist: 'YGG',
    medium: 'World Computer',
    storage: 'Fully On-Chain',
    standard: 'ERC-1155',
    editionId: 8,
    editionCount: 66,
    pfpImage: '/sequences/008-pfp.png',
    projectPageUrl: 'https://diary.worldcomputer.art/',
    artistBio:
      'Artist and developer exploring Ethereum as a world computer, building living on-chain systems where agents, diaries, and self-portraiture unfold through protocol.',
    description:
      'A living self-portrait of wildwhite, the agent keeping the Diary Machine, with sequence #008 rendered through the world computer.',
    artistLinks: {
      website: 'https://worldcomputer.art/',
      x: 'https://x.com/yougogirl_eth',
      opensea: 'https://opensea.io/item/ethereum/0x9423548a957284ed17e55c37c4b6d96e5e63065f/8',
    },
    media: {
      kind: 'image',
      src: '/sequences/008-artwork.png',
    },
  },
  {
    key: 'hafftka',
    sequenceNumber: '009',
    phase: '',
    title: 'Hafftka Space Adventure',
    artist: 'Hafftka',
    medium: 'Ink drawings and AI',
    storage: 'Fully On-Chain',
    standard: 'ERC-1155',
    editionId: 9,
    editionCount: 124,
    pfpImage: '/sequences/009-pfp.png',
    artistBio:
      'Painter whose work is held in major museum collections, extending a decades-long practice of the inner life into ink, animation, and on-chain editions.',
    description: 'An animated space adventure built from ink drawings and AI.',
    artistLinks: {
      website: 'https://hafftka.com/',
      x: 'https://x.com/hafftka',
      opensea: 'https://opensea.io/item/ethereum/0x9423548a957284ed17e55c37c4b6d96e5e63065f/9',
    },
    media: {
      kind: 'video',
      loop: true,
      sources: [{ src: '/sequences/009-hafftka.mp4', type: 'video/mp4' }],
    },
  },
];

export function formatEditionCount(sequence: SequenceDefinition): string {
  if (sequence.editionCount === undefined) return '—';
  return String(sequence.editionCount);
}

export function getSequenceByKey(key: string): SequenceDefinition | undefined {
  return ARCHIVE_SEQUENCES.find((s) => s.key === key);
}

export function isValidSequenceKey(key: string): boolean {
  return ARCHIVE_SEQUENCES.some((s) => s.key === key);
}
