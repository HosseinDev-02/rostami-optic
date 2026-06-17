const neshanMap = new nmp_mapboxgl.Map({
    mapType: nmp_mapboxgl.Map.mapTypes.neshanVector,
    container: "map",
    zoom: 11,
    pitch: 0,
    center: [52.5444, 29.6009],
    minZoom: 2,
    maxZoom: 21,
    trackResize: true,
    mapKey: "web.146318942b3c4d588e26cf69c1d50a45",
    poi: true,
    traffic: false,
    mapTypeControllerOptions: {
        show: false,
        position: "bottom-left",
    },
});

// افزودن مارکر به نقشه
var marker = new nmp_mapboxgl.Marker({ color: "var(--color-error)" })
    .setLngLat([52.525, 29.6254])
    .addTo(neshanMap);