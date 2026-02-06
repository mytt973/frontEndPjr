export function isTransparant(texte) {
  if (texte.includes("trapdoor")) return true;
  if (texte.includes("chain")) return true;
  if (texte.includes("end_rod")) return true; //not be because is grandgroupe
  if (texte.includes("brewing_stand")) return true;
  if (texte.includes("oak_leaves")) return true;
  if (texte.includes("redstone_torch") || texte.includes("redstone_wall_torch"))
    return true;
  if (texte.includes("_door")) return true;
  if (texte.includes("iron_bars")) return true;
  if (isPlante(texte)) return true;
  return false;
}
export function isTrans(texte) {
  if (texte.includes("glass")) return true;
  if (texte.includes("ladder")) return true;
  if (texte == "air_d" || texte == "air") return true;
  return false;
}

export function isSpe(texte) {
  if (texte.includes("_trapdoor")) return true;
  if (texte.includes("_door")) return true;
  if (texte.includes("torch")) return true;
  if (texte.includes("chain")) return true;
  if (texte == "lantern" || texte == "soul_lantern") return true;
  if (texte.includes("iron_bars")) return true;
  if (texte == "air_d") return true;
  if (texte.includes("brewing_stand")) return true;
  if (texte.includes("end_rod")) return true;
  if (texte.includes("_stairs")) return true;
  if (texte.includes("_slab")) return true;
  if (texte.includes("_button")) return true;
  if (texte == "bamboo") return true;
  if (texte.includes("_pane")) return true;
  if (texte.includes("ladder")) return true;
  if (texte.includes("potted")) return true;
  if (isPlante(texte)) return true;
  return false;
}
export function isPlanksType(texte, type) {
  const tab = [
    "acacia" + type,
    "birch" + type,
    "crimson" + type,
    "dark_oak" + type,
    "cherry" + type,
    "jungle" + type,
    "mangrove" + type,
    "oak" + type,
    "spruce" + type,
    "warped" + type,
    //bott/top
  ];
  return tab.includes(texte);
}

export function isDataSet(texte) {
  if (texte.includes("_stairs")) return true;
  // if (texte.includes("_trapdoor")) return true;
  // if (texte.includes("red_mushroom_block")) return true;
  // if (texte.includes("wall_torch")) return true;
  // if (texte.includes("iron_bars")) return true;
  if (texte.includes("_slab")) return true;
  // if (texte.includes("_pane")) return true;
  // if (texte.includes("door")) return true;
  // if (texte == "air_d") return true;
  return false;
}

export function isTextureGroupe(texte) {
  //si transparant ou? présant 2/data : todo
  //console.log(texte);

  if (texte == "brewing_stand") {
    return ["brewing_stand_", "brewing_stand_base"];
  }
  if (texte == "end_rod") {
    return ["end_rod_Bottom"];
  }
  if (texte.includes("door")) {
    return ["door/" + texte + "_top", "door/" + texte + "_bottom"];
  }

  return null;
}

/**
2
"iron_block"
3
"cracked_stone_bricks"

9
"chest"
10
"water"
 * @param {*} texte 
 * @returns 
 */

export function isPlante(texte) {
  const tab = [
    "short_grass",
    "long_grass",
    "cobweb",
    "dandelion",
    "poppy",
    "blue_orchid",
    "allium",
    "fire",
    "soul_fire",
    "azure_bluet",
    "red_tulip",
    "orange_tulip",
    "white_tulip",
    "pink_tulip",
    "oxeye_daisy",
    "brown_mushroom",
    "fern",
    "red_mushroom",
    "warped_fungus",
    "crimson_fungus",
    "sunflower", //all
    "lilac", //bot
    "tall_grass", //double tallgrass
    "large_fern", //t/b
    "rose_bush", //bot
    "peony", //bott/top
  ];
  return tab.includes(texte);
}
export function isGrandPlant(texte) {
  const tab = [
    "sunflower", //all
    "lilac", //bot
    "tall_grass", //double tallgrass
    "large_fern", //t/b
    "rose_bush", //bot
    "peony",
  ];
  return tab.includes(texte);
}
