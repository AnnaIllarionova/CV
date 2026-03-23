import { IconButton } from "@mui/material";
import { useToggleTheme } from "../hooks/useToggleTheme";
import { DarkModeOutlined, LightModeOutlined } from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";

export const ThemeSwitcher = () => {
  const { mode, toggleMode } = useToggleTheme();
  const theme = useTheme();

  return mode === "dark" ? (
    <IconButton
      data-theme="dark"
      size="large"
      sx={{ color: theme.palette.primary.main }}
      onClick={(e)=> toggleMode(e)}
    >
      <DarkModeOutlined />
    </IconButton>
  ) : (
    <IconButton
      data-theme="light"
      size="large"
      sx={{ color: theme.palette.primary.main }}
      onClick={toggleMode}
    >
      <LightModeOutlined />
    </IconButton>
  );
};
