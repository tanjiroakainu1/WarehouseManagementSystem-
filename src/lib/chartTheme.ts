/** PrimeFlow chart palette — shared across all role dashboards */
export const CANDY_CHART = {
  primary: '#f97316',
  secondary: '#ff6b35',
  tertiary: '#ff9f1c',
  peach: '#ffb347',
  coral: '#fb7185',
  amber: '#fbbf24',
  cream: '#fed7aa',
  success: '#22c55e',
  danger: '#ef4444',
  purple: '#a855f7',
  cyan: '#06b6d4',
  palette: ['#f97316', '#ff6b35', '#ff9f1c', '#ffb347', '#fb923c', '#ea580c', '#fbbf24', '#22c55e'],
  gradients: {
    orange: { start: '#ff9f1c', end: '#ea580c' },
    peach: { start: '#ffb347', end: '#f97316' },
    warm: { start: '#fed7aa', end: '#f97316' },
  },
} as const;

export function candyColor(index: number): string {
  return CANDY_CHART.palette[index % CANDY_CHART.palette.length];
}
