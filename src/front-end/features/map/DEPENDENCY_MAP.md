```mermaid
flowchart LR
  MapPage["MapPage()"]
  useMapViewModel["useMapViewModel()"]
  useRef["useRef()"]
  useState["useState()"]
  useEffectMap["useEffect()"]
  mountMapInContainer["mountMapInContainer()"]
  unmountMountedMap["unmountMountedMap()"]
  mountMap["mountMap()"]
  createMap["createMap()"]
  MapConstructor["Map()"]
  mapOn["map.on()"]
  initializeMapPresentation["initializeMapPresentation()"]
  applyMapLabelStyles["applyMapLabelStyles()"]
  objectEntries["Object.entries()"]
  configureMapLabelLayer["configureMapLabelLayer()"]
  getLayer["map.getLayer()"]
  setLayoutProperty["map.setLayoutProperty()"]
  resolveMapLabelZoomRange["resolveMapLabelZoomRange()"]
  setLayerZoomRange["map.setLayerZoomRange()"]
  addNavigationControl["addNavigationControl()"]
  NavigationControl["NavigationControl()"]
  addControl["map.addControl()"]
  unmountMap["unmountMap()"]
  mapRemove["map.remove()"]
  useNorthYorkMoorsBoundary["useNorthYorkMoorsBoundary()"]
  useQuery["useQuery()"]
  getNorthYorkMoorsBoundary["getNorthYorkMoorsBoundary()"]
  fetch["fetch()"]
  responseJson["response.json()"]
  safeParse["safeParse()"]
  objectValues["Object.values()"]
  useDisplayNationalParkBoundary["useDisplayNationalParkBoundary()"]
  useEffectBoundary["useEffect()"]
  applyNationalParkBoundary["applyNationalParkBoundary()"]
  getSource["map.getSource()"]
  createNationalParkBoundaryFeatureCollection["createNationalParkBoundaryFeatureCollection()"]
  addSource["map.addSource()"]
  addLayer["map.addLayer()"]

  MapPage --> useMapViewModel
  useMapViewModel --> useRef
  useMapViewModel --> useState
  useMapViewModel --> useEffectMap
  useEffectMap --> mountMapInContainer
  mountMapInContainer --> mountMap
  mountMap --> createMap
  createMap --> MapConstructor
  mountMap --> mapOn
  mapOn --> initializeMapPresentation
  initializeMapPresentation --> applyMapLabelStyles
  applyMapLabelStyles --> objectEntries
  applyMapLabelStyles --> configureMapLabelLayer
  configureMapLabelLayer --> getLayer
  configureMapLabelLayer --> setLayoutProperty
  configureMapLabelLayer --> resolveMapLabelZoomRange
  configureMapLabelLayer --> setLayerZoomRange
  mountMap --> addNavigationControl
  addNavigationControl --> NavigationControl
  addNavigationControl --> addControl
  useEffectMap --> unmountMountedMap
  unmountMountedMap --> unmountMap
  unmountMap --> mapRemove

  MapPage --> useNorthYorkMoorsBoundary
  useNorthYorkMoorsBoundary --> useQuery
  useQuery --> getNorthYorkMoorsBoundary
  getNorthYorkMoorsBoundary --> fetch
  getNorthYorkMoorsBoundary --> responseJson
  getNorthYorkMoorsBoundary --> safeParse
  getNorthYorkMoorsBoundary --> objectValues
  MapPage --> useDisplayNationalParkBoundary
  useDisplayNationalParkBoundary --> useEffectBoundary
  useEffectBoundary --> applyNationalParkBoundary
  applyNationalParkBoundary --> getSource
  applyNationalParkBoundary --> createNationalParkBoundaryFeatureCollection
  applyNationalParkBoundary --> addSource
  applyNationalParkBoundary --> addLayer

  mountMap -. map .-> mountMapInContainer
  mountMapInContainer -. mountedMap .-> unmountMountedMap
  initializeMapPresentation -. loadedMap .-> useState
  useState -. loadedMap .-> useMapViewModel
  useMapViewModel -. loadedMap .-> MapPage
  useMapViewModel -. mapContainerRef .-> MapPage
  MapPage -. mapIsReady .-> useNorthYorkMoorsBoundary
  fetch -. response .-> responseJson
  responseJson -. responseData .-> safeParse
  safeParse -. nationalParks .-> objectValues
  objectValues -. nationalParkBoundary .-> getNorthYorkMoorsBoundary
  getNorthYorkMoorsBoundary -. nationalParkBoundary .-> useQuery
  useQuery -. nationalParkBoundary .-> useNorthYorkMoorsBoundary
  useNorthYorkMoorsBoundary -. nationalParkBoundary .-> MapPage
  MapPage -. loadedMap .-> useDisplayNationalParkBoundary
  MapPage -. nationalParkBoundary .-> useDisplayNationalParkBoundary
  useDisplayNationalParkBoundary -. loadedMap .-> applyNationalParkBoundary
  useDisplayNationalParkBoundary -. nationalParkBoundary .-> applyNationalParkBoundary
  createNationalParkBoundaryFeatureCollection -. featureCollection .-> addSource
```
