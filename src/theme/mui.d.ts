import "@mui/material/styles"

declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    xs: true
    sm: true
    // tablet: true
    // laptop: true
    // desktop: true
    md: true
    lg: true
    xl: true
  }
}