import "./Btn.css";
export default function Btn({
  text,
  styles,
  className = "btsm",
  color,
  funct,
}) {
  const width = window.innerWidth;
  const fun = () => {
    console.log("is clicker");
  };
  return (
    <span>
      <button
        onClick={fun}
        className={className}
        style={
          styles
            ? styles
            : {
                borderColor: color ? color : "#6CC349",
                marginBottom: 15,
                borderRadius: 15,
                marginLeft: width / 2 - 160,
              }
        }
      >
        {text}
      </button>
    </span>
  );
}
