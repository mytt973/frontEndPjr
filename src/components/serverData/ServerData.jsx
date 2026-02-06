import Btn from "../Btn/Btn";
import "./ServerData.css";
export default function ServerData({ params }) {
  return (
    <section
      className="sd"
      style={
        !params ? { height: 200, width: 700 } : { height: 200, width: params }
      }
    >
      <h3 className="sdText">Notre serveur </h3>
      <p className="sdText">
        Notre server Mc est disponible sur java et bedrock, et dès la versions
        1.21.1 .
      </p>
      <section className="containerSD" style={params && { width: params }}>
        <img
          src="/img/fn.png"
          width={100}
          style={{ alignSelf: "center" }}
          alt="img"
        />
        <span className="sp-btn">
          <Btn
            // className={!params ? "m2" : "mt14"}
            text={"click to copie"}
            color={"#ccc"}
            styles={params ? styles.btn : styles.btnMin}
          />
          <Btn
            text={"IP: Fnmc.xyz:2555"}
            color={"#ccc"}
            styles={params ? styles.btn : styles.btnMin}
          />
        </span>{" "}
        {!params && (
          <table className="table">
            <tr>
              <th>fnmc</th>
            </tr>
            <td>
              <tr>
                <a className="sdA">5/50</a> utilisateurs en cour de lecture
              </tr>
              <tr className="descSD">
                Cette description est incroyable, venez nombreux !
              </tr>
              <tr>
                <a className="sdA" href="youtube.com">
                  Regarder la bande annonce
                </a>
              </tr>
            </td>
          </table>
        )}
      </section>
    </section>
  );
}
const styles = {
  btnMin: {
    borderColor: "#606060",
    borderWidth: 0,
    marginTop: 9,
    height: 40,
    marginBottom: 0,
    borderRadius: 10,
    width: 250,
    backgroundColor: "green",
  },
  btn: {
    borderColor: "#606060",
    borderWidth: 0,
    margin: 4,
    height: 35,
    marginBottom: 0,
    borderRadius: 10,
    width: 150,
    backgroundColor: "green",
  },
};
