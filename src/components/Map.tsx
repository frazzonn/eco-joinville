import React from "react";
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";

const containerStyle = { width: "100%", height: "100%" };
const locates = [{ lat: -26.232562449155516, lng: -48.814557128171295 }];

const Map: React.FC = () => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string,
  });

  if (loadError) return <div>Erro ao carregar mapa</div>;
  if (!isLoaded) return <div>Carregando mapa...</div>;

  return (
    <GoogleMap mapContainerStyle={containerStyle} center={locates[0]} zoom={12}>
      {locates.map((local, index) => (
        <Marker key={index} position={local} />
      ))}
    </GoogleMap>
  );
};

export default Map;
