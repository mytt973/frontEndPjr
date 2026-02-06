import * as THREE from "three";
import { isPlante, isGrandPlant } from "./VerifType.js";
const mat1 = new THREE.MeshBasicMaterial({
  map: new THREE.TextureLoader().load("/block/oak_planks.png"),
});
const mat2 = new THREE.MeshBasicMaterial({
  map: new THREE.TextureLoader().load("/block/redstone_block.png"),
});
// const mat3 = new THREE.MeshPhysicalMaterial({
//   map: new THREE.TextureLoader().load("/block/acacia_trapdoor.png"),
//   transparent: true,
//   opacity: 1, // l'opacité globale
//   alphaTest: 0, // ignore les pixels trop transparents
//   transmission: 1, // effet de verre
//   roughness: 0.1,
//   metalness: 0.0,
//   clearcoat: 1.0,
//   side: THREE.DoubleSide, // pour voir les deux faces
// });

let ma = mat2;
let isDoorUp = false;
let isPlanteUp = 0;
export function setMaterial(material) {
  ma = material;
}

export function escalier(data) {
  if (data == null) {
    data = "0";
  }
  let bo = true;
  let meshRes = new THREE.Group();
  const n = data[0] == "5" ? 1 : 0;
  //meshRes.rotateY(Math.PI * 1);
  //  data.slice(0); //supprime le 1er //juste pour le half
  //flip
  // console.log(data);
  if (data.length - n == 1) {
    //crée un escalier normal
    const geo1 = new THREE.BoxGeometry(0.33, 1, 1);
    const geo2 = new THREE.BoxGeometry(0.33, 0.66, 1);
    const geo3 = new THREE.BoxGeometry(0.35, 0.33, 1);
    const mesh1 = new THREE.Mesh(geo1, ma);
    const mesh2 = new THREE.Mesh(geo2, ma);
    const mesh3 = new THREE.Mesh(geo3, ma);
    mesh1.position.set(-0.33, 0, 0);
    mesh2.position.set(0, -0.165, 0);
    mesh3.position.set(0.33, -0.33, 0);
    meshRes.add(mesh1);
    meshRes.add(mesh2);
    meshRes.add(mesh3);
  } else {
    meshRes = modifByData(data, n + 1);
    if (n) {
      meshRes.rotateX(Math.PI);
      meshRes.rotateY(Math.PI * -0.5);

      if (data[n] == 3 || data[n] == 1) {
        meshRes.rotateY(Math.PI);
      }

      bo = false;
    }
  }

  switch (
    data[n] //regarde le deriner pour le sens de l escalier
  ) {
    case "1":
      meshRes.rotateY(Math.PI * -0.5);
      break;
    case "2":
      meshRes.rotateY(Math.PI * 0.5);
      break;
    case "3":
      meshRes.rotateY(Math.PI * 1);
      break;
    case "4":
      meshRes.rotateY(0);
      break;
    default:
      console.log("default data staire" + data[n]);
      break;
  }
  if (n && bo) {
    meshRes.rotateX(Math.PI * 1);
  }
  return meshRes;
}

//
function modifByData(data, res) {
  const groupeRes = new THREE.Group(); //une dalle + kr mini +(une petite barre)
  const geo1 = new THREE.BoxGeometry(1, 0.33, 1);
  const geo2 = new THREE.BoxGeometry(0.68, 0.33, 0.68);
  const geo3 = new THREE.BoxGeometry(0.33, 0.33, 0.33);
  const mesh1 = new THREE.Mesh(geo1, ma);
  let mesh2 = new THREE.Mesh(geo2, ma);
  let mesh3 = new THREE.Mesh(geo3, ma);

  mesh1.position.set(0, -0.33, 0);
  groupeRes.add(mesh1);
  //groupeRes.add(mesh3);

  //console.log(data[res] + "types spécial");
  // if (res == 2) {
  //       mesh2.position.set(0.25, -0.25, 0.25);
  //       mesh1.position.set(0, 0.25, 0);
  //     } test flip reverse

  switch (data[res]) {
    case "6":
      // groupeRes.add(mesh2);
      mesh2.position.set(-0.16, 0, 0.16);
      mesh3.position.set(-0.33, 0.33, 0.33);
      groupeRes.add(mesh2);
      groupeRes.add(mesh3);
      groupeRes.rotateY(Math.PI * -0.5);

      break;
    case "4":
      mesh2.position.set(0.16, 0, 0.16);
      mesh3.position.set(0.33, 0.33, 0.33);
      groupeRes.add(mesh2);
      groupeRes.add(mesh3);
      groupeRes.rotateY(Math.PI * -0.5);
      break;
    case "3":
      mesh2.position.set(-0.16, 0, 0.16);
      mesh3.position.set(-0.33, 0.33, 0.33);
      groupeRes.add(escalierType1());
      groupeRes.add(mesh2);
      groupeRes.add(mesh3); // groupeRes.rotateY(Math.PI * (res == 2 ? 1 : -1) * 0.5);
      break;
    case "2":
      mesh2.position.set(-0.16, 0, 0.16);
      mesh3.position.set(-0.33, 0.33, 0.33);
      groupeRes.add(escalierType1());
      //      groupeRes.rotateY(Math.PI * 0);
      groupeRes.add(mesh2);
      groupeRes.add(mesh3);
      break;
    default:
      console.log("outer log" + data[res]);
      break;
  }

  //default PI*0.5 on trappe
  return groupeRes;
}

