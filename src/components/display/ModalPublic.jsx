import { useState } from "react";
import Modal from "../../threeJS/mod/Modal";
import axios from "axios";
export default function ModalPublic({ data }) {
  const [res, setRes] = useState(null);
  const wi = window.innerWidth - 55;
  console.log(data);
  const id = data[1];

  async function requetes() {
    try {
      const reponce = await axios.get("http://localhost:8043/auth/get0/" + id);

      if (reponce.status == 200) {
        console.log(reponce.data);
        if (res == null) setRes(reponce.data);
        return reponce.data;
      }
    } catch (error) {
      console.log("erreur" + error);
      //  alert("email or password not found ")
    }
  }
  requetes();

  return (
    <section
      style={{ width: wi, height: 510, paddingTop: 25 }}
      className="publicSection"
    >
      <br />
      <table>
        <tbody>
          {data.map((el, index) => {
            return (
              <tr key={index}>
                <td>{el}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Modal named={"selected"} isPrivate={false} dataStruct={res} />
    </section>
  );
}
///private ==laft/right
