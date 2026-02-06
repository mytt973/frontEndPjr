import * as THREE from "three";
import * as json from "../data/json/package2.json";
import * as responces from "../data/json/responce.json";
import { elseThing, setMaterial } from "./objectThree";
import * as VerifT from "./VerifType.js";
export default function addNewOne(data, tu, listU, compTxt) {
  console.log(data);
  let loc;

  console.log(listU);
  loc = listU; //data.blst;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  let groupe = new THREE.Group();
  const resGroupe = [];
  //const arrt=loader(dtxt,info)//charge les textures
  // console.log(loc[0][1], data.dtxt); //un tab de dtx

  console.log(compTxt);
  // compTxt = compTxt.split(",");
  // console.log(compTxt);
  const arlod = preLoader(tu);
  console.log(tu, arlod);
  let xxx = "";
  let yyy = "";
  let zzz = "";
  let txut = "";
  let itc = 0;
  let ita = 0;
  let somme = 1;
  let iLogic = 2000;
  let n = 1;
  let dataIs = 0;
  let dataNb = 0;
  let tebOfElements = [];
  for (let i = 0; i < 50000 && i <= loc.length - 1; i++) {
    if (somme < compTxt.length) {
      // console.log(ita + " ita : somme" + somme);
      if (ita == Number.parseInt(compTxt[somme].split(":")[0])) {
        ita = 0;
        itc = Number.parseInt(compTxt[somme].split(":")[1]);
        somme++;
      }
      ita++;
    }

    xxx += listU[i][0] + ",";
    yyy += loc[i][1] + ",";
    zzz += loc[i][2] + ",";
    txut += itc + ",";
    let useMesh;

    function dataPara(name) {
      let res = 0;

      if (dataIs != data.length) res = data[dataIs].split(":")[1];

      if (dataNb == 0) {
        if (typeof data[dataIs + 1] == "string") {
          const nb = data[dataIs + 1].split(":")[0];
          dataNb = nb - 1;
        } else return data[data.length - 1].split(":")[1];
      } else {
        dataNb--;
      }
      if (dataNb == 0) dataIs++;
      //    console.log(data);
      // console.log(dataIs + " is + nb :" + dataNb + " + res : " + res);

      //console.log(res + "it me" + dataIs + "lol " + dataNb);
      //console.log(name + " : data on" + res);
      return res;
    }
    // console.log(tu[itc]);

    if (VerifT.isSpe(tu[itc])) {
      // console.log(arlod[itc]);
      setMaterial(arlod[itc]);
      const name = tu[itc];
      //  console.log(name + " alimmm! : " + VerifT.isDataSet(name));

      useMesh = elseThing(name, VerifT.isDataSet(name) ? dataPara(name) : "");

      //init 2/ containe staire in(blstxt truc)
    } else {
      useMesh = new THREE.Mesh(geo, arlod[itc]);
    }
    //console.log(loc,loc[3]);
    useMesh.position.set(loc[i][0], loc[i][1], loc[i][2]);
    if (tu[itc] == "air" || tu[itc] == "air_d");
    else groupe.add(useMesh);

    if (!tebOfElements.includes(tu[itc])) {
      tebOfElements.push(tu[itc]);
    }
    if (true && i == iLogic * n) {
      resGroupe.push(groupe);
      groupe.name = n + "_test";
      groupe = new THREE.Group();
      console.log(tebOfElements);
      tebOfElements = [];
      console.log("???liste elem: <" + n);

      n++;
      // iLogic = 4000;
    }
  }
  console.log(tebOfElements);
  resGroupe.push(groupe);
  console.log(groupe);

  console.log(resGroupe);
  //console.log(xxx + "/" + yyy + "/" + zzz + "/\n" + txut);
  return resGroupe;
}

function responceParce(array) {
  for (let ii = 0; ii < array.length; ii++) {
    responces.area.forEach((key) => {
      if (key[0] == array[ii]) array[ii] = key[1];
    });
  }

  return array;
}

// ["birch_slab", "oak_planks"],
// ["jungle_slab", "jungle_planks"],
// ["nether_brick_slab", "nether_bricks"],
function replacing(element, type) {
  if (element.includes("waxed")) element = element.replace("waxed_", "");

  if (element.includes("smooth")) {
    element = element.replace("smooth", "chiseled");

    //console.log(ele);
  }

  const tabb = ["purpur" + type, "quartz" + type, "chiseled_quartz" + type];

  if (element.includes(type)) {
    if (VerifT.isPlanksType(element, type)) {
      element = element.replace(type, "_planks");
    } else {
      if (element.includes("brick") || element == "deepslate_tile" + type)
        element = element.replace(type, "s");
      else if (tabb.includes(element))
        element = element.replace(type, "_block");
      else element = element.replace(type, "");
    }
  }
  console.log(element + "??" + type);

  return element;
}

