export type DiagramId = "thailand" | "minerals" | "rocks" | "paleo" | "strata";

export interface Topic {
  id: string;
  tab: string;
  title: string;
  tagline: string;
  analogy: string;
  points: { title: string; text: string }[];
  takeaway: string;
  diagram: DiagramId;
  /** Wikimedia Commons file name (underscores). Resolved by commonsUrl() in rockLabData.ts */
  photo: { file: string; caption: string };
}

export const TOPICS: Topic[] = [
  {
    id: "thailand", tab: "Thailand", title: "Stratigraphy of Thailand", diagram: "thailand",
    tagline: "Thailand is a patchwork of two ancient continental blocks stitched together, then buried under younger rock.",
    analogy: "Like two quilts sewn along a seam, then covered with newer blankets.",
    points: [
      { title: "Two terranes", text: "The west belongs to Shan-Thai (also called Sibumasu) and the east to Indochina. Each was a separate terrane that drifted on its own until the ocean between them closed roughly 250 to 200 million years ago. Slivers of that old ocean floor survive in the Nan–Uttaradit and Sa Kaeo suture zones." },
      { title: "Permian limestone", text: "Warm, shallow Permian seas grew reefs and shell beds that are now the thick limestones of the Ratburi and Saraburi Groups, full of tiny fusulinid fossils. Rain slowly dissolves them into karst: the towers of Krabi and Phang Nga Bay, and caves across the country." },
      { title: "Khorat Group red beds", text: "Rivers and floodplains across the Khorat Plateau laid down sandstone and mudstone, mostly in the Jurassic and Cretaceous. Iron oxide stains them red. They hold dinosaur bones, such as Phuwiangosaurus at Phu Wiang, and are capped by thick rock salt of the Maha Sarakham Formation." },
      { title: "Cenozoic basins", text: "Later, Thailand stretched and cracked into basins. Lakes in them trapped plants that became lignite, as at Mae Moh in Lampang (Miocene), and oil and gas collected in basins such as Fang and offshore in the Gulf of Thailand." },
    ],
    takeaway: "Four chapters: a terrane collision, limestone seas, red river beds, then lignite and petroleum basins.",
    photo: { file: "Phang_Nga_Bay.jpg", caption: "Karst limestone islands in Phang Nga Bay" },
  },
  {
    id: "minerals", tab: "Minerals", title: "Minerals", diagram: "minerals",
    tagline: "A mineral is a natural solid with a fixed chemistry and an orderly crystal structure.",
    analogy: "Like a recipe plus a stacking pattern: carbon stacked one way is diamond, another way is pencil graphite.",
    points: [
      { title: "Crystal systems", text: "Atoms stack into seven basic shapes: cubic, tetragonal, orthorhombic, hexagonal, trigonal, monoclinic and triclinic. Pyrite grows cubes, quartz grows six-sided prisms and calcite grows slanted boxes called rhombs." },
      { title: "Diagnostic properties", text: "Check hardness (Mohs scale), streak (the color of its powder), luster (metallic, glassy, pearly or dull) and how it breaks. Color alone misleads: quartz comes in many colors." },
      { title: "Cleavage vs. fracture", text: "Cleavage means splitting along flat, mirror-like faces, like mica sheets or calcite rhombs. Fracture means breaking along irregular or curved surfaces, like the shell-shaped chips of quartz." },
      { title: "Four groups to know", text: "Silicates (quartz, feldspar, mica) make up most of the crust. Carbonates (calcite, dolomite) fizz in acid. Oxides (hematite, magnetite) are major iron ores. Sulfides (pyrite, galena) are metallic and supply many metals." },
    ],
    takeaway: "Test hardness first, then streak, then how it breaks.",
    photo: { file: "Pyrite_from_Ampliación_a_Victoria_Mine,_Navajún,_La_Rioja,_Spain.jpg", caption: "Pyrite crystals: cubes with a brassy shine" },
  },
  {
    id: "rocks", tab: "Rocks", title: "Rocks", diagram: "rocks",
    tagline: "A rock is a recipe of minerals plus a story about how they were put together.",
    analogy: "Igneous rocks are frozen, sedimentary rocks are stacked, metamorphic rocks are baked.",
    points: [
      { title: "Igneous: plutonic vs. volcanic", text: "Plutonic rocks cool slowly underground, so crystals grow big (granite). Volcanic rocks cool fast at the surface, so crystals are tiny or absent (basalt, obsidian)." },
      { title: "Bowen's reaction series", text: "As magma cools, minerals crystallize in a predictable order: olivine and calcium-rich feldspar first, then pyroxene and amphibole, with quartz and mica last. That is why basalt is dark and granite is light." },
      { title: "Sedimentary: three kinds", text: "Clastic rocks are cemented fragments (sandstone, shale). Chemical rocks form when minerals come out of water (rock salt). Biochemical rocks are built from shells and skeletons (many limestones)." },
      { title: "Metamorphic: foliated or not", text: "Foliated rocks show stripes or sheets from directed pressure, going from slate to schist to gneiss as grade rises. Non-foliated rocks such as marble have interlocking crystals. Index minerals like chlorite, garnet and sillimanite reveal how hot a rock got." },
    ],
    takeaway: "Crystal size tells cooling speed; grains and layers tell sedimentary; stripes tell squeezing.",
    photo: { file: "Montblanc_granite_phenocrysts.JPG", caption: "Granite with large feldspar crystals (coin for scale)" },
  },
  {
    id: "paleo", tab: "Paleontology", title: "Paleontology", diagram: "paleo",
    tagline: "Fossils are the diary entries life left behind in rock.",
    analogy: "A fossil is a footprint turned to stone: the animal is gone, but its shape remains.",
    points: [
      { title: "How fossils form", text: "Most animals rot or get eaten, so quick burial matters. Permineralization fills the tiny pores of bone or wood with minerals. Molds and casts form when a shell dissolves and the hollow fills in. Amber traps insects in tree resin." },
      { title: "Index fossils", text: "Index fossils lived briefly but spread widely, so they date the layer they sit in. Trilobites mark the early Paleozoic, fusulinids mark Carboniferous and Permian limestones like Thailand's Ratburi and Saraburi Groups, and ammonites divide the Jurassic and Cretaceous into fine slices." },
      { title: "Five mass extinctions", text: "Life crashed at the end of the Ordovician, in the Late Devonian, at the end of the Permian (the worst, with around 80% or more of marine species lost), at the end of the Triassic, and at the end of the Cretaceous, when non-bird dinosaurs and ammonites vanished." },
      { title: "Thailand's record", text: "Permian fusulinid limestones, Khorat Group dinosaurs such as Phuwiangosaurus, and Miocene lake deposits at places like Mae Moh that preserve plants all show up in Thailand's rocks." },
    ],
    takeaway: "No fossil in the right layer, no date: index fossils turn rock layers into a calendar.",
    photo: { file: "Trilobite_fossil.jpg", caption: "A trilobite, a classic Paleozoic index fossil" },
  },
  {
    id: "strata", tab: "Stratigraphy", title: "Stratigraphy", diagram: "strata",
    tagline: "Layers are a calendar: read them in order and you can rebuild Earth's history.",
    analogy: "Like peeling old wallpaper: the newest design is on top, and a cut through the wall is newer than the paper it slices.",
    points: [
      { title: "Core rules", text: "Superposition: older layers lie beneath younger ones. Original horizontality: sediment settles flat, so tilted layers were moved later. Cross-cutting: a fault or dike is younger than the rock it cuts." },
      { title: "Unconformities", text: "An unconformity is a surface that hides missing time. Rock was uplifted and eroded, or nothing was deposited, before new layers arrived. Tilted rock under flat rock is an angular unconformity." },
      { title: "Facies changes", text: "Layers of the same age can look different sideways: sand near shore, mud farther out, limestone in clear water. When the sea level rises or falls, these facies shift, so a vertical stack mirrors the lateral pattern." },
      { title: "Relative vs. radiometric", text: "Relative dating puts events in order. Radiometric dating measures decaying isotopes, such as uranium to lead in zircon, to give ages in years. Ash beds and dikes give the dates; sedimentary layers are bracketed between them." },
    ],
    takeaway: "Order first, numbers second: use the rules to sequence, then radiometric dates to anchor.",
    photo: { file: "Siccar_Point_red_capstone_closeup.jpg", caption: "Siccar Point, Scotland: Hutton's famous angular unconformity" },
  },
];
