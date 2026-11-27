export type RockType = "Igneous" | "Sedimentary" | "Metamorphic" | "Mineral";
export const ROCK_TYPES: RockType[] = ["Igneous", "Sedimentary", "Metamorphic", "Mineral"];

/** Stable, filename-based Wikimedia Commons URLs (Special:FilePath redirects to the real file). */
export const commonsUrl = (file: string, width = 900) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
export const commonsPage = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;
const photo = (file: string, credit: string) => ({
  realImageUrl: commonsUrl(file),
  photoCredit: `${credit}, via Wikimedia Commons`,
  photoPage: commonsPage(file),
});

export interface Specimen {
  id: string;
  name: string;
  rockType: RockType;
  visualClues: [string, string, string]; // easy -> giveaway
  tell: string; // short noun phrase used in feedback
  realImageUrl: string;
  photoCredit: string;
  photoPage: string;
  cssPattern: { backgroundColor: string; backgroundImage: string; backgroundSize?: string };
  formationStory: string;
  realWorldUse: string;
}

export const ROCK_TYPE_INFO: Record<RockType, { blurb: string; why: string; color: string }> = {
  Igneous: {
    blurb: "Cooled from molten rock",
    why: "Igneous rocks cool from molten rock, so they show interlocking crystals or smooth glass, never layers of loose grains.",
    color: "#566370",
  },
  Sedimentary: {
    blurb: "Pressed from sand, mud and shells",
    why: "Sedimentary rocks are squeezed and glued from loose material, so look for grains (these are clastic rocks), tiny shells or thin layers.",
    color: "#C98B5A",
  },
  Metamorphic: {
    blurb: "Baked and squeezed into something new",
    why: "Metamorphic rocks were baked and squeezed without melting, so look for stripes or flat sheets (called foliation), or sugary crystals.",
    color: "#1F8A8A",
  },
  Mineral: {
    blurb: "One natural crystal with a fixed chemistry",
    why: "A mineral is a single natural substance with its own crystal shape and chemistry, so look for crystal faces, one uniform color and tests like hardness, streak or cleavage.",
    color: "#B8962E",
  },
};

