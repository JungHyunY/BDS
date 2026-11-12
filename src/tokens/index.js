import { colors } from './colors';
import { typography } from './typography';

export * from './colors';
export * from './typography';
export { colors, typography };

export const theme = {
  colors,
  typography,
  radius: {
    default: '10px',
    pill: '20px',
    card: '10px',
  },
};
