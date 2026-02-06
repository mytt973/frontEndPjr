import { useState } from "react";
import Modal from "../../threeJS/mod/Modal";
import "./Private.css";
import Btn from "../Btn/Btn";
import axios from "axios";
import { Link } from "react-router-dom";
export default function ModalPrivate({ ui, constu }) {
  const [toggle, setToggle] = useState();
  // setToggle(constu);
  const [selected, setSelect] = useState(0);
  const [modal, SetModal] = useState(-1);
  const token = localStorage.getItem("tokenMC");

  console.log(toggle);

  console.log(constu);
  //console.log(constu[0].id);

  function modalReName() {
    return (
      <>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            console.log(e.target[0].value);
            console.log(constu[modal].title);
            let str = "";
            str = e.target[0].value;
            // str.replace("p", "..");
            reName(str);
          }}
        >
          <input placeholder="named"></input>
          {/* regex */}
          <button className="valide">Validé</button>
        </form>
      </>
    );
  }

  function openMod(index) {
    if (modal == -1) {
      SetModal(index);
    } else {
      SetModal(-1);
    }
  }
  async function reName(text) {
    const nom = constu[modal].title;
    const named = text;
    const id = modal;
    const reponce = await axios.post(
      "http://localhost:8043/siteUser/reName/" + nom,
      {
        named,
        id,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (reponce.status == 200) {
      alert("rename success");
      SetModal(-1);
      //  history.go(0);
    }
  }

  async function reDelete(e, index) {
    console.log("delete click " + e);
    const confirmation = confirm(
      "Es-tu sûr de vouloir supprimer cet élément ?"
    );
    if (confirmation) {
      const reponce = await axios.delete(
        "http://localhost:8043/siteUser/delete/" + e + "/" + index,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (reponce.status == 200) {
        alert("Élément supprimé !");
      }
      console.log("error");
    } else alert("Suppression annulée.");
  }

  const onConnection = async (target) => {
    console.log("tu t connectte2r" + target);
    // let sid = "noOne";
    // constu.forEach((e) => {
    //   if (e.title == target) {
    //     sid = e.id;
    //   }
    // });
    try {
      //  "http://localhost:8043/siteUser/getMyStructByName/" + target,

      const reponce = await axios.get(
        "http://localhost:8043/auth/get3/" + target,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (reponce.status == 200) {
        console.log(reponce.data);
        // if (reponce.data == "not found user/struct") return;
        setToggle(reponce.data);
        return reponce.data;
      }
    } catch (error) {
      console.log("erreur" + error);
      //  alert("email or password not found ")
    }
  };

  return (
    <section>
      <div className="scroll-container">
        {constu.map((info, index) => {
          const str =
            // "https://minecraft-api.com/api/achivements/firework_rocket/player.." +
            ui + "/" + info.title;
          return (
            <>
              <div
                key={"fe" + info.title}
                onClick={(event) => {
                  setSelect(index - 1);
                  onConnection(info.title);
                }}
                style={{ width: 300, height: 75 }}
                className={
                  selected == index - 1 ? "scroll-item itemOn" : "scroll-item "
                }
                src={str}
              >
                {str}
              </div>{" "}
              {/* <img
                alt={str}
              
              /> */}
              <div className="btn-modif">
                {" "}
                <button
                  // onClick={(e) => {
                  //   reName(info.title, index);
                  // }}
                  onClick={() => {
                    openMod(index);
                  }}
                  className="rename"
                >
                  rename
                </button>
                <button
                  onClick={(e) => {
                    reDelete(info.title, index);
                  }}
                  className="del"
                >
                  delete
                </button>{" "}
                {modal == index && modalReName()}
              </div>
              <br />
            </>
          );
        })}
      </div>
      <Link
        onClick={() => {
          const canvas = document.querySelector("canvas.webgl");
          canvas.setAttribute("class", "webgl none");
        }}
        to={"/pub?named=" + toggle?.named}
      >
        <Btn text={"Suivant"} />
      </Link>
      <Modal named={selected} isPrivate={true} dataStruct={toggle} />
    </section>
  );
}

// if (isPrivate) {
// } else {
//   reponce = await axios.default.get(
//     "http://localhost:8043/auth/get/" + struct, //id String
//     { headers: { Authorization: token } }
//   );
// }
