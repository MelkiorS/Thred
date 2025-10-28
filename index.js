import cytoscape from 'cytoscape';
// import data from './assets-data.js';
import data from './assets-less-data.js';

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
  style: [
    {
      selector: 'node[type="asset"]',
      style: {
        'background-color': '#0074D9',
        'background-opacity': 0.15,
        'border-width': 2,
        'border-color': '#0074D9',
        shape: 'round-rectangle',
        padding: '20px',
        label: 'data(label)',
        'text-valign': 'top',
        'text-halign': 'center',
        'font-size': 14,
        color: '#0074D9',
      },
    },
    {
      selector: 'node[type="datapoint"]',
      style: {
        'background-color': '#2ECC40',
        color: '#fff',
        width: 60,
        height: 30,
        'font-size': 10,
        label: 'data(label)',
        'text-valign': 'center',
        'text-halign': 'center',
      },
    },
    {
      selector: ':parent',
      style: {
        'text-valign': 'top',
        'text-halign': 'center',
      },
    },
  ],
});

cy.fit();
console.log('Graph rendered!');
