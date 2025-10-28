
export interface Match {
    id: number;
    sport: 'כדורגל' | 'כדורסל' | 'טניס' | 'פורמולה 1' | 'איגרוף';
    teamA: { name: string; logo: string; };
    teamB: { name: string; logo: string; };
    time: string;
    date: string;
    communityBets: number;
    odds: {
        homeWin: number;
        draw: number;
        awayWin: number;
    };
}

export interface Bet {
    id: number;
    match: Match;
    selection: string;
    stake: number;
    potentialWin: number;
    status: 'Open' | 'Won' | 'Lost';
}

export interface BetSelection {
    match: Match;
    selectionName: string;
    odds: number;
}

export interface User {
    id: number;
    name: string;
    avatar: string;
    level: number;
    xp: number;
    roi: number;
    winLossRecord: string;
    winRate: number;
    largestWin: number;
}

export interface FeedItem {
    id: number;
    user: Pick<User, 'name' | 'avatar'>;
    type: 'bet' | 'win' | 'post' | 'achievement';
    content: string;
    timestamp: string;
    likes: number;
    comments: number;
}