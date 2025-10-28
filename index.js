import cytoscape from 'cytoscape';
// import data from './assets-data.js';
import data from './assets-less-data.js';
import { FACTORY_GRAPH_STYLES } from './factory-graph.styles.js';

const elements = [];

data.assets.forEach((asset) => {
  elements.push({
    data: {
      id: asset.id,
      label: asset.name,
      parent: asset.assetId ?? undefined,
      type: 'asset',
    },
    position: {
      x: asset.x,
      y: asset.y,
    },
  });
});

data.datapoints.forEach((dp) => {
  elements.push({
    data: {
      id: dp.id,
      label: dp.name,
      type: 'datapoint',
      parent: dp.assetId,
    },
    position: {
      x: dp.x,
      y: dp.y,
    },
  });
});

console.log(`Total elements: ${elements.length}`);

const cy = cytoscape({
  container: document.getElementById('cy'),
  elements: elements,
  minZoom: 0.0001,
  maxZoom: 10,
  layout: {
    name: 'preset',
  },
  style: FACTORY_GRAPH_STYLES,
});

cy.fit();
console.log('Graph rendered!');
