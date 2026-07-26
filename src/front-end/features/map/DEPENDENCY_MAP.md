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
    MapLibreAdapter["mapLibreMapViewModelDependencies"]
    MapLibre[["maplibre-gl"]]
  end

  subgraph infrastructure["Infrastructure"]
    WeatherCache[["useWeatherDataCache()"]]
  end

  subgraph labelUtilities["Map-label utilities"]
    ApplyMapLabelStyles["applyMapLabelStyles()"]
    ResolveMapLabelZoomRange["resolveMapLabelZoomRange()"]
  end

  subgraph boundaryUtilities["Boundary utilities"]
    InitializeBoundaryLayers["initializeNationalParkBoundaryLayers()"]
    EmptyBoundaryCollection["createEmptyNationalParkBoundaryFeatureCollection()"]
    UpdateBoundarySource["updateNationalParkBoundarySource()"]
    CreateBoundaryCollection["createNationalParkBoundaryFeatureCollection()"]
    HasBoundary["hasBoundary()"]
  end

  subgraph weatherPresentation["Weather-point presentation component"]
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

  CompositionRoot -->|"calls with adapter"| CreateMapViewModel
  CreateMapViewModel -->|"returns"| MapViewModel
  CompositionRoot -->|"supplies"| MapLibreAdapter
  CompositionRoot -->|"calls with map hook"| CreateMapContainer
  CreateMapContainer -->|"returns"| MapContainer
  CompositionRoot -->|"calls with weather hook and map container"| CreatePageContainer
  CreatePageContainer -->|"returns"| MapPage
  CompositionRoot -->|"supplies"| WeatherCache

  MapPage -->|"calls"| WeatherCache
  MapPage -->|"renders"| MapContainer
  MapContainer -->|"calls"| MapViewModel
  MapContainer -->|"renders"| MapView
  MapViewModel -->|"calls injected operations"| ViewModelPort
  CreateMapViewModel -.->|"accepts"| ViewModelPort
  MapLibreAdapter -.->|"implements"| ViewModelPort

  MapLibreAdapter -->|"wraps"| MapLibre
  MapLibreAdapter --> ApplyMapLabelStyles
  MapLibreAdapter --> InitializeBoundaryLayers
  MapLibreAdapter --> UpdateBoundarySource
  MapLibreAdapter --> InitializeWeatherLayers
  MapLibreAdapter --> UpdateWeatherSource

  ApplyMapLabelStyles --> ResolveMapLabelZoomRange

  InitializeBoundaryLayers --> EmptyBoundaryCollection
  UpdateBoundarySource --> CreateBoundaryCollection
  CreateBoundaryCollection --> HasBoundary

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
and passes it to `MapContainer`; `MapContainer` alone invokes the map view model.
The map view model only knows the
`MapViewModelDependencies<MapInstance>` port. The composition root binds that
port to the MapLibre adapter inside the `map-runtime/` component.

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
    CreateMap["adapter createMap()"]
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
    UpdatePresentation["updateWeatherPresentation()"]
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
  WeatherData -->|"weatherData"| MapVM
  MapVM --> CreateMap
  CreateMap --> MapInstance
  MapInstance --> Navigation
  MapInstance --> LoadEvent

  LoadEvent --> ApplyLabels
  ApplyLabels --> ResolveZoom
  ResolveZoom -->|"zoom range"| LabelRules
  ApplyLabels --> LabelRules
  LabelRules -->|"MapLibre layout updates"| BaseMapLabels

  LoadEvent -->|"creates empty source and layers"| BoundaryLayers
  LoadEvent --> InitializeWeather
  InitializeWeather --> LayerTierConfiguration
  LayerTierConfiguration --> LayerBuilders
  LayerBuilders -->|"layer specifications"| WeatherLayers

  MapInstance --> StyleGate
  MapVM --> StyleGate
  StyleGate -->|"loaded"| UpdatePresentation
  StyleGate -->|"not loaded"| WaitForLoad
  WaitForLoad --> UpdatePresentation

  UpdatePresentation --> ParkValues
  WeatherData -->|"nationalParks"| ParkValues
  ParkValues --> NorthYorkMoorsFilter
  NorthYorkMoorsFilter --> BoundaryFilter
  BoundaryFilter --> BoundaryFeature
  BoundaryFeature --> BoundaryCollection
  BoundaryCollection -->|"setData()"| BoundarySource
  BoundarySource --> BoundaryLayers
  BoundaryLayers --> Polygon

  UpdatePresentation --> Parks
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

| Area                          | Responsibility                                                                                                | Dependency rule                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `composition/MapPage.ts`      | Selects the concrete weather hook, map runtime and container implementations.                                 | It is the only place that constructs both containers.                        |
| `containers/`                 | Reads weather data and passes it to the map runtime container.                                                | Never invokes or constructs the map view model.                              |
| `map-runtime/`                | Owns map creation, the map ref, MapLibre adaptation, lifecycle effects and the pure map view.                 | Exposes a map container that accepts weather data; depends on no page model. |
| `weather-point-presentation/` | Owns weather-point configuration, types, GeoJSON transformations, layer construction and source registration. | Forms one releasable/change unit and depends on neither React nor MapLibre.  |
| `utilities/`                  | Builds boundary GeoJSON, defines boundary layers and applies base-map label rules.                            | Depends on shared types and smaller utilities; never on React or MapLibre.   |
| `types/`                      | Defines shared boundary and label shapes.                                                                     | Contains no runtime, map-view-model or weather-point-only contracts.         |

The highest fan-out within `map-runtime/` sits in `createUseMapViewModel()`. It coordinates
map creation, load handling, presentation initialization and both weather update
branches. The MapLibre adapter also has high fan-out, but that is expected at an
integration boundary. Below those two points, the transformation chains are
small, linear and independently testable.

The weather-point presentation component applies REP, CCP and CRP by keeping
the configuration, types and operations used together within one boundary.
Changes to temperature feature construction or weather layer presentation do
not require consumers to depend on boundary or base-map label types.

No production dependency cycle is present. `MapContainer` creates the ref,
`MapView` attaches it to the element, and the map view model reads the attached
element without either model depending on the other.

Update this document when a production import, injected dependency or map data
pipeline changes.
