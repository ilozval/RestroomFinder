import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

function generateNearbyLocations(center, count = 12) {
  const [lat, lng] = center;
  const restrooms = [];

  for (let i = 0; i < count; i++) {
    const offsetLat = (Math.random() - 0.5) / 500; 
    const offsetLng = (Math.random() - 0.5) / 500;

    restrooms.push({
      id: i + 1,
      name: `Restroom ${i + 1}`,
      type: Math.random() > 0.5 ? "Public" : "Private",
      wheelchairAccessible: Math.random() > 0.4,
      babyChangingStation: Math.random() > 0.5,
      rating: (Math.random() * 2 + 3).toFixed(1),
      location: [lat + offsetLat, lng + offsetLng]
    });
  }

  return restrooms;
}

function MapView() {
  const [position, setPosition] = useState(null);
  const [dynamicRestrooms, setDynamicRestrooms] = useState([]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const center = [latitude, longitude];
        setPosition(center);
        setDynamicRestrooms(generateNearbyLocations(center, 12));
      },
      (err) => {
        console.error("Error getting location:", err);
        const fallback = [40.744, -74.025];
        setPosition(fallback);
        setDynamicRestrooms(generateNearbyLocations(fallback, 12));
      }
    );
  }, []);

  return (
    <div>
      {position ? (
        <MapContainer center={position} zoom={16} style={{ height: "500px", width: "100%", borderRadius: "12px" }}>
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={position}>
            <Popup>
              <strong>Your location 📍</strong>
            </Popup>
          </Marker>

          {dynamicRestrooms.map((restroom) => (
            <Marker key={restroom.id} position={restroom.location}>
              <Popup>
                <strong>{restroom.name}</strong><br />
                Type: {restroom.type}<br />
                Rating: {restroom.rating} ⭐<br />
                ♿ {restroom.wheelchairAccessible ? "Accessible" : "Not Accessible"}<br />
                👶 {restroom.babyChangingStation ? "Changing Station" : "None"}<br /><br />
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${restroom.location[0]},${restroom.location[1]}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#007bff", textDecoration: "underline", fontWeight: "bold" }}
                >
                  Use Google Maps to Navigate →
                </a>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      ) : (
        <p>📍 Locating you...</p>
      )}
    </div>
  );
}

export default MapView;
