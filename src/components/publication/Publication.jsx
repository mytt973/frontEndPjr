import Input from "../../components/Input/Input";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { useParams } from "react-router-dom";
export default function Publication() {
  const loc = useLocation();
  const queryParams = new URLSearchParams(loc.search);
  const named = queryParams.get("named");
  const con = JSON.parse(localStorage.getItem("const"));
  const token = localStorage.getItem("token");
  if (named == null) alert("select somme build");

  let id = 0;
  console.log(con);
  if (con != null) {
    con.map((e) => {
      if (e.title == named) id = e.id;
    });
  }
  async function sub(e) {
    e.preventDefault();
    console.log(e.target[0].value);
    const responce = await axios.post(
      "http://localhost:8082/publication/create",

      { named, size: 0, structId: id, description: e.target[1].value },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log(responce);
    if (responce.status == 200) console.log("it okink");
    alert("ton model est bien publier");
    //alert it ok
    location.href = "/";
  }
  return (
    <center>
      <a className="titleCo titleCon">Publication de {named}</a>
      <form className="form" onSubmit={sub}>
        <Input params={"titre"} />
        <textarea rows="8" cols="30" placeholder="description">
          {" "}
        </textarea>
        <button type="submit" className="formBtn">
          Valider
        </button>
        <Link className="navElem" to={"/MyStruct"}>
          <span className="titleCon">retour</span>
        </Link>
      </form>
    </center>
  );
}
