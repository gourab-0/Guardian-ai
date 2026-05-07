import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0B1F3A',
        'navy-hover': '#0F2A4D',
        accent: '#2563EB',
        'bg-section': '#F8FAFC',
        'bg-card': '#EEF2F7',
        'text-head': '#0F172A',
        'text-body': '#334155',
        'text-muted': '#64748B',
        'border-color': '#CBD5E1',
        low: '#22C55E',
        medium: '#F59E0B',
        high: '#EF4444',
        critical: '#7C3AED',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      keyframes: {
        pulse_threat: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.3)' },
        },
        live_dot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
      },
      animation: {
        'pulse-threat': 'pulse_threat 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'live-dot': 'live_dot 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
export default config