export const SPECIMENS: Specimen[] = [
  {
    id: "granite", ...photo("Montblanc_granite_phenocrysts.JPG", "Uploader's own photo, public domain per its file page"), name: "Granite", rockType: "Igneous", tell: "large, visible, interlocking crystals",
    visualClues: [
      "Light-colored with a salt-and-pepper look.",
      "You can see separate pink, white and black crystals, each about the size of a rice grain.",
      "The crystals lock together with no layers or stripes, and it is very hard to scratch.",
    ],
    cssPattern: {
      backgroundColor: "#B9B4AE",
      backgroundImage:
        "radial-gradient(circle at 20% 30%, #1b1b1b 0 2px, transparent 3px), radial-gradient(circle at 70% 60%, #E7B7A4 0 3px, transparent 4px), radial-gradient(circle at 45% 80%, #F4F1EA 0 2.5px, transparent 3.5px), radial-gradient(circle at 85% 20%, #3a3a3a 0 2px, transparent 3px)",
      backgroundSize: "34px 34px, 41px 41px, 29px 29px, 37px 37px",
    },
    formationStory: "Magma got trapped deep underground and cooled over thousands of years. The slow cooling gave crystals time to grow big.",
    realWorldUse: "Kitchen countertops, curbstones and monuments such as Mount Rushmore.",
  },
  {
    id: "basalt", ...photo("Olivine_basalt2.jpg", "Siim Sepp, CC BY-SA 3.0"), name: "Basalt", rockType: "Igneous", tell: "dark color with crystals too small to see",
    visualClues: [
      "Very dark gray, almost black, and heavy for its size.",
      "The grains are too small to see, and a few tiny bubble holes may show.",
      "It forms ocean floors and volcanic islands such as Hawaii and Iceland.",
    ],
    cssPattern: {
      backgroundColor: "#2E3238",
      backgroundImage:
        "radial-gradient(circle at 30% 40%, #4a4f57 0 1.5px, transparent 2px), radial-gradient(circle at 70% 70%, #15181c 0 2.5px, transparent 3.5px)",
      backgroundSize: "16px 16px, 23px 23px",
    },
    formationStory: "Lava poured onto the surface and cooled fast, so crystals had no time to grow. Gas bubbles left tiny holes.",
    realWorldUse: "Road gravel, railway ballast and floor tiles.",
  },
  {
    id: "obsidian", ...photo("Obsidian_42.jpg", "James St. John, CC BY 2.0"), name: "Obsidian", rockType: "Igneous", tell: "glassy shine with no crystals",
    visualClues: [
      "Jet black and shiny like a dark mirror.",
      "No grains or crystals at all, just smooth glass.",
      "It breaks into curved, razor-sharp pieces.",
    ],
    cssPattern: {
      backgroundColor: "#0B0D10",
      backgroundImage:
        "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.24) 42%, transparent 52%), linear-gradient(60deg, rgba(120,140,170,0.18), transparent 45%)",
    },
    formationStory: "Lava cooled so fast that atoms had no time to form crystals, so it froze into natural glass.",
    realWorldUse: "Ancient arrowheads and modern surgical scalpels.",
  },
  {
    id: "sandstone", ...photo("Coarse-grained_sandstone_(Allensville_Member,_Logan_Formation,_Lower_Mississippian;_Fallsburg_North_Outcrop,_Licking_County,_Ohio,_USA)_(29683695662).jpg", "James St. John, CC BY 2.0"), name: "Sandstone", rockType: "Sedimentary", tell: "rounded sand grains you can feel",
    visualClues: [
      "Tan to orange and gritty to the touch.",
      "Made of rounded sand grains you can see, sometimes in faint stripes.",
      "Grains rub off when you drag a fingernail across it.",
    ],
    cssPattern: {
      backgroundColor: "#D2A672",
      backgroundImage:
        "radial-gradient(circle, #E9CB9C 0 1px, transparent 1.5px), radial-gradient(circle, #B88650 0 1px, transparent 1.5px), repeating-linear-gradient(0deg, transparent 0 18px, rgba(140,90,40,0.2) 18px 22px)",
      backgroundSize: "7px 7px, 11px 11px, auto",
    },
    formationStory: "Beaches and desert dunes were buried, squeezed and cemented by minerals into a solid clastic rock.",
    realWorldUse: "Building stone for old cathedrals, and paving and garden walls.",
  },
  {
    id: "limestone", ...photo("Fossiliferous_limestone_(Lower_Mercer_Limestone,_Middle_Pennsylvanian;_Tunnel_Hill_North_Portal_Outcrop,_Coshocton_County,_Ohio,_USA)_1_(30743967351).jpg", "James St. John, CC BY 2.0"), name: "Limestone", rockType: "Sedimentary", tell: "fine, chalky texture that fizzes in vinegar",
    visualClues: [
      "Pale cream or light gray with a dull, chalky look.",
      "Very fine-grained, sometimes with tiny shell fragments.",
      "A drop of vinegar makes it fizz.",
    ],
    cssPattern: {
      backgroundColor: "#E8E2D0",
      backgroundImage:
        "radial-gradient(circle at 25% 35%, #CFC7B0 0 3px, transparent 4px), radial-gradient(circle at 70% 70%, #D8D1BC 0 5px, transparent 6px)",
      backgroundSize: "48px 48px, 63px 63px",
    },
    formationStory: "Shells and coral skeletons piled up on a warm sea floor and were pressed together over millions of years.",
    realWorldUse: "Cement, the Great Pyramids' outer casing and garden lime.",
  },
  {
    id: "shale", ...photo("Black_shale_with_burrow_(Sunbury_Shale,_Lower_Mississippian;_Black_Lick_Creek,_Reynoldsburg,_Ohio)_2_(46500723145).jpg", "James St. John, CC BY 2.0"), name: "Shale", rockType: "Sedimentary", tell: "thin crumbly layers of mud",
    visualClues: [
      "Dull gray and thin, with a flat look.",
      "Made of mud-sized particles stacked in very thin layers.",
      "It crumbles into flakes easily, and a coin can scratch it.",
    ],
    cssPattern: {
      backgroundColor: "#5C6670",
      backgroundImage:
        "repeating-linear-gradient(0deg, rgba(0,0,0,0.2) 0 2px, transparent 2px 7px), repeating-linear-gradient(0deg, rgba(255,255,255,0.09) 0 1px, transparent 1px 11px)",
    },
    formationStory: "Mud settled in calm water, layer after layer, and was pressed flat under the weight of everything above it.",
    realWorldUse: "Brick and tile making, and a home for well-preserved fossils.",
  },
  {
    id: "marble", ...photo("Danby_White_Marble_(Shelburne_Formation,_Pennsylvanian_metamorphism_of_Ordovician_limestones;_Danby,_Vermont,_USA)_(14805330145).jpg", "James St. John, CC BY 2.0"), name: "Marble", rockType: "Metamorphic", tell: "sugary interlocking crystals with swirly veins",
    visualClues: [
      "White or pale, sometimes with gray swirls.",
      "Sparkly crystals that look like sugar, with no fossils or grains.",
      "It fizzes in vinegar like limestone, but looks crystalline rather than chalky.",
    ],
    cssPattern: {
      backgroundColor: "#F3F1EC",
      backgroundImage:
        "linear-gradient(125deg, transparent 38%, rgba(120,125,135,0.4) 39% 40%, transparent 41%), linear-gradient(62deg, transparent 55%, rgba(120,125,135,0.28) 56% 57%, transparent 58%), linear-gradient(160deg, transparent 20%, rgba(150,155,165,0.22) 21% 22.5%, transparent 24%)",
    },
    formationStory: "Limestone was baked by nearby magma or squeezed in mountain building, and its tiny grains regrew as larger crystals.",
    realWorldUse: "Sculptures, floors and famous buildings like the Taj Mahal.",
  },
  {
    id: "slate", ...photo("Slate_(Biwabik_Iron-Formation,_Paleoproterozoic,_~1.878_Ga;_Thunderbird_Mine,_Mesabi_Iron_Range,_Minnesota,_USA)_4_(33824259464).jpg", "James St. John, CC BY 2.0"), name: "Slate", rockType: "Metamorphic", tell: "hard, smooth flat sheets",
    visualClues: [
      "Dark blue-gray and very flat.",
      "The grains are microscopic, so the surface looks smooth and slightly dull.",
      "It splits into hard, flat sheets that make a clink when tapped.",
    ],
    cssPattern: {
      backgroundColor: "#3F4A57",
      backgroundImage:
        "repeating-linear-gradient(80deg, rgba(255,255,255,0.07) 0 1px, transparent 1px 6px), linear-gradient(180deg, rgba(255,255,255,0.05), rgba(0,0,0,0.18))",
    },
    formationStory: "Soft shale was squeezed so hard that its tiny mineral flakes lined up like pages in a book, a pattern called foliation.",
    realWorldUse: "Roof tiles, chalkboards and pool tables.",
  },
  {
    id: "gneiss", ...photo("Gneiss_1_(16310656713).jpg", "James St. John, CC BY 2.0"), name: "Gneiss", rockType: "Metamorphic", tell: "coarse light and dark stripes",
    visualClues: [
      "Gray with wavy light and dark stripes.",
      "Coarse crystals sorted into bands, and the bands can look folded.",
      "It looks like granite that has been stretched into stripes.",
    ],
    cssPattern: {
      backgroundColor: "#A9A39B",
      backgroundImage: "repeating-linear-gradient(20deg, #2B2B2E 0 6px, #D8D2C8 6px 14px, #8A5F52 14px 18px, #D8D2C8 18px 28px)",
    },
    formationStory: "Deep in a mountain belt, intense heat and squeezing pushed the crystals into stripes without melting the rock.",
    realWorldUse: "Crushed for road base and cut for building facades and countertops.",
  },
  {
    id: "quartz", ...photo("Quartz_crystal_(32511707075).jpg", "James St. John, CC BY 2.0"), name: "Quartz", rockType: "Mineral", tell: "glassy six-sided crystals harder than steel",
    visualClues: [
      "Clear, milky white or smoky, with a glassy shine.",
      "Crystals often form six-sided prisms with pointed tips.",
      "It scratches glass and steel, and breaks in curved, shell-like chips instead of flat faces.",
    ],
    cssPattern: {
      backgroundColor: "#E4E1DA",
      backgroundImage: "linear-gradient(60deg, rgba(255,255,255,0.75) 0 12%, transparent 12% 100%), repeating-linear-gradient(120deg, rgba(150,160,175,0.28) 0 2px, transparent 2px 15px)",
    },
    formationStory: "Silica-rich water or magma slowly deposited silicon dioxide in cracks and cavities, letting crystals grow with six sides.",
    realWorldUse: "Watch crystals, glass making, sandpaper grit, and the main mineral of beach sand.",
  },
  {
    id: "pyrite", ...photo("Cubicpyrite.jpg", "Anescient, public domain"), name: "Pyrite", rockType: "Mineral", tell: "brassy metallic cubes with a greenish-black streak",
    visualClues: [
      "Brassy gold color with a bright metallic shine.",
      "Forms blocky cubes, sometimes with fine parallel lines on the faces.",
      "Its powder streak is greenish-black, and it is too hard to scratch with a steel nail, unlike real gold.",
    ],
    cssPattern: {
      backgroundColor: "#B8962E",
      backgroundImage: "linear-gradient(135deg, rgba(255,240,150,0.6), transparent 40%), repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0 1px, transparent 1px 12px), repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 1px, transparent 1px 12px)",
    },
    formationStory: "Iron and sulfur combined in hot, watery fluids underground, growing cubes in veins and sedimentary rocks.",
    realWorldUse: "Called fool's gold, it is a source of sulfur and a favorite for mineral collectors.",
  },
  {
    id: "calcite", ...photo("Calcite_(Cave-in-Rock_Mining_District,_Illinois,_USA)_3_(42590140555).jpg", "James St. John, CC BY 2.0"), name: "Calcite", rockType: "Mineral", tell: "slanted box-shaped cleavage and a vinegar fizz",
    visualClues: [
      "Colorless, white or honey-yellow, often see-through.",
      "It splits into slanted, box-like pieces with flat, shiny faces.",
      "A drop of vinegar makes it fizz, and a coin can scratch it.",
    ],
    cssPattern: {
      backgroundColor: "#EFE6D2",
      backgroundImage: "linear-gradient(60deg, rgba(255,255,255,0.65) 0 20%, transparent 20% 45%), linear-gradient(120deg, rgba(210,180,120,0.3) 0 14%, transparent 14% 100%)",
    },
    formationStory: "Calcium carbonate came out of water in caves, seas and veins, growing crystals that split along three slanted planes.",
    realWorldUse: "The main ingredient of limestone and marble, and used in cement, antacids and soil conditioner.",
  },
];
