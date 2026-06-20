import React, { createContext, useContext, useCallback, useEffect, useMemo, useState } from 'react';
import { mockActions, mockLeaderboard, mockProfile } from '../data/mockData';
import { ActionItem, CompletionRecord, LeaderboardUser, UserProfile } from '../types';

interface UserContextState {
  profile: UserProfile;
  actions: ActionItem[];
  leaderboard: LeaderboardUser[];
  searchTerm: string;
  filters: {
    category: string;
    difficulty: string;
    minReward: number;
    maxReward: number;
  };
  setSearchTerm: (value: string) => void;
  setFilters: (value: Partial<UserContextState['filters']>) => void;
  completeAction: (actionId: string) => void;
  addAction: (action: ActionItem) => void;
}

const STORAGE_KEY = 'action-market-state';

const defaultState = {
  profile: mockProfile,
  actions: mockActions,
  leaderboard: mockLeaderboard,
  searchTerm: '',
  filters: { category: 'all', difficulty: 'all', minReward: 0, maxReward: 999 },
  setSearchTerm: () => {},
  setFilters: () => {},
  completeAction: () => {},
  addAction: () => {}
};

const UserContext = createContext<UserContextState>(defaultState);

const loadState = <T,>(key: keyof UserContextState, fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<Record<keyof UserContextState, unknown>>;
    return (parsed[key] as T) ?? fallback;
  } catch {
    return fallback;
  }
};

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [profile, setProfile] = useState<UserProfile>(() => loadState('profile', mockProfile));
  const [actions, setActions] = useState<ActionItem[]>(() => loadState('actions', mockActions));
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>(() => loadState('leaderboard', mockLeaderboard));
  const [searchTerm, setSearchTermState] = useState<string>(() => loadState('searchTerm', ''));
  const [filters, setFiltersState] = useState(() => loadState('filters', defaultState.filters));

  const setSearchTerm = useCallback((value: string) => {
    setSearchTermState(value);
  }, []);

  const setFilters = useCallback((value: Partial<UserContextState['filters']>) => {
    setFiltersState((prev) => ({ ...prev, ...value }));
  }, []);

  const completeAction = useCallback((actionId: string) => {
    setActions((prev) => {
      const action = prev.find((item) => item.id === actionId);
      if (!action || action.status === 'completed') return prev;

      const reward = action.reward;
      return prev.map((item) =>
        item.id === actionId
          ? { ...item, status: 'completed', progress: 100 }
          : item
      );
    });

    setProfile((prev) => {
      const action = actions.find((item) => item.id === actionId);
      if (!action || action.status === 'completed') return prev;

      const reward = action.reward;
      const newPoints = prev.points + reward;
      const newStreak = prev.streak + 1;
      const isLevelUp = newPoints >= prev.nextLevelPoints;

      return {
        ...prev,
        points: newPoints,
        streak: newStreak,
        level: isLevelUp ? prev.level + 1 : prev.level,
        nextLevelPoints: isLevelUp ? prev.nextLevelPoints + 500 : prev.nextLevelPoints,
        completedActions: [
          { actionId, title: action?.title || '', reward, date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit' }) },
          ...prev.completedActions
        ]
      };
    });

    setLeaderboard((prev) => {
      return prev
        .map((item) => {
          const action = actions.find((a) => a.id === actionId);
          if (!action || action.status === 'completed') return item;

          const reward = action.reward;
          const newPoints = profile.points + reward;
          const isLevelUp = newPoints >= profile.nextLevelPoints;

          return item.id === profile.id 
            ? { ...item, points: newPoints, level: isLevelUp ? item.level + 1 : item.level } 
            : item;
        })
        .sort((a, b) => b.points - a.points);
    });
  }, [actions, profile]);

  const addAction = useCallback((action: ActionItem) => {
    setActions((prev) => [...prev, action]);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ profile, actions, leaderboard, filters, searchTerm })
    );
  }, [profile, actions, leaderboard, filters, searchTerm]);

  const value = useMemo(
    () => ({ profile, actions, leaderboard, searchTerm, filters, setSearchTerm, setFilters, completeAction, addAction }),
    [profile, actions, leaderboard, searchTerm, filters, setSearchTerm, setFilters, completeAction, addAction]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);
