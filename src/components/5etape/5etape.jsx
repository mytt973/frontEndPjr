import "./5etape.css";
import Btn from "../Btn/Btn";
export default function etape5({ isW }) {
  return (
    <section className="contents">
      <img src="/img/tour.jpg" width={150} />

      <span className="content">
        {" "}
        <a style={{ marginLeft: 5, fontSize: 25 }}>En 5 étapes</a>
        <p style={{ marginLeft: 5, fontSize: 10 }}>
          il n'à jamais été aussi facile et simple de Récupérer un build
        </p>
        <ol>
          <li>Rejoint le server</li>
          <li>Construit</li>
          <li>Enregistre</li>
          <li>Connecte-toi</li>
          <li>Publie ta création</li>
        </ol>{" "}
        <Btn
          className="partie"
          styles={{ left: 20, borderRadius: 5 }}
          text={"Let's go"}
        />
      </span>
      {isW && <img src="/img/bridge.jpg" className="imgCard5" height={293} />}
    </section>
  );
}
