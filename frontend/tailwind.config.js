/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#070B14",
        card: {
          DEFAULT: "#0D1321",
          hover: "#131C31",
          elevated: "#111827",
        },
        border: {
          DEFAULT: "#1E293B",
          glow: "rgba(6, 182, 212, 0.2)",
          subtle: "#172033",
        },
        primary: {
          DEFAULT: "#06B6D4",
          hover: "#0891B2",
          light: "#67E8F9",
          dark: "#0E7490",
        },
        accent: {
          DEFAULT: "#8B5CF6",
          hover: "#7C3AED",
          light: "#A78BFA",
          dark: "#6D28D9",
        },
        brand: {
          blue: "#3B82F6",
          cyan: "#06B6D4",
          purple: "#8B5CF6",
          indigo: "#6366F1",
        },
        status: {
          verified: "#10B981",
          review: "#F59E0B",
          failed: "#EF4444",
          ai: "#8B5CF6",
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-card': 'linear-gradient(135deg, rgba(13, 19, 33, 0.9) 0%, rgba(17, 24, 39, 0.95) 100%)',
        'gradient-hero': 'linear-gradient(180deg, rgba(6, 182, 212, 0.08) 0%, rgba(139, 92, 246, 0.05) 50%, rgba(7, 11, 20, 0) 100%)',
        'gradient-glow': 'radial-gradient(circle at 50% 0%, rgba(6, 182, 212, 0.15), transparent 70%)',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px -5px rgba(6, 182, 212, 0.3)',
        'glow-purple': '0 0 20px -5px rgba(139, 92, 246, 0.3)',
        'card-subtle': '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      }
    },
  },
  plugins: [],
}
