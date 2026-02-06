import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/Addons.js";
import { OBJExporter } from "three/examples/jsm/exporters/OBJExporter.js";
import Camera from "../three2/Camera";
import * as ad from "../three2/Manage";
import { useEffect, useState } from "react";

// #spring.data.mongodb.uri=mongodb+srv://serveurUE:eJ35rNabe6uJUjC@cluster1.ccsiz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1
// #spring.data.mongodb.database=fnmc
// import {
//   chaine,
//   escalier,
//   lantern,
//   setMaterial,
//   torch,
//   trappdor,
// } from "../three2/objectThree";

//chain, lenterne torche
function Modal({ dataStruct, isPrivate }) {
  const tabScenne = [new THREE.Group()];
  let scenne = new THREE.Scene();
  const [isCheck, setIsCheck] = useState(true);
  function getScenne() {
    scenne.clear();
    scenne.add(tabScenne[sceneSelect]);
    return scenne;
  }
  function SwitchC() {
    setIsCheck(!isCheck);
  }

  //const [isReset, setIsReset] = useState(true);
  //  let fakeScenne = new THREE.Scene();
  // const widthCreen = window.innerWidth;
  const exporter = new GLTFExporter();
  const exporter2 = new OBJExporter();

  const size = {
    with: 600,
    height: 450,
  };
  let sceneSelect = 0;
  let named = "MyDefault";
  //crate scene + render+ camera
  //const scene =

  //  tabScenne.push(scene);

  //  scene.clear();
  const setSceneSelect = (i) => {
    sceneSelect = i;
  };
  const camera = new THREE.PerspectiveCamera(75, size.with / size.height);
  camera.position.z = 5.5;
  camera.position.x = 2.5;
  camera.position.y = 1.5;
  // camera.rotateY(Math.PI * -0.5);
  //scene.add(camera);
  const canvas = document.querySelector("canvas.webgl");
  if (isPrivate) canvas.setAttribute("class", "webgl tone");
  else canvas.setAttribute("class", "webgl one");

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
  });
  renderer.setSize(size.with, size.height);

  //requette axios

  //recup data

  //Lunche to start
  useEffect(() => {}, [dataStruct]);

  const ontest = (e) => {
    console.log(dataStruct);

    if (dataStruct != undefined) {
      const adR = ad.default(
        dataStruct.compData,
        dataStruct.dtxt,
        dataStruct.blst,
        dataStruct.compTxt,
      );
      //setTabScenne([new THREE.Scene()]);
      // tabScenne.map((e) => {
      //   tabScenne.pop();
      // });
      // tabScenne.push(new THREE.Scene());

      //else setIsReset(true);
      //todo be array in tabbscenne+ btn clean scenne
      named = dataStruct.named;
      sceneSelect = 1;

      adR.map((e) => {
        tabScenne.push(e);
      });
      renderer.render(tabScenne[sceneSelect], camera);
      //   setNamed(dataStruct[0].named);
    }
  };
  //ontest(false);
  //parce
  const download = async (para, int) => {
    const text = para;
    const name = named + (int == 1 ? "" : int) + ".gltf";
    const type = "text/plain";
    const str = "a" + int;
    const a = document.getElementById(str);
    var file = new Blob([text], { type: type });
    if (a != null) a.href = URL.createObjectURL(file);
    a.download = name;
    a.setAttribute("class", "oki");
    console.log(a);
  };

  const play = async () => {
    renderer.render(getScenne(), camera);
    tabScenne.forEach((sc, i) => {
      exporter.parse(
        sc,
        function (gltf) {
          download(JSON.stringify(gltf), i);
        },
        function (error) {
          console.log("An error happened", error);
        },
      );
    });
  };

  console.log(tabScenne);

  function animate() {
    requestAnimationFrame(animate);
    renderer.render(getScenne(), camera);
  }

  //if (dataStruct.named != "exemple01")
  function check() {
    if (dataStruct != undefined) {
      const xTexture = ad.preLoader(dataStruct.dtxt);
      const g = new THREE.Group();
      //  const g = [];
      const geo = new THREE.BoxGeometry(1, 1, 1);
      for (let init = 0; init < xTexture.length; init++) {
        let element = xTexture[init];
        if (element[1] != null) element = element[0];
        const mesh = new THREE.Mesh(geo, element);
        mesh.translateX(init);
        g.add(mesh);
        //tabScenne.push(mesh);
      }
      tabScenne[0] = g;

      console.log(dataStruct.dtxt);
    }
  }
  ontest();
  animate();
  check();
  const geometry = new THREE.BoxGeometry();
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
  const mesh = new THREE.Mesh(geometry, material);
  tabScenne.push(mesh);

  return (
    <>
      <div key="aride" style={{ position: "absolute", top: 225, left: "30%" }}>
        {" "}
        {tabScenne.map((elem, i) => {
          const str = "a" + i;
          if (i == 0 && isCheck) return <></>;
          return (
            <span key={"aride2" + i}>
              {" "}
              <br />
              <button
                onClick={(e) => {
                  e.preventDefault();
                  //tabScenne[sceneSelect].clear();
                  setSceneSelect(i);
                }}
              >
                scenne: {i}
              </button>
              <a href="" id={str}>
                download
              </a>
            </span>
          );
        })}
        <br />{" "}
        <button className="oki" onClick={play}>
          Valider
        </button>
        <button onClick={SwitchC}>check !</button>
        <Camera camera={camera} scene={getScenne()} render={renderer} />
      </div>

      {/* <input onMouseLeave={}></input> */}
    </>
  );
}
export default Modal;
// const mesh1 = new THREE.Mesh(
//   new THREE.BoxGeometry(100, 1, 100),
//   new THREE.MeshBasicMaterial({
//     map: new THREE.TextureLoader().load("/block/top/warped_nylium_top.png"),
//   })
// );

