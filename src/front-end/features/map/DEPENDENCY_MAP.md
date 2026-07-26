# Map feature dependency map

This document is a snapshot of the production code in the map feature. It
separates source-code dependencies from runtime data flow so that a change to
orchestration is not confused with a change to a pure transformation.

In the dependency diagram, a solid arrow means "calls or uses" and a dotted
arrow means "is constrained by a type or port". Tests are intentionally omitted.

## Function and module dependencies

```mermaid
flowchart LR
  subgraph presentation["Presentation"]
    MapView["MapView()"]
  end

  subgraph containers["Containers"]
    CreatePageContainer["createMapPageContainer()"]
    MapPage["configured MapPage()"]
    CreateMapContainer["createMapContainer()"]
    MapContainer["configured MapContainer()"]
  end

  subgraph composition["Composition root"]
    CompositionRoot["composition/MapPage.ts"]
  end

  subgraph mapRuntime["Map runtime"]
    CreateMapViewModel["createUseMapViewModel()"]
    MapViewModel["configured useMapViewModel()"]
    ViewModelPort["MapViewModelDependencies port"]
    CreateDataLayerLifecycle["createUseMapDataLayerLifecycle()"]
    DataLayerLifecycle["configured useMapDataLayerLifecycle()"]
    DataLayerLifecyclePort["MapDataLayerLifecycleDependencies port"]
    InitializeMapDataLayers["initializeMapDataLayers()"]
    SynchronizeMapDataLayers["synchronizeMapDataLayers()"]
    MapLibreMapLifecycleAdapter["mapLibreMapLifecycleAdapter"]
    MapLibreDataLayerLifecycleAdapter["mapLibreDataLayerLifecycleAdapter"]
    MapLibreMapEvents["mapLibreMapEvents"]
    MapLibre[["maplibre-gl"]]
  end

  subgraph infrastructure["Infrastructure"]
    WeatherCache[["useWeatherDataCache()"]]
  end

  subgraph baseMapLabelPresentation["Base-map label presentation"]
    MapLabelConfiguration["mapLabelStyleConfiguration"]
    MapLabelTypes["map-label types"]
    ApplyMapLabelStyles["applyMapLabelStyles()"]
    ResolveMapLabelZoomRange["resolveMapLabelZoomRange()"]
  end

  subgraph dataLayerPresentation["Data-layer presentation"]
    subgraph boundaryPresentation["National-park boundary component"]
      BoundaryLayerConfiguration["nationalParkBoundaryLayerConfiguration"]
      BoundaryPresentationTypes["boundary presentation<br/>and GeoJSON types"]
      InitializeBoundaryLayers["initializeNationalParkBoundaryLayers()"]
      EmptyBoundaryCollection["createEmptyNationalParkBoundaryFeatureCollection()"]
      UpdateBoundarySource["updateNationalParkBoundarySource()"]
      CreateBoundaryCollection["createNationalParkBoundaryFeatureCollection()"]
      HasBoundary["hasBoundary()"]
    end

    subgraph weatherPresentation["Weather-point component"]
      WeatherLayerConfiguration["weatherPointLayerConfiguration"]
      WeatherPresentationTypes["weather-point presentation<br/>and GeoJSON types"]
      InitializeWeatherLayers["initializeWeatherPointLayers()"]
      EmptyWeatherCollection["createEmptyWeatherPointFeatureCollection()"]
      CreateWeatherCircleLayer["createWeatherPointCircleLayer()"]
      CreateWeatherLabelLayer["createWeatherPointLabelLayer()"]
      UpdateWeatherSource["updateWeatherPointSource()"]
      CreateWeatherCollection["createWeatherPointFeatureCollection()"]
      CreateParkWeatherFeatures["createWeatherPointFeaturesForPark()"]
      CreateWeatherFeature["createWeatherPointFeature()"]
    end
  end

  CompositionRoot -->|"calls with map adapter"| CreateMapViewModel
  CreateMapViewModel -->|"returns"| MapViewModel
  CompositionRoot -->|"calls with data-layer adapter"| CreateDataLayerLifecycle
  CreateDataLayerLifecycle -->|"returns"| DataLayerLifecycle
  CompositionRoot -->|"supplies"| MapLibreMapLifecycleAdapter
  CompositionRoot -->|"supplies"| MapLibreDataLayerLifecycleAdapter
  CompositionRoot -->|"calls with independent hooks"| CreateMapContainer
  CreateMapContainer -->|"returns"| MapContainer
  CompositionRoot -->|"calls with weather hook and map container"| CreatePageContainer
  CreatePageContainer -->|"returns"| MapPage
  CompositionRoot -->|"supplies"| WeatherCache

  MapPage -->|"calls"| WeatherCache
  MapPage -->|"renders"| MapContainer
  MapContainer -->|"calls"| MapViewModel
  MapContainer -->|"calls"| DataLayerLifecycle
  MapContainer -->|"renders"| MapView
  MapViewModel -->|"calls injected operations"| ViewModelPort
  DataLayerLifecycle -->|"calls"| InitializeMapDataLayers
  DataLayerLifecycle -->|"calls"| SynchronizeMapDataLayers
  DataLayerLifecycle -->|"calls grouped operations"| DataLayerLifecyclePort
  InitializeMapDataLayers -->|"calls injected layer operations"| DataLayerLifecyclePort
  SynchronizeMapDataLayers -->|"calls injected source operations"| DataLayerLifecyclePort
  CreateMapViewModel -.->|"accepts"| ViewModelPort
  CreateDataLayerLifecycle -.->|"accepts"| DataLayerLifecyclePort
  MapLibreMapLifecycleAdapter -.->|"implements"| ViewModelPort
  MapLibreDataLayerLifecycleAdapter -.->|"implements"| DataLayerLifecyclePort

  MapLibreMapLifecycleAdapter -->|"wraps"| MapLibre
  MapLibreDataLayerLifecycleAdapter -->|"wraps"| MapLibre
  MapLibreMapLifecycleAdapter --> MapLibreMapEvents
  MapLibreDataLayerLifecycleAdapter --> MapLibreMapEvents
  MapLibreMapLifecycleAdapter --> ApplyMapLabelStyles
  MapLibreDataLayerLifecycleAdapter --> BoundaryLayerConfiguration
  MapLibreDataLayerLifecycleAdapter --> InitializeBoundaryLayers
  MapLibreDataLayerLifecycleAdapter --> UpdateBoundarySource
  MapLibreDataLayerLifecycleAdapter --> InitializeWeatherLayers
  MapLibreDataLayerLifecycleAdapter --> UpdateWeatherSource

  ApplyMapLabelStyles --> MapLabelConfiguration
  ApplyMapLabelStyles --> ResolveMapLabelZoomRange
  MapLabelConfiguration -.-> MapLabelTypes
  ApplyMapLabelStyles -.-> MapLabelTypes
  ResolveMapLabelZoomRange -.-> MapLabelTypes

  InitializeBoundaryLayers --> EmptyBoundaryCollection
  InitializeBoundaryLayers --> BoundaryLayerConfiguration
  UpdateBoundarySource --> CreateBoundaryCollection
  CreateBoundaryCollection --> HasBoundary
  BoundaryLayerConfiguration -.-> BoundaryPresentationTypes
  InitializeBoundaryLayers -.-> BoundaryPresentationTypes
  EmptyBoundaryCollection -.-> BoundaryPresentationTypes
  UpdateBoundarySource -.-> BoundaryPresentationTypes
  CreateBoundaryCollection -.-> BoundaryPresentationTypes
  HasBoundary -.-> BoundaryPresentationTypes

  InitializeWeatherLayers --> EmptyWeatherCollection
  InitializeWeatherLayers --> WeatherLayerConfiguration
  InitializeWeatherLayers --> CreateWeatherCircleLayer
  InitializeWeatherLayers --> CreateWeatherLabelLayer
  CreateWeatherCircleLayer --> WeatherLayerConfiguration
  CreateWeatherLabelLayer --> WeatherLayerConfiguration
  UpdateWeatherSource --> CreateWeatherCollection
  CreateWeatherCollection --> CreateParkWeatherFeatures
  CreateParkWeatherFeatures --> CreateWeatherFeature
  WeatherLayerConfiguration -.-> WeatherPresentationTypes
  InitializeWeatherLayers -.-> WeatherPresentationTypes
  CreateWeatherCircleLayer -.-> WeatherPresentationTypes
  CreateWeatherLabelLayer -.-> WeatherPresentationTypes
  EmptyWeatherCollection -.-> WeatherPresentationTypes
  UpdateWeatherSource -.-> WeatherPresentationTypes
  CreateWeatherCollection -.-> WeatherPresentationTypes
  CreateParkWeatherFeatures -.-> WeatherPresentationTypes
  CreateWeatherFeature -.-> WeatherPresentationTypes
```

