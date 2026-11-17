/**
 * Blueward Design System (BDS v2.1) - Cascade-Driven Zero-Rerender Theme Engine
 * Inspired by Meta Astryx Design Architecture
 *
 * Switches enterprise SOC / SAP themes in paint-time via CSS Custom Properties
 * without re-rendering the React virtual DOM tree.
 */

export const THEME_PRESETS = {
  // 1. Standard Blueward Sentinel (Default)
  sapphireOps: {
    name: 'sapphireOps',
    isDark: true,
    variables: {
      '--bds-primary': '#0066FF',
      '--bds-primary-hover': '#0052CC',
      '--bds-electric': '#00C2FF',
      '--bds-bg-canvas': '#060B18',
      '--bds-bg-surface': '#0B132B',
      '--bds-bg-elevated': '#111C3D',
      '--bds-border': '#1C284E',
      '--bds-border-strong': '#263563',
      '--bds-text-primary': '#F8FAFC',
      '--bds-text-secondary': '#94A3B8',
      '--bds-text-muted': '#64748B',
      '--bds-status-success': '#10B981',
      '--bds-status-warning': '#F59E0B',
      '--bds-status-danger': '#F43F5E',
      '--bds-status-info': '#00C2FF',
      '--bds-radius': '10px'
    }
  },

  // 2. High-Contrast Cyber Threat Defense
  sentinelCyber: {
    name: 'sentinelCyber',
    isDark: true,
    variables: {
      '--bds-primary': '#00C2FF',
      '--bds-primary-hover': '#0099CC',
      '--bds-electric': '#38BDF8',
      '--bds-bg-canvas': '#030712',
      '--bds-bg-surface': '#0B1120',
      '--bds-bg-elevated': '#152238',
      '--bds-border': '#1E293B',
      '--bds-border-strong': '#0284C7',
      '--bds-text-primary': '#F0FDF4',
      '--bds-text-secondary': '#7DD3FC',
      '--bds-text-muted': '#475569',
      '--bds-status-success': '#059669',
      '--bds-status-warning': '#EAB308',
      '--bds-status-danger': '#E11D48',
      '--bds-status-info': '#38BDF8',
      '--bds-radius': '6px'
    }
  },

  // 3. SAP Fiori Horizon Compliant
  sapHorizon: {
    name: 'sapHorizon',
    isDark: true,
    variables: {
      '--bds-primary': '#0070F2',
      '--bds-primary-hover': '#0057BD',
      '--bds-electric': '#00B5E2',
      '--bds-bg-canvas': '#12171C',
      '--bds-bg-surface': '#1D232A',
      '--bds-bg-elevated': '#28313B',
      '--bds-border': '#35414E',
      '--bds-border-strong': '#4A5A6D',
      '--bds-text-primary': '#FFFFFF',
      '--bds-text-secondary': '#B2C0D0',
      '--bds-text-muted': '#8596A9',
      '--bds-status-success': '#188918',
      '--bds-status-warning': '#E9730C',
      '--bds-status-danger': '#BB0000',
      '--bds-status-info': '#0070F2',
      '--bds-radius': '8px'
    }
  },

  // 4. OLED Pure Black 24/7 SOC Video Wall
  darkVoid: {
    name: 'darkVoid',
    isDark: true,
    variables: {
      '--bds-primary': '#0066FF',
      '--bds-primary-hover': '#0052CC',
      '--bds-electric': '#00C2FF',
      '--bds-bg-canvas': '#000000',
      '--bds-bg-surface': '#080808',
      '--bds-bg-elevated': '#121212',
      '--bds-border': '#1F1F1F',
      '--bds-border-strong': '#333333',
      '--bds-text-primary': '#FFFFFF',
      '--bds-text-secondary': '#A1A1AA',
      '--bds-text-muted': '#52525B',
      '--bds-status-success': '#10B981',
      '--bds-status-warning': '#F59E0B',
      '--bds-status-danger': '#EF4444',
      '--bds-status-info': '#00C2FF',
      '--bds-radius': '4px'
    }
  }
};

let activeTheme = 'sapphireOps';
const listeners = new Set();

/**
 * Define a custom enterprise theme
 */
export function defineTheme(name, config) {
  THEME_PRESETS[name] = {
    name,
    isDark: config.isDark ?? true,
    variables: {
      ...(THEME_PRESETS.sapphireOps.variables),
      ...(config.variables || {})
    }
  };
  return THEME_PRESETS[name];
}

/**
 * Apply theme at paint-time via CSS Custom Properties on document root or specified element
 */
export function applyTheme(themeInput, targetElement = null) {
  const el = targetElement || (typeof document !== 'undefined' ? document.documentElement : null);
  if (!el) return;

  let themeConfig = typeof themeInput === 'string' ? THEME_PRESETS[themeInput] : themeInput;
  if (!themeConfig) {
    console.warn(`[BDS Theme] Theme '${themeInput}' not found, falling back to sapphireOps.`);
    themeConfig = THEME_PRESETS.sapphireOps;
  }

  // Set dark class
  if (themeConfig.isDark) {
    el.classList.add('dark');
  } else {
    el.classList.remove('dark');
  }

  // Inject CSS Custom Properties directly into style
  for (const [key, value] of Object.entries(themeConfig.variables)) {
    el.style.setProperty(key, value);
  }

  el.setAttribute('data-bds-theme', themeConfig.name);
  activeTheme = themeConfig.name;

  listeners.forEach((listener) => {
    try {
      listener(themeConfig);
    } catch (e) {
      console.error('[BDS Theme] Listener error:', e);
    }
  });
}

/**
 * Get active theme name
 */
export function getActiveTheme() {
  return activeTheme;
}

/**
 * Subscribe to theme changes
 */
export function onThemeChange(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}