function escalierType1() {
  const geo1 = new THREE.BoxGeometry(0.33, 0.33, 0.7);
  const mesh = new THREE.Mesh(geo1, ma);
  const mesh2 = mesh.clone();

  mesh2.rotateY(Math.PI * 0.5);

  mesh.position.set(0.33, 0, 0.15);

  mesh.add(mesh2);
  mesh2.position.set(-0.49, 0, -0.49);
  const mesh3 = mesh.clone();
  mesh.add(mesh3);
  mesh3.rotateY(Math.PI * 0.5);
  mesh3.rotateZ(Math.PI);
  mesh3.position.set(-0.18, 0.33, 0.18);

  return mesh;
}

export function trappdor(data) {
  let meshRes = new THREE.Group();
  const geo1 = new THREE.BoxGeometry(1, 0.15, 1);
  let mesh2 = new THREE.Mesh(geo1, ma);
  mesh2.position.set(0, -0.45, 0);

  meshRes.add(mesh2);
  // meshRes.add(escalier());
  meshRes.rotateY(Math.PI * 0.5);
  let n = 0;

  if (data[0] == "5") {
    //half top
    meshRes.rotateZ(Math.PI);
    mesh2.position.set(0, 0.45, 0);
    n++;
  }
  if (data[n] == "8") {
    //open
    mesh2.rotateX(Math.PI * 0.5);
    meshRes.rotateY(Math.PI);
    mesh2.position.set(0, 0, 0.5);
    n++;
  }

  console.log("poto : " + data);

  meshRes = reSens(data, n, meshRes);
  return meshRes;
}

function reSens(da, n, meshRes) {
  switch (
    da[n] //regarde le deriner pour le sens de l escalier
  ) {
    case "1":
      meshRes.rotateY(Math.PI * -0.5);
      break;
    case "2":
      meshRes.rotateY(Math.PI * 0.5);
      break;
    case "3":
      meshRes.rotateY(Math.PI);
      break;
    case "4":
      // meshRes.rotateY(0);
      break;
    default:
      console.log("default data staire");
      break;
  }
  if (n) {
    meshRes.rotateX(Math.PI * 1);
  }

  return meshRes;
}

function plante() {
  //a opti
  const meshRes = new THREE.Group();
  const geo1 = new THREE.BoxGeometry(0.02, 1, 1);
  const mesh1 = new THREE.Mesh(geo1, ma);
  const mesh2 = mesh1.clone();
  mesh1.rotateY(Math.PI * 0.5);
  meshRes.add(mesh1);
  meshRes.add(mesh2);
  meshRes.rotateY(Math.PI * 0.25);

  return meshRes;
}

export function torch(data) {
  let meshRes = new THREE.Group();
  const stickGeometry = new THREE.BoxGeometry(0.18, 0.8, 0.18);
  const stick = new THREE.Mesh(stickGeometry, ma);
  stick.position.set(0, -0.2, 0);
  meshRes.add(stick);

  if (data) {
    meshRes = reSens(data, 0, meshRes);
    meshRes.rotateX(Math.PI * 0.15);

    stick.translateY(0.1);
    stick.translateZ(-0.4);
  }
  return meshRes;
}

export function chaine(isNomade) {
  let chaineGeo;
  const meshRes = new THREE.Group();
  if (isNomade) {
    chaineGeo = new THREE.BoxGeometry(0.02, 0.4, 0.4);
  } else {
    chaineGeo = new THREE.BoxGeometry(0.02, 1, 1);
  }
  const m = isNomade
    ? new THREE.MeshBasicMaterial({
        map: new THREE.TextureLoader().load("/bloc/chain.png"),
        transparent: true,
      })
    : ma;
  const stick = new THREE.Mesh(chaineGeo, m);
  const op = stick.clone();
  op.rotateY(Math.PI * 0.5);
  meshRes.add(stick);
  meshRes.add(op);

  return meshRes;
}

