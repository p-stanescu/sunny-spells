```mermaid
flowchart LR
  MapPage["MapPage()"]
  useMapViewModel["useMapViewModel()"]
  useRef["useRef()"]
  useEffect["useEffect()"]
  mountMapInContainer["mountMapInContainer()"]
  mountedMapRef["mountedMapRef"]
  mountMap["mountMap()"]
  createMap["createMap()"]
  MapConstructor["Map()"]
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
  unmountMountedMap["unmountMountedMap()"]
  unmountMap["unmountMap()"]
  mapRemove["map.remove()"]

  MapPage --> useMapViewModel
  useMapViewModel --> useRef
  useMapViewModel --> useEffect
  useEffect --> mountMapInContainer
  mountMapInContainer --> mountMap
  mountMap --> createMap
  createMap --> MapConstructor
  mountMap --> mapOn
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
  useEffect --> unmountMountedMap
  unmountMountedMap --> unmountMap
  unmountMap --> mapRemove

  mountMap -. dependency .-> useMapViewModel
  unmountMap -. dependency .-> useMapViewModel

  useRef -. mapContainerRef .-> useMapViewModel
  useRef -. mountedMapRef .-> useMapViewModel
  useMapViewModel -. mapContainerRef .-> MapPage
  useRef -. mapContainerRef .-> mountMapInContainer
  MapPage -. HTMLDivElement .-> mountMapInContainer

  MapConstructor -. map .-> createMap
  createMap -. map .-> mountMap
  mountMap -. map .-> mapOn
  mountMap -. map .-> addNavigationControl
  mountMap -. map .-> initializeMapPresentation
  mountMap -. mountedMap .-> mountMapInContainer
  mountMapInContainer -. mountedMap .-> mountedMapRef
  mountedMapRef -. mountedMap .-> unmountMountedMap
  unmountMountedMap -. cleanup .-> useEffect
  unmountMountedMap -. map .-> unmountMap
  initializeMapPresentation -. map .-> applyMapLabelStyles

  initializeMapPresentation -. listener .-> mapOn

  MAP_LABEL_STYLES -. labelStyles .-> objectEntries
  objectEntries -. configuredLayerStyles .-> forEach
  forEach -. configuredLayerStyle .-> applyLabelStyle
  applyLabelStyle -. labelStyle .-> resolveMapLabelZoomRange
  resolveMapLabelZoomRange -. mapLabelZoomRange .-> applyLabelStyle
```
