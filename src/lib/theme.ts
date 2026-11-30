import { useColorScheme } from 'react-native';

const light = {
  bg: '#F5F4F0',
  card: '#FFFFFF',
  text: '#1B1B1F',
  muted: '#6B6B73',
  border: '#E2E0DA',
  accent: '#7A1E2C',
  accentSoft: '#F3E3E5',
  bulletin: '#1F5E3A',
  bulletinSoft: '#E0F0E6',
  demo: '#8A5A00',
  demoSoft: '#FFF1D6',
};

const dark: typeof light = {
  bg: '#111114',
  card: '#1C1C21',
  text: '#F1F0EC',
  muted: '#A0A0A8',
  border: '#2E2E35',
  accent: '#E58A97',
  accentSoft: '#3A2026',
  bulletin: '#7FD1A0',
  bulletinSoft: '#1D3326',
  demo: '#FFC861',
  demoSoft: '#3A2E14',
};

export type Theme = typeof light;

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}