export function preLoader(tab) {
  tab = responceParce(tab);
  let l = [];
  tab.forEach((element) => {
    const modMa = prePreLoader(element);
    modMa.name = element;
    l.push(modMa);
  });
  return l;
}
function prePreLoader(element) {
  const loaderT = (element) => {
    let res = ["none"];
    let k = json.off.forEach((e) => {
      if (e[0] == element) {
        // console.log(e[1]);
        res = e[1];
        return;
      }
    });
    //console.log(res);
    return res; //[e[1],] todo need js steam
  };
  const textur = new THREE.TextureLoader();

  //console.log(element + "!! befort");

  if (element.includes("wall_torch")) {
    element = element.replace("wall_torch", "torch");
  }
  if (element.includes("pane")) {
    element = element.replace("_pane", "");
  }
  if (element.includes("potted")) {
    console.log(element);
    element = element.replace("potted_", "");
  }
  if (element.includes("button")) {
    if (element.includes("oka"))
      element = element.replace("_button", "_planks");
    element = element.replace("_button", "");
  }

  if (element.includes("_stairs")) element = replacing(element, "_stairs");
  if (element.includes("_slab")) element = replacing(element, "_slab");

  let loaderT1 = loaderT(element); //["_top", "_side", "_bottom"];
  if (loaderT1[0] == "none") {
    // console.log(element);
    if (VerifT.isTransparant(element)) {
      let spe = "/block";

      if (VerifT.isPlante(element)) {
        spe = "/bloc";
        if (VerifT.isGrandPlant(element)) {
          const str1 = textur.load(spe + "/" + element + "_top.png");

          const material = new THREE.MeshBasicMaterial({
            map: str1,
            transparent: true,
            alphaTest: 0.8,
            side: THREE.FrontSide, // pour voir les deux faces
          });

          const str2 = textur.load(spe + "/" + element + "_bottom.png");
          const material2 = new THREE.MeshBasicMaterial({
            map: str2,
            transparent: true,
            alphaTest: 0.8, // ignore les pixels trop transparents  a 0 = les trais autours
            // roughness: 0.5,
            // metalness: 0.5,
            // clearcoat: 0.5,
            // opacity: 1.5, // l'opacité global
            side: THREE.FrontSide, // pour voir les deux faces
          });
          return [material, material2];
        }
      }

      const str = textur.load(spe + "/" + element + ".png");
      // console.log(spe + "/" + element + ".png");
      const material = new THREE.MeshBasicMaterial({
        map: str,
        transparent: true,
        alphaTest: 0.8, // ignore les pixels trop transparents  a 0 = les trais autours
        // side: THREE.FrontSide, // pour voir les deux faces
      });

      if (element.includes("trapdoor")) {
        const str2 = [];
        const loading = new THREE.MeshBasicMaterial({
          map: textur.load("/block/iron_block.png"),
          side: THREE.DoubleSide,
        });
        // const pink = new THREE.MeshBasicMaterial({
        //   map: textur.load("/block/brain_coral_block.png"),
        //   side: THREE.DoubleSide,
        // });
        str2.push(loading, loading, material, material, loading, loading);
        return str2;
      } else {
        if (VerifT.isTextureGroupe(element) != null) {
          const ttab = VerifT.isTextureGroupe(element);
          const tttab = [material];
          ttab.map((e) => {
            //   console.log("/block/" + e + ".png");

            tttab.push(
              new THREE.MeshBasicMaterial({
                map: textur.load("/block/" + e + ".png"),
              }),
            );
          });
          return tttab;
        }
        return material;
      }
    } else {
      // console.log(element);

      const str = textur.load("/block/" + element + ".png");
      const material = new THREE.MeshBasicMaterial({
        map: str,
        transparent: VerifT.isTrans(element),
      });
      return material;
    }
  } else {
    //console.log(element);
    const str2 = [];

    const all = {
      side: null,
      top: null,
      front: null,
      bottom: null,
      main: null,
      op() {
        if (this.main != null) {
          if (this.side == null) this.side = this.main;
          if (this.front == null) this.front = this.main;
          if (this.bottom == null) {
            this.bottom = this.main;
            if (this.top == null) this.top = this.main;
            else this.bottom = this.top;
          }
        } else {
          if (top != null) {
            if (this.bottom == this.main) this.bottom = this.top;
          }
          if (this.side == null) {
            if (this.front != null) this.side = this.front;
          }
          if (this.front == null) {
            if (this.side != null) this.front = this.side;
          }
        }
      },
    };

    loaderT1.forEach((e) => {
      switch (e) {
        case "_side":
          all.side = new THREE.MeshBasicMaterial({
            map: textur.load("/block/side/" + element + "_side.png"),
          });
          break;
        case "_top":
          all.top = new THREE.MeshBasicMaterial({
            map: textur.load("/block/top/" + element + "_top.png"),
          });
          break;
        case "_front":
          all.front = new THREE.MeshBasicMaterial({
            map: textur.load("/block/front/" + element + "_front.png"),
          });
          break;
        case "_bottom":
          all.bottom = new THREE.MeshBasicMaterial({
            map: textur.load("/block/bottom/" + element + "_bottom.png"),
          });
          break;
        case "main":
          all.main = new THREE.MeshBasicMaterial({
            map: textur.load("/block/" + element + ".png"),
          });
          break;
        default:
          break;
      }

      // main = new THREE.MeshBasicMaterial({
      //   map: textur.load("/block/" + e.replace("_", "") + "/"+element+"" + e + ".png"), //sud substring
      // });
    });
    all.op();
    //    front = side; //if front==null
    str2.push(all.side);
    str2.push(all.side);
    str2.push(all.top);
    str2.push(all.bottom);
    str2.push(all.front);
    str2.push(all.front);

    return str2;
  }
}

