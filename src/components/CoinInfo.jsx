import { Box, CircularProgress } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { HistoricalChart } from "../config/api";
import { CryptoState } from "../CryptoContext";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { chartDays } from "../config/data";
import SelectButton from "./SelectButton";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const useStyles = makeStyles({
  chartWrapper: {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    borderRadius: 20,
    border: "1px solid rgba(0,255,255,0.08)",
    backdropFilter: "blur(12px)",
    padding: 30,
    boxShadow: "0 0 25px rgba(0,255,157,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  buttons: {
    marginTop: 25,
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
  },
});

export default function CoinInfo() {
  const classes = useStyles();

  const [historicalData, setHistoricalData] = useState();
  const [days, setDays] = useState(1);
  const { currency } = CryptoState();
  const { id } = useParams();

  const fetchHistoricData = async () => {
    const { data } = await axios.get(HistoricalChart(id, days, currency));
    setHistoricalData(data.prices);
  };

  useEffect(() => {
    fetchHistoricData();
  }, [currency, days, id]);

  if (!historicalData)
    return <CircularProgress style={{ color: "#00FF9D" }} size={200} thickness={1} />;

  return (
    <Box className={classes.chartWrapper}>
      <Line
        data={{
          labels: historicalData.map((coin) => {
            const date = new Date(coin[0]);
            const time =
              date.getHours() > 12
                ? `${date.getHours() - 12}:${date.getMinutes()} PM`
                : `${date.getHours()}:${date.getMinutes()} AM`;
            return days === 1 ? time : date.toLocaleDateString();
          }),
          datasets: [
            {
              data: historicalData.map((coin) => coin[1]),
              label: `Price (last ${days} days) in ${currency}`,
              borderColor: "#00FF9D",
              borderWidth: 2,
            },
          ],
        }}
        options={{
          elements: {
            point: {
              radius: 1,
            },
          },
        }}
      />

      {/* BUTTONS */}
      <div className={classes.buttons}>
        {chartDays.map((day) => (
          <SelectButton
            key={day.value}
            onClick={() => setDays(day.value)}
            selected={day.value === days}
          >
            {day.label}
          </SelectButton>
        ))}
      </div>
    </Box>
  );
}
