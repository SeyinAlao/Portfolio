export type Theme = 'light' | 'dark';
export type ThemePreference = Theme | 'system';

export const THEME_STORAGE_KEY = 'ao:theme';
export const DARK_CLASS = 'dark';

export function isTheme(value: string | null): value is Theme {
	return value === 'light' || value === 'dark';
}
