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

// dynamic restrooms generation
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
      reviewCount: 1,
      location: [lat + offsetLat, lng + offsetLng],
    });
  }

  return restrooms;
}



function MapView() {
  const [restroomToRate, setRestroomToRate] = useState(null);
  const [ratings, setRatings] = useState({});
  const [position, setPosition] = useState(null);
  const [allRestrooms, setAllRestrooms] = useState([]);
  const [filters, setFilters] = useState({
    type: "All",
    wheelchairAccessible: false,
    babyChangingStation: false,
    minRating: "All",
  });

  function calculateAverageRating(restroom) {
    const mockTotal = parseFloat(restroom.rating) * restroom.reviewCount;
    const userReviews = ratings[restroom.id] || [];
    const userTotal = userReviews.reduce((sum, r) => sum + r.rating, 0);
    const totalCount = restroom.reviewCount + userReviews.length;
    return ((mockTotal + userTotal) / totalCount).toFixed(1);
  }  

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const center = [latitude, longitude];
        setPosition(center);
        setAllRestrooms(generateNearbyLocations(center, 12));
      },
      (err) => {
        console.error("Location error:", err);
        const fallback = [40.744, -74.025];
        setPosition(fallback);
        setAllRestrooms(generateNearbyLocations(fallback, 12));
      }
    );
  }, []);

  const filteredRestrooms = allRestrooms.filter((r) => {
    const matchType = filters.type === "All" || r.type === filters.type;
    const matchWheelchair = !filters.wheelchairAccessible || r.wheelchairAccessible;
    const matchBabyStation = !filters.babyChangingStation || r.babyChangingStation;
    const matchRating = filters.minRating === "All" || parseFloat(r.rating) >= parseFloat(filters.minRating);
    return matchType && matchWheelchair && matchBabyStation && matchRating;
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div>
      <h2>Find Nearby Restrooms</h2>

      {/* Filter Bar */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem", alignItems: "center" }}>
        <label>
          Type:
          <select name="type" value={filters.type} onChange={handleChange}>
            <option value="All">All</option>
            <option value="Public">Public</option>
            <option value="Private">Private</option>
          </select>
        </label>

        <label>
          <input
            type="checkbox"
            name="wheelchairAccessible"
            checked={filters.wheelchairAccessible}
            onChange={handleChange}
          />
          ♿ Wheelchair Accessible
        </label>

        <label>
          <input
            type="checkbox"
            name="babyChangingStation"
            checked={filters.babyChangingStation}
            onChange={handleChange}
          />
          👶 Baby Changing Station
        </label>

        <label>
          Min Rating:
          <select name="minRating" value={filters.minRating} onChange={handleChange}>
            <option value="All">Any</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="4.5">4.5+</option>
          </select>
        </label>
      </div>

      {/* List + Map Layout */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {/* List */}
        <div style={{
          flex: "1 1 350px",
          maxHeight: "500px",
          overflowY: "auto",
          background: "#f9f9f9",
          borderRadius: "10px",
          padding: "1rem"
        }}>
          <h3>Restroom List</h3>
          {filteredRestrooms.length === 0 ? (
            <p>No restrooms match your filters.</p>
          ) : (
            filteredRestrooms.map((r) => (
              <div key={r.id} style={{ borderBottom: "1px solid #ddd", padding: "0.5rem 0" }}>
                <strong>{r.name}</strong><br />
                Type: {r.type}<br />
                Rating: {calculateAverageRating(r)} ⭐<br />
                ♿ {r.wheelchairAccessible ? "Accessible" : "Not Accessible"}<br />
                👶 {r.babyChangingStation ? "Changing Station" : "None"}<br />
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${r.location[0]},${r.location[1]}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "0.9rem", color: "#007bff", textDecoration: "underline" }}
                >
                  Navigate →
                </a>

                <button onClick={() => setRestroomToRate(r)} style={{ fontSize: "0.9rem"}}>
                ⭐ Rate
                </button>

              </div>
            ))
          )}
        </div>

        {restroomToRate && (
        <div style={{
          marginTop: "1rem",
          padding: "1rem",
          background: "#fff",
          border: "1px solid #ccc",
          borderRadius: "10px",
          maxWidth: "500px"
        }}>
          <h3>Rate {restroomToRate.name}</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            const rating = parseFloat(e.target.rating.value);
            const comment = e.target.comment.value;

            setRatings((prev) => ({
              ...prev,
              [restroomToRate.id]: [...(prev[restroomToRate.id] || []), { rating, comment }]
            }));

            alert(`Submitted rating for ${restroomToRate.name}: ${rating} stars\n"${comment}"`);
            setRestroomToRate(null);
            e.target.reset();
          }}>
            <label>
              Rating (1–5):{" "}
              <input type="number" name="rating" min="1" max="5" required />
            </label>
            <br /><br />
            <label>
              Comment:<br />
              <textarea name="comment" rows="3" required style={{ width: "100%" }} />
            </label>
            <br />
            <button type="submit">Submit</button>
            <button type="button" onClick={() => setRestroomToRate(null)} style={{ marginLeft: "1rem" }}>
              Cancel
            </button>
          </form>

          {ratings[restroomToRate.id] && (
            <div style={{ marginTop: "1rem", background: "#f9f9f9", padding: "1rem", borderRadius: "10px" }}>
              <h4>Reviews for {restroomToRate.name}</h4>
              {ratings[restroomToRate.id].map((review, index) => (
                <div key={index} style={{ padding: "0.5rem 0", borderBottom: "1px solid #ccc" }}>
                  ⭐ {review.rating}<br />
                  <em>{review.comment}</em>
                </div>
              ))}
            </div>
          )}


        </div>
      )}


        {/* Map */}
        <div style={{ flex: "2 1 600px", minWidth: "350px" }}>
          {position && (
            <MapContainer
              center={position}
              zoom={16}
              style={{ height: "500px", width: "100%", borderRadius: "12px" }}
              scrollWheelZoom={true}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={position}>
                <Popup><strong>You are here 📍</strong></Popup>
              </Marker>

              {filteredRestrooms.map((r) => (
                <Marker key={r.id} position={r.location}>
                  <Popup>
                    <strong>{r.name}</strong><br />
                    Type: {r.type}<br />
                    Rating: {calculateAverageRating(r)} ⭐<br />
                    ♿ {r.wheelchairAccessible ? "Accessible" : "Not Accessible"}<br />
                    👶 {r.babyChangingStation ? "Changing Station" : "None"}<br /><br />
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${r.location[0]},${r.location[1]}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#007bff", fontWeight: "bold", textDecoration: "underline" }}
                    >
                      Navigate →
                    </a>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default MapView;
