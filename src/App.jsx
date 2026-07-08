import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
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
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [complaints, setComplaints] = useState([]);
  const handleSubmit = (e) => {
    alert("Button clicked!");
    e.preventDefault();

    if (!position) {
      alert("Please select a location on the map");
      return;
    }
    const newComplaint={
      category,
      description,
      latitude: position[0],
      longitude: position[1],
      status: "Pending"
    };
    setComplaints([...complaints, newComplaint]);

    setCategory("");
    setDescription("");

    alert("Complaint Submitted Successfully!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>GIS Smart City Complaint System</h1>

      <MapContainer
        center={[13.0827, 80.2707]}
        zoom={13}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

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

      <h2>Submit Complaint</h2>

      <form onSubmit={handleSubmit}>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Complaint Type</option>
          <option>Pothole</option>
          <option>Garbage</option>
          <option>Water Leakage</option>
          <option>Street Light Failure</option>
          <option>Drainage Issue</option>
        </select>

        <br />
        <br />

        <textarea
          rows="4"
          cols="50"
          placeholder="Enter complaint description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Submit Complaint</button>
      </form>
      <h2>Complaint Records</h2>

{complaints.map((item, index) => (
  <div
    key={index}
    style={{
      border: "1px solid gray",
      padding: "10px",
      margin: "10px",
    }}
  >
    <p><b>Category:</b> {item.category}</p>
    <p><b>Description:</b> {item.description}</p>
    <p><b>Latitude:</b> {item.latitude}</p>
    <p><b>Longitude:</b> {item.longitude}</p>
    <p><b>Status:</b> {item.status}</p>
  </div>
))}


    </div>
  );
}

export default App;