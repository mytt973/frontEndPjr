import ModalPrivate from "../components/display/ModalPrivate";
import axios from "axios";
import { useState } from "react";
export default function MyStruct() {
  const canvas = document.querySelector("canvas.webgl");
  canvas.setAttribute("class", "webgl none");
  const [listPrivate, setListPrivate] = useState(
    JSON.parse(localStorage.getItem("const"))
  );
  async function sub(e) {
    e.preventDefault();
    const responceM = await axios.get("http://localhost:8043/auth/test");

    console.log(responceM.data);
  }

  async function refresh(e) {
    e.preventDefault();
    console.log("click refresh");
    const token = localStorage.getItem("tokenMC");
    console.log(token);

    const responceM = await axios.get("http://localhost:8043/siteUser/myStr", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (responceM.status == 200) {
      localStorage.setItem("const", JSON.stringify(responceM.data));
      setListPrivate(responceM.data);
      console.log("reformat success");
    }
  }
  return (
    <>
      <ModalPrivate constu={listPrivate} ui={localStorage.getItem("ui")} />
      <span>
        <button onClick={refresh}>refresh</button>
        {/* <button onClick={sub}>refresh2</button> */}
      </span>
    </>
  );
}
