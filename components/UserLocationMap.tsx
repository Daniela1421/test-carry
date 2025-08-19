import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";
import { useMapStore } from "store/mapStore";

export const UserLocationMap: React.FC = () => {
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const markers = useMapStore((state) => state.markers);
  const routes = useMapStore((state) => state.routes);
  const generateExampleRoute = useMapStore((state) => state.generateExampleRoute);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Permiso de ubicación denegado");
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      const userLoc = { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
      setLocation(userLoc);

      generateExampleRoute(userLoc);
    })();
  }, []);

  if (errorMsg) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>{errorMsg}</Text>
      </View>
    );
  }

  if (!location) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Cargando ubicación...</Text>
      </View>
    );
  }

  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={{ flex: 1 }}
      initialRegion={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
      showsUserLocation
      mapType="standard"
    >
      {markers.map((marker) => (
        <Marker key={marker.id} coordinate={{ latitude: marker.latitude, longitude: marker.longitude }} title={marker.title} />
      ))}

      {routes.map((route) => (
        <Polyline key={route.id} coordinates={route.coordinates} strokeColor="blue" strokeWidth={4} />
      ))}
    </MapView>
  );
};


