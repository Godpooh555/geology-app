export type RockType = "Igneous" | "Sedimentary" | "Metamorphic";
export const ROCK_TYPES: RockType[] = ["Igneous", "Sedimentary", "Metamorphic"];

export interface Specimen {
  id: string;
  name: string;
  rockType: RockType;
  visualClues: [string, string, string]; // easy -> giveaway
  tell: string; // short noun phrase used in feedback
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
};

export const SPECIMENS: Specimen[] = [
  {
    id: "granite", name: "Granite", rockType: "Igneous", tell: "large, visible, interlocking crystals",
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
    id: "basalt", name: "Basalt", rockType: "Igneous", tell: "dark color with crystals too small to see",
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
    id: "obsidian", name: "Obsidian", rockType: "Igneous", tell: "glassy shine with no crystals",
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
    id: "sandstone", name: "Sandstone", rockType: "Sedimentary", tell: "rounded sand grains you can feel",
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
    id: "limestone", name: "Limestone", rockType: "Sedimentary", tell: "fine, chalky texture that fizzes in vinegar",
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
    id: "shale", name: "Shale", rockType: "Sedimentary", tell: "thin crumbly layers of mud",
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
    id: "marble", name: "Marble", rockType: "Metamorphic", tell: "sugary interlocking crystals with swirly veins",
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
    id: "slate", name: "Slate", rockType: "Metamorphic", tell: "hard, smooth flat sheets",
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
    id: "gneiss", name: "Gneiss", rockType: "Metamorphic", tell: "coarse light and dark stripes",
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
];

export type DiagramId = "strata" | "tectonics" | "mohs";

export interface FieldGuide {
  id: string;
  tab: string;
  title: string;
  tagline: string;
  analogy: string;
  ordered: boolean;
  points: { title: string; text: string }[];
  takeaway: string;
  diagram: DiagramId;
}

export const FIELD_GUIDES: FieldGuide[] = [
  {
    id: "stratigraphy", tab: "Layers", title: "How to Read Layers (Stratigraphy)", diagram: "strata", ordered: false,
    tagline: "A cliff face is a stack of pages in Earth's diary.",
    analogy: "Like a pile of laundry: the shirt at the bottom went in first.",
    points: [
      { title: "Bottom is oldest", text: "New sediment lands on top of old, so deeper layers are usually older." },
      { title: "Layers start flat", text: "Mud and sand settle level. A tilted layer was pushed later." },
      { title: "Fossils are clocks", text: "The same fossil in two places means those layers formed in the same era." },
      { title: "Cuts are newer", text: "A crack or a vein of magma must be younger than the layers it slices through." },
    ],
    takeaway: "To read a cliff, start at the bottom and work upward through time.",
  },
  {
    id: "tectonics", tab: "Plates", title: "Why Continents Move (Plate Tectonics)", diagram: "tectonics", ordered: false,
    tagline: "Earth's outer shell is cracked into giant slabs called tectonic plates that creep around.",
    analogy: "Like a cracked eggshell floating on a slowly simmering pot.",
    points: [
      { title: "Pulling apart", text: "Magma rises into the gap and builds new crust, as in Iceland." },
      { title: "Pushing together", text: "One plate crumples up into mountains or dives under the other (subduction), making volcanoes. The Himalayas and Andes are examples." },
      { title: "Sliding past", text: "Plates grind sideways and stick, then snap. This causes earthquakes along faults like the San Andreas." },
      { title: "Slow but sure", text: "Plates move a few centimeters a year, about as fast as your fingernails grow." },
    ],
    takeaway: "Most earthquakes and volcanoes happen at the edges of plates.",
  },
  {
    id: "minerals", tab: "Minerals", title: "5 Tests to ID Any Mineral", diagram: "mohs", ordered: true,
    tagline: "You don't need a lab. A coin, a nail and a tile will get you far.",
    analogy: "Like a detective's checklist: no single clue solves it, but five together do.",
    points: [
      { title: "Scratch test (hardness)", text: "Try to scratch it with your fingernail, a coin, then a steel knife. The first one that works places it on the Mohs scale." },
      { title: "Streak test", text: "Drag it across unglazed tile. The color of the powder can differ from the color of the mineral." },
      { title: "Luster", text: "Does it shine like metal, glass, pearl, or look dull like clay?" },
      { title: "Break pattern", text: "Does it split along flat faces (cleavage) or break in curves and jagged pieces (fracture)?" },
      { title: "Special tricks", text: "Vinegar fizzes on calcite, a magnet grabs magnetite, and halite tastes salty." },
    ],
    takeaway: "Hardness plus streak solves most beginner mysteries.",
  },
];