The page and map models are not composed together. `MapPage` reads weather data
and passes it to `MapContainer`. The container calls the independent map and
data-layer hooks; neither hook calls the other. The map hook exposes its
retained map reference, and the container passes that reference to the
data-layer hook. Both hooks know only their narrow dependency ports. The
composition root binds each port to its own MapLibre adapter inside the
`map-runtime/` component.

## Runtime data flow

This diagram follows the values that ultimately affect pixels on the map.
Control-flow arrows are solid; value-flow arrows are labelled with the value
being passed.

```mermaid
flowchart TB
  subgraph pageLifecycle["Page and map lifecycle"]
    PageMount["MapPage mounts"]
    WeatherCache["useWeatherDataCache()"]
    WeatherData["GeoLocationWeatherData"]
    MapContainer["MapContainer()"]
    ContainerRef["mapContainerRef"]
    MapView["MapView()"]
    MapElement["map div"]
    MapVM["useMapViewModel()"]
    DataLayerLifecycle["useMapDataLayerLifecycle()"]
    CreateMap["adapter createMap()"]
    MapReference["mapInstanceRef"]
    MapInstance["MapLibre map instance<br/>center [-3.2, 55.2], zoom 6"]
    LoadEvent["MapLibre load event"]
    Navigation["navigation control"]
  end

  subgraph baseMapPresentation["Base-map presentation"]
    ApplyLabels["applyMapLabelStyles()"]
    ResolveZoom["resolveMapLabelZoomRange()"]
    LabelRules["text size, icon size,<br/>placement and zoom ranges"]
    BaseMapLabels["rendered city, town,<br/>village, road and POI labels"]
  end

  subgraph weatherInput["Weather input"]
    StyleGate{"isStyleLoaded()"}
    WaitForLoad["onceMapLoad()"]
    InitializeDataLayers["initializeMapDataLayers()"]
    SynchronizeDataLayers["synchronizeMapDataLayers()"]
  end

  subgraph boundaryFlow["North York Moors boundary flow"]
    ParkValues["national park values"]
    NorthYorkMoorsFilter["filter id = north-york-moors"]
    BoundaryFilter["hasBoundary()"]
    BoundaryFeature["boundary GeoJSON feature"]
    BoundaryCollection["boundary FeatureCollection"]
    BoundarySource["national-park-boundaries source"]
    BoundaryLayers["fill and outline layers"]
    Polygon["rendered boundary polygon"]
  end

  subgraph weatherPointFlow["Weather-point flow"]
    InitializeWeather["initializeWeatherPointLayers()"]
    LayerTierConfiguration["weather-point source ID<br/>and zoom-tier configuration"]
    LayerBuilders["pure circle and<br/>label layer builders"]
    Parks["national parks"]
    Points["weather points"]
    Temperature["round temperature<br/>and format °C label"]
    PointFeature["weather-point GeoJSON feature"]
    PointCollection["weather-point FeatureCollection"]
    WeatherSource["weather-points source"]
    WeatherLayers["zoom-tiered circle<br/>and symbol layers"]
    Temperatures["rendered temperature labels"]
  end

  PageMount --> WeatherCache
  WeatherCache -->|"data"| WeatherData
  PageMount --> MapContainer
  WeatherData -->|"weatherData"| MapContainer
  MapContainer -->|"creates"| ContainerRef
  MapContainer --> MapView
  ContainerRef -->|"property"| MapView
  MapView -->|"attaches ref"| MapElement
  MapContainer --> MapVM
  MapElement -->|"HTMLDivElement"| MapVM
  MapVM --> CreateMap
  CreateMap --> MapInstance
  MapVM -->|"returns"| MapReference
  MapReference -->|"map instance"| MapInstance
  MapInstance --> Navigation
  MapInstance --> LoadEvent
  MapContainer --> DataLayerLifecycle
  MapReference -->|"mapInstanceRef"| DataLayerLifecycle
  WeatherData -->|"weatherData"| DataLayerLifecycle

  LoadEvent --> ApplyLabels
  ApplyLabels --> ResolveZoom
  ResolveZoom -->|"zoom range"| LabelRules
  ApplyLabels --> LabelRules
  LabelRules -->|"MapLibre layout updates"| BaseMapLabels

  LoadEvent --> InitializeDataLayers
  InitializeDataLayers -->|"creates empty source and layers"| BoundaryLayers
  InitializeDataLayers --> InitializeWeather
  InitializeWeather --> LayerTierConfiguration
  LayerTierConfiguration --> LayerBuilders
  LayerBuilders -->|"layer specifications"| WeatherLayers

  MapInstance --> StyleGate
  DataLayerLifecycle --> StyleGate
  StyleGate -->|"loaded"| SynchronizeDataLayers
  StyleGate -->|"not loaded"| WaitForLoad
  WaitForLoad --> SynchronizeDataLayers

  SynchronizeDataLayers --> ParkValues
  WeatherData -->|"nationalParks"| ParkValues
  ParkValues --> NorthYorkMoorsFilter
  NorthYorkMoorsFilter --> BoundaryFilter
  BoundaryFilter --> BoundaryFeature
  BoundaryFeature --> BoundaryCollection
  BoundaryCollection -->|"setData()"| BoundarySource
  BoundarySource --> BoundaryLayers
  BoundaryLayers --> Polygon

  SynchronizeDataLayers --> Parks
  WeatherData -->|"nationalParks"| Parks
  Parks -->|"points for each park"| Points
  Points --> Temperature
  Temperature --> PointFeature
  PointFeature --> PointCollection
  PointCollection -->|"setData()"| WeatherSource
  WeatherSource --> WeatherLayers
  WeatherLayers --> Temperatures
```

