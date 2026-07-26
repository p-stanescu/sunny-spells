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
    CreateOverlayLifecycle["createUseMapOverlayLifecycle()"]
    OverlayLifecycle["configured useMapOverlayLifecycle()"]
    OverlayLifecyclePort["MapOverlayLifecycleDependencies port"]
    InitializeMapOverlays["initializeMapOverlays()"]
    SynchronizeMapOverlays["synchronizeMapOverlays()"]
    MapLibreAdapter["mapLibreMapAdapter"]
    MapLibre[["maplibre-gl"]]
  end

  subgraph infrastructure["Infrastructure"]
    WeatherCache[["useWeatherDataCache()"]]
  end

  subgraph labelUtilities["Map-label utilities"]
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

  CompositionRoot -->|"calls with adapter"| CreateMapViewModel
  CreateMapViewModel -->|"returns"| MapViewModel
  CompositionRoot -->|"calls with adapter"| CreateOverlayLifecycle
  CreateOverlayLifecycle -->|"returns"| OverlayLifecycle
  CompositionRoot -->|"supplies"| MapLibreAdapter
  CompositionRoot -->|"calls with independent hooks"| CreateMapContainer
  CreateMapContainer -->|"returns"| MapContainer
  CompositionRoot -->|"calls with weather hook and map container"| CreatePageContainer
  CreatePageContainer -->|"returns"| MapPage
  CompositionRoot -->|"supplies"| WeatherCache

  MapPage -->|"calls"| WeatherCache
  MapPage -->|"renders"| MapContainer
  MapContainer -->|"calls"| MapViewModel
  MapContainer -->|"calls"| OverlayLifecycle
  MapContainer -->|"renders"| MapView
  MapViewModel -->|"calls injected operations"| ViewModelPort
  OverlayLifecycle -->|"calls"| InitializeMapOverlays
  OverlayLifecycle -->|"calls"| SynchronizeMapOverlays
  OverlayLifecycle -->|"calls injected event operations"| OverlayLifecyclePort
  InitializeMapOverlays -->|"calls injected layer operations"| OverlayLifecyclePort
  SynchronizeMapOverlays -->|"calls injected source operations"| OverlayLifecyclePort
  CreateMapViewModel -.->|"accepts"| ViewModelPort
  CreateOverlayLifecycle -.->|"accepts"| OverlayLifecyclePort
  MapLibreAdapter -.->|"implements"| ViewModelPort
  MapLibreAdapter -.->|"implements"| OverlayLifecyclePort

  MapLibreAdapter -->|"wraps"| MapLibre
  MapLibreAdapter --> ApplyMapLabelStyles
  MapLibreAdapter --> BoundaryLayerConfiguration
  MapLibreAdapter --> InitializeBoundaryLayers
  MapLibreAdapter --> UpdateBoundarySource
  MapLibreAdapter --> InitializeWeatherLayers
  MapLibreAdapter --> UpdateWeatherSource

  ApplyMapLabelStyles --> ResolveMapLabelZoomRange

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
overlay hooks; neither hook calls the other. The map hook exposes its retained
map reference, and the container passes that reference to the overlay hook.
Both hooks know only their narrow dependency ports. The composition root binds
those ports to the MapLibre adapter inside the `map-runtime/` component.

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
    OverlayLifecycle["useMapOverlayLifecycle()"]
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
    InitializeOverlays["initializeMapOverlays()"]
    SynchronizeOverlays["synchronizeMapOverlays()"]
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
  MapContainer --> OverlayLifecycle
  MapReference -->|"mapInstanceRef"| OverlayLifecycle
  WeatherData -->|"weatherData"| OverlayLifecycle

  LoadEvent --> ApplyLabels
  ApplyLabels --> ResolveZoom
  ResolveZoom -->|"zoom range"| LabelRules
  ApplyLabels --> LabelRules
  LabelRules -->|"MapLibre layout updates"| BaseMapLabels

  LoadEvent --> InitializeOverlays
  InitializeOverlays -->|"creates empty source and layers"| BoundaryLayers
  InitializeOverlays --> InitializeWeather
  InitializeWeather --> LayerTierConfiguration
  LayerTierConfiguration --> LayerBuilders
  LayerBuilders -->|"layer specifications"| WeatherLayers

  MapInstance --> StyleGate
  OverlayLifecycle --> StyleGate
  StyleGate -->|"loaded"| SynchronizeOverlays
  StyleGate -->|"not loaded"| WaitForLoad
  WaitForLoad --> SynchronizeOverlays

  SynchronizeOverlays --> ParkValues
  WeatherData -->|"nationalParks"| ParkValues
  ParkValues --> NorthYorkMoorsFilter
  NorthYorkMoorsFilter --> BoundaryFilter
  BoundaryFilter --> BoundaryFeature
  BoundaryFeature --> BoundaryCollection
  BoundaryCollection -->|"setData()"| BoundarySource
  BoundarySource --> BoundaryLayers
  BoundaryLayers --> Polygon

  SynchronizeOverlays --> Parks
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

| Area                                              | Responsibility                                                                                                 | Dependency rule                                                                               |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `composition/MapPage.ts`                          | Selects the concrete weather hook, map runtime and container implementations.                                  | It is the only place that constructs both containers.                                         |
| `containers/`                                     | Reads weather data and passes it to the map runtime container.                                                 | Never invokes or constructs the map view model.                                               |
| `map-runtime/`                                    | Owns map creation, the map ref, MapLibre adaptation, lifecycle effects and the pure map view.                  | Exposes a map container that accepts weather data; depends on no page model.                  |
| `map-runtime/overlay-lifecycle/`                  | Schedules boundary and temperature overlay initialization and source synchronization as one lifecycle concern. | Depends on narrow injected map operations; neither builds boundary data nor temperature data. |
| `data-layer-presentation/`                        | Groups the independent application-specific presentations rendered over the base map.                          | Provides organization only; its child components do not depend on one another.                |
| `data-layer-presentation/national-park-boundary/` | Owns polygon source and layer configuration, types, GeoJSON transformations, registration and source updates.  | Forms one cohesive component and depends on neither React, MapLibre nor temperature points.   |
| `data-layer-presentation/weather-points/`         | Owns weather-point configuration, types, GeoJSON transformations, layer construction and source registration.  | Forms one releasable/change unit and depends on neither React, MapLibre nor boundary code.    |
| `utilities/`                                      | Applies and resolves base-map label presentation rules.                                                        | Contains no boundary, temperature-point, React or MapLibre dependencies.                      |
| `types/`                                          | Defines shared label and E2E inspection shapes.                                                                | Contains no boundary, runtime, map-view-model or weather-point-only contracts.                |

Map lifecycle and overlay lifecycle now change independently.
`createUseMapViewModel()` coordinates only map construction, cleanup,
navigation and base-map labels. `createUseMapOverlayLifecycle()` coordinates
only the shared scheduling of boundary and temperature overlays. The MapLibre
adapter retains the highest fan-out, which is expected at an integration
boundary. Below it, the transformation chains are small, linear and
independently testable.

The boundary and weather-point presentation components apply REP, CCP and CRP
by keeping each feature's configuration, types and operations within its own
boundary. Changes to polygon styling or boundary GeoJSON do not affect
temperature-point consumers, while changes to temperature feature construction
or weather layers do not require consumers to depend on boundary or base-map
label types.

No production dependency cycle is present. `MapContainer` creates the element
ref, `MapView` attaches it to the element, and the map view model returns a
separate map-instance ref. The container passes that value to the overlay model
without either model depending on the other.

Update this document when a production import, injected dependency or map data
pipeline changes.
