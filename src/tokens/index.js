import { colors } from './colors';
import { typography } from './typography';
import * as themeEngine from './bdsThemeEngine';

export * from './colors';
export * from './typography';
export * from './bdsThemeEngine';
export { colors, typography, themeEngine };

export const theme = {
  colors,
  typography,
  radius: {
    default: '10px',
    pill: '20px',
    card: '10px',
  },
  engine: themeEngine
};
