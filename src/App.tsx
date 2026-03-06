import { Box } from "@mui/material";
import "./App.css";
import { Header } from "./components/header";
import { Intro } from "./components/intro";

function App() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Header />
      <Intro />
    </Box>
  );
}

export default App;
