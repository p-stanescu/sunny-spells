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
    MapPage["MapPage()"]
  end

  subgraph composition["Composition root"]
    CompositionRoot["composition/useMapPageViewModel.ts"]
  end

  subgraph viewModels["View models"]
    CreatePageViewModel["createUseMapPageViewModel()"]
    PageViewModel["configured useMapPageViewModel()"]
    CreateMapViewModel["createUseMapViewModel()"]
    MapViewModel["configured useMapViewModel()"]
    ViewModelPort["MapViewModelDependencies port"]
  end

  subgraph infrastructure["Infrastructure"]
    WeatherCache[["useWeatherDataCache()"]]
    MapLibreAdapter["mapLibreMapViewModelDependencies"]
    MapLibre[["maplibre-gl"]]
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

  MapPage -->|"calls"| PageViewModel
  MapPage -->|"imports"| CompositionRoot

  CompositionRoot -->|"calls with adapter"| CreateMapViewModel
  CreateMapViewModel -->|"returns"| MapViewModel
  CompositionRoot -->|"calls with both hooks"| CreatePageViewModel
  CreatePageViewModel -->|"returns"| PageViewModel
  CompositionRoot -->|"supplies"| WeatherCache
  CompositionRoot -->|"supplies"| MapLibreAdapter

  PageViewModel -->|"calls"| WeatherCache
  PageViewModel -->|"calls"| MapViewModel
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

The important dependency direction is that neither view model imports
`maplibre-gl`. The map view model only knows the
`MapViewModelDependencies<MapInstance>` port. The composition root binds that
port to the MapLibre adapter.

## Runtime data flow

This diagram follows the values that ultimately affect pixels on the map.
Control-flow arrows are solid; value-flow arrows are labelled with the value
being passed.

```mermaid
flowchart TB
  subgraph pageLifecycle["Page and map lifecycle"]
    PageMount["MapPage mounts"]
    PageVM["useMapPageViewModel()"]
    ContainerRef["mapContainerRef"]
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
    WeatherCache["useWeatherDataCache()"]
    WeatherData["GeoLocationWeatherData"]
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

  PageMount --> PageVM
  PageVM -->|"creates"| ContainerRef
  ContainerRef -->|"returned to"| PageMount
  PageMount -->|"attaches ref"| MapElement
  PageVM --> MapVM
  MapElement -->|"HTMLDivElement"| MapVM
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

  PageVM --> WeatherCache
  WeatherCache -->|"data"| WeatherData
  WeatherData -->|"weatherData"| MapVM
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

| Area                          | Responsibility                                                                                                | Dependency rule                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `MapPage.tsx`                 | Renders the page and attaches the map container ref.                                                          | Depends only on the configured page view model and styles.                  |
| `composition/`                | Selects concrete hooks and infrastructure implementations.                                                    | It is the only place that binds the view models to the MapLibre adapter.    |
| `view-models/`                | Coordinates React lifecycle, map lifecycle and weather synchronization.                                       | Depends on React, shared types and injected ports; never on MapLibre.       |
| `adapters/`                   | Translates the generic map port to the MapLibre API.                                                          | Owns the direct `maplibre-gl` dependency.                                   |
| `weather-point-presentation/` | Owns weather-point configuration, types, GeoJSON transformations, layer construction and source registration. | Forms one releasable/change unit and depends on neither React nor MapLibre. |
| `utilities/`                  | Builds boundary GeoJSON, defines boundary layers and applies base-map label rules.                            | Depends on shared types and smaller utilities; never on React or MapLibre.  |
| `types/`                      | Defines the stable view-model ports and shared boundary/label shapes.                                         | Contains no runtime behavior or weather-point-only contracts.               |

The highest fan-out currently sits in `createUseMapViewModel()`. It coordinates
map creation, load handling, presentation initialization and both weather update
branches. The MapLibre adapter also has high fan-out, but that is expected at an
integration boundary. Below those two points, the transformation chains are
small, linear and independently testable.

The weather-point presentation component applies REP, CCP and CRP by keeping
the configuration, types and operations used together within one boundary.
Changes to temperature feature construction or weather layer presentation do
not require consumers to depend on boundary or base-map label types.

No production dependency cycle is present. The apparent ref cycle in the runtime
diagram is a React lifecycle: the page view model creates the ref, `MapPage`
attaches it to the element, and the map view model reads the attached element.

Update this document when a production import, injected dependency or map data
pipeline changes.
