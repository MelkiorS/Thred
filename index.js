// import data from './src/data/assets-data.js';
import data from './src/data/assets-less-data.js';
import { prepareData } from './src/data/data-processor.js';
import { initializeGraph } from './src/graph/graph-initializer.js';

const elements = prepareData(data);
console.log(`Total elements: ${elements.length}`);

const cy = initializeGraph('cy', elements);
cy.fit();
console.log('Graph rendered!');
