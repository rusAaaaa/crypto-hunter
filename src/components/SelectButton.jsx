import { makeStyles } from "@mui/styles";

const useStyles = makeStyles({
  selectbutton: {
    border: "1px solid rgba(0,255,157,0.6)",
    borderRadius: 10,
    padding: "10px 22px",
    fontFamily: "Montserrat",
    cursor: "pointer",
    backgroundColor: (props) => (props.selected ? "rgba(0,255,157,0.15)" : "rgba(255,255,255,0.05)"),
    color: (props) => (props.selected ? "#00FF9D" : "#c9ffd9"),
    backdropFilter: "blur(12px)",
    boxShadow: (props) =>
      props.selected
        ? "0 0 15px rgba(0,255,157,0.6)"
        : "0 0 8px rgba(0,255,157,0.15)",
    transition: "0.3s",
    width: "22%",
    margin: 6,

    "&:hover": {
      backgroundColor: "rgba(0,255,157,0.2)",
      color: "#00FF9D",
      boxShadow: "0 0 20px rgba(0,255,157,0.5)",
    },
  },
});

export default function SelectButton({ children, selected, onClick }) {
  const classes = useStyles({ selected });

  return (
    <span onClick={onClick} className={classes.selectbutton}>
      {children}
    </span>
  );
}
