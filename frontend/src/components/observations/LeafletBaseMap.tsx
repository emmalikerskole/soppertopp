import { LatLngExpression } from "leaflet";
import { ReactNode } from "react";
import { MapContainer, TileLayer } from "react-leaflet";

interface Props {
    centerCoordinates: LatLngExpression;
    children?: ReactNode;
    style: React.CSSProperties;
}

export const LeafletBaseMap = ({
    centerCoordinates,
    children,
    style,
}: Props) => {
    return (
        <MapContainer center={centerCoordinates} zoom={3} style={style}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {children}
        </MapContainer>
    );
};
