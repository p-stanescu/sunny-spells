```mermaid
flowchart LR
  MapPage["MapPage()"]
  useMapViewModel["useMapViewModel()"]
  useRef["useRef()"]
  useEffect["useEffect()"]
  mountMapInContainer["mountMapInContainer()"]
  mountMap["mountMap()"]
  createMap["createMap()"]
  MapConstructor["Map()"]
  onMapLoad["onMapLoad()"]
  mapOn["map.on()"]
  initializeMapPresentation["initializeMapPresentation()"]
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
  unmountMap["unmountMap()"]
  removeMap["removeMap()"]
  mapRemove["map.remove()"]

  MapPage --> useMapViewModel
  useMapViewModel --> useRef
  useMapViewModel --> useEffect
  useEffect --> mountMapInContainer
  mountMapInContainer --> mountMap
  mountMap --> createMap
  createMap --> MapConstructor
  mountMap --> onMapLoad
  onMapLoad --> mapOn
  mapOn -->|"loadEvent"| initializeMapPresentation
  initializeMapPresentation --> applyMapLabelStyles
  applyMapLabelStyles --> objectEntries
  objectEntries --> forEach
  forEach --> applyLabelStyle
  applyLabelStyle --> getLayer
  applyLabelStyle --> Boolean
  applyLabelStyle --> setLayoutProperty
  applyLabelStyle --> resolveMapLabelZoomRange
  applyLabelStyle --> setLayerZoomRange
  mountMap --> addNavigationControl
  addNavigationControl --> NavigationControl
  addNavigationControl --> addControl
  useEffect --> unmountMap
  unmountMap --> removeMap
  removeMap --> mapRemove

  mountMap -. mountMap .-> mapLibreMapLifecycleAdapter
  mapLibreMapLifecycleAdapter -. dependencies .-> useMapViewModel

  useRef -. mapContainerRef .-> useMapViewModel
  useMapViewModel -. mapContainerRef .-> MapPage
  useRef -. mapContainerRef .-> mountMapInContainer
  MapPage -. HTMLDivElement .-> mountMapInContainer

  MapConstructor -. map .-> createMap
  createMap -. map .-> mountMap
  mountMap -. map .-> onMapLoad
  mountMap -. map .-> addNavigationControl
  mountMap -. map .-> initializeMapPresentation
  mountMap -. map .-> unmountMap
  mountMap -. unmountMap .-> mountMapInContainer
  mountMapInContainer -. unmountMap .-> useEffect
  initializeMapPresentation -. map .-> applyMapLabelStyles

  initializeMapPresentation -. listener .-> onMapLoad
  onMapLoad -. listener .-> mapOn

  MAP_LABEL_STYLES -. labelStyles .-> objectEntries
  objectEntries -. configuredLayerStyles .-> forEach
  forEach -. configuredLayerStyle .-> applyLabelStyle
  applyLabelStyle -. labelStyle .-> resolveMapLabelZoomRange
  resolveMapLabelZoomRange -. mapLabelZoomRange .-> applyLabelStyle
```
