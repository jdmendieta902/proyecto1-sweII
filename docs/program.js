var map = L.map('map').setView([4.628182338321305, -74.06578333068181], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);


leerArchivo("map.geojson")
    .then(geojson => {
        actualizarMapaConGeojson(geojson);
    })
    .catch(error => {
        console.error("Error al cargar archivo GeoJSON: ", error);
    });

   
async function leerArchivo(ruta) {
    const respuesta = await fetch(ruta);
    if (!respuesta.ok) {
        throw new Error("No se pudo cargar el archivo GeoJson");
    }
    return await respuesta.json();
}

function actualizarMapaConGeojson(geojson) {
    if (geojson.type != "FeatureCollection") {
        L.geoJSON(geojson).addTo(map);
    }
    let features = geojson.features;
    L.geoJSON(features, {
        onEachFeature: mostrarAtributosGeoJSON
    }).addTo(map);
}

function mostrarAtributosGeoJSON(feature, layer) {
    if (feature.properties) {
        Object.keys(feature.properties).forEach(key => {
            layer.bindPopup(key + ": " + feature.properties[key]);
        });
    }
}