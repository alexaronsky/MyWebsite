// Image counts from GatorMind's saved clustering results:
// https://github.com/alexaronsky/GatorMind/blob/main/activation_cache/CelebA/set_01/paths.json
// Each of the 5,000 images is assigned to one of five clusters (0 to 4) at each layer.

export const flow = {
  layers: [
    { name: "conv3", label: "Layer 1" },
    { name: "fc1", label: "Layer 2" },
    { name: "fc2", label: "Layer 3" },
  ],

  // Top-to-bottom drawing order of the clusters in each layer, matching the GatorMind dashboard.
  order: [
    [2, 3, 4, 0, 1],
    [0, 1, 2, 3, 4],
    [0, 1, 2, 3, 4],
  ],

  // links[step][from][to] = images moving from one cluster to the next.
  links: [
    [
      [41, 129, 142, 95, 291],
      [1, 168, 20, 580, 122],
      [430, 105, 472, 6, 135],
      [336, 177, 369, 47, 602],
      [159, 130, 180, 49, 214],
    ],
    [
      [762, 4, 0, 199, 2],
      [0, 127, 470, 0, 112],
      [232, 601, 0, 71, 279],
      [0, 0, 639, 0, 138],
      [135, 9, 0, 494, 726],
    ],
  ],

  // The most common route through all three layers.
  traced: { path: [1, 3, 2], images: 499 },
};
