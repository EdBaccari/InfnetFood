import React from "react";
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";

export default function Mapa({ navigation }) {
  const restaurantes = [
    { id: 1, nome: "Sabor Carioca", lat: -22.9068, lng: -43.1729 },
    { id: 2, nome: "Boteco do Centro", lat: -22.9075, lng: -43.1750 },
    { id: 3, nome: "Pizzaria Rio Central", lat: -22.9059, lng: -43.1705 },
    { id: 4, nome: "Churrascaria do Porto", lat: -22.9038, lng: -43.1762 },
    { id: 5, nome: "Lanches Express", lat: -22.9082, lng: -43.1711 },
    { id: 6, nome: "Café Praça XV", lat: -22.9030, lng: -43.1720 },
    { id: 7, nome: "Sushi Downtown", lat: -22.9060, lng: -43.1780 },
    { id: 8, nome: "Hamburgueria Central", lat: -22.9070, lng: -43.1690 },
    { id: 9, nome: "Veggie Rio", lat: -22.9045, lng: -43.1735 },
    { id: 10, nome: "Pastel do Largo", lat: -22.9052, lng: -43.1742 },
  ];

  const markersJS = restaurantes
    .map(
      (r) => `
        var marker = L.marker([${r.lat}, ${r.lng}]).addTo(map).bindPopup("${r.nome}");
        marker.on('click', function() {
          window.ReactNativeWebView.postMessage('${JSON.stringify(r)}');
        });
      `
    )
    .join("\n");

  const html = `
    <html>
      <head>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
        <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
        <style>
          body, html { margin: 0; padding: 0; height: 100%; }
          #map { height: 100%; width: 100%; }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script>
          var map = L.map('map').setView([-22.9068, -43.1729], 15);

          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
          }).addTo(map);

          ${markersJS}
        </script>
      </body>
    </html>
  `;

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>
          Restaurantes no Centro do Rio
        </ThemedText>
      </View>

      <WebView
        originWhitelist={["*"]}
        source={{ html }}
        style={styles.map}
        onMessage={(event) => {
          const restaurante = JSON.parse(event.nativeEvent.data);
          navigation.navigate("Restaurante", { restaurante });
        }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 10 },
  title: { fontSize: 22, fontWeight: "bold" },
  map: { flex: 1 },
});
