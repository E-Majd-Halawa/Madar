import type { SettingsService } from '@/api/contracts';
import { mockSettingsService } from '@/api/mock/mockSettingsService';

// The backend has no /me/preferences endpoint yet. Preferences (onboarding flag, theme, hours...)
// are stored per user in localStorage in every mode, so onboarding and settings work with the HTTP backend.
// Swap for a REST adapter once PATCH /me/preferences exists.
export const settingsService: SettingsService = mockSettingsService;
