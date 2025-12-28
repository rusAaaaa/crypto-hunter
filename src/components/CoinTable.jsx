import axios from "axios";
import { useEffect, useState } from "react";
import { CoinList } from "../config/api";
import { CryptoState } from "../CryptoContext";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import {
  Box,
  Container,
  LinearProgress,
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { numberWithCommas } from "./Banner/Carousel";

export default function CoinTable() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1)
  const navigate = useNavigate();
  const { currency, symbol } = CryptoState();

  const fetchCoins = async () => {
    setLoading(true);
    const { data } = await axios.get(CoinList(currency));
    setCoins(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCoins();
  }, [currency]);

  const darkTheme = createTheme({
    palette: {
      mode: "dark",
      background: {
        default: "#0e1117",
      },
      primary: {
        main: "#fff",
      },
    },
    typography: {
      fontFamily: "Montserrat, sans-serif",
    },
  });

  const handleSearch = () => {
    return coins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(search.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(search.toLowerCase())
    );
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <Container style={{ textAlign: "center", marginTop: 30 }}>
        <Typography variant="h4" style={{ margin: 18, fontWeight: 600 }}>
          Cryptocurrency Prices Today
        </Typography>

        <TextField
          label="Search a Cryptocurrency..."
          variant="outlined"
          style={{ marginBottom: 25, width: "100%" }}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TableContainer
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {loading ? (
            <LinearProgress style={{ backgroundColor: "#EEBC1D" }} />
          ) : (
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    background: "rgba(255,255,255,0.08)",
                    borderBottom: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  {["Coin", "Price", "24h Change", "Market Cap"].map((head) => (
                    <TableCell
                      key={head}
                      align={head === "Coin" ? "left" : "right"}
                      sx={{
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: 16,
                        padding: 2,
                      }}
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {handleSearch()
                .slice((page - 1) * 10, (page - 1) * 10 + 10)
                .map((row) => {
                  const profit = row.price_change_percentage_24h > 0;

                  return (
                    <TableRow
                      key={row.id}
                      onClick={() => navigate(`/coins/${row.id}`)}
                      sx={{
                        transition: "0.25s",
                        cursor: "pointer",
                        "&:hover": {
                          backgroundColor: "rgba(255,255,255,0.08)",
                          transform: "scale(1.01)",
                        },
                      }}
                    >
                      <TableCell
                        component="th"
                        scope="row"
                        sx={{
                          display: "flex",
                          gap: 2,
                          alignItems: "center",
                          padding: "18px 10px",
                        }}
                      >
                        <img
                          src={row.image}
                          alt={row.name}
                          height="45"
                          style={{ marginRight: 10 }}
                        />

                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <Typography
                            sx={{ textTransform: "uppercase", fontWeight: 700 }}
                          >
                            {row.symbol}
                          </Typography>

                          <Typography sx={{ color: "gray", fontSize: 14 }}>
                            {row.name}
                          </Typography>
                        </Box>
                      </TableCell>

                      <TableCell align="right" sx={{ fontSize: 15 }}>
                        {symbol} {numberWithCommas(row.current_price.toFixed(2))}
                      </TableCell>

                      <TableCell
                        align="right"
                        sx={{
                          fontSize: 15,
                          fontWeight: 600,
                          transition: "0.3s",
                          color: profit ? "rgb(14, 203, 129)" : "red",
                        }}
                      >
                        {profit ? "+" : ""}
                        {row.price_change_percentage_24h.toFixed(2)}%
                      </TableCell>

                      <TableCell align="right" sx={{ fontSize: 15 }}>
                        {symbol} {numberWithCommas((row.market_cap / 1e9).toFixed(2))}B
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </TableContainer>
        <Pagination 
        sx={{
          padding: 5,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          "& .MuiPaginationItem-root" : {
            color: "gold",
          },
        }}
        count={Math.ceil(handleSearch()?.length / 10).toFixed(0)}
        onChange={(_, value) => setPage(value).window.scroll(0, 450)}
        />
      </Container>
    </ThemeProvider>
  );
}
