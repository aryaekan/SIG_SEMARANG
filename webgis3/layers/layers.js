var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'http://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_KotaSemarang_0 = new ol.format.GeoJSON();
var features_KotaSemarang_0 = format_KotaSemarang_0.readFeatures(json_KotaSemarang_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KotaSemarang_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_KotaSemarang_0.addFeatures(features_KotaSemarang_0);var lyr_KotaSemarang_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_KotaSemarang_0, 
                style: style_KotaSemarang_0,
    title: 'Kota Semarang<br />\
    <img src="styles/legend/KotaSemarang_0_0.png" /> Rawan Multi-Bencana<br />\
    <img src="styles/legend/KotaSemarang_0_1.png" /> Rawan Sedang<br />\
    <img src="styles/legend/KotaSemarang_0_2.png" /> Relatif Aman<br />'
        });

lyr_KotaSemarang_0.setVisible(true);
var layersList = [baseLayer,lyr_KotaSemarang_0];
lyr_KotaSemarang_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'Banjir': 'Banjir', 'banjir_bandang': 'banjir_bandang', 'cuaca_ekstrim': 'cuaca_ekstrim', 'Abrasi': 'Abrasi', 'Gempa_bumi': 'Gempa_bumi', 'Karhutla': 'Karhutla', 'kekeringan': 'kekeringan', 'tanah_longsor': 'tanah_longsor', 'banjir_rob': 'banjir_rob', 'Cluster': 'Cluster', 'Kategori_Kerawanan': 'Kategori_Kerawanan', });
lyr_KotaSemarang_0.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'Banjir': 'TextEdit', 'banjir_bandang': 'TextEdit', 'cuaca_ekstrim': 'TextEdit', 'Abrasi': 'TextEdit', 'Gempa_bumi': 'TextEdit', 'Karhutla': 'TextEdit', 'kekeringan': 'TextEdit', 'tanah_longsor': 'TextEdit', 'banjir_rob': 'TextEdit', 'Cluster': 'TextEdit', 'Kategori_Kerawanan': 'TextEdit', });
lyr_KotaSemarang_0.set('fieldLabels', {'WADMKC': 'inline label', 'WADMKK': 'header label', 'Banjir': 'inline label', 'banjir_bandang': 'inline label', 'cuaca_ekstrim': 'inline label', 'Abrasi': 'inline label', 'Gempa_bumi': 'inline label', 'Karhutla': 'inline label', 'kekeringan': 'inline label', 'tanah_longsor': 'inline label', 'banjir_rob': 'inline label', 'Cluster': 'inline label', 'Kategori_Kerawanan': 'header label', });
lyr_KotaSemarang_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});