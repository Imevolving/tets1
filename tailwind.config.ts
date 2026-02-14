import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
            colors: {
                background: "#0F172A", // Slate 900
                foreground: "#F8FAFC", // Slate 50
                primary: {
                    DEFAULT: "#F59E0B", // Amber 500
                    foreground: "#0F172A",
                },
                secondary: {
                    DEFAULT: "#FBBF24", // Amber 400
                    foreground: "#0F172A",
                },
                cta: {
                    DEFAULT: "#8B5CF6", // Violet 500
                    foreground: "#FFFFFF",
                },
            },
            fontFamily: {
                heading: ["var(--font-orbitron)"],
                body: ["var(--font-exo-2)"],
            },
            textShadow: {
                glow: "0 0 10px rgba(245, 158, 11, 0.5)",
            },
        },
    },
    plugins: [],
};

export default config;
