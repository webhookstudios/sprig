// The menu's three colors, shared by the shell side and the settings window.
//
// Each one follows the theme picked under Theme until you pick your own under Look; then yours
// wins. Reset under Look hands them back to the theme.
import {palette} from './sedge/themes.js';

// Settings key, and the theme color it takes while you haven't picked one.
export const MENU_COLORS = [
    ['background-color', 'window_bg'],
    ['text-color', 'window_fg'],
    ['accent-color', 'accent_bg'],
];

export function themeState(settings) {
    return {
        theme: settings.get_string('theme'),
        scheme: settings.get_string('scheme'),
        accent: settings.get_string('accent'),
    };
}

/** Whether you picked this color yourself, rather than leaving it to the theme. */
export function isOwnColor(settings, key) {
    return settings.get_user_value(key) !== null;
}

/** The theme's color for a menu color key. */
export function themeColor(settings, key, systemDark) {
    const [pal] = palette(themeState(settings), systemDark);
    return pal[MENU_COLORS.find(([k]) => k === key)[1]];
}

/** The color the menu shows for a key: yours if you picked one, otherwise the theme's. */
export function menuColor(settings, key, systemDark) {
    return isOwnColor(settings, key) ? settings.get_string(key) : themeColor(settings, key, systemDark);
}
