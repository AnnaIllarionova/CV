import { Box, Grid, Stack, Typography } from "@mui/material";
// import { useTheme } from "@mui/material/styles";

export const Skills = () => {
  //   const theme = useTheme();

  const skills = [
    "HTML",
    "CSS",
    "SCSS",
    "CSS in JS",
    "MUI",
    "JS",
    "TS",
    "React",
    "Redux",
    "RTK Query",
    "Websocket",
    "Git",
  ];

  return (
    <Box sx={{ height: "calc(100vh - 64px)" }}>
      <Grid container direction="row" spacing={1}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Stack spacing={1}>
            {skills.slice(0, 4).map((skill) => (
              <Box>
                <Typography>{skill}</Typography>
              </Box>
            ))}
          </Stack>
        </Grid>
        <Grid container direction="column" size={{ xs: 12, md: 6 }}>
          <Grid container direction="row">
            {skills.slice(6, 8).map((skill, index) => (
              <Grid key={index} size={{ xs: 12, md: 3 }}>
                <Box>
                  <Typography>{skill}</Typography>
                </Box>{" "}
              </Grid>
            ))}
          </Grid>

          <Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box>
                <Typography>Мои навыки</Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container direction="row">
            {skills.slice(4, 6).map((skill) => (
              <Grid size={{ xs: 12, md: 3 }}>
                <Box>
                  <Typography>{skill}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          {skills.slice(8).map((skill) => (
            <Box>
              <Typography>{skill}</Typography>
            </Box>
          ))}
        </Grid>
      </Grid>
    </Box>
  );
};
