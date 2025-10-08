import { create } from 'zustand'
import { Strategy, UserPreferences } from '@/types'

interface AppState {
  // User preferences
  preferences: UserPreferences
  setPreferences: (preferences: Partial<UserPreferences>) => void
  
  // Saved strategies
  savedStrategies: Strategy[]
  addStrategy: (strategy: Strategy) => void
  removeStrategy: (strategyId: string) => void
  
  // UI state
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export const useStore = create<AppState>((set) => ({
  // Initial preferences
  preferences: {
    savedStrategies: [],
    playStyle: 'balanced',
    theme: 'dark'
  },
  
  setPreferences: (newPreferences) =>
    set((state) => ({
      preferences: { ...state.preferences, ...newPreferences }
    })),
  
  // Strategies
  savedStrategies: [],
  
  addStrategy: (strategy) =>
    set((state) => ({
      savedStrategies: [...state.savedStrategies, strategy],
      preferences: {
        ...state.preferences,
        savedStrategies: [...state.preferences.savedStrategies, strategy.id]
      }
    })),
  
  removeStrategy: (strategyId) =>
    set((state) => ({
      savedStrategies: state.savedStrategies.filter((s) => s.id !== strategyId),
      preferences: {
        ...state.preferences,
        savedStrategies: state.preferences.savedStrategies.filter((id) => id !== strategyId)
      }
    })),
  
  // UI state
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open })
}))
