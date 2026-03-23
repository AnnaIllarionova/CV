import { AppBar, Box, IconButton, Toolbar, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import React from "react";
import { NavMenu } from "./menu";
import { useTheme } from "@mui/material/styles";
import { ThemeSwitcher } from "./themeSwitcher";
import ReactIcon from "../assets/react-1.svg?react";

export const Header = () => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleOpenMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  return (
    <AppBar position="sticky" color="transparent">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h4">ILLARIONOVA</Typography>
        <ThemeSwitcher />
        <Box  sx={{
          height: 40,
          width: 40,
            ".primary": {
              fill: theme.palette.primary.main,
            },
            ".secondary": {
              fill: theme.palette.secondary.main
            },
            '.lines': {
              fill: theme.palette.info.main
            }
          }}>
           <ReactIcon width='100%' height="100%"/>
        </Box>
       
        <Box>
          <IconButton
            edge="end"
            size="large"
            sx={{ color: theme.palette.primary.main }}
            onClick={handleOpenMenu}
          >
            <MenuIcon />
          </IconButton>
          <NavMenu anchorEl={anchorEl} setAnchorEl={setAnchorEl} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
