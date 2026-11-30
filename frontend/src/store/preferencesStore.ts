import { create } from 'zustand';
import { DEFAULT_PREFERENCES } from '@/api/mock/mockSettingsService';
import { settingsService } from '@/services/settingsService';
import type { UserPreferences } from '@/types';

interface PreferencesState {
  prefs: UserPreferences;
  status: 'idle' | 'loading' | 'ready';
  load: (userId: string) => Promise<void>;
  save: (userId: string, patch: Partial<UserPreferences>) => Promise<void>;
  reset: () => void;
}

export const usePreferencesStore = create<PreferencesState>()((set) => ({
  prefs: DEFAULT_PREFERENCES,
  status: 'idle',
  load: async (userId) => {
    set({ status: 'loading' });
    try {
      set({ prefs: await settingsService.getPreferences(userId), status: 'ready' });
    } catch (err) {
      console.error('Failed to load preferences, using defaults', err);
      // Never leave status on 'loading': RequireOnboarded would show the loader forever.
      set({ prefs: DEFAULT_PREFERENCES, status: 'ready' });
    }
  },
  save: async (userId, patch) => {
    set((s) => ({ prefs: { ...s.prefs, ...patch } }));
    try {
      await settingsService.savePreferences(userId, patch);
    } catch (err) {
      console.error('Failed to save preferences', err);
    }
  },
  reset: () => set({ prefs: DEFAULT_PREFERENCES, status: 'idle' }),
}));
