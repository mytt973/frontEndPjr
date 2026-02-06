import { Link } from "react-router-dom";
import "./nav.css";

export default function Nav() {
  const width = window.innerWidth;
  let op = 5;
  if (width - 300 > 0) {
    op = width - 300;
  }
  console.log(op + " " + width);
  const fi = () => {
    const canvas = document.querySelector("canvas.webgl");
    canvas.setAttribute("class", "webgl none");
  };
  const player = localStorage.getItem("ui");

  /**
   *   <header>
        <nav className=" head navbar navbar-expand-lg  " data-bs-theme="dark">
          <div className="container-fluid">
            <a className=" " href="#">
              Navbar
            </a>
            <div className="container-fluid">
              {" "}
              <div className="navbar-nav adapte">
                <a className="nav-link active" href="#">
                  Home
                </a>
                <a className="nav-link" href="#">
                  Features
                </a>{" "}
              </div>
              <div className="navbar-nav">
                <a className="nav-link" href="#">
                  Pricing
                </a>
                <a className="nav-link ">Disabled</a>
              </div>
            </div>
          </div>
        </nav>
   */
  const deco = () => {
    localStorage.removeItem("const");
    localStorage.removeItem("ui");
    localStorage.removeItem("ha");
    localStorage.removeItem("id");
    localStorage.removeItem("user");
    localStorage.removeItem("tokenMC");
    localStorage.removeItem("token");
    window.location.href = "/";
  };
  return (
    <>
      {" "}
      <header className="head">
        {op > 100 ? (
          <img
            className="navTitle"
            src="/img/project_header.png"
            width={150}
            height={80}
          />
        ) : (
          <Link onClick={fi} to={"home"} className="navElemTitle">
            FnMc
          </Link>
        )}
        {/* <a>.</a> */}
        <nav
          className="navDiv"
          style={op < 100 ? { top: -15, marginLeft: op } : { marginLeft: op }}
        >
          <Link onClick={fi} className="navElem" to={"home"}>
            {" "}
            Home
          </Link>
          <Link onClick={fi} className="navElem" to={"struct"}>
            Structure
          </Link>
          <Link /*onClick={fi}*/ className="navElem" to={"tuto"}>
            autre
          </Link>

          {player ? (
            <>
              {" "}
              <Link onClick={fi} className="navElem" to={"myStruct"}>
                {player}
              </Link>
              <button style={styles} onClick={deco}>
                out
              </button>
            </>
          ) : (
            <Link onClick={fi} className="navElem" to={"connection"}>
              Connection
            </Link>
          )}
        </nav>
      </header>
    </>
  );
}
const styles = {
  marginLeft: 20,
  color: "white",
  borderRadius: 5,
  borderWidth: 0,
  backgroundColor: "red",
};
