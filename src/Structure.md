# Project Structure

## Directory Overview

```
src/
├── config/          # Configuration files
│   └── layout-config.js       # Cytoscape layout configuration
│
├── data/            # Data files and processors
│   ├── assets-data.js         # Full dataset
│   ├── assets-less-data.js    # Reduced dataset
│   └── data-processor.js      # Data transformation logic
│
├── graph/           # Graph initialization and management
│   └── graph-initializer.js   # Cytoscape instance initialization
│
└── styles/          # Styling files
    ├── factory-graph.styles.js # Cytoscape graph styles
    └── style.css               # Global CSS styles
```

## Module Responsibilities

### `/config`
Configuration files for various aspects of the application.
- **layout-config.js**: Contains fcose layout algorithm settings

### `/data`
Data management and transformation.
- **assets-data.js**: Complete dataset with assets and datapoints
- **assets-less-data.js**: Smaller dataset for testing/development
- **data-processor.js**: Transforms raw data into Cytoscape elements

### `/graph`
Graph-related functionality.
- **graph-initializer.js**: Creates and configures Cytoscape instance

### `/styles`
Visual styling for the application.
- **factory-graph.styles.js**: Node and edge styles for Cytoscape
- **style.css**: Global application styles
