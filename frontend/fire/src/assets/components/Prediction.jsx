import React, { useState } from "react";
 import { Link,Route,Routes} from 'react-router-dom';
import "../styles/Prediction.css";

const Prediction = () => {
 
  const [windSpeed, setWindSpeed] = useState(15);
  const [humidity, setHumidity] = useState(35);
  const [temperature, setTemperature] = useState(28);
  const [timeHorizon, setTimeHorizon] = useState(24);

  return (
    <div className="app">
    
      {/* <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">🔥</span> FireGuard AI
          <p className="subtitle">Prediction & Simulation</p>
        </div>
        <ul className="nav-links">
          <li>Dashboard</li>
           <li className="active">Prediction</li> 
           <Link to="/prediction">Prediction</Link>
          <li>Simulation</li>
          <li>Analytics</li>
        </ul>
        <div className="status">🟢 System Online</div>
      </nav> */}

      <div className="content">
        
        <div className="card prediction-model">
          <h2>Fire Prediction Model</h2>
          <div className="params">
            <div className="param-section">
              <h4>Environmental Parameters</h4>
              <label>
                Wind Speed (km/h): {windSpeed}
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={windSpeed}
                  onChange={(e) => setWindSpeed(e.target.value)}
                />
              </label>
              <label>
                Humidity (%): {humidity}
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={humidity}
                  onChange={(e) => setHumidity(e.target.value)}
                />
              </label>
              <label>
                Temperature (°C): {temperature}
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                />
              </label>
            </div>

            <div className="param-section">
              <h4>Geographic Parameters</h4>
              <label>
                Vegetation Type:
                <select>
                  <option>Dense</option>
                  <option>Moderate</option>
                  <option>Sparse</option>
                </select>
              </label>
              <label>
                Terrain Type:
                <select>
                  <option>Hilly</option>
                  <option>Flat</option>
                  <option>Mixed</option>
                </select>
              </label>
              <label>
                Time Horizon (hours): {timeHorizon}
                <input
                  type="range"
                  min="1"
                  max="72"
                  value={timeHorizon}
                  onChange={(e) => setTimeHorizon(e.target.value)}
                />
              </label>
            </div>
          </div>
          <button className="run-btn">▶ Run Prediction</button>
        </div>

      
        <div className="sidebar">
        
          <div className="card status-card">
            <h3>System Status</h3>
            <p className="status-item green">✔ Prediction Engine – Online</p>
            <p className="status-item green">✔ Weather Sensors – 234 Active</p>
            <p className="status-item orange">⚠ Data Sync – Updating</p>
          </div>

        
          <div className="card alerts-card">
            <h3>Recent Alerts</h3>
            <div className="alert red">
              <strong>Critical Fire Risk</strong>
              <p>Extreme weather detected in Sector 7</p>
              <span>2m ago · Northern Forest</span>
            </div>
            <div className="alert yellow">
              <strong>Weather Alert</strong>
              <p>High winds expected in next 3 hours</p>
              <span>15m ago · Eastern Valley</span>
            </div>
            <div className="alert blue">
              <strong>System Update</strong>
              <p>Suppression systems activated</p>
              <span>1h ago · Southern Ridge</span>
            </div>
          </div>

          <div className="card actions-card">
            <h3>Quick Actions</h3>
            <button className="danger">⚠ Emergency Alert</button>
            <button className="warning">▶ Start Simulation</button>
            <button className="success">🚁 Deploy Resources</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Prediction;
