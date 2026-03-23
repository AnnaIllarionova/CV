export const typography = {
  fontFamily: "Roboto, sans-serif",

  h1: {
    "@media (max-width:1440px)": {
      fontWeight: 700,
      lineHeight: "72px",
      fontSize: "72px", // базовый размер
    },

    "@media (max-width:1024px)": {
      fontWeight: 600,
      lineHeight: "64px",
      fontSize: "64px",
    },

    "@media (max-width:768px)": {
      fontWeight: 500,
      lineHeight: "48px",
      fontSize: "48px",
    },
  },
};
