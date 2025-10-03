// Ini untuk ngasih tahu (config) Next.Js/PostCss kalau project ini menggunakan Tailwind, bukan untuk generate utility class dari Tailwind (Tailwind Directives). Untuk itu ada di file globals.css

const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;
