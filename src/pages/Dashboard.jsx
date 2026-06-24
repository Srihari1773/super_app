import React from "react";
import { useStore } from "../store/useStore";
import WeatherWidget from "../components/WeatherWidget";
import NotesWidget from "../components/NotesWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";

const Dashboard = () => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  // High quality default profile avatar
  const avatarUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop";

  return (
    <div className="dashboard-container">
      <div className="dashboard-grid">
        {/* User Profile Widget */}
        <div className="widget-profile">
          <div
            className="profile-avatar"
            style={{ backgroundImage: `url(${avatarUrl})` }}
          />
          <div className="profile-details">
            <span className="profile-name">{user.name}</span>
            <span className="profile-email">{user.email}</span>
            <span className="profile-username">{user.username}</span>
            
            <div className="profile-chips">
              {categories.map((cat) => (
                <span key={cat} className="profile-chip-badge">
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Weather Widget */}
        <WeatherWidget />

        {/* Notes Widget */}
        <NotesWidget />

        {/* News Widget */}
        <NewsWidget />

        {/* Timer Widget */}
        <TimerWidget />
      </div>
    </div>
  );
};

export default Dashboard;
