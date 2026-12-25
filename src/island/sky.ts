export type TimeMode = 'live' | 'playing';

export interface SkyState {
  top: string;
  bottom: string;
  text: string;
  isAsleep: boolean;
}

const SKY_STOPS: [number, string, string][] = [
  [0, '#090B2C', '#1E2FA8'],
  [5, '#12144A', '#3246D8'],
  [7, '#FF9A4A', '#FFE27A'],
  [10, '#6FD6FF', '#D4F7FF'],
  [16, '#6FD6FF', '#E2FFE6'],
  [18.4, '#FF8A3A', '#FFD25E'],
  [20.2, '#15164F', '#3347DE'],
  [24, '#090B2C', '#1E2FA8'],
];

const toChannels = (hex: string) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));

const mix = (from: string, to: string, blend: number) => {
  const target = toChannels(to);
  return toChannels(from).map((value, index) => value + (target[index] - value) * blend);
};

const getLuminance = (channels: number[]) => {
  const [red, green, blue] = channels.map((value) => (value / 255) ** 2.2);
  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
};

const toCss = (channels: number[]) => `rgb(${channels.map(Math.round).join(', ')})`;

export const getSky = (hour: number): SkyState => {
  const next = SKY_STOPS.findIndex(([stop]) => stop > hour);
  const upperIndex = next === -1 ? SKY_STOPS.length - 1 : next;
  const upper = SKY_STOPS[upperIndex];
  const lower = SKY_STOPS[upperIndex - 1];
  const blend = Math.min(1, (hour - lower[0]) / (upper[0] - lower[0]));
  const top = mix(lower[1], upper[1], blend);

  return {
    top: toCss(top),
    bottom: toCss(mix(lower[2], upper[2], blend)),
    text: getLuminance(top) < 0.19 ? '#FFFFFF' : '#14204A',
    isAsleep: hour >= 22.5 || hour < 6,
  };
};

export const getLocalHour = () => {
  const now = new Date();
  return now.getHours() + now.getMinutes() / 60;
};
