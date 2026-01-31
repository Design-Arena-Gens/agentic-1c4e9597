export type Story = {
  id: string;
  username: string;
  name: string;
  avatar: string;
  isLive?: boolean;
};

export type Comment = {
  id: string;
  username: string;
  avatar: string;
  text: string;
  createdAt: string;
};

export type Post = {
  id: string;
  author: {
    username: string;
    name: string;
    avatar: string;
    isVerified?: boolean;
  };
  location?: string;
  caption: string;
  media: string[];
  likes: number;
  isLiked?: boolean;
  isSaved?: boolean;
  timeAgo: string;
  comments: Comment[];
};

export type SuggestedUser = {
  username: string;
  name: string;
  avatar: string;
  reason: string;
};

export type Profile = {
  username: string;
  name: string;
  avatar: string;
  bio: string;
  website?: string;
  followers: number;
  following: number;
  postsCount: number;
  highlights: {
    id: string;
    title: string;
    cover: string;
  }[];
  posts: {
    id: string;
    image: string;
    likes: number;
    comments: number;
  }[];
};

export const stories: Story[] = [
  {
    id: "story-me",
    username: "you",
    name: "Your story",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&w=200&h=200&q=80",
  },
  {
    id: "story-1",
    username: "designmia",
    name: "Mia",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=200&h=200&q=80",
    isLive: true,
  },
  {
    id: "story-2",
    username: "travelwithleo",
    name: "Leo",
    avatar:
      "https://images.unsplash.com/photo-1506790409786-287062b21cfe?auto=format&fit=facearea&w=200&h=200&q=80",
  },
  {
    id: "story-3",
    username: "plantpoet",
    name: "Naomi",
    avatar:
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=facearea&w=200&h=200&q=80",
  },
  {
    id: "story-4",
    username: "momentsoffood",
    name: "Jon",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&w=200&h=200&q=80",
  },
  {
    id: "story-5",
    username: "studioatlas",
    name: "Atlas",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=200&h=200&q=80",
  },
  {
    id: "story-6",
    username: "aurora.lens",
    name: "Aurora",
    avatar:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=facearea&w=200&h=200&q=80",
  },
];

export const posts: Post[] = [
  {
    id: "post-1",
    author: {
      username: "designmia",
      name: "Mia Design Studio",
      avatar:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=200&h=200&q=80",
      isVerified: true,
    },
    location: "Stockholm, Sweden",
    caption:
      "Designing a space that feels like a deep breath. Soft light, sculptural furniture, and intentional textures make all the difference 🌿✨",
    media: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    ],
    likes: 12845,
    timeAgo: "2 hours ago",
    isLiked: true,
    comments: [
      {
        id: "comment-1",
        username: "studioatlas",
        avatar:
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=200&h=200&q=80",
        text: "Every line is perfection. Obsessed with the balance.",
        createdAt: "1h",
      },
      {
        id: "comment-2",
        username: "material.mind",
        avatar:
          "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=200&h=200&q=80",
        text: "Can you share the lighting specs? It's stunning!",
        createdAt: "36m",
      },
    ],
  },
  {
    id: "post-2",
    author: {
      username: "momentsoffood",
      name: "Moments of Food",
      avatar:
        "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&w=200&h=200&q=80",
    },
    location: "Lisbon, Portugal",
    caption:
      "Golden hour dinners hit different. Fresh sourdough, local olive oil, and stories that last all night 🥖☀️",
    media: [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    ],
    likes: 6542,
    timeAgo: "4 hours ago",
    comments: [
      {
        id: "comment-3",
        username: "southsidecoffee",
        avatar:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=facearea&w=200&h=200&q=80",
        text: "Save us a seat next time! Looks unreal 🔥",
        createdAt: "2h",
      },
    ],
  },
  {
    id: "post-3",
    author: {
      username: "aurora.lens",
      name: "Aurora Lens",
      avatar:
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=facearea&w=200&h=200&q=80",
      isVerified: true,
    },
    caption:
      "Chasing the last light across Icelandic cliffs. The water was icy, the wind was wild, and it was perfect.",
    location: "Vík, Iceland",
    media: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    ],
    likes: 18201,
    timeAgo: "1 day ago",
    comments: [
      {
        id: "comment-4",
        username: "outdoorcollective",
        avatar:
          "https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?auto=format&fit=facearea&w=200&h=200&q=80",
        text: "Your tones are insane. Need this on a print ASAP.",
        createdAt: "16h",
      },
      {
        id: "comment-5",
        username: "travelwithleo",
        avatar:
          "https://images.unsplash.com/photo-1506790409786-287062b21cfe?auto=format&fit=facearea&w=200&h=200&q=80",
        text: "Adding this to my bucket list. Unreal view.",
        createdAt: "12h",
      },
    ],
  },
];

export const suggestedUsers: SuggestedUser[] = [
  {
    username: "studioatlas",
    name: "Atlas Studio",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=200&h=200&q=80",
    reason: "Followed by designmia",
  },
  {
    username: "southsidecoffee",
    name: "Southside Coffee",
    avatar:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=facearea&w=200&h=200&q=80",
    reason: "Popular in food",
  },
  {
    username: "material.mind",
    name: "Material Mind",
    avatar:
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=200&h=200&q=80",
    reason: "Suggested for you",
  },
];

export const profiles: Profile[] = [
  {
    username: "designmia",
    name: "Mia Design Studio",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=200&h=200&q=80",
    bio: "Interior designer crafting sculptural spaces with softness, light, and meaning.",
    website: "https://mialines.com",
    followers: 182000,
    following: 412,
    postsCount: 864,
    highlights: [
      {
        id: "highlight-1",
        title: "Studios",
        cover:
          "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=200&q=80",
      },
      {
        id: "highlight-2",
        title: "Process",
        cover:
          "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=200&q=80",
      },
      {
        id: "highlight-3",
        title: "Materials",
        cover:
          "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=200&q=80",
      },
    ],
    posts: [
      {
        id: "grid-1",
        image:
          "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80",
        likes: 12845,
        comments: 243,
      },
      {
        id: "grid-2",
        image:
          "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=800&q=80",
        likes: 10452,
        comments: 198,
      },
      {
        id: "grid-3",
        image:
          "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80",
        likes: 9543,
        comments: 176,
      },
      {
        id: "grid-4",
        image:
          "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=800&q=80",
        likes: 12011,
        comments: 221,
      },
      {
        id: "grid-5",
        image:
          "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80",
        likes: 8012,
        comments: 109,
      },
      {
        id: "grid-6",
        image:
          "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=800&q=80",
        likes: 11245,
        comments: 267,
      },
    ],
  },
  {
    username: "momentsoffood",
    name: "Moments of Food",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&w=200&h=200&q=80",
    bio: "Sourcing ingredients and stories across Europe. Weekly recipes & travel notes.",
    website: "https://momentsoffood.com",
    followers: 84500,
    following: 186,
    postsCount: 402,
    highlights: [
      {
        id: "highlight-4",
        title: "Recipes",
        cover:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=200&q=80",
      },
      {
        id: "highlight-5",
        title: "Markets",
        cover:
          "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=200&q=80",
      },
    ],
    posts: [
      {
        id: "grid-7",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
        likes: 6542,
        comments: 112,
      },
      {
        id: "grid-8",
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
        likes: 7899,
        comments: 154,
      },
      {
        id: "grid-9",
        image:
          "https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=800&q=80",
        likes: 5120,
        comments: 84,
      },
      {
        id: "grid-10",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
        likes: 8201,
        comments: 167,
      },
      {
        id: "grid-11",
        image:
          "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80",
        likes: 7022,
        comments: 120,
      },
      {
        id: "grid-12",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
        likes: 9311,
        comments: 201,
      },
    ],
  },
];

export const getProfileByUsername = (username: string) =>
  profiles.find((profile) => profile.username === username);
