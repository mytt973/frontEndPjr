import Btn from "../Btn/Btn";
import { Link, Router } from "react-router-dom";

export default function NextLF({ init, isLast, loc }) {
  let render = [];
  let here = [false, true, false];

  if (loc == undefined) {
    loc = "/struct";
  }

  if (init <= 1) {
    init = null;
  }
  if (init == null) {
    init = 1;
    here = [true, false, false];
  }

  if (init == 1) {
    render = [1, 2, 3];
  } else {
    render = [init - 1, init, init + 1];
  }

  if (isLast != null && isLast == true) {
    render = [init - 2, init - 1, init];
    here = [false, false, true];
  }

  const routes = Router;
  const links = (url) => {
    routes("");
  };
  return (
    <span style={{ alignItems: "center" }}>
      <Link onClick={loc + "?init=" + render[0]}>
        <Btn styles={styles.btn} text={"<"} />
      </Link>
      <Link onClick={loc + "?init=" + render[0]}>
        <Btn styles={here[0] ? styles.btnH : styles.btn} text={render[0]} />
      </Link>
      <Link onClick={loc + "?init=" + render[1]}>
        <Btn styles={here[1] ? styles.btnH : styles.btn} text={render[1]} />
      </Link>
      <Link onClick={loc + "?init=" + render[2]}>
        <Btn styles={here[2] ? styles.btnH : styles.btn} text={render[2]} />
      </Link>
      {!isLast && (
        <Link onClick={loc + "?init=99&&isLast=true"}>
          <Btn styles={styles.btn} text={"..."} />
        </Link>
      )}
      <Btn styles={styles.btn} text={">"} />
    </span>
  );
}
const styles = {
  btnH: {
    width: 50,
    color: "#222",
    backgroundColor: "#bbb",
    borderColor: "#eee",
    borderWidth: 2,
  },
  btn: { width: 50 },
};
