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

  useNationalParkBoundaryData["useNationalParkBoundaryData()"]
  useBoundaryQuery["useQuery()"]
  getNationalParkBoundaries["getNationalParkBoundaries()"]
  boundaryAxiosGet["axios.get()"]
  boundarySafeParse["safeParse()"]
  useNationalParkBoundaryFeatureCollection["useNationalParkBoundaryFeatureCollection()"]
  useBoundaryMemo["useMemo()"]
  createNationalParkBoundaryFeatureCollection["createNationalParkBoundaryFeatureCollection()"]
  boundaryObjectValues["Object.values()"]
  createBoundaryGeoJsonFeature["createGeoJsonFeature()"]
  createBoundaryGeoJsonFeatureCollection["createGeoJsonFeatureCollection()"]
  useDisplayNationalParkBoundaries["useDisplayNationalParkBoundaries()"]
  useEffectBoundary["useEffect()"]
  applyNationalParkBoundaries["applyNationalParkBoundaries()"]
  boundaryGetSource["map.getSource()"]
  boundaryAddSource["map.addSource()"]
  boundaryAddLayer["map.addLayer()"]

  useTemperatureData["useTemperatureData()"]
  useTemperatureQuery["useQuery()"]
  getTemperatureData["getTemperatureData()"]
  temperatureAxiosGet["axios.get()"]
  temperatureSafeParse["safeParse()"]
  useTemperaturePointFeatureCollection["useTemperaturePointFeatureCollection()"]
  useTemperatureMemo["useMemo()"]
  createTemperaturePointFeatureCollection["createTemperaturePointFeatureCollection()"]
  temperatureObjectValues["Object.values()"]
  createTemperaturePointFeaturesForPark["createTemperaturePointFeaturesForPark()"]
  createTemperaturePointFeature["createTemperaturePointFeature()"]
  MathRound["Math.round()"]
  createTemperatureGeoJsonFeature["createGeoJsonFeature()"]
  createTemperatureGeoJsonFeatureCollection["createGeoJsonFeatureCollection()"]
  useDisplayTemperaturePoints["useDisplayTemperaturePoints()"]
  useEffectTemperature["useEffect()"]
  applyTemperaturePoints["applyTemperaturePoints()"]
  temperatureGetSource["map.getSource()"]
  isTemperaturePointSource["isTemperaturePointSource()"]
  setData["source.setData()"]
  createTemperaturePointCircleLayer["createTemperaturePointCircleLayer()"]
  createTemperaturePointLabelLayer["createTemperaturePointLabelLayer()"]
  createPopulationRankFilter["createPopulationRankFilter()"]
  temperatureAddSource["map.addSource()"]
  temperatureAddLayer["map.addLayer()"]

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

  MapPage --> useNationalParkBoundaryData
  useNationalParkBoundaryData --> useBoundaryQuery
  useBoundaryQuery --> getNationalParkBoundaries
  getNationalParkBoundaries --> boundaryAxiosGet
  getNationalParkBoundaries --> boundarySafeParse
  MapPage --> useNationalParkBoundaryFeatureCollection
  useNationalParkBoundaryFeatureCollection --> useBoundaryMemo
  useNationalParkBoundaryFeatureCollection --> createNationalParkBoundaryFeatureCollection
  createNationalParkBoundaryFeatureCollection --> boundaryObjectValues
  createNationalParkBoundaryFeatureCollection --> createBoundaryGeoJsonFeature
  createNationalParkBoundaryFeatureCollection --> createBoundaryGeoJsonFeatureCollection
  MapPage --> useDisplayNationalParkBoundaries
  useDisplayNationalParkBoundaries --> useEffectBoundary
  useEffectBoundary --> applyNationalParkBoundaries
  applyNationalParkBoundaries --> boundaryGetSource
  applyNationalParkBoundaries --> boundaryAddSource
  applyNationalParkBoundaries --> boundaryAddLayer

  MapPage --> useTemperatureData
  useTemperatureData --> useTemperatureQuery
  useTemperatureQuery --> getTemperatureData
  getTemperatureData --> temperatureAxiosGet
  getTemperatureData --> temperatureSafeParse
  MapPage --> useTemperaturePointFeatureCollection
  useTemperaturePointFeatureCollection --> useTemperatureMemo
  useTemperaturePointFeatureCollection --> createTemperaturePointFeatureCollection
  createTemperaturePointFeatureCollection --> temperatureObjectValues
  createTemperaturePointFeatureCollection --> createTemperaturePointFeaturesForPark
  createTemperaturePointFeatureCollection --> createTemperatureGeoJsonFeatureCollection
  createTemperaturePointFeaturesForPark --> createTemperaturePointFeature
  createTemperaturePointFeature --> MathRound
  createTemperaturePointFeature --> createTemperatureGeoJsonFeature
  MapPage --> useDisplayTemperaturePoints
  useDisplayTemperaturePoints --> useEffectTemperature
  useEffectTemperature --> applyTemperaturePoints
  applyTemperaturePoints --> temperatureGetSource
  applyTemperaturePoints --> isTemperaturePointSource
  applyTemperaturePoints --> setData
  applyTemperaturePoints --> createTemperaturePointCircleLayer
  applyTemperaturePoints --> createTemperaturePointLabelLayer
  createTemperaturePointCircleLayer --> createPopulationRankFilter
  createTemperaturePointLabelLayer --> createPopulationRankFilter
  applyTemperaturePoints --> temperatureAddSource
  applyTemperaturePoints --> temperatureAddLayer

  mountMap -. mountedMap .-> useEffectMap
  useEffectMap -. mountedMap .-> unmountMap
  mapLoadListener -. initializedMap .-> useState
  useState -. initializedMap .-> useMapViewModel
  useMapViewModel -. initializedMap .-> MapPage
  useMapViewModel -. mapContainerRef .-> MapPage

  boundaryAxiosGet -. responseData .-> boundarySafeParse
  boundarySafeParse -. nationalParks .-> getNationalParkBoundaries
  getNationalParkBoundaries -. nationalParks .-> useBoundaryQuery
  useBoundaryQuery -. nationalParks .-> useNationalParkBoundaryData
  useNationalParkBoundaryData -. nationalParks .-> MapPage
  MapPage -. nationalParks .-> useNationalParkBoundaryFeatureCollection
  boundaryObjectValues -. nationalParkList .-> createNationalParkBoundaryFeatureCollection
  createBoundaryGeoJsonFeature -. boundaryFeature .-> createNationalParkBoundaryFeatureCollection
  createNationalParkBoundaryFeatureCollection -. boundaryFeatures .-> createBoundaryGeoJsonFeatureCollection
  createBoundaryGeoJsonFeatureCollection -. featureCollection .-> useNationalParkBoundaryFeatureCollection
  useNationalParkBoundaryFeatureCollection -. featureCollection .-> MapPage
  MapPage -. initializedMap .-> useDisplayNationalParkBoundaries
  MapPage -. featureCollection .-> useDisplayNationalParkBoundaries
  useDisplayNationalParkBoundaries -. initializedMap .-> applyNationalParkBoundaries
  useDisplayNationalParkBoundaries -. featureCollection .-> applyNationalParkBoundaries
  applyNationalParkBoundaries -. featureCollection .-> boundaryAddSource

  temperatureAxiosGet -. responseData .-> temperatureSafeParse
  temperatureSafeParse -. temperatureData .-> getTemperatureData
  getTemperatureData -. temperatureData .-> useTemperatureQuery
  useTemperatureQuery -. temperatureData .-> useTemperatureData
  useTemperatureData -. temperatureData .-> MapPage
  MapPage -. temperatureData .-> useTemperaturePointFeatureCollection
  temperatureObjectValues -. nationalParkList .-> createTemperaturePointFeatureCollection
  createTemperatureGeoJsonFeature -. temperaturePointFeature .-> createTemperaturePointFeature
  createTemperaturePointFeature -. temperaturePointFeature .-> createTemperaturePointFeaturesForPark
  createTemperaturePointFeaturesForPark -. temperaturePointFeatures .-> createTemperaturePointFeatureCollection
  createTemperaturePointFeatureCollection -. temperaturePointFeatures .-> createTemperatureGeoJsonFeatureCollection
  createTemperatureGeoJsonFeatureCollection -. featureCollection .-> useTemperaturePointFeatureCollection
  useTemperaturePointFeatureCollection -. featureCollection .-> MapPage
  MapPage -. initializedMap .-> useDisplayTemperaturePoints
  MapPage -. featureCollection .-> useDisplayTemperaturePoints
  useDisplayTemperaturePoints -. initializedMap .-> applyTemperaturePoints
  useDisplayTemperaturePoints -. featureCollection .-> applyTemperaturePoints
  applyTemperaturePoints -. featureCollection .-> temperatureAddSource
  applyTemperaturePoints -. featureCollection .-> setData
```
