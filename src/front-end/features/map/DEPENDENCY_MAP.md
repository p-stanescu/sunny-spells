```mermaid
flowchart LR
  MapPage["MapPage()"]
  useMapViewModel["useMapViewModel()"]
  useRef["useRef()"]
  useState["useState()"]
  useEffectMap["useEffect()"]
  mountMap["mountMap()"]
  createMap["createMap()"]
  MapConstructor["Map()"]
  mapOn["map.on()"]
  mapLoadListener["load event callback"]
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
  useQuery["useQuery()"]
  getNationalParkBoundaries["getNationalParkBoundaries()"]
  fetch["fetch()"]
  responseJson["response.json()"]
  safeParse["safeParse()"]
  objectValues["Object.values()"]
  createBoundaryFeatureCollection["createBoundaryFeatureCollection()"]
  useDisplayNationalParkBoundaries["useDisplayNationalParkBoundaries()"]
  useEffectBoundary["useEffect()"]
  applyNationalParkBoundaries["applyNationalParkBoundaries()"]
  getSource["map.getSource()"]
  addSource["map.addSource()"]
  addLayer["map.addLayer()"]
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
  useEffectMap --> mountMap
  mountMap --> createMap
  createMap --> MapConstructor
  mountMap --> mapOn
  mapOn --> mapLoadListener
  mapLoadListener --> applyMapLabelStyles
  applyMapLabelStyles --> objectEntries
  applyMapLabelStyles --> configureMapLabelLayer
  configureMapLabelLayer --> getLayer
  configureMapLabelLayer --> setLayoutProperty
  configureMapLabelLayer --> resolveMapLabelZoomRange
  configureMapLabelLayer --> setLayerZoomRange
  mountMap --> addNavigationControl
  addNavigationControl --> NavigationControl
  addNavigationControl --> addControl
  useEffectMap --> unmountMap
  unmountMap --> mapRemove

  useDisplayNationalParkBoundaries --> useQuery
  useQuery --> getNationalParkBoundaries
  getNationalParkBoundaries --> fetch
  getNationalParkBoundaries --> responseJson
  getNationalParkBoundaries --> safeParse
  getNationalParkBoundaries --> createBoundaryFeatureCollection
  createBoundaryFeatureCollection --> objectValues
  MapPage --> useDisplayNationalParkBoundaries
  useDisplayNationalParkBoundaries --> useEffectBoundary
  useEffectBoundary --> applyNationalParkBoundaries
  applyNationalParkBoundaries --> getSource
  applyNationalParkBoundaries --> addSource
  applyNationalParkBoundaries --> addLayer
  useDisplayTemperaturePoints --> useQuery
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

  mountMap -. mountedMap .-> useEffectMap
  useEffectMap -. mountedMap .-> unmountMap
  mapLoadListener -. initializedMap .-> useState
  useState -. initializedMap .-> useMapViewModel
  useMapViewModel -. initializedMap .-> MapPage
  useMapViewModel -. mapContainerRef .-> MapPage
  fetch -. response .-> responseJson
  responseJson -. responseData .-> safeParse
  safeParse -. nationalParks .-> createBoundaryFeatureCollection
  objectValues -. nationalParkList .-> createBoundaryFeatureCollection
  createBoundaryFeatureCollection -. boundaryFeatureCollection .-> getNationalParkBoundaries
  getNationalParkBoundaries -. boundaryFeatureCollection .-> useQuery
  MapPage -. initializedMap .-> useDisplayNationalParkBoundaries
  useQuery -. boundaryFeatureCollection .-> useDisplayNationalParkBoundaries
  useDisplayNationalParkBoundaries -. initializedMap .-> applyNationalParkBoundaries
  useDisplayNationalParkBoundaries -. boundaryFeatureCollection .-> applyNationalParkBoundaries
  applyNationalParkBoundaries -. boundaryFeatureCollection .-> addSource
  useDisplayNationalParkBoundaries -. boundaryRequestState .-> MapPage
  getTemperatureData -. temperatureData .-> useQuery
  MapPage -. initializedMap .-> useDisplayTemperaturePoints
  useQuery -. temperatureData .-> useDisplayTemperaturePoints
  useDisplayTemperaturePoints -. initializedMap .-> applyTemperaturePoints
  useDisplayTemperaturePoints -. temperatureData .-> applyTemperaturePoints
  createTemperaturePointFeature -. temperaturePointFeature .-> createTemperaturePointFeaturesForPark
  createTemperaturePointFeaturesForPark -. temperaturePointFeatures .-> createTemperaturePointFeatureCollection
  createTemperaturePointFeatureCollection -. featureCollection .-> addSource
  createTemperaturePointFeatureCollection -. featureCollection .-> setData
```
