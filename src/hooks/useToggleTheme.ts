import { useColorScheme } from "@mui/material/styles";

export const useToggleTheme = () => {
  const { mode, setMode } = useColorScheme();

//   if (!mode) {
//     return 'dark';
//   }

  const toggleMode = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    const themeMode = e.currentTarget.dataset.theme;

    if (themeMode === "light") {
      setMode("dark");
    } else {
      setMode("light");
    }
  };

  return { mode, toggleMode };
};
