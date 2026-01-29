/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#E63946', // Red for blood bank
                secondary: '#F1FAEE',
                accent: '#457B9D',
                dark: '#1D3557',
            },
        },
    },
    plugins: [],
}