## Architectural reading

| Area                                              | Responsibility                                                                                                | Dependency rule                                                                                 |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `composition/MapPage.ts`                          | Selects the concrete weather hook, lifecycle hooks, adapters and containers.                                  | It is the only production composition root for the complete map page.                           |
| `containers/`                                     | Reads weather data and passes it to the map runtime container.                                                | Never invokes or constructs a map-runtime model.                                                |
| `map-runtime/map-lifecycle/`                      | Owns MapLibre-independent map construction, cleanup, navigation and base-map label scheduling.                | Depends only on its narrow lifecycle port and React.                                            |
| `map-runtime/data-layer-lifecycle/`               | Schedules boundary and temperature data-layer initialization and source synchronization.                      | Depends on grouped map-event and data-layer-operation ports; builds no presentation data.       |
| `map-runtime/adapters/map-libre/`                 | Adapts MapLibre separately for map lifecycle and data-layer lifecycle, sharing only map-event primitives.     | Map lifecycle never imports data-layer presentation; data-layer lifecycle never imports labels. |
| `base-map-presentation/map-labels/`               | Owns base-map label rules, label types and zoom-range resolution.                                             | Depends on neither React, MapLibre nor application data-layer presentation.                     |
| `data-layer-presentation/`                        | Groups the independent application-specific presentations rendered over the base map.                         | Provides organization only; its child components do not depend on one another.                  |
| `data-layer-presentation/national-park-boundary/` | Owns polygon source and layer configuration, types, GeoJSON transformations, registration and source updates. | Forms one cohesive component and depends on neither React, MapLibre nor temperature points.     |
| `data-layer-presentation/weather-points/`         | Owns weather-point configuration, types, GeoJSON transformations, layer construction and source registration. | Forms one releasable/change unit and depends on neither React, MapLibre nor boundary code.      |
| `tests/e2e/`                                      | Owns Playwright fixtures, helpers, inspection types, specifications and presentation snapshots.               | Test-only types do not leak into production components.                                         |

Map lifecycle and data-layer lifecycle change independently.
`createUseMapViewModel()` coordinates only map construction, cleanup,
navigation and base-map labels. `createUseMapDataLayerLifecycle()` coordinates
only the shared scheduling of boundary and temperature data layers. The two
MapLibre adapters separate those change reasons and reuse only the MapLibre map
event primitives they both require.

The boundary and weather-point presentation components apply REP, CCP and CRP
by keeping each feature's configuration, types and operations within its own
boundary. Changes to polygon styling or boundary GeoJSON do not affect
temperature-point consumers, while changes to temperature feature construction
or weather layers do not require consumers to depend on boundary or base-map
label types.

No production dependency cycle is present. `MapContainer` creates the element
ref, `MapView` attaches it to the element, and the map view model returns a
separate map-instance ref. The container passes that value to the data-layer
model without either model depending on the other.

Update this document when a production import, injected dependency or map data
pipeline changes.
