/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // SoundScribe Health specific colors
        'sh-primary': 'hsl(220 80% 50%)',
        'sh-accent': 'hsl(170 80% 45%)',
        'sh-bg': 'hsl(225 10% 95%)',
        'sh-surface': 'hsl(0 0% 100%)',
        'sh-text': 'hsl(220 10% 20%)',
        'sh-muted': 'hsl(220 10% 50%)',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        // SoundScribe Health specific radius
        'sh-sm': '6px',
        'sh-md': '10px',
        'sh-lg': '16px',
        'sh-xl': '24px',
      },
      spacing: {
        // SoundScribe Health specific spacing
        'sh-sm': '8px',
        'sh-md': '12px',
        'sh-lg': '20px',
        'sh-xl': '32px',
      },
      boxShadow: {
        // SoundScribe Health specific shadows
        'sh-card': '0 4px 16px hsla(220, 10%, 10%, 0.08)',
        'sh-modal': '0 8px 24px hsla(220, 10%, 10%, 0.12)',
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // SoundScribe Health specific animations
        'sh-fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'sh-slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)',
        'sh-pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // SoundScribe Health typography
        'sh-display': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '800' }],
        'sh-heading': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '700' }],
        'sh-body': ['1rem', { lineHeight: '1.75rem', fontWeight: '400' }],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
