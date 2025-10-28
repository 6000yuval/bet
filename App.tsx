
import React, { useState, useCallback, useMemo } from 'react';
import { ThemeProvider, useTheme } from './hooks/useTheme';
import { BottomNav } from './components/BottomNav';
import GamesScreen from './components/screens/GamesScreen';
import MyBetsScreen from './components/screens/MyBetsScreen';
import FeedScreen from './components/screens/FeedScreen';
import CommunityScreen from './components/screens/CommunityScreen';
import ProfileScreen from './components/screens/ProfileScreen';
import { BetSlip } from './components/BetSlip';
import type { BetSelection, Match } from './types';
import { TABS } from './constants';
import type { Tab } from './constants';


const AppContent: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>(TABS.GAMES);
    const [betSelections, setBetSelections] = useState<BetSelection[]>([]);
    const { theme } = useTheme();

    const handleAddBet = useCallback((match: Match, selectionName: string, odds: number) => {
        setBetSelections(prev => {
            const existingIndex = prev.findIndex(s => s.match.id === match.id);
            const newSelection: BetSelection = { match, selectionName, odds };
            if (existingIndex > -1) {
                // Replace existing bet for the same match
                const updated = [...prev];
                updated[existingIndex] = newSelection;
                return updated;
            }
            return [...prev, newSelection];
        });
    }, []);

    const handleRemoveBet = useCallback((matchId: number) => {
        setBetSelections(prev => prev.filter(s => s.match.id !== matchId));
    }, []);

    const handleClearBets = useCallback(() => {
        setBetSelections([]);
    }, []);
    
    const isBetSlipOpen = useMemo(() => betSelections.length > 0, [betSelections]);

    const renderContent = () => {
        switch (activeTab) {
            case TABS.GAMES:
                return <GamesScreen onAddBet={handleAddBet} />;
            case TABS.MY_BETS:
                return <MyBetsScreen />;
            case TABS.FEED:
                return <FeedScreen />;
            case TABS.COMMUNITY:
                return <CommunityScreen />;
            case TABS.PROFILE:
                return <ProfileScreen />;
            default:
                return <GamesScreen onAddBet={handleAddBet} />;
        }
    };

    return (
        <div className={`${theme} bg-light-bg dark:bg-dark-bg min-h-screen text-light-text dark:text-dark-text`}>
            <div className="container mx-auto max-w-lg h-screen flex flex-col">
                <main className={`flex-grow overflow-y-auto pb-28 ${isBetSlipOpen ? 'mb-48' : ''}`}>
                    {renderContent()}
                </main>
                <BetSlip 
                  selections={betSelections} 
                  onRemove={handleRemoveBet} 
                  onClear={handleClearBets}
                  isOpen={isBetSlipOpen}
                />
                <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
};


export default App;
