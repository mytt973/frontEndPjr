import { Link } from "react-router-dom";
import https from "https";
import {
  Card,
  Etape5,
  Btn,
  ServerData,
  DisplayCard,
  Actual,
} from "../components";
import "./Home.css";

export default function Home() {
  const width = window.innerWidth;
  const op = width - 500 > 0;
  //  const [structArray1, setstructArray1] = useState();

  //req();
  const str =
    " Apres avoir récupérer illégalement un block de commande des PNJ on fait apparaitre un witherStorm à 1000 block de nous...";
  return (
    <>
      {" "}
      <img
        src="/img/cloud.png"
        style={{
          position: "absolute",
          width: width - 28,
          height: 540,
          opacity: 0.15,
        }}
      />
      <center>
        <ServerData params={width < 600 ? width - 40 : null} />
      </center>{" "}
      <Etape5 isW={width > 765} />
      {/* <img
        src="/img/enCour.jpg"
        style={{
          position: "absolute",
          width: width - 28,
          height: 1200,
          marginTop: 70,
        }}
      /> */}
      <br />
      <h4 style={{ textAlign: "center", color: "#eee" }}>Récament ajouter</h4>
      <br />
      <Link to={"/struct"}>
        {" "}
        <DisplayCard />
        <Btn text={"voir plus"} />
      </Link>
      <h3
        style={{
          textAlign: "center",
          color: "#eee",
        }}
      >
        Les actualiter de FNMC
      </h3>
      <div className={width > 600 ? "actualRow" : "Acol"}>
        <Actual
          txt={str}
          title={"Le Wither-Storm arrive"}
          source={"Alice Scoop"}
        />
        <Actual
          txt={
            "Non mais regarder moi ce dégradé, ce t-shirt cousure. Steve semble ce préparer pour sont prochain film. Mais avec ce sourir, c sur il va date ce soir."
          }
          imgL={"/img/steveHappy.jpg"}
          title={"Steve ce fait Bg pour le film"}
          source={"BFM-MC"}
        />
      </div>
    </>
  );
}

// txt:
