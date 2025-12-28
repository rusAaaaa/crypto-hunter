import { AppBar, Container, MenuItem, Select, ThemeProvider, Toolbar, Typography, createTheme, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { CryptoState } from "../CryptoContext";

export default function Header() {
  const navigate = useNavigate();
  const { currency, setCurrency } = CryptoState();

  const darkTheme = createTheme({
    palette: {
      mode: "dark",
      primary: {
        main: "#0affc4", // неоновый акцент
      },
      background: {
        default: "#0d0d0f",
        paper: "rgba(255,255,255,0.04)",
      },
    },
    typography: {
      fontFamily: "Montserrat, sans-serif",
      fontWeightBold: 700,
    },
  });

  return (
    <ThemeProvider theme={darkTheme}>
      <AppBar
        position="static"
        color="transparent"
        sx={{
          backdropFilter: "blur(16px)",
          background: "rgba(0,0,0,0.35)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          paddingY: 1.5,
        }}
      >
        <Container>
          <Toolbar sx={{ display: "flex", alignItems: "center" }}>

            {/* ЛОГО */}
            <Typography
              onClick={() => navigate("/")}
              sx={{
                flex: 1,
                cursor: "pointer",
                fontSize: "24px",
                fontWeight: 700,
                color: "#00ffc6",
                letterSpacing: "1px",
                transition: "0.3s",
                textShadow: "0 0 8px rgba(0,255,200,0.4)",
                "&:hover": {
                  color: "#4dffe3",
                  textShadow: "0 0 15px rgba(0,255,200,0.8)",
                },
              }}
            >
              CRYPTO MARKET
            </Typography>

            {/* ВАЛЮТА */}
            <Box>
              <Select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                variant="outlined"
                sx={{
                  width: 120,
                  height: 42,
                  borderRadius: "10px",
                  color: "#fff",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  fontWeight: 600,
                  transition: "0.3s",
                  "&:hover": {
                    background: "rgba(255,255,255,0.12)",
                  },
                  "& .MuiSvgIcon-root": {
                    color: "#00ffe0",
                  },
                }}
              >
                <MenuItem value="USD">USD</MenuItem>
                <MenuItem value="UAH">UAH</MenuItem>
                <MenuItem value="EUR">EUR</MenuItem>
              </Select>
            </Box>

          </Toolbar>
        </Container>
      </AppBar>
    </ThemeProvider>
  );
}
