import { heroui } from "@heroui/react";
import { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
        "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    // DEFAULT: "#0F512D",
                    DEFAULT: "#8DC84B",
                    50: "#e3facc",
                    foreground: "#ffffff"
                },
                text: {
                    DEFAULT: "#000000",
                    secondary: "#5b6a67",
                    muted: "#7f8c8a",
                    link: "#0c68ff",
                    danger: "#fc0303"
                },
                background: {
                    DEFAULT: "#F7F3EE",
                }
            }
        },
    },
    plugins: [
        // require('@tailwindcss/line-clamp'),
        heroui({
        themes: {
            light: {
                extend: "light", // <- inherit default values from dark theme
                colors: {
                    background: {
                        DEFAULT: "#F7F3EE",
                        foreground: "#111418"
                    },
                    primary: {
                        DEFAULT: "#8DC84B",
                        50: "#e3facc",
                        foreground: "#ffffff"
                    },
                    secondary: {
                        DEFAULT: "#0c68ff",
                        50: "#0c68ff",
                    },
                    danger: {
                        DEFAULT: '#fc0303',
                        50: '#ffd4d4'
                    },
                    focus: "#F182F6",
                },
            },
        },
    })],
};
export default config;