```mermaid
flowchart LR
  MapPage["MapPage()"]
  useMapViewModel["useMapViewModel()"]
  useRef["useRef()"]
  useEffect["useEffect()"]
  initializeMap["initializeMap()"]
  createMap["createMap()"]
  MapConstructor["Map()"]
  onMapLoad["onMapLoad()"]
  mapOn["map.on()"]
  initializeBaseMapPresentation["initializeBaseMapPresentation()"]
  applyMapLabelStyles["applyMapLabelStyles()"]
  objectEntries["Object.entries()"]
  forEach["forEach()"]
  applyLabelStyle["applyLabelStyle()"]
  getLayer["map.getLayer()"]
  Boolean["Boolean()"]
  setLayoutProperty["map.setLayoutProperty()"]
  resolveMapLabelZoomRange["resolveMapLabelZoomRange()"]
  setLayerZoomRange["map.setLayerZoomRange()"]
  addNavigationControl["addNavigationControl()"]
  NavigationControl["NavigationControl()"]
  addControl["map.addControl()"]
  removeInitializedMap["removeInitializedMap()"]
  removeMap["removeMap()"]
  mapRemove["map.remove()"]

  MapPage --> useMapViewModel
  useMapViewModel --> useRef
  useMapViewModel --> useEffect
  useEffect --> initializeMap
  initializeMap --> createMap
  createMap --> MapConstructor
  initializeMap --> onMapLoad
  onMapLoad --> mapOn
  mapOn -->|"loadEvent"| initializeBaseMapPresentation
  initializeBaseMapPresentation --> applyMapLabelStyles
  applyMapLabelStyles --> objectEntries
  objectEntries --> forEach
  forEach --> applyLabelStyle
  applyLabelStyle --> getLayer
  applyLabelStyle --> Boolean
  applyLabelStyle --> setLayoutProperty
  applyLabelStyle --> resolveMapLabelZoomRange
  applyLabelStyle --> setLayerZoomRange
  initializeMap --> addNavigationControl
  addNavigationControl --> NavigationControl
  addNavigationControl --> addControl
  useEffect --> removeInitializedMap
  removeInitializedMap --> removeMap
  removeMap --> mapRemove

  createMap -. createMap .-> mapLibreMapLifecycleAdapter
  onMapLoad -. onMapLoad .-> mapLibreMapLifecycleAdapter
  addNavigationControl -. addNavigationControl .-> mapLibreMapLifecycleAdapter
  removeMap -. removeMap .-> mapLibreMapLifecycleAdapter
  applyMapLabelStyles -. applyMapLabelStyles .-> mapLibreMapLifecycleAdapter
  mapLibreMapLifecycleAdapter -. dependencies .-> useMapViewModel

  useRef -. mapContainerRef .-> useMapViewModel
  useMapViewModel -. mapContainerRef .-> MapPage
  useRef -. mapContainerRef .-> initializeMap
  MapPage -. HTMLDivElement .-> initializeMap

  MapConstructor -. map .-> createMap
  createMap -. map .-> initializeMap
  initializeMap -. map .-> onMapLoad
  initializeMap -. map .-> addNavigationControl
  initializeMap -. map .-> initializeBaseMapPresentation
  initializeMap -. map .-> removeInitializedMap
  initializeMap -. removeInitializedMap .-> useEffect
  initializeBaseMapPresentation -. map .-> applyMapLabelStyles

  initializeBaseMapPresentation -. listener .-> onMapLoad
  onMapLoad -. listener .-> mapOn

  MAP_LABEL_STYLES -. labelStyles .-> objectEntries
  objectEntries -. configuredLayerStyles .-> forEach
  forEach -. configuredLayerStyle .-> applyLabelStyle
  applyLabelStyle -. labelStyle .-> resolveMapLabelZoomRange
  resolveMapLabelZoomRange -. mapLabelZoomRange .-> applyLabelStyle
```
