import { Outlet } from "react-router-dom";
import { Nav, Footer } from "../components";
//import Footer from "../components";
const SiteLyout = () => {
  //totdo et tone

  const canvas = document.querySelector("canvas.webgl");
  canvas.setAttribute("class", "webgl none");
  return (
    <>
      <header>
        <Nav />
        {}
      </header>
      <main className="main">
        <Outlet />
      </main>
      <Footer></Footer>
    </>
  );
};
export default SiteLyout;
