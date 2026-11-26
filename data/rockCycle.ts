export type RockId = "magma" | "igneous" | "sedimentary" | "metamorphic";
export type ProcessId = "cooling" | "weathering" | "heatPressure" | "melting";

export interface Rock {
  id: RockId; label: string; blurb: string; examples: string[];
  x: number; y: number; fill: string; text: string;
}
export interface Transition { from: RockId; to: RockId; example: string }
export interface Process { id: ProcessId; label: string; tagline: string; analogy: string; transitions: Transition[] }

export const ROCKS: Record<RockId, Rock> = {
  magma: {
    id: "magma", label: "Magma", x: 300, y: 62, fill: "#B5502F", text: "#FAF8F3",
    blurb: "Rock so hot it flows. It sits underground; once it erupts, we call it lava.",
    examples: ["Kilauea lava, Hawaii", "The magma chamber under Yellowstone"],
  },
  igneous: {
    id: "igneous", label: "Igneous", x: 510, y: 210, fill: "#566370", text: "#FAF8F3",
    blurb: "Rock born from cooled magma. Slow cooling underground grows big crystals; fast cooling at the surface makes tiny ones.",
    examples: ["Granite (Yosemite's Half Dome)", "Basalt (Iceland's coast)", "Obsidian volcanic glass"],
  },
  sedimentary: {
    id: "sedimentary", label: "Sedimentary", x: 300, y: 358, fill: "#D9B98A", text: "#0E141E",
    blurb: "Rock built from layers of sand, mud and shells that were buried, squeezed and glued together.",
    examples: ["Sandstone (Utah's arches)", "Limestone (Dover's white cliffs)", "Shale (fossil beds)"],
  },
  metamorphic: {
    id: "metamorphic", label: "Metamorphic", x: 90, y: 210, fill: "#1F8A8A", text: "#FAF8F3",
    blurb: "Any rock that was baked and squeezed, without melting, until its minerals rearranged.",
    examples: ["Marble (the Taj Mahal)", "Slate (roof tiles)", "Gneiss (Canadian Shield)"],
  },
};

export const PROCESSES: Process[] = [
  {
    id: "cooling", label: "Cooling",
    tagline: "Molten rock loses heat and locks into crystals.",
    analogy: "Like candle wax hardening after you blow out the flame.",
    transitions: [{ from: "magma", to: "igneous", example: "Lava hits the ocean off Hawaii and becomes black basalt within minutes." }],
  },
  {
    id: "weathering", label: "Weathering & erosion",
    tagline: "Wind, water and ice break rock into pieces and carry them somewhere new, where they pile up.",
    analogy: "Like a river slowly sanding a block of wood into a pile of dust.",
    transitions: [
      { from: "igneous", to: "sedimentary", example: "Granite mountains shed quartz grains that settle into sandstone." },
      { from: "metamorphic", to: "sedimentary", example: "Eroded marble dissolves, and its calcium rebuilds limestone in the sea." },
    ],
  },
  {
    id: "heatPressure", label: "Heat & pressure",
    tagline: "Deep burial or mountain building cooks rock until its minerals reshuffle, short of melting.",
    analogy: "Like baking cookie dough: same ingredients, completely new texture.",
    transitions: [
      { from: "sedimentary", to: "metamorphic", example: "Limestone is squeezed in a collision zone and becomes marble." },
      { from: "igneous", to: "metamorphic", example: "Granite is stretched under pressure into banded gneiss." },
    ],
  },
  {
    id: "melting", label: "Melting",
    tagline: "Temperatures deep underground climb high enough to turn solid rock back into liquid.",
    analogy: "Like an ice cube in a warm drink: the shape is lost, the material remains.",
    transitions: [
      { from: "igneous", to: "magma", example: "Oceanic crust sinks at a subduction zone and melts beneath the Andes." },
      { from: "sedimentary", to: "magma", example: "Deeply buried sandstone sinks past 800°C and melts." },
      { from: "metamorphic", to: "magma", example: "Schist dragged deep into the mantle melts and fuels volcanoes." },
    ],
  },
];
