/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        montserrat: {
          regular: "Montserrat-Regular",         
          semibold: "Montserrat-SemiBold",
        },
      },
      colors: {
        primary: "#11274B",
        fieldBg: "#F8F8F8",
        fieldBorder: "#E6E6E6",
      },
    },
  },
  plugins: [],
}
