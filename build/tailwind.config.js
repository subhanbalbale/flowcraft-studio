// FlowCraft Studio tokens. Values and contrast ratios are fixed in DESIGN-CONTRACT.md.
module.exports = {
  content: ["./build/pages/*.html", "./build/shell.py"],
  theme: {
    extend: {
      colors: {
        ground: "#f5f5f4", // page background
        ink: "#0f172a",    // text, dark buttons (16.36:1 on ground)
        muted: "#475569",  // secondary text (6.95:1 on ground)
        line: "#e6e6e3",   // capsules, rules
        pink: "#ff2e93",   // accent panel fill and icons only, never text
      },
      fontFamily: {
        sans: ["Outfit", "Outfit Fallback", "Arial", "sans-serif"],
      },
      borderRadius: {
        card: "15px",
        panel: "35px",
      },
      maxWidth: {
        site: "1200px",
      },
    },
  },
  plugins: [],
};
