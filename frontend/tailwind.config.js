/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sky-blue': '#87CEEB',
        'sky-blue-dark': '#6BB8D9',
        'mint': '#98FB98',
        'mint-dark': '#7AE67A',
        'sand': '#F4A460',
        'sand-dark': '#E09450',
        'soft-white': '#FAFAFA',
        'soft-gray': '#F5F5F5',
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        mono: ['Geist Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-sky': 'linear-gradient(135deg, #87CEEB 0%, #98FB98 100%)',
        'gradient-sand': 'linear-gradient(135deg, #F4A460 0%, #87CEEB 100%)',
        'gradient-soft': 'linear-gradient(180deg, #FAFAFA 0%, #F5F5F5 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
