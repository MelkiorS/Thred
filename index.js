// import data from './assets-data.js';
import data from './assets-less-data.js';
import { prepareData } from './data-processor.js';
import { initializeGraph } from './graph-initializer.js';

const elements = prepareData(data);
console.log(`Total elements: ${elements.length}`);

const cy = initializeGraph('cy', elements);
cy.fit();
console.log('Graph rendered!');
