import { useEffect, useState } from "react";
import MapView from "./MapView";
import "./Home.css";

function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  if (!user) return <div className="home-loading">Loading...</div>;

  return (
    <div className="home-container">
      <h1>Welcome, {user.username} 👋</h1>

      <div className="preferences-card">
        <h2>Your Preferences</h2>
        <ul>
          <li>🚻 Wheelchair Accessible: {user.wheelchairAccessible ? "Yes" : "No"}</li>
          <li>👶 Baby Changing Station: {user.babyChangingStation ? "Yes" : "No"}</li>
        </ul>
      </div>

      <div className="map-section">
        <h2>Find Restrooms Near You</h2>
        <MapView />
        <div className="filters-placeholder">[Filters Placeholder]</div>
        <div className="results-placeholder">[Results Placeholder]</div>
      </div>
    </div>
  );
}

export default Home;
