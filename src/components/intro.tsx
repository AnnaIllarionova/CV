import { Box, Grid, Typography } from "@mui/material";
import photo from "../assets/photo.jpg";
import { useTheme } from "@mui/material/styles";

export const Intro = () => {
  const theme = useTheme();
  return (
    <Box sx={{ height: "calc(100vh - 64px)" }}>
      <Grid container sx={{ height: "100%" }}>
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            backgroundImage: `url(${photo})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100%",
            width: "100%",
            transform: "scale(-1,1)",
          }}
        ></Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              //   alignItems: "center",
            }}
          >
            <Typography
              variant="h1"
              align="left"
              sx={{
                marginLeft: "25px",
                wordBreak: "break-all",
                color: theme.palette.primary.main,
              }}
            >
              Илларионова
            </Typography>
            <Typography
              variant="h1"
              align="left"
              sx={{
                marginLeft: "150px",
                color: theme.palette.primary.main,
              }}
            >
              Анна
            </Typography>

            <Typography
              variant="h1"
              align="right"
              sx={{
                color: theme.palette.secondary.main,
                marginTop: "-15px",
                mr: "20px",
              }}
            >
              Frontend
            </Typography>
            <Typography
              variant="h1"
              align="right"
              sx={{ color: theme.palette.secondary.main, mr: "20px" }}
            >
              Developer
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