//mesh1.translateY(-1);
// scene.add(mesh1);

function lanterneT(obj) {
  const groupe = new THREE.Group();
  const geo = new THREE.BoxGeometry(1, 1, 1);

  const mat = new THREE.MeshBasicMaterial({
    map: new THREE.TextureLoader().load("/block/diamond_ore.png"),
  });

  const meshTest = new THREE.Mesh(geo, mat);
  meshTest.position.set(-1, 0, 0);

  groupe.add(meshTest);

  return groupe;
}

// function testLimite(nb) {
//   let inform = 0;
//   let ini = 0;
//   const geo = new THREE.BoxGeometry(1, 1, 1);
//   const mat = new THREE.MeshBasicMaterial({
//     map: new THREE.TextureLoader().load("/block/diamond_ore.png"),
//   });

//   for (let i = 0; i <= nb; i++) {
//     for (let index = 0; index <= nb; index++) {
//       const meshTest = new THREE.Mesh(geo, mat);
//       //escalier();

//       meshTest.position.set(i, i, index);
//       meshTest.rotateY(Math.PI);
//       scene.add(meshTest);
//       //fakeScenne.add(meshTest);
//       if (inform == 5000) {
//         //tabScenne.push(fakeScenne);
//         //fakeScenne = new THREE.Scene();
//         inform = 0;
//       }
//       inform++;
//       ini++;
//     }
//   }
//   //tabScenne.push(fakeScenne);
//   console.log(ini);
// }
// function testObj() {
//   console.log("on test");
//   const geo = new THREE.BoxGeometry(1, 1, 1);
//   const mat = new THREE.MeshBasicMaterial({
//     map: new THREE.TextureLoader().load("/block/diamond_ore.png"),
//   });

//   const meshTest = new THREE.Mesh(geo, mat);
//   meshTest.position.set(1, 1, 1);
//   scene.add(meshTest);
//   //setMaterial(mat);
//   let esc = escalier("1");
//   esc.position.set(1, 1, 2);
//   scene.add(esc);

//   let esc2 = escalier("52");
//   esc2.position.set(1, 1, 0);
//   scene.add(esc2);
//   let esc3 = escalier("4");
//   esc3.position.set(2, 1, 1);
//   scene.add(esc3);
//   let esc4 = escalier("3");
//   esc4.position.set(0, 1, 1);
//   scene.add(esc4);

//   let esc6 = escalier("32");
//   esc6.position.set(0, 1, 2);
//   scene.add(esc6);
//   //let trp1 = trappdor("5");
//   //trp1.position.set(1, 2, 1);
//   //  scene.add(trp1);
// }

//lanterneT(); //   const chain = chaine();
//   chain.position.set(1, 0, 0);
//   const chain2 = chaine(true);
//   chain2.position.set(2, 0, 0);
//   scene.add(chain2);
//   scene.add(chain);

//   const matos2 = new THREE.MeshBasicMaterial({
//     map: new THREE.TextureLoader().load("/block/soul_lantern.png"),
//   });
//   setMaterial(matos2);
//   const l1 = lantern(true);
//   l1.position.set(1, 1, 1);
//   scene.add(l1);
// }

// function toto(params) {
//   const mat = new THREE.MeshBasicMaterial({
//     map: new THREE.TextureLoader().load("/block/torch.png"),
//   });
//   setMaterial(mat);
//   let esc5 = torch("2");
//   esc5.position.set(1, 0, 0);
//   scene.add(esc5);
//   torch();

//   let esc4 = torch();
//   esc4.position.set(0, 1, 0);
//   scene.add(esc4);

//   const geo = new THREE.BoxGeometry(1, 1, 1);
//   const mat4 = new THREE.MeshBasicMaterial({
//     map: new THREE.TextureLoader().load("/block/diamond_ore.png"),
//   });

//   const meshTest = new THREE.Mesh(geo, mat4);
//   meshTest.position.set(0, 0, 0);
//   scene.add(meshTest);
// }
//testObj();
// lanterneT();
// toto();
//testLimite(1);
