import React, { useEffect, useState } from 'react';

/**
 * Real-time clock + browser geolocation (lat/long)
 * - No external API calls; displays local time and coordinates if user allows
 */
const ClockLocation = () => {
  const [time, setTime] = useState(new Date());
  const [loc, setLoc] = useState({ lat: null, lng: null, error: '' });

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLoc((s) => ({ ...s, error: 'Geolocation not supported' }));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude, error: '' });
      },
      (err) => setLoc((s) => ({ ...s, error: err.message || 'Permission denied' })),
      { enableHighAccuracy: false, timeout: 5000, maximumAge: 60000 }
    );
  }, []);

  const timeStr = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).format(time);

  return (
    <div className="clock-location" aria-label="clock and location">
      <div className="clock-section">
        <span className="clock-icon">🕐</span>
        <span className="clock-time">{timeStr}</span>
      </div>
      {loc.lat && loc.lng && (
        <div className="location-section">
          <span className="location-icon">📍</span>
          <span className="location-text">{loc.lat.toFixed(3)}, {loc.lng.toFixed(3)}</span>
        </div>
      )}
    </div>
  );
};

export default ClockLocation;
