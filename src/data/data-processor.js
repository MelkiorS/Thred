/**
 * Data processor for converting raw data into Cytoscape elements
 */

/**
 * Prepares data for Cytoscape graph
 * @param {Object} data - Raw data containing assets and datapoints
 * @param {Array} data.assets - Array of asset objects
 * @param {Array} data.datapoints - Array of datapoint objects
 * @returns {Array} - Array of Cytoscape elements
 */
export function prepareData(data) {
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

  return elements;
}
