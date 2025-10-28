/**
 * Layout configuration for Cytoscape graph
 */

export const LAYOUT_CONFIG = {
  name: 'fcose',
  // Quality of layout - higher means better quality but slower
  quality: 'default',
  // Use random positions initially for deterministic layout
  randomize: false,
  // Whether to animate on layout
  animate: false,
  // Duration of animation in ms if animate is true
  animationDuration: 1000,
  // Easing of animation if animate is true
  animationEasing: undefined,
  // Fit the viewport to the graph
  fit: true,
  // Padding around the graph when fitting
  padding: 30,
  // Whether to enable incremental mode
  nodeDimensionsIncludeLabels: true,
  // Ideal edge length
  idealEdgeLength: 100,
  // Divisor to compute edge forces
  edgeElasticity: 0.45,
  // Nesting factor (multiplier) to compute ideal edge length for nested edges
  nestingFactor: 0.1,
  // Gravity force (constant)
  gravity: 0.25,
  // Maximum number of iterations
  numIter: 2500,
  // For enabling tiling
  tile: true,
  // Represents the amount of the vertical space to put between the zero degree members during the tiling operation
  tilingPaddingVertical: 10,
  // Represents the amount of the horizontal space to put between the zero degree members during the tiling operation
  tilingPaddingHorizontal: 10,
  // Gravity range (constant) for compounds
  gravityRangeCompound: 1.5,
  // Gravity force (constant) for compounds
  gravityCompound: 1.0,
  // Gravity range (constant)
  gravityRange: 3.8,
  // Initial cooling factor for incremental layout
  initialEnergyOnIncremental: 0.3,
};
