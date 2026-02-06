export default function Camera({ camera, scene, render }) {
  const mov = (e) => {
    console.log(e.target.id);

    switch (e.target.id) {
      case "Rz":
        camera.rotateZ(-0.2);
        break;
      case "Ry":
        camera.rotateY(-0.2);
        break;
      case "Rx":
        camera.rotateX(-0.4);
        break;
      case "rz":
        camera.rotateZ(0.2);
        break;
      case "ry":
        camera.rotateY(0.2);
        break;
      case "rx":
        camera.rotateX(0.4);
        break;
      case "lf":
        camera.translateX(1);
        break;
      case "rg":
        camera.translateX(-1);
        break;
      case "Up":
        camera.translateY(1);
        break;
      case "dw":
        camera.translateY(-1);
        break;
      case "bc":
        camera.translateZ(1);
        break;
      case "fr":
        camera.translateZ(-1);
        break;
      default:
        break;
    }

    render.render(scene, camera);
  };

  return (
    <div>
      <span className="camComtaineur">
        <button id="fr" className="cameraMid" onClick={mov}>
          &#8593;
        </button>
        <br />
        <button id="rg" onClick={mov}>
          &#8592;
        </button>{" "}
        <button id="lf" onClick={mov}>
          &#8594;
        </button>
        <br />
        <button id="bc" className="cameraMid" onClick={mov}>
          &#8595;
        </button>
        <br />
        <button id="Up" onClick={mov}>
          Up
        </button>
        <button id="dw" onClick={mov}>
          douwn
        </button>
        <a>{camera.position.y}</a>
      </span>
      <br />
      <br />
      <button id="Rx" onClick={mov}>
        rotationx
      </button>
      <button id="Ry" onClick={mov}>
        rotationy
      </button>
      <button id="Rz" onClick={mov}>
        rotationz
      </button>
      <br />
      <button id="rx" onClick={mov}>
        rotation-x
      </button>
      <button id="ry" onClick={mov}>
        rotation-y
      </button>
      <button id="rz" onClick={mov}>
        rotation-z
      </button>
    </div>
  );
}
