import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./App.css";

function LocationMarker({ setPosition }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return null;
}

function App() {
  const [position, setPosition] = useState(null);

  return (
    <div>
      <h1>GIS Smart City Complaint System</h1>

      <MapContainer
        center={[13.0827, 80.2707]}
        zoom={13}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <LocationMarker setPosition={setPosition} />

        {position && (
          <Marker position={position}>
            <Popup>
              Complaint Location
              <br />
              Latitude: {position[0].toFixed(4)}
              <br />
              Longitude: {position[1].toFixed(4)}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}

export default App;