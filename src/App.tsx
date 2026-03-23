import { Box } from "@mui/material";
import "./App.css";
import { Header } from "./components/header";
import { Intro } from "./components/intro";
import { useTheme } from "@mui/material/styles";
import { Skills } from "./components/skills";
function App() {
  const theme = useTheme()
  return (
    <Box sx={{ flexGrow: 1, backgroundColor: theme.palette.background.default  }}>
      <Header />
      <Intro />
      <Skills />
    </Box>
  );
}

export default App;
