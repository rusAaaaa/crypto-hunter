import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CryptoState } from "../CryptoContext";
import axios from "axios";
import { SingleCoin } from "../config/api";
import { Box, LinearProgress, Typography } from "@mui/material";
import CoinInfo from "../components/CoinInfo";
import parse from "html-react-parser";
import { numberWithCommas } from "../components/Banner/Carousel";

export default function CoinPage() {
  const { id } = useParams();
  const [coin, setCoin] = useState();

  const { currency, symbol } = CryptoState();

  const fetchCoin = async () => {
    const { data } = await axios.get(SingleCoin(id));
    setCoin(data);
  };

  useEffect(() => {
    fetchCoin();
  }, []);

  if (!coin) return <LinearProgress style={{ backgroundColor: "#FFD93D" }} />;

  return (
    <Box
      sx={{
        color: "white",
        display: "flex",
        width: "100%",
        padding: "40px 20px",
        justifyContent: "center",
        alignItems: "flex-start",
        flexDirection: { xs: "column", md: "row" },
        gap: 4,
        background: "linear-gradient(135deg, #0A0F1F, #111827)",
        minHeight: "100vh",
      }}
    >
      {/* LEFT SECTION */}
      <Box
        sx={{
          width: { xs: "100%", md: "32%" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 4,
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.03)",
          boxShadow: "0px 0px 25px rgba(0, 255, 157, 0.1)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(0, 255, 157, 0.1)",
        }}
      >
        <img
          src={coin?.image.large}
          alt={coin?.name}
          height="180"
          style={{ marginBottom: 20, filter: "drop-shadow(0px 0px 15px #00ff9d60)" }}
        />

        <Typography
          variant="h3"
          sx={{
            fontWeight: 800,
            marginBottom: 2,
            fontFamily: "Montserrat",
            textShadow: "0 0 15px rgba(0,255,157,0.4)",
          }}
        >
          {coin?.name}
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            width: "100%",
            padding: "15px 5px",
            fontFamily: "Montserrat",
            textAlign: "justify",
            opacity: 0.8,
            lineHeight: 1.5,
          }}
        >
          {coin && parse(coin.description.en.split(". ")[0])}
        </Typography>

        {/* MARKET DATA */}
        <Box
          sx={{
            width: "100%",
            marginTop: 3,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {/* Rank */}
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" sx={{ opacity: 0.8 }}>
              Rank
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              #{coin?.market_cap_rank}
            </Typography>
          </Box>

          {/* CURRENT PRICE */}
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" sx={{ opacity: 0.8 }}>
              Price
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#00FF9D" }}>
              {symbol}
              {numberWithCommas(
                coin?.market_data.current_price[currency.toLowerCase()]
              )}
            </Typography>
          </Box>

          {/* MARKET CAP */}
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" sx={{ opacity: 0.8 }}>
              Market Cap
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {symbol}
              {numberWithCommas(
                coin?.market_data.market_cap[currency.toLowerCase()]
                  .toString()
                  .slice(0, -6)
              )}{" "}
              M
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* RIGHT SECTION */}
      <Box
        sx={{
          width: { xs: "100%", md: "68%" },
          padding: 4,
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.02)",
          border: "1px solid rgba(255, 255, 255, 0.05)",
          boxShadow: "0px 0px 25px rgba(0, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
        }}
      >
        <CoinInfo coin={coin} />
      </Box>
    </Box>
  );
}
