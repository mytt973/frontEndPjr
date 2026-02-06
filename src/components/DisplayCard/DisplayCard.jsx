import "./DisplayCard.css";
import Card from "../card/Card";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import ModalPublic from "../display/ModalPublic";

export default function DisplayCard({}) {
  const width = window.innerWidth;
  const [array, setArray] = useState([]);
  const [isModal, setIsModal] = useState(false);
  const [mod, setMod] = useState(<>mod</>);
  const path = window.location.pathname;
  console.log(path);

  let struct = [0];

  const changeModal = () => {
    setIsModal(!isModal);
  };
  async function getData() {
    const responce = await axios.get(
      "http://localhost:8082/publication/getAll/0"
    );
    console.log(responce);
    setArray(responce.data);
  }
  if (array == []) getData();

  useEffect(() => {
    // Code à exécuter après le rendu
    getData();
  }, []);
  const op = width - 500 > 0;
  const sw = () => {
    return width > 900 ? "contentStructw Sw3" : "contentStructw Sw2";
  };

  function openModal(i) {
    if (path == "/struct") {
      struct = array[i];
      console.log(array[i]);

      console.log(array);
      changeModal();
      console.log(struct);
      setMod(<ModalPublic data={struct} />);
    }
  }

  console.log(array);
  return (
    <section className={op ? sw() : "contentStruct"}>
      {isModal && (
        <div style={{ position: "absolute" }}>
          <button
            style={styles.close}
            onClick={() => {
              const canvas = document.querySelector("canvas.webgl");
              canvas.setAttribute("class", "webgl none");
              changeModal();
            }}
          >
            Close
          </button>
          {mod}
        </div>
      )}
      {array.map((elem, index) => {
        return (
          <span
            key={index}
            onClick={() => {
              openModal(index);
            }}
          >
            <Card className="HomeCard" title={elem[0]} user={elem[6]} />
          </span>
        );
      })}
    </section>
  );
}

const styles = {
  close: {
    zIndex: 1,
    position: "relative",
    marginLeft: 8,
    color: "white",
    borderRadius: 5,
    top: 28,
    borderWidth: 0,
    backgroundColor: "red",
  },
};
