ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-35518.424082, 628587.302850, -35412.283364, 628663.947381]);
var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Plandata_2 = new ol.format.GeoJSON();
var features_Plandata_2 = format_Plandata_2.readFeatures(json_Plandata_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Plandata_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Plandata_2.addFeatures(features_Plandata_2);
var lyr_Plandata_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Plandata_2, 
                style: style_Plandata_2,
                popuplayertitle: 'Plan data',
                interactive: true,
                title: '<img src="styles/legend/Plandata_2.png" /> Plan data'
            });
var format_Boundary_3 = new ol.format.GeoJSON();
var features_Boundary_3 = format_Boundary_3.readFeatures(json_Boundary_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Boundary_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Boundary_3.addFeatures(features_Boundary_3);
var lyr_Boundary_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Boundary_3, 
                style: style_Boundary_3,
                popuplayertitle: 'Boundary',
                interactive: true,
                title: '<img src="styles/legend/Boundary_3.png" /> Boundary'
            });
var format_BEACON_4 = new ol.format.GeoJSON();
var features_BEACON_4 = format_BEACON_4.readFeatures(json_BEACON_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BEACON_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BEACON_4.addFeatures(features_BEACON_4);
var lyr_BEACON_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BEACON_4, 
                style: style_BEACON_4,
                popuplayertitle: 'BEACON',
                interactive: true,
                title: '<img src="styles/legend/BEACON_4.png" /> BEACON'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_Plandata_2.setVisible(true);lyr_Boundary_3.setVisible(true);lyr_BEACON_4.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_OpenStreetMap_1,lyr_Plandata_2,lyr_Boundary_3,lyr_BEACON_4];
lyr_Plandata_2.set('fieldAliases', {'NAME': 'NAME', 'LOCALITY': 'LOCALITY', 'DISTRICT': 'DISTRICT', 'REGION': 'REGION', 'ACRES': 'ACRES', 'HECTARES': 'HECTARES', 'DIRECTIONS': 'DIRECTIONS', });
lyr_Boundary_3.set('fieldAliases', {'id': 'id', });
lyr_BEACON_4.set('fieldAliases', {'X': 'X', 'Y': 'Y', });
lyr_Plandata_2.set('fieldImages', {'NAME': '', 'LOCALITY': '', 'DISTRICT': '', 'REGION': '', 'ACRES': '', 'HECTARES': '', 'DIRECTIONS': '', });
lyr_Boundary_3.set('fieldImages', {'id': 'TextEdit', });
lyr_BEACON_4.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Plandata_2.set('fieldLabels', {'NAME': 'header label - visible with data', 'LOCALITY': 'header label - visible with data', 'DISTRICT': 'header label - visible with data', 'REGION': 'header label - visible with data', 'ACRES': 'header label - visible with data', 'HECTARES': 'header label - visible with data', 'DIRECTIONS': 'header label - visible with data', });
lyr_Boundary_3.set('fieldLabels', {'id': 'no label', });
lyr_BEACON_4.set('fieldLabels', {'X': 'header label - visible with data', 'Y': 'header label - visible with data', });
lyr_BEACON_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});