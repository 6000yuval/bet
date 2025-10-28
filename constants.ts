
export const TABS = {
    GAMES: 'משחקים',
    MY_BETS: 'ההימורים שלי',
    FEED: 'פיד',
    COMMUNITY: 'קהילה',
    PROFILE: 'פרופיל',
} as const;

export type Tab = typeof TABS[keyof typeof TABS];
