import { Link } from "react-router-dom";
import "./Actual.css";
export default function Actual({ title, txt, source, imgL }) {
  return (
    <>
      <section className="sec" style={{ width: 255 }}>
        {" "}
        <p style={{ top: -20 }} className="Atitle">
          {title}
        </p>
        <img src={imgL ? imgL : "/img/wither.jpg"} style={{ width: 255 }}></img>
        <p className="Ap" style={{ width: 250 }}>
          {txt}
        </p>
        <strong className="Aa">cource : {source} </strong>
      </section>
    </>
  );
}
