import { createTheme } from "@mui/material/styles";
import { breakpoints } from "./tokens/breakpoints";
import { typography } from "./tokens/typography";
import { darkMode, lightMode } from "./tokens/modes";

export const theme = createTheme({
  breakpoints,

  typography,

  colorSchemes: {
    dark: { palette: darkMode },
    light: { palette: lightMode },
  },
});
