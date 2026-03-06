import { Box, Grid, Typography } from "@mui/material";
import photo from "../assets/photo.jpg";

export const Intro = () => {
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
              sx={{ fontWeight: "700", lineHeight: "96px", marginLeft: '25px' }}
            >
              Илларионова
            </Typography>
            <Typography
              variant="h1"
              align="left"
              sx={{ fontWeight: "700", lineHeight: "96px", marginLeft: '150px' }}
            >
              Анна
            </Typography>

            <Typography
              variant="h1"
              align="right"
              sx={{ fontWeight: "300", lineHeight: "72px", color: "grey" , marginTop: '-15px' }}
            >
              Frontend
            </Typography>
            <Typography
              variant="h1"
              align="right"
              sx={{ fontWeight: "300", lineHeight: "72px", color: "grey" }}
            >
              Developer
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