function planteG() {
  const meshRes = new THREE.Group();
  const geo1 = new THREE.BoxGeometry(0.02, 1, 1);
  const mesh1 = new THREE.Mesh(geo1, ma[1]);
  const mesh11 = new THREE.Mesh(geo1, ma[0]);
  // if (isPlanteUp % 2 == 1) {
  //   const mesh1 = new THREE.Mesh(geo1, ma[1]);
  //   const mesh2 = mesh1.clone();
  //   mesh1.rotateY(Math.PI * 0.5);
  //   meshRes.add(mesh1);
  //   meshRes.add(mesh2);
  // } else {
  //   const mesh1 = new THREE.Mesh(geo1, ma[0]);
  //   const mesh2 = mesh1.clone();
  //   mesh1.rotateY(Math.PI * 0.5);
  //   meshRes.add(mesh1);
  //   meshRes.add(mesh2);
  // }
  // isPlanteUp++;

  const mesh22 = mesh11.clone();
  const mesh2 = mesh1.clone();
  mesh1.rotateY(Math.PI * 0.5);
  meshRes.add(mesh1);
  meshRes.add(mesh2);
  mesh11.rotateY(Math.PI * 0.5);
  mesh11.position.set(0, 0.8, 0);
  mesh22.position.set(0, 0.8, 0);
  meshRes.add(mesh11);
  meshRes.add(mesh22);
  meshRes.rotateY(Math.PI * 0.25);

  return meshRes;
}

export function lantern(isUp) {
  const meshRes = new THREE.Group();
  const geo = new THREE.BoxGeometry(0.45, 0.425, 0.45);
  const meshi = new THREE.Mesh(geo, ma);
  const geo2 = new THREE.BoxGeometry(0.3, 0.15, 0.3);
  const meshi2 = new THREE.Mesh(geo2, ma);
  meshi2.position.set(0, -0.05, 0);
  meshi.position.set(0, -0.3, 0);
  if (isUp) {
    const chain = chaine(true);
    chain.position.set(0, 0.22, 0);
    meshRes.add(chain);
  }
  meshRes.add(meshi);
  meshRes.add(meshi2);
  return meshRes;
}

function xPlace(element, stick, x = 1) {
  if (element == 1) {
    stick.position.set(0.25 * x, 0, 0);
    stick.rotateY(Math.PI * 0.5);
  }
  if (element == 2) {
    stick.position.set(0, 0, 0.25 * x);
  }
  if (element == 3) {
    stick.position.set(0, 0, -0.25 * x);
  }
  if (element == 4) {
    stick.position.set(-0.25 * x, 0, 0);
    stick.rotateY(Math.PI * 0.5);
  }
  return stick;
}
function sitckIron() {
  const stickGeometry = new THREE.BoxGeometry(0.1, 1, 0.5);
  const stick = new THREE.Mesh(stickGeometry, ma);
  return stick;
}

export function ironBar(data) {
  let meshRes = new THREE.Group();

  if (data.length != 1) {
    for (let i = 0; i < data.length; i++) {
      const element = data[i];
      const stick = sitckIron();
      xPlace(element, stick);

      meshRes.add(stick);
    }
  } else {
    const stickGeometry = new THREE.BoxGeometry(0.01, 1, 1);
    const stick = new THREE.Mesh(stickGeometry, ma);
    if (data == 1 || data == 4) {
      stick.rotateY(Math.PI * 0.5);
    }
    meshRes.add(stick);
  }
  //  meshRes.rotateX(Math.PI * 0.5);
  return meshRes;
}

function brStand() {
  let meshRes = new THREE.Group();

  // op.wrapS = THREE.RepeatWrapping;
  // op.wrapT = THREE.RepeatWrapping;
  // op.repeat.set(3, 2); // Ajuste selon ton besoin

  const stickGeo = new THREE.BoxGeometry(0.18, 0.9, 0.18);
  const main = new THREE.Mesh(stickGeo, ma[1]);
  const geoSide = new THREE.BoxGeometry(0.002, 0.6, 0.4);
  const side = new THREE.Mesh(geoSide, ma[0]);
  const geoBot = new THREE.BoxGeometry(0.5, 0.2, 0.5);
  const bot = new THREE.Mesh(geoBot, ma[2]);
  bot.position.set(0, -0.4, 0);
  side.position.set(0, 0, 0.1);
  const s2 = side.clone();
  const s3 = side.clone();
  s3.rotateY(Math.PI * 0.5);
  s3.position.set(-0.1, 0, 0);
  s2.position.set(0, 0, -0.1);
  meshRes.add(s2);
  meshRes.add(s3);
  meshRes.add(main);
  meshRes.add(side);
  meshRes.add(bot);
  return meshRes;
}

function banStick() {
  const stickGeo = new THREE.BoxGeometry(0.12, 0.9, 0.12);
  return new THREE.Mesh(stickGeo, ma[0] ? ma[0] : ma);
}
function endRod(data) {
  let meshRes = new THREE.Group();
  const main = banStick();
  const geoBot = new THREE.BoxGeometry(0.2, 0.05, 0.2);
  const bot = new THREE.Mesh(geoBot, ma[1]);
  bot.position.set(0, -0.45, 0);
  meshRes.add(main);
  meshRes.add(bot);
  meshRes = reSens(data, 0, meshRes);
  return meshRes;
}

