import {
  BoxGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  TextureLoader,
} from "three";
import all from "../../data/all";

const textur = new TextureLoader();

function swit(elemt, materialB, materialF, materialS, materialT, material) {
  let arm = [];
  for (let i = 0; i < elemt.length; i++) {
    const elem = elemt[i];

    switch (elem) {
      case "_side":
        arm.push(materialS);
        arm.push(materialS);
        break;
      case "_top":
        arm.push(materialT);
        arm.push(materialT);
        break;
      case "_front":
        arm.push(materialF);
        arm.push(materialF);
        break;
      case "_bottom":
        arm.push(materialB);
        arm.push(materialB);
        break;
      case "main":
        arm.push(material);
        arm.push(material);
        break;
      default:
        break;
    }
    console.log(arm);
  }
  return arm;
}

function loader2(tab) {
  const materials = [];

  tab.forEach((element) => {
    const str = textur.load("block/" + element + ".png");
    const material = new MeshBasicMaterial({ map: str });
    materials.push(material);
  });
  return materials;
}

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
        //   "txd" : ["STRIPPED_OAK_LOG", "LAPIS_BLOCK", "MELON", "TNT", "MELON"]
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

function addNewOne(data, info) {
  console.log(data);

  const geo = new BoxGeometry(1, 1, 1);
  const groupe = new Group();
  const arrt = loader1(txd, info);
  console.log(arrt);
  for (let i = 0; i <= loc; i++) {
    const ego = arrt[loc.u[i]];
    const useMesh = new Mesh(geo, ego);
    useMesh.position.set(loc[i].x, loc[i].y, loc.z[i]);
    groupe.add(useMesh);
  }

  return groupe;
}

/**
 * 
 * 
for (let i = 0; i <= arrt.length;i++) { //test texture

    const ego =arrt[i]
const useMesh=new Mesh(geo,ego)
useMesh.position.set(1,i,1);

groupe.add(useMesh)  
}


*/

export default addNewOne;
