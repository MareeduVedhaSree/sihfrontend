import React, { useState } from "react";
 import { Link,Route,Routes} from 'react-router-dom';
import "../styles/Simulation.css";

const Simulation = () => {
  const [windSpeed, setWindSpeed] = useState(25);
  const [humidity, setHumidity] = useState(55);
  const [temperature, setTemperature] = useState(25);

  return (
    <div className="app">
  
      {/* <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">🔥</span> FireGuard AI
          <p className="subtitle">Prediction & Simulation</p>
        </div>
        <ul className="nav-links">
          <li>Dashboard</li>
           <li>Prediction</li> 
         
          <li className="active">Simulation</li>
          <li>Analytics</li>
        </ul>
        <div className="status">🟢 System Online</div>
      </nav> */}

      <div className="content">
       
        <div className="card simulation-model">
          <h2>Fire Spread Simulation</h2>
          <div className="sim-controls">
            <button className="play">▶ Play</button>
            <button className="reset">⟳ Reset</button>
            <select>
              <option>1x</option>
              <option>2x</option>
              <option>4x</option>
            </select>
            <span className="timer">Time: 0h 0m</span>
          </div>

        
          <div className="sim-canvas">
            <div className="fire-spot small"></div>
            <div className="fire-spot medium"></div>
            <div className="fire-spot large"></div>
            <div className="wind-info">🌬 NE 15 km/h</div>
          </div>

          <div className="stats-row">
            <div>
              <strong>100</strong>
              <p>Spread %</p>
            </div>
            <div>
              <strong>100%</strong>
              <p>Intensity</p>
            </div>
            <div>
              <strong>40</strong>
              <p>Area (ha)</p>
            </div>
            <div>
              <strong>1x</strong>
              <p>Speed</p>
            </div>
          </div>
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

    
      <div className="card sim-params">
        <h3>Simulation Parameters</h3>
        <label>
          Wind Speed: {windSpeed}
          <input
            type="range"
            min="0"
            max="50"
            value={windSpeed}
            onChange={(e) => setWindSpeed(e.target.value)}
          />
        </label>
        <label>
          Humidity: {humidity}
          <input
            type="range"
            min="10"
            max="100"
            value={humidity}
            onChange={(e) => setHumidity(e.target.value)}
          />
        </label>
        <label>
          Temperature: {temperature}°C
          <input
            type="range"
            min="0"
            max="50"
            value={temperature}
            onChange={(e) => setTemperature(e.target.value)}
          />
        </label>
      </div>
    </div>
  );
}

export default Simulation;
