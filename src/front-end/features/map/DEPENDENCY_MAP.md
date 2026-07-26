```mermaid
flowchart LR
  MapPage["MapPage()"]
  useMapViewModel["useMapViewModel()"]
  initializeMap["initializeMap()"]
  createMap["createMap()"]
  onMapLoad["onMapLoad()"]
  initializeBaseMapPresentation["initializeBaseMapPresentation()"]
  applyMapLabelStyles["applyMapLabelStyles()"]
  resolveMapLabelZoomRange["resolveMapLabelZoomRange()"]
  addNavigationControl["addNavigationControl()"]
  removeInitializedMap["removeInitializedMap()"]
  removeMap["removeMap()"]

  MapPage --> useMapViewModel
  useMapViewModel --> initializeMap
  initializeMap --> createMap
  initializeMap --> onMapLoad
  initializeMap --> addNavigationControl
  initializeMap --> removeInitializedMap
  onMapLoad --> initializeBaseMapPresentation
  initializeBaseMapPresentation --> applyMapLabelStyles
  applyMapLabelStyles --> resolveMapLabelZoomRange
  removeInitializedMap --> removeMap

  useMapViewModel -. mapViewModel .-> MapPage
  useMapViewModel -. mapContainerRef .-> initializeMap
  createMap -. map .-> onMapLoad
  createMap -. map .-> addNavigationControl
  createMap -. map .-> applyMapLabelStyles
  createMap -. map .-> removeMap
  resolveMapLabelZoomRange -. zoomRange .-> applyMapLabelStyles
```
