# Spatial computing

Interfaces that understand a sense of place.

## intro

Spatial computing connects digital interactions to three-dimensional environments. It includes augmented and virtual experiences, tracking, spatial mapping and new input methods. The central challenge is making interaction understandable and comfortable while respecting the people and spaces being sensed.

## meaning

Virtual reality replaces much of the visible environment with a simulated one. Augmented reality overlays digital information on a view of the physical world. Mixed-reality terminology varies across products. Spatial computing is a broader framing that includes localisation, environmental understanding and interaction with objects positioned in space.

## architecture

Sensors estimate device and user motion. A tracking system maintains coordinate frames and maps useful surfaces or features. Application logic positions content, a renderer generates images and an interaction layer interprets input. Low latency and consistent frame timing are important for comfort. Persistent spatial anchors introduce additional privacy and synchronisation considerations.

## concepts

Six degrees of freedom describe position and orientation. Scene graphs organise objects and transforms. Occlusion determines which surfaces hide others. Anchors attach content to a spatial reference. Hit testing estimates where an interaction intersects the scene. Field of view, depth cues and tracking quality affect how reliably users perceive and select objects.

## applications

Training simulations, design review and guided maintenance can benefit from spatial presentation. Accessibility applications may offer alternative ways to interact, but must be tested with intended users. A three-dimensional interface is not automatically better than a clear two-dimensional screen. Choose it when spatial relationships carry useful information.

## tools

WebXR exposes supported immersive capabilities in browsers. Three.js provides rendering abstractions for the web. OpenXR supports a cross-platform interface for compatible runtimes. Game engines provide physics, assets and interaction systems. Device documentation defines capabilities, permissions and performance constraints.

## beginner

Create a small scene with labelled objects and keyboard-accessible controls. Learn coordinate transforms before adding immersive mode. Provide a conventional screen-based alternative. Measure frame time and keep motion optional.

## intermediate

Prototype surface placement and object manipulation on a supported device. Handle tracking loss and permission denial. Test readable text at different distances and avoid forcing users to make precise gestures repeatedly. Document what environmental data the application processes.

## advanced

Explore multi-user alignment, spatial persistence and uncertainty in tracking. Evaluate interaction accessibility across body sizes, mobility and vision differences. Profile rendering and thermal limits under sustained use. Investigate how spatial recordings could reveal private spaces or bystanders.

## project

Build a browser-based architecture explorer with an optional immersive view. Let users inspect coordinate axes and switch between wireframe and solid rendering. Include reduced-motion controls, descriptive text and keyboard navigation so the educational content remains available without a headset.

## limits

Motion discomfort, physical obstacles and inaccessible interactions can exclude users. Cameras and maps may capture bystanders or private interiors. Request only necessary permissions, avoid unexpected movement and provide a clear exit. Do not make essential information available only through an immersive experience.

## References

- [WebXR Device API](https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API)
- [Three.js documentation](https://threejs.org/docs/)