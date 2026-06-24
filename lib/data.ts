export interface Highlight {
  id: string;
  title: string;
  game: string;
  status: 'clutch' | 'fail' | 'funny' | 'reaction' | 'win' | 'epic';
  timestamp: string; // ISO string
  source: 'Discord' | 'Twitch' | 'Manual';
  duration: number; // seconds
  clipUrl: string;
  tags: string[];
  likes: number;
}

export interface DataShape {
  highlights: Highlight[];
  lastUpdated: string;
  totalCount: number;
  games: string[];
  statuses: string[];
}

export const data: DataShape = {
  highlights: [
    {
      id: 'hl-001',
      title: '1v5 clutch on Mirage',
      game: 'CS2',
      status: 'clutch',
      timestamp: '2025-03-28T22:15:00Z',
      source: 'Twitch',
      duration: 47,
      clipUrl: 'https://clips.example.com/cs2-clutch-001',
      tags: ['cs2', 'clutch', 'mirage', 'ace'],
      likes: 234,
    },
    {
      id: 'hl-002',
      title: 'Failed wallbang attempt',
      game: 'Valorant',
      status: 'fail',
      timestamp: '2025-03-28T21:30:00Z',
      source: 'Discord',
      duration: 12,
      clipUrl: 'https://clips.example.com/valorant-fail-002',
      tags: ['valorant', 'fail', 'wallbang'],
      likes: 89,
    },
    {
      id: 'hl-003',
      title: 'Chat reacts to streamer rage',
      game: 'Variety',
      status: 'funny',
      timestamp: '2025-03-28T20:45:00Z',
      source: 'Twitch',
      duration: 30,
      clipUrl: 'https://clips.example.com/funny-chat-003',
      tags: ['funny', 'chat', 'rage'],
      likes: 567,
    },
    {
      id: 'hl-004',
      title: 'Last-second OT win in Rocket League',
      game: 'Rocket League',
      status: 'win',
      timestamp: '2025-03-28T19:00:00Z',
      source: 'Twitch',
      duration: 22,
      clipUrl: 'https://clips.example.com/rl-ot-win-004',
      tags: ['rocket league', 'ot', 'win'],
      likes: 123,
    },
    {
      id: 'hl-005',
      title: 'Teammate screams after team wipe',
      game: 'Apex Legends',
      status: 'reaction',
      timestamp: '2025-03-28T18:20:00Z',
      source: 'Discord',
      duration: 15,
      clipUrl: 'https://clips.example.com/apex-reaction-005',
      tags: ['apex', 'reaction', 'scream'],
      likes: 45,
    },
    {
      id: 'hl-006',
      title: 'Ninja deflection into headshot',
      game: 'Overwatch 2',
      status: 'epic',
      timestamp: '2025-03-28T17:10:00Z',
      source: 'Manual',
      duration: 8,
      clipUrl: 'https://clips.example.com/ow2-deflect-006',
      tags: ['overwatch', 'genji', 'deflect'],
      likes: 340,
    },
    {
      id: 'hl-007',
      title: 'Failed recall into enemy team',
      game: 'League of Legends',
      status: 'fail',
      timestamp: '2025-03-28T16:00:00Z',
      source: 'Discord',
      duration: 10,
      clipUrl: 'https://clips.example.com/lol-fail-007',
      tags: ['lol', 'fail', 'recall'],
      likes: 12,
    },
    {
      id: 'hl-008',
      title: 'Perfect ult combo wins round',
      game: 'Valorant',
      status: 'clutch',
      timestamp: '2025-03-28T15:30:00Z',
      source: 'Twitch',
      duration: 35,
      clipUrl: 'https://clips.example.com/valorant-clutch-008',
      tags: ['valorant', 'clutch', 'ult'],
      likes: 210,
    },
    {
      id: 'hl-009',
      title: 'Streamer reads donation roast',
      game: 'Variety',
      status: 'funny',
      timestamp: '2025-03-27T23:00:00Z',
      source: 'Twitch',
      duration: 40,
      clipUrl: 'https://clips.example.com/funny-dono-009',
      tags: ['funny', 'donation', 'roast'],
      likes: 890,
    },
    {
      id: 'hl-010',
      title: 'Teammate clutches 1v3 while screaming',
      game: 'Apex Legends',
      status: 'clutch',
      timestamp: '2025-03-27T22:00:00Z',
      source: 'Discord',
      duration: 55,
      clipUrl: 'https://clips.example.com/apex-clutch-010',
      tags: ['apex', 'clutch', 'scream'],
      likes: 156,
    },
  ],
  lastUpdated: '2025-03-29T10:00:00Z',
  totalCount: 10,
  games: ['CS2', 'Valorant', 'Rocket League', 'Apex Legends', 'Overwatch 2', 'League of Legends', 'Variety'],
  statuses: ['clutch', 'fail', 'funny', 'reaction', 'win', 'epic'],
};
// idk
// good enough
// tweak
