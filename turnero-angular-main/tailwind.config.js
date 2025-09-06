/** @type {import('tailwindcss').Config} */
import PrimeUI from 'tailwindcss-primeui';

export default {
    darkMode: ['selector', '[class*="app-dark"]'],
    content: ['./index.html', './src/**/*.{js,ts,html}', './src/app/pages/**/*.{ts,html}', './public/**/*.json'],
    plugins: [PrimeUI],
    theme: {
        fontFamily: {
            sans: ['Poppins', 'sans-serif'],
        },
        extend: {
            colors: {
                primary: '#2563eb', // azul profesional
                secondary: '#22c55e', // verde salud
                accent: '#f59e0b', // amarillo acciones
                neutral: '#6b7280', // texto secundario
                gray: '#6b7280',
                background: '#f9fafb', // fondo suave
            },
            fontSize: {
                h1: ['2rem', { lineHeight: '2.5rem', fontWeight: '700' }], // 32px
                h2: ['1.5rem', { lineHeight: '2rem', fontWeight: '600' }], // 24px
                h3: ['1.25rem', { lineHeight: '1.75rem', fontWeight: '500' }], // 20px
                base: ['1rem', { lineHeight: '1.5rem', fontWeight: '400' }], // 16px
                sm: ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }], // 14px
                xs: ['0.75rem', { lineHeight: '1rem', fontWeight: '400' }], // 12px
            },
            screens: {
                sm: '576px',
                md: '768px',
                lg: '992px',
                xl: '1200px',
                '2xl': '1920px'
            }
        }
    }
};
