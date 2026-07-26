```mermaid
flowchart LR
  createMapPageContainer["createMapPageContainer()"]
  MapPage["MapPage()"]
  createMapContainer["createMapContainer()"]
  MapContainer["MapContainer()"]
  MapView["MapView()"]
  createUseMapViewModel["createUseMapViewModel()"]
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

  createMapPageContainer --> MapPage
  createMapContainer --> MapContainer
  createUseMapViewModel --> useMapViewModel
  MapPage --> MapContainer
  MapContainer --> MapView
  MapContainer --> useMapViewModel
  useMapViewModel --> initializeMap
  initializeMap --> createMap
  initializeMap --> onMapLoad
  initializeMap --> addNavigationControl
  initializeMap --> removeInitializedMap
  onMapLoad --> initializeBaseMapPresentation
  initializeBaseMapPresentation --> applyMapLabelStyles
  applyMapLabelStyles --> resolveMapLabelZoomRange
  removeInitializedMap --> removeMap

  MapContainer -. mapContainerRef .-> MapView
  MapContainer -. mapContainerRef .-> useMapViewModel
  createMap -. map .-> onMapLoad
  createMap -. map .-> addNavigationControl
  createMap -. map .-> applyMapLabelStyles
  createMap -. map .-> removeMap
  resolveMapLabelZoomRange -. zoomRange .-> applyMapLabelStyles
```
