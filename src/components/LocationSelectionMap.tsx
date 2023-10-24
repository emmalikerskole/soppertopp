import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";
import { useRecoilState } from "recoil";
import { observationPositionState } from "../states/observationInputState";

/**
 * A React functional component for selecting a location as lat lng coordinates on a Leaflet map.
 * Updates a global state containing the newest selected location.
 *
 * @returns A React functional component for location selection
 */
export const LocationSelectionMap = () => {
  const [observationPosition, setObservationPosition] = useRecoilState(
    observationPositionState,
  );

  const MapEventComponent = () => {
    // @ts-ignore
    const map = useMapEvents({
      click: (e) => {
        const latlng = e.latlng;
        setObservationPosition(latlng);
      },
    });

    return null;
  };

  return (
    <MapContainer
      center={[63.446827, 10.421906]}
      zoom={4}
      style={{
        width: "100%",
        height: "300px",
      }}
    >
      <MapEventComponent />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {observationPosition && <Marker position={observationPosition}></Marker>}
    </MapContainer>
  );
};
