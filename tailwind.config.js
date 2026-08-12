/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "terracotta": "#C65D3B",
        "warm-white": "#FAF8F5",
        "ivory": "#FFFFFF",
        "warm-gray": "#E8E1DB",
        "charcoal": "#2F2A28",
        "warm-gray-text": "#6F6763",
        "sage-green": "#5F8A68",
        "amber": "#D8A145",
        "brick-red": "#C84A44",
        "dusty-blue": "#5F88A6"
      },
      fontFamily: {
        sans: ['"Outfit"', 'sans-serif'],
        display: ['"Fraunces"', 'serif'],
      },
      spacing: {
        "gutter": "24px",
        "max-width": "1280px",
        "section-gap": "72px",
        "base": "8px",
        "margin-mobile": "16px",
        "margin-desktop": "32px",
      },
      borderRadius: {
        "card": "20px",
        "btn": "12px",
        "input": "12px",
        "modal": "24px",
        "chip": "999px"
      },
      fontSize: {
        "caption": ["12px", { lineHeight: "1.4", fontWeight: "400" }],
        "body": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "subheading": ["20px", { lineHeight: "1.4", fontWeight: "600" }],
        "heading": ["28px", { lineHeight: "1.3", fontWeight: "700" }],
        "display-mobile": ["40px", { lineHeight: "1.2", fontWeight: "700" }],
        "display": ["84px", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "700" }],
      }
    },
  },
  plugins: [],
}
