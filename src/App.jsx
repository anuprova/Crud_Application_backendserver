import { RouterProvider } from "react-router-dom";
import Routing from "./Routes/Routing";
import { CssBaseline, ThemeProvider } from "@mui/material";
import Theme from "./Themes/Theme";
import { Toaster } from "sonner";

function App() {
  return (
    <>
      <ThemeProvider theme={Theme}>
        <CssBaseline />
        <Toaster position="top-right"/>
        <RouterProvider router={Routing} />
      </ThemeProvider>
    </>
  );
}

export default App;
