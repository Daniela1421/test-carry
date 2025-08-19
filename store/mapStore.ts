import { create } from "zustand";

interface Marker {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
}

interface Route {
  id: string;
  coordinates: { latitude: number; longitude: number }[];
}

interface MapState {
  markers: Marker[];
  routes: Route[];
  addMarker: (marker: Marker) => void;
  addRoute: (route: Route) => void;
  generateExampleRoute: (userLocation: { latitude: number; longitude: number }) => void;
}

export const useMapStore = create<MapState>((set) => ({
  markers: [],
  routes: [],
  addMarker: (marker) => set((state) => ({ markers: [...state.markers, marker] })),
  addRoute: (route) => set((state) => ({ routes: [...state.routes, route] })),
  generateExampleRoute: (userLocation) =>
    set((state) => {
      const newMarkers: Marker[] = [
        { id: "start", title: "Inicio", latitude: userLocation.latitude, longitude: userLocation.longitude },
        { id: "mid", title: "Punto intermedio", latitude: userLocation.latitude + 0.002, longitude: userLocation.longitude + 0.003 },
        { id: "end", title: "Destino", latitude: userLocation.latitude + 0.004, longitude: userLocation.longitude + 0.005 },
      ];

      const newRoute: Route = {
        id: "route-1",
        coordinates: newMarkers.map((m) => ({ latitude: m.latitude, longitude: m.longitude })),
      };

      return { markers: newMarkers, routes: [newRoute] };
    }),
}));

