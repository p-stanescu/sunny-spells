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
  axiosGet["axios.get()"]
  safeParse["safeParse()"]
  objectValues["Object.values()"]
  createNationalParkBoundaryFeatureCollection["createNationalParkBoundaryFeatureCollection()"]
  createGeoJsonFeature["createGeoJsonFeature()"]
  createGeoJsonFeatureCollection["createGeoJsonFeatureCollection()"]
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
  getNationalParkBoundaries --> axiosGet
  getNationalParkBoundaries --> safeParse
  MapPage --> useDisplayNationalParkBoundaries
  useDisplayNationalParkBoundaries --> useEffectBoundary
  useDisplayNationalParkBoundaries --> createNationalParkBoundaryFeatureCollection
  createNationalParkBoundaryFeatureCollection --> objectValues
  createNationalParkBoundaryFeatureCollection --> createGeoJsonFeature
  createNationalParkBoundaryFeatureCollection --> createGeoJsonFeatureCollection
  useEffectBoundary --> applyNationalParkBoundaries
  applyNationalParkBoundaries --> getSource
  applyNationalParkBoundaries --> addSource
  applyNationalParkBoundaries --> addLayer
  useDisplayTemperaturePoints --> useQuery
  useQuery --> getTemperatureData
  getTemperatureData --> axiosGet
  getTemperatureData --> safeParse
  MapPage --> useDisplayTemperaturePoints
  useDisplayTemperaturePoints --> useEffectTemperature
  useDisplayTemperaturePoints --> createTemperaturePointFeatureCollection
  useEffectTemperature --> applyTemperaturePoints
  applyTemperaturePoints --> getSource
  applyTemperaturePoints --> isTemperaturePointSource
  applyTemperaturePoints --> setData
  applyTemperaturePoints --> createTemperaturePointCircleLayer
  applyTemperaturePoints --> createTemperaturePointLabelLayer
  applyTemperaturePoints --> addSource
  applyTemperaturePoints --> addLayer
  createTemperaturePointFeatureCollection --> objectValues
  createTemperaturePointFeatureCollection --> createTemperaturePointFeaturesForPark
  createTemperaturePointFeatureCollection --> createGeoJsonFeatureCollection
  createTemperaturePointFeaturesForPark --> createTemperaturePointFeature
  createTemperaturePointFeature --> MathRound
  createTemperaturePointFeature --> createGeoJsonFeature
  createTemperaturePointCircleLayer --> createPopulationRankFilter
  createTemperaturePointLabelLayer --> createPopulationRankFilter

  mountMap -. mountedMap .-> useEffectMap
  useEffectMap -. mountedMap .-> unmountMap
  mapLoadListener -. initializedMap .-> useState
  useState -. initializedMap .-> useMapViewModel
  useMapViewModel -. initializedMap .-> MapPage
  useMapViewModel -. mapContainerRef .-> MapPage
  axiosGet -. responseData .-> safeParse
  safeParse -. nationalParks .-> getNationalParkBoundaries
  getNationalParkBoundaries -. nationalParks .-> useQuery
  MapPage -. initializedMap .-> useDisplayNationalParkBoundaries
  useQuery -. nationalParks .-> useDisplayNationalParkBoundaries
  objectValues -. nationalParkList .-> createNationalParkBoundaryFeatureCollection
  createGeoJsonFeature -. boundaryFeature .-> createNationalParkBoundaryFeatureCollection
  createNationalParkBoundaryFeatureCollection -. boundaryFeatures .-> createGeoJsonFeatureCollection
  createGeoJsonFeatureCollection -. nationalParkBoundaryFeatureCollection .-> useDisplayNationalParkBoundaries
  useDisplayNationalParkBoundaries -. initializedMap .-> applyNationalParkBoundaries
  useDisplayNationalParkBoundaries -. nationalParkBoundaryFeatureCollection .-> applyNationalParkBoundaries
  applyNationalParkBoundaries -. nationalParkBoundaryFeatureCollection .-> addSource
  useDisplayNationalParkBoundaries -. boundaryRequestState .-> MapPage
  getTemperatureData -. temperatureData .-> useQuery
  MapPage -. initializedMap .-> useDisplayTemperaturePoints
  useQuery -. temperatureData .-> useDisplayTemperaturePoints
  useDisplayTemperaturePoints -. temperatureData .-> createTemperaturePointFeatureCollection
  useDisplayTemperaturePoints -. initializedMap .-> applyTemperaturePoints
  createTemperaturePointFeatureCollection -. temperaturePointFeatureCollection .-> applyTemperaturePoints
  createGeoJsonFeature -. temperaturePointFeature .-> createTemperaturePointFeature
  createTemperaturePointFeature -. temperaturePointFeature .-> createTemperaturePointFeaturesForPark
  createTemperaturePointFeaturesForPark -. temperaturePointFeatures .-> createTemperaturePointFeatureCollection
  createTemperaturePointFeatureCollection -. temperaturePointFeatures .-> createGeoJsonFeatureCollection
  createGeoJsonFeatureCollection -. featureCollection .-> createTemperaturePointFeatureCollection
  applyTemperaturePoints -. temperaturePointFeatureCollection .-> addSource
  applyTemperaturePoints -. temperaturePointFeatureCollection .-> setData
```