//color: 0x00ff00 })
// roughness: 0.5,
// metalness: 0.5,
// clearcoat: 0.5,
// opacity: 1.5, // l'opacité global
//liste array loc
//    console.log(loc[i]);
// const ego = newLoader(tu, ); //arrt[loc.u[i]]

//console.log(ita + "j" + itc + "z" + i + "uu" + compTxt[ita].split(":")[1]);

// if (somme == i - 1) {
//   console.log("is up" + compTxt[ita] + "on" + i);
//   somme = somme + Number.parseInt(compTxt[ita].split(":")[0]);
//   console.log(somme);
//   itc = Number.parseInt(compTxt[ita].split(":")[1]);
// }

/* somme += compTxt[ita + 1].split(":")[1];
      ita++;
      itc = compTxt[ita].split(":")[1];
    }*/
//    const res =onConnection();
//     res.then(function name(params) {
//         console.log(params.data);
//         console.log(loc, res);
//         return  params.data.blst;
//       }

//     )
//const material = new THREE.MeshBasicMaterial({ map: str2 });
/**
     * ["_top",_side].foreatch(
     swith(case top):  top=load
      )
     */
/*
function newLoader(l, i) {
  return l[i];
}
// if (data.length != 0) {
    //   if (iSens > 0) {
    //     sence(data[dataIs][2], useMesh);
    //     //  console.log(i + "is sans + " + iSens);
    //     iSens--;
    //   }

    // if (i == data[dataIs][0]) {
    //   // console.log(dataIs + "new snes on : " + i);
    //   if (dataIs + 1 != data.length) {
    //     iSens = data[dataIs][1] + 1;
    //     //sence(data[dataIs][2], useMesh);
    //     dataIs++;
    //   }
    // }
    //}
function MeshLoader(params) {}

const onConnection = async () => {
  let res;
  console.log("tu t connectte2r");
  const reponce = axios.default.get("http://localhost:8043/auth/get", {});

  try {
  } catch (error) {
    console.log("erreur");
    //  alert("email or password not found ")
  }

  return reponce;
};

function loader1(tab, info) {
  const materials = [];
  info = info.default;
  const arrayAll = all();
  //  console.log(arrayAll);

  tab.forEach((element) => {
    element = element.toLowerCase();

    const str = textur.load("block/" + element + ".png");
    const material = new MeshBasicMaterial({ map: str });

    const strb = textur.load("block/bottom/" + element + "_bottom.png");
    const materialB = new MeshBasicMaterial({ map: strb });
    const strf = textur.load("block/front/" + element + "_front.png");
    const materialF = new MeshBasicMaterial({ map: strf });

    const strt = textur.load("block/top/" + element + "_top.png");
    const materialT = new MeshBasicMaterial({ map: strt });

    const strs = textur.load("block/side/" + element + "_side.png");
    const materialS = new MeshBasicMaterial({ map: strs });
    let isMain = false;
    //        console.log(str);
    console.log(element);
    for (let index = 0; index < info.length; index++) {
      const elem = info[index][0][0];

      if (elem == element) {
        console.log(elem, element, info[index][1]); //
        console.log("index: " + index);

        let test = [];
        if (info[index][1].length == 2) {
          test.push(info[index][1][1]);
          test.push(info[index][1][1]);
          test.push(info[index][1][0]);
          test.push(info[index][1][0]);
          test.push(info[index][1][1]);
          test.push(info[index][1][1]);
          console.log(test, " is test");
        }

        if (info[index][1].length == 3) {
          test.push(info[index][1][1]);
          test.push(info[index][1][1]);
          test.push(info[index][1][0]);
          test.push(info[index][1][2]);
          test.push(info[index][1][1]);
          test.push(info[index][1][1]);
          console.log(test, " is test");
        }
        //   "txd" : ["STRIPPED_OAK_LOG", "LAPIS_BLOCK", "MELON", ""+element+"", "MELON"]
        const arm = [];

        for (let i = 0; i < test.length; i++) {
          const elem = test[i];

          switch (elem) {
            case "_side":
              arm.push(materialS);
              break;
            case "_top":
              arm.push(materialT);
              break;
            case "_front":
              arm.push(materialF);
              break;
            case "_bottom":
              arm.push(materialB);
              break;
            case "main":
              arm.push(material);
              isMain = true;
              break;
            default:
              break;
          }
        }
        console.log(arm);
        materials.push(arm);
        //materials.push(swit(element,info[index][1],materialB,materialF,materialS,materialT,material))
      } else {
      }
      //console.log(info[index][1]);
    }

    const axe = arrayAll.indexOf(element);
    if (-1 == axe || isMain) {
      console.log(axe + "<zef>" + element);
    } else {
      console.log("log: ", axe);
      materials.push(material);
    }
  });
  return materials;
}
*/
