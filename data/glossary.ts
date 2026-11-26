export interface GlossaryEntry {
  id: string;
  term: string;
  definition: string;
  /** Words in running text that should link to this entry (case-insensitive). */
  match: string[];
}

export const GLOSSARY: GlossaryEntry[] = [
  { id: "magma", term: "Magma", match: ["magma"], definition: "Molten rock that is still underground." },
  { id: "lava", term: "Lava", match: ["lava"], definition: "Molten rock that has erupted onto the surface. It's the same stuff as magma, just in a different place." },
  { id: "foliation", term: "Foliation", match: ["foliation", "foliated"], definition: "The stripes or sheets that appear when a rock's minerals are squeezed into parallel lines." },
  { id: "stratigraphy", term: "Stratigraphy", match: ["stratigraphy"], definition: "The study of rock layers and the order in which they formed." },
  { id: "mohs", term: "Mohs scale", match: ["mohs scale", "mohs"], definition: "A 1-to-10 ranking of mineral hardness, from soft talc (1) to diamond (10)." },
  { id: "weathering", term: "Weathering", match: ["weathering"], definition: "The slow breaking down of rock by rain, wind, ice and plant roots, right where it sits." },
  { id: "erosion", term: "Erosion", match: ["erosion", "eroded"], definition: "When water, wind or ice picks up broken bits of rock and carries them somewhere else." },
  { id: "clastic", term: "Clastic", match: ["clastic"], definition: "Made of broken pieces of older rock, like the sand grains in sandstone." },
  { id: "tectonic-plates", term: "Tectonic plates", match: ["tectonic plates"], definition: "The giant slabs, some thousands of kilometers wide, that Earth's outer shell is cracked into." },
  { id: "sediment", term: "Sediment", match: ["sediment", "sediments"], definition: "Loose bits of rock, sand, mud or shells that settle out in layers." },
  { id: "cleavage", term: "Cleavage", match: ["cleavage"], definition: "How a mineral splits along flat, smooth surfaces instead of breaking randomly." },
  { id: "subduction", term: "Subduction", match: ["subduction"], definition: "When one tectonic plate slides beneath another and sinks into the hot interior." },
];

export const GLOSSARY_BY_ID: Record<string, GlossaryEntry> = Object.fromEntries(GLOSSARY.map((e) => [e.id, e]));
