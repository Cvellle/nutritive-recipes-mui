import { createTheme } from "@mui/material/styles"

declare module "@mui/material/styles" {
  interface Palette {
    customBlue: Palette["primary"]
  }
  interface PaletteOptions {
    customBlue: PaletteOptions["primary"]
  }
}

// Extend Button color prop
declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    customBlue: true
  }
}

export const appTheme = createTheme({
  palette: {
    primary: {
      main: "#26a69a",
    },
    secondary: {
      main: "#ef5350",
    },
    customBlue: {
      main: "#2196f3",
    },
  },

  typography: {
    fontFamily: ["Roboto", '"Helvetica"', "Arial", "sans-serif"].join(","),
    body1: {
      fontSize: 16,
    },
    h1: {
      fontSize: "3rem", // Example: set h1 font size
      fontWeight: 700, // Example: set h1 font weight
    },
    // You can define other typography variants (h2, h3, etc.)
    // For more details, see Material UI typography documentation
  },

  // Other theme customizations (optional)
  // components: {
  //   MuiButton: {
  //     styleOverrides: {
  //       root: {
  //         borderRadius: 8,
  //       },
  //     },
  //   },
  // },
})
