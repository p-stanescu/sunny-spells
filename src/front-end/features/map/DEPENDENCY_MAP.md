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
  useNationalParkBoundaries["useNationalParkBoundaries()"]
  useQuery["useQuery()"]
  getNationalParkBoundaries["getNationalParkBoundaries()"]
  fetch["fetch()"]
  responseJson["response.json()"]
  safeParse["safeParse()"]
  objectValues["Object.values()"]
  selectNationalParkBoundaries["selectNationalParkBoundaries()"]
  useDisplayNationalParkBoundaries["useDisplayNationalParkBoundaries()"]
  useEffectBoundary["useEffect()"]
  applyNationalParkBoundaries["applyNationalParkBoundaries()"]
  getSource["map.getSource()"]
  createNationalParkBoundaryFeatureCollection["createNationalParkBoundaryFeatureCollection()"]
  addSource["map.addSource()"]
  addLayer["map.addLayer()"]
  useTemperatureData["useTemperatureData()"]
  getTemperatureData["getTemperatureData()"]
  useDisplayTemperaturePoints["useDisplayTemperaturePoints()"]
  useEffectTemperature["useEffect()"]
  applyTemperaturePoints["applyTemperaturePoints()"]
  isTemperaturePointSource["isTemperaturePointSource()"]
  setData["source.setData()"]
  createTemperaturePointFeatureCollection["createTemperaturePointFeatureCollection()"]
  createTemperaturePointFeaturesForPark["createTemperaturePointFeaturesForPark()"]
  createTemperaturePointFeature["createTemperaturePointFeature()"]
  MathRound["Math.round()"]
  createTemperaturePointCircleLayer["createTemperaturePointCircleLayer()"]
  createTemperaturePointLabelLayer["createTemperaturePointLabelLayer()"]
  createPopulationRankFilter["createPopulationRankFilter()"]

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

  MapPage --> useNationalParkBoundaries
  useNationalParkBoundaries --> useQuery
  useQuery --> getNationalParkBoundaries
  getNationalParkBoundaries --> fetch
  getNationalParkBoundaries --> responseJson
  getNationalParkBoundaries --> safeParse
  getNationalParkBoundaries --> selectNationalParkBoundaries
  selectNationalParkBoundaries --> objectValues
  MapPage --> useDisplayNationalParkBoundaries
  useDisplayNationalParkBoundaries --> useEffectBoundary
  useEffectBoundary --> applyNationalParkBoundaries
  applyNationalParkBoundaries --> getSource
  applyNationalParkBoundaries --> createNationalParkBoundaryFeatureCollection
  applyNationalParkBoundaries --> addSource
  applyNationalParkBoundaries --> addLayer
  MapPage --> useTemperatureData
  useTemperatureData --> useQuery
  useQuery --> getTemperatureData
  getTemperatureData --> fetch
  getTemperatureData --> responseJson
  getTemperatureData --> safeParse
  MapPage --> useDisplayTemperaturePoints
  useDisplayTemperaturePoints --> useEffectTemperature
  useEffectTemperature --> applyTemperaturePoints
  applyTemperaturePoints --> createTemperaturePointFeatureCollection
  applyTemperaturePoints --> getSource
  applyTemperaturePoints --> isTemperaturePointSource
  applyTemperaturePoints --> setData
  applyTemperaturePoints --> createTemperaturePointCircleLayer
  applyTemperaturePoints --> createTemperaturePointLabelLayer
  applyTemperaturePoints --> addSource
  applyTemperaturePoints --> addLayer
  createTemperaturePointFeatureCollection --> objectValues
  createTemperaturePointFeatureCollection --> createTemperaturePointFeaturesForPark
  createTemperaturePointFeaturesForPark --> createTemperaturePointFeature
  createTemperaturePointFeature --> MathRound
  createTemperaturePointCircleLayer --> createPopulationRankFilter
  createTemperaturePointLabelLayer --> createPopulationRankFilter

  mountMap -. map .-> mountMapInContainer
  mountMapInContainer -. mountedMap .-> unmountMountedMap
  initializeMapPresentation -. loadedMap .-> useState
  useState -. loadedMap .-> useMapViewModel
  useMapViewModel -. loadedMap .-> MapPage
  useMapViewModel -. mapContainerRef .-> MapPage
  MapPage -. mapIsReady .-> useNationalParkBoundaries
  fetch -. response .-> responseJson
  responseJson -. responseData .-> safeParse
  safeParse -. nationalParks .-> selectNationalParkBoundaries
  objectValues -. nationalParkList .-> selectNationalParkBoundaries
  selectNationalParkBoundaries -. nationalParkBoundaries .-> getNationalParkBoundaries
  getNationalParkBoundaries -. nationalParkBoundaries .-> useQuery
  useQuery -. nationalParkBoundaries .-> useNationalParkBoundaries
  useNationalParkBoundaries -. nationalParkBoundaries .-> MapPage
  MapPage -. loadedMap .-> useDisplayNationalParkBoundaries
  MapPage -. nationalParkBoundaries .-> useDisplayNationalParkBoundaries
  useDisplayNationalParkBoundaries -. loadedMap .-> applyNationalParkBoundaries
  useDisplayNationalParkBoundaries -. nationalParkBoundaries .-> applyNationalParkBoundaries
  createNationalParkBoundaryFeatureCollection -. featureCollection .-> addSource
  useNationalParkBoundaries -. boundaryRequestState .-> MapPage
  MapPage -. boundaryRequestHasSettled .-> useTemperatureData
  getTemperatureData -. temperatureData .-> useQuery
  useQuery -. temperatureData .-> useTemperatureData
  useTemperatureData -. temperatureData .-> MapPage
  MapPage -. loadedMap .-> useDisplayTemperaturePoints
  MapPage -. temperatureData .-> useDisplayTemperaturePoints
  useDisplayTemperaturePoints -. loadedMap .-> applyTemperaturePoints
  useDisplayTemperaturePoints -. temperatureData .-> applyTemperaturePoints
  createTemperaturePointFeature -. temperaturePointFeature .-> createTemperaturePointFeaturesForPark
  createTemperaturePointFeaturesForPark -. temperaturePointFeatures .-> createTemperaturePointFeatureCollection
  createTemperaturePointFeatureCollection -. featureCollection .-> addSource
  createTemperaturePointFeatureCollection -. featureCollection .-> setData
```
