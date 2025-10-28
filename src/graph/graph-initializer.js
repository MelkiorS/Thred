/**
 * Graph initializer for Cytoscape
 */

import cytoscape from 'cytoscape';
import fcose from 'cytoscape-fcose';
import { FACTORY_GRAPH_STYLES } from '../styles/factory-graph.styles.js';
import { LAYOUT_CONFIG } from '../config/layout-config.js';

// Register the fcose layout extension
cytoscape.use(fcose);

/**
 * Initializes Cytoscape graph
 * @param {string} containerId - ID of the container element
 * @param {Array} elements - Array of Cytoscape elements
 * @returns {cytoscape.Core} - Cytoscape instance
 */
export function initializeGraph(containerId, elements) {
  const cy = cytoscape({
    container: document.getElementById(containerId),
    elements: elements,
    minZoom: 0.0001,
    maxZoom: 10,
    layout: LAYOUT_CONFIG,
    style: FACTORY_GRAPH_STYLES,
  });

  return cy;
}
