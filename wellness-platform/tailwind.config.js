/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				primary: "#2c3e50",
				secondary: "#3498db",
				accent: "#e8f4f8",
				warm: "#f5e6d3",
			},
			fontFamily: {
				sans: ["Inter", "sans-serif"],
			},
			spacing: {
				128: "32rem",
			},
			animation: {
				"fade-in-up": "fadeInUp 0.6s ease-out",
				"slide-in": "slideIn 0.5s ease-out",
				"pulse-glow": "pulseGlow 2s ease-in-out infinite",
			},
		},
	},
	plugins: [],
}
