import { Box, Card, createTheme, CssBaseline, Paper, ThemeProvider, Typography } from "@mui/material";
import "./App.css";

function App() {

  const darkTheme = createTheme({
    palette: {
      mode: "dark",
    }
  })

  return (
    <Box
      sx={{
        margin: "1em",
        width: "stretch",
        height: "stretch",
      }}
    >

      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <Card
          elevation={4}
          sx={{
            height: "100%",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <Typography variant="h1">
            Hey
          </Typography>
        </Card>
      </ThemeProvider>
    </Box>
  )
}

export default App
