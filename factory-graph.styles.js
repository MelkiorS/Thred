/**
 * Cytoscape graph styles configuration
 * Defines visual appearance for nodes, edges, and interactive states
 */
export const FACTORY_GRAPH_STYLES = [
  // Node type: Asset
  {
    selector: 'node[type="asset"]',
    style: {
      'background-color': '#0074D9',
      'background-opacity': 0.15,
      'border-width': 2,
      'border-color': '#0074D9',
      'shape': 'round-rectangle',
      'padding': '20px',
      'label': 'data(label)',
      'text-valign': 'top',
      'text-halign': 'center',
      'font-size': 14,
      'color': '#0074D9',
    },
  },
  
  // Node type: Datapoint
  {
    selector: 'node[type="datapoint"]',
    style: {
      'background-color': '#2ECC40',
      'color': '#fff',
      'width': 60,
      'height': 30,
      'font-size': 10,
      'label': 'data(label)',
      'text-valign': 'center',
      'text-halign': 'center',
    },
  },
  
  // Parent nodes
  {
    selector: ':parent',
    style: {
      'text-valign': 'top',
      'text-halign': 'center',
    },
  },
];
