// Central simulation state and graphics presets

export const QUALITY_PRESETS = {
  performance: {
    label: 'Performance',
    maxPixelRatio: 1.0,
    shadowMapSize: 1024,
    shadowsEnabled: true,
    bloomEnabled: false,
    bloomStrength: 0,
    particleScale: 0.45,
    cloudDensity: 0.65,
    dofEnabled: false
  },
  balanced: {
    label: 'Balanced',
    maxPixelRatio: 1.5,
    shadowMapSize: 2048,
    shadowsEnabled: true,
    bloomEnabled: true,
    bloomStrength: 0.24,
    particleScale: 0.85,
    cloudDensity: 1.0,
    dofEnabled: false
  },
  cinematic: {
    label: 'Cinematic',
    maxPixelRatio: 2.0,
    shadowMapSize: 4096,
    shadowsEnabled: true,
    bloomEnabled: true,
    bloomStrength: 0.30,
    particleScale: 1.25,
    cloudDensity: 1.25,
    dofEnabled: false
  }
};

export function createInitialState() {
  return {
    seed: 20261218,
    timeOfDay: 16.75, // Start in gorgeous Golden Hour for immediate visual impact
    cycleSpeed: 0.15, // Hours per real second at 1.0 (scaled gently)
    weather: 'clear', // 'clear' | 'overcast' | 'rain' | 'snow'
    weatherWeights: { clear: 1, overcast: 0, rain: 0, snow: 0 },
    windStrength: 0.65,
    windAngle: 0.62, // radians
    exposure: 1.12,
    engineSpeed: 1.0,
    animSpeed: 1.0,
    explodeTarget: 0.0,
    explodeAmount: 0.0,
    quality: 'balanced',
    audioEnabled: false,
    audioVolume: 0.45,
    nightFactor: 0.0,
    islandBobY: 0.0,
    engineAngle: 0.0,
    engineRPM: 14.0,
    chimePulse: 0.0
  };
}

export function formatTimeOfDay(hours) {
  const h = ((hours % 24) + 24) % 24;
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function getDayPhaseLabel(hours) {
  const h = ((hours % 24) + 24) % 24;
  if (h < 4.5) return 'Midnight';
  if (h < 6.0) return 'Early Dawn';
  if (h < 7.5) return 'Golden Sunrise';
  if (h < 10.5) return 'Bright Morning';
  if (h < 14.2) return 'Midday';
  if (h < 16.0) return 'Late Afternoon';
  if (h < 17.8) return 'Golden Hour';
  if (h < 19.2) return 'Sunset';
  if (h < 20.8) return 'Blue Hour';
  if (h < 22.8) return 'Moonlit Night';
  return 'Midnight';
}
