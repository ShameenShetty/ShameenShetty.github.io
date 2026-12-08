import { createTheme } from '@mantine/core';

export const theme = createTheme({
  fontFamily: 'Inter, sans-serif',
  headings: {
    fontFamily: 'Inter, sans-serif',
  },
  colors: {
    // Custom 10-shade scales (Mantine expects 10 shades per color)
    cream: [
      '#FFFCF5', // 0: --bg
      '#FFFDF8', // 1: --bg-card
      '#FFF6E0', // 2: --bg-alt
      '#F7EBD2', // 3
      '#E5D9C0', // 4: --border
      '#D9CCAF', // 5: --border-strong
      '#B8A88A', // 6
      '#8A7B68', // 7: --text-muted
      '#4A3F33', // 8: --text-soft
      '#1C1610', // 9: --text
    ],
    amber: [
      '#FFF8E6', '#FFEFCC', '#FFE099', '#FFD166', '#FFC233',
      '#F5A800', // 5: --amber
      '#C8820A', // 6: --amber-deep
      '#996308', '#664205', '#332103',
    ],
    crimson: [
      '#FDECEA', '#FADBD8', '#F5B7B1', '#F1948A', '#EC7063',
      '#C0392B', // 5: --red
      '#962D22', // 6: --red-deep
      '#78281F', '#511B15', '#2C0E0B',
    ],
  },
  primaryColor: 'amber',
  other: {
    // Custom non-color tokens you can access anywhere
    shadow: '0 10px 30px rgba(28, 22, 16, 0.06)',
  },
});