function slab(data) {
  let meshRes = new THREE.Group();
  // console.log("!!!!slab/" + data);

  const geoBot = new THREE.BoxGeometry(1, data == "25" ? 1 : 0.5, 1);
  const bot = new THREE.Mesh(geoBot, ma);
  if (data != "25") {
    if (data == "1") bot.position.set(0, 0.25, 0);
    else bot.position.set(0, -0.25, 0);
  }
  meshRes.add(bot);
  return meshRes;
}

function ladder(data) {
  //data =  on null
  let meshRes = new THREE.Group();
  const geoBot = new THREE.BoxGeometry(1, 1, 0.01);
  const bot = new THREE.Mesh(geoBot, ma);
  bot.position.set(0, 0, -0.5);
  meshRes.add(bot);
  reSens(data, 0, meshRes);
  return meshRes;
}

function pot() {
  let meshRes = new THREE.Group();
}
function potted(isGrand) {
  ma = isGrand ? ma[1] : ma;
  let meshRes = new THREE.Group();
  const geoPot = new THREE.BoxGeometry(0.2, 0.5, 0.2);
  const pot = new THREE.Mesh(
    geoPot,
    new THREE.MeshBasicMaterial({
      map: new THREE.TextureLoader().load("/block/brown_concrete.png"),
    })
  );
  const plant = plante();
  plant.position.set(0, 0.6, 0);
  meshRes.add(pot);
  meshRes.add(plant);

  console.log("pot test" + isGrand);

  return meshRes;
}

function btn(data) {
  let meshRes = new THREE.Group();
  // const geoTest = new THREE.BoxGeometry(1, 1, 1);
  // const meshTest = new THREE.Mesh(geoTest, mat2);
  // meshTest.position.set(0, 0, -1);
  const geoBot = new THREE.BoxGeometry(0.25, 0.25, 0.1);
  const bot = new THREE.Mesh(geoBot, ma);
  bot.position.set(0, 0, -0.45);
  meshRes.add(bot);

  if (data.length == 2) {
    meshRes.rotateX(Math.PI * 0.5 * (data[1] == 5 ? 1 : -1));
  } else reSens(data, 0, meshRes);

  return meshRes;
}

function door(data) {
  let meshRes = new THREE.Group();
  const matType = isDoorUp ? 1 : 2;
  const geoBot = new THREE.BoxGeometry(1, 1, 0.15);
  const top = new THREE.Mesh(geoBot, ma[matType]);
  top.position.set(0, 0, -0.4);
  meshRes.add(top);
  if (data == "8") meshRes.rotateY(Math.PI * 0.5);
  console.log(data + "door: " + matType);
  isDoorUp = !isDoorUp; //ou data ==52ou2
  return meshRes;
}

function sickPane() {
  const geoBot = new THREE.BoxGeometry(0.2, 1, 0.45);
  const bot = new THREE.Mesh(geoBot, ma);
  return bot;
}

function pane(data) {
  let meshRes = new THREE.Group();
  const geoBot = new THREE.BoxGeometry(0.2, 1, 0.2);
  const bot = new THREE.Mesh(geoBot, ma);
  meshRes.add(bot);
  if (data != "0") {
    for (let i = 0; i < data.length; i++) {
      const stick = sickPane();
      xPlace(data[i], stick, 1.3);
      meshRes.add(stick);
    }
  }

  return meshRes;
}

export function elseThing(name, data) {
  const n = data[0] == "5" ? 1 : 0;
  if (name.includes("stairs")) return escalier(data);
  if (name.includes("trapdoor")) return trappdor(data);
  if (name.includes("potted")) return potted(isGrandPlant(name));
  if (isPlante(name)) return !isGrandPlant(name) ? plante() : planteG();
  if (name.includes("torch")) return torch(data);
  if (name.includes("lantern")) return lantern(data);
  if (name.includes("chain")) return chaine(false);
  if (name.includes("iron_bars")) return ironBar(data);
  if (name.includes("brewing_stand")) return brStand();
  if (name == "bamboo") return banStick();
  if (name.includes("end_rod")) return endRod(data);
  if (name.includes("slab")) return slab(data);
  if (name.includes("button")) return btn(data);
  if (name.includes("glass_pane")) return pane(data);
  if (name.includes("ladder")) return ladder(data);
  if (name == "air_d") return new THREE.Group();
  if (name.includes("door")) return door(data);

  console.log(name + " inofo" + data);

  return reSens(data, n, new THREE.Mesh(THREE.BoxGeometry(1, 1, 1), ma));

  //
}

function rePone() {}
