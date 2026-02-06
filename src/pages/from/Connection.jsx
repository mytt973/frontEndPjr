import Input from "../../components/Input/Input";
import "./Connection.css";

import { jwtDecode } from "jwt-decode";
import { Link, Route, Router } from "react-router-dom";
import axios from "axios";
export default function Connection(params) {
  async function sub(e) {
    e.preventDefault();
    const data1 = { email: e.target[0].value, password: e.target[1].value };
    //params(data);

    const responce = await axios.post(
      "http://localhost:8082/user/login",

      data1
    );
    console.log(responce);
    if (responce.status == 200) {
      const token = responce.data;
      const decodedToken = jwtDecode(token);
      console.log(decodedToken);
      localStorage.setItem("user", decodedToken.r);
      localStorage.setItem("id", decodedToken.i);
      localStorage.setItem("ha", decodedToken.h);
      localStorage.setItem("ui", decodedToken.userId);
      localStorage.setItem("token", token);
      console.log(data1);

      const responceM = await axios.post("http://localhost:8043/auth/login", {
        name: localStorage.getItem("ui"),
        password: localStorage.getItem("ha"),
        id: localStorage.getItem("id"),
      });
      console.log(responceM);
      localStorage.setItem("tokenMC", responceM.data.jwt);
      localStorage.setItem("const", JSON.stringify(responceM.data.map));

      jwtDecode(responceM.data.jwt);
      // Redirection vers une autre URL
      window.location.href = "/";
    } else {
      console.log("notFoulnd");
    }
  }

  return (
    <center>
      {" "}
      <a className="titleCo titleCon">Connection</a>
      <form className="form" onSubmit={sub}>
        {" "}
        <a style={{ marginRight: 45 }} className="titleCon">
          email:{" "}
        </a>
        <Input params="email" />
        <br /> <a className="titleCon">mot de passe: </a>
        <Input params="mot de passe" />
        <button className="formBtn">Valider</button>
        <Link className="navElem" to={"/inscription"}>
          <a className="titleCon">s'inscrire</a>
        </Link>
      </form>
    </center>
  );
}
