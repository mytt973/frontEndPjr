import { useState } from "react";
import ElemBlock from "../components/ElemBlocks/ElemBlock";
import Modal from "../threeJS/mod/Modal";
import exemple from "../in/json/peck.json";
export default function AllBlocks() {
  const [mod, setMod] = useState("");
  let exemple1 = exemple[0];
  exemple1.dtxt = [mod.toLowerCase()];
  exemple1.named = mod.toLowerCase();
  return (
    <div>
      <p>Element block {mod}</p>

      {"" == mod ? (
        <ElemBlock setElem={setMod} />
      ) : (
        <div style={mod == "" ? { display: "none" } : { display: "flex" }}>
          <Modal dataStruct={exemple1} />{" "}
          <button
            onClick={() => {
              setMod("");
              const canvas = document.querySelector("canvas.webgl");
              canvas.setAttribute("class", "webgl none");
            }}
          >
            retour
          </button>
        </div>
      )}
    </div>
  );
}
//https://fr-minecraft.net/3-differents-blocs-jeu.php
