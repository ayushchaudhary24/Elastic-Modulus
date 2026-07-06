// Values taken from the user-provided nanoindentation_extracted_values.xlsx.
// The workbook provides peak and final readings only; partial-unload readings
// are intentionally not fabricated in the simulation.
const materialData = {
  "UHMWPE": {
    sheet: "Extracted Values",
    color: 0xb8b8b8,
    hardness: 0.078413,
    elasticModulus: 1.36848,
    graphImage: "img/UHMWPE.png",
    maxLoad: 16.45,
    maxDisplacement: 74.55,
    finalDisplacement: 46.15,
    sourceImage: "UHMWPE(1).png",
    readingNote: "Peak and curve endpoints estimated from plot axes",
    knownReadings: [
      { label: "Maximum load", load: 16.45, depth: 74.55 },
      { label: "Final displacement hf", load: 0, depth: 46.15 }
    ],
    loadPoints: [[74.55, 16.45]],
    unloadPoints: [[46.15, 0]]
  },
  "UHMWPE-2Al2O3": {
    sheet: "Extracted Values",
    color: 0x6699ff,
    hardness: 0.069583,
    elasticModulus: 1.625171,
    graphImage: "img/UHMWPE-2Al2O3.png",
    maxLoad: 16.71,
    maxDisplacement: 78.97,
    finalDisplacement: 57.5,
    sourceImage: "UHMWPE-2Al2O3(1).png",
    readingNote: "Peak and curve endpoints estimated from plot axes",
    knownReadings: [
      { label: "Maximum load", load: 16.71, depth: 78.97 },
      { label: "Final displacement hf", load: 0, depth: 57.5 }
    ],
    loadPoints: [[78.97, 16.71]],
    unloadPoints: [[57.5, 0]]
  },
  "UHMWPE-5Al2O3": {
    sheet: "Extracted Values",
    color: 0xff9933,
    hardness: 0.071012,
    elasticModulus: 1.14568,
    graphImage: "img/UHMWPE-5Al2O3.png",
    maxLoad: 15.08,
    maxDisplacement: 77.6,
    finalDisplacement: 37.36,
    sourceImage: "UHMWPE-5Al2O3(1).png",
    readingNote: "Peak and curve endpoints estimated from plot axes",
    knownReadings: [
      { label: "Maximum load", load: 15.08, depth: 77.6 },
      { label: "Final displacement hf", load: 0, depth: 37.36 }
    ],
    loadPoints: [[77.6, 15.08]],
    unloadPoints: [[37.36, 0]]
  }
};

const materialGraphImages = Object.fromEntries(
  Object.entries(materialData).map(([materialName, data]) => [materialName, data.graphImage])
);
