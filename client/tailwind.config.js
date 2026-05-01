/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "surface-container-lowest": "#ffffff",
              "primary-fixed": "#d8e2ff",
              "inverse-on-surface": "#eff0fa",
              "surface-tint": "#005ac2",
              "on-tertiary": "#ffffff",
              "on-surface-variant": "#424754",
              "surface-container-highest": "#e1e2ec",
              "secondary-fixed-dim": "#bcc7de",
              "on-error-container": "#93000a",
              "on-surface": "#191b23",
              "on-primary-fixed": "#001a42",
              "surface-dim": "#d8d9e3",
              "primary": "#0058be",
              "surface-container-low": "#f2f3fd",
              "error": "#ba1a1a",
              "on-secondary": "#ffffff",
              "secondary-container": "#d5e0f8",
              "on-tertiary-fixed": "#311400",
              "error-container": "#ffdad6",
              "surface": "#f9f9ff",
              "on-error": "#ffffff",
              "primary-container": "#2170e4",
              "tertiary-container": "#b75b00",
              "primary-fixed-dim": "#adc6ff",
              "on-tertiary-fixed-variant": "#723600",
              "on-background": "#191b23",
              "tertiary": "#924700",
              "on-tertiary-container": "#fffbff",
              "surface-container-high": "#e6e7f2",
              "on-secondary-fixed-variant": "#3c475a",
              "on-secondary-fixed": "#111c2d",
              "inverse-primary": "#adc6ff",
              "surface-container": "#ecedf7",
              "secondary-fixed": "#d8e3fb",
              "background": "#f9f9ff",
              "secondary": "#545f73",
              "surface-bright": "#f9f9ff",
              "outline-variant": "#c2c6d6",
              "tertiary-fixed-dim": "#ffb786",
              "surface-variant": "#e1e2ec",
              "outline": "#727785",
              "on-primary": "#ffffff",
              "on-secondary-container": "#586377",
              "on-primary-container": "#fefcff",
              "tertiary-fixed": "#ffdcc6",
              "on-primary-fixed-variant": "#004395",
              "inverse-surface": "#2e3038"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "spacing": {
              "container-max": "1280px",
              "md": "16px",
              "gutter": "24px",
              "lg": "24px",
              "xl": "32px",
              "xs": "4px",
              "base": "4px",
              "2xl": "48px",
              "sm": "8px",
              "3xl": "64px"
      },
      "fontFamily": {
              "h1": ["Inter"], "body-lg": ["Inter"], "label-md": ["Inter"], "h2": ["Inter"], "body-sm": ["Inter"], "label-sm": ["Inter"], "body-md": ["Inter"], "h3": ["Inter"], "display": ["Inter"]
      },
      "fontSize": {
              "h1": ["30px", {"lineHeight": "38px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
              "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
              "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.01em", "fontWeight": "600"}],
              "h2": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
              "body-sm": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
              "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "500"}],
              "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
              "h3": ["20px", {"lineHeight": "28px", "fontWeight": "600"}],
              "display": ["36px", {"lineHeight": "44px", "letterSpacing": "-0.02em", "fontWeight": "700"}]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
