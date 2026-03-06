import { AppBar, Box, IconButton, Toolbar, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import React from "react";
import { NavMenu } from "./menu";

export const Header = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  return (
    <AppBar position="static" color="transparent">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h4">ILLARIONOVA</Typography>
        <Box>
          <IconButton
            edge="end"
            size="large"
            sx={{ color: "#ffffff" }}
            onClick={handleClick}
          >
            <MenuIcon />
          </IconButton>
          <NavMenu anchorEl={anchorEl} setAnchorEl={setAnchorEl} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
