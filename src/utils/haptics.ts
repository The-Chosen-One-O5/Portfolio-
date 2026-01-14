/**
 * Custom Haptic Feedback System - "Vibe Coder" Signature
 *
 * Tailored haptic patterns for a premium, tactile experience:
 * - Ultra-light vibes for subtle interactions
 * - Crisp clicks for primary actions
 * - Playful doubles for success moments
 * - Heavy impacts for rare, significant events
 */

export const Haptic = {
  /**
   * Ultra-light "vibe pulse" — for hovers, subtle interactions
   * Feels like a gentle AI nudge. Barely there, but crisp.
   */
  vibe: () => {
    if (navigator.vibrate) navigator.vibrate(6);
  },

  /**
   * Standard button press — primary CTAs
   * Solid, confident feedback for user actions
   */
  click: () => {
    if (navigator.vibrate) navigator.vibrate(12);
  },

  /**
   * Success / completed flow (form sent, copied, project view)
   * Quick double pulse for "vibe achieved"
   */
  flowSuccess: () => {
    if (navigator.vibrate) navigator.vibrate([8, 25, 8]);
  },

  /**
   * Heavy / attention (rare: error, or big unlock like Konami)
   * For significant moments that deserve emphasis
   */
  impact: () => {
    if (navigator.vibrate) navigator.vibrate(35);
  }
};

/**
 * Haptics state management
 * Persists user preference to localStorage
 */
let hapticsEnabled = localStorage.getItem('haptics') !== 'off';

export const setHapticsEnabled = (enabled: boolean): void => {
  hapticsEnabled = enabled;
  localStorage.setItem('haptics', enabled ? 'on' : 'off');
};

export const getHapticsEnabled = (): boolean => hapticsEnabled;

/**
 * Safe haptic wrapper
 * Checks both device capability and user preference
 * before triggering haptic feedback
 */
export const safeHaptic = (fn: () => void): void => {
  if (hapticsEnabled && 'vibrate' in navigator) {
    // Check for user activation if supported by the browser to avoid console warnings.
    // Chrome/Chromium browsers support document.hasUserActivation.
    try {
      const doc = document as any;
      if ('hasUserActivation' in doc && !doc.hasUserActivation) {
        return;
      }
      fn();
    } catch (e) {
      // Silently fail if haptics are blocked or not supported
    }
  }
};

/**
 * Haptic presets with safe wrapper
 * Convenience functions for common haptic patterns
 */
export const HapticPresets = {
  vibe: () => safeHaptic(Haptic.vibe),
  click: () => safeHaptic(Haptic.click),
  flowSuccess: () => safeHaptic(Haptic.flowSuccess),
  impact: () => safeHaptic(Haptic.impact)
};

/**
 * Event handler wrappers for common scenarios
 */
export const onPointerDown = (preset: keyof typeof HapticPresets) => {
  return () => HapticPresets[preset]();
};

export const onPointerEnter = (preset: keyof typeof HapticPresets) => {
  return () => HapticPresets[preset]();
};
