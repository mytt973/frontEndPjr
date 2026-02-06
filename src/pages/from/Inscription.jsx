import Input from "../../components/Input/Input";
import { Link } from "react-router-dom";
import axios from "axios";
export default function Inscription() {
  const tab = [
    "Prénom",
    "nom",
    "email",
    "mot de passe",
    "retaper le mot de passe",
    "téléphone",
    "uui Minecraft",
    "hash",
    "city",
    "country",
  ];
  async function sub(e) {
    console.log(e.target);
    e.preventDefault();
    const dataS = {
      firstname: e.target[0].value,
      lastname: e.target[1].value,
      email: e.target[2].value,
      password: e.target[3].value,
      num: e.target[5].value,
      ui: e.target[6].value,
      hash: e.target[7].value,
      city: e.target[8].value,
      country: e.target[9].value,
    };

    const data = { name: e.target[6].value, password: e.target[7].value };
    console.log(data);
    console.log(dataS);
    const responce = await api.post("/auth/isLogin", data);
    console.log(responce);
    if (responce.status == 200) {
      console.log(responce.data);
      //axios inscription :8082
      //params(data);
      const responceS = await axios.post(
        "http://localhost:8082/user/create-user",
        dataS
      );
      if (responceS.status == 200) {
        console.log(responceS.data);
        window.location.href = "/connection";

        //axios inscription :8082
        //params(data);
      }
    }
  }
  return (
    <center>
      <a className="titleCo titleCon">Inscription</a>
      <form className="form" onSubmit={sub}>
        {/* <Input params="retaper le mot de passe" />
        <Input params="téléphone" />
        <Input params="uui Minecraft" />
        <Input params="hash" /> */}

        {tab.map((element) => {
          return <Input params={element} />;
        })}

        <button type="submit" className="formBtn">
          Valider
        </button>
        <Link className="navElem" to={"/connection"}>
          <a className="titleCon">se connecter</a>
        </Link>
      </form>
    </center>
  );
}
