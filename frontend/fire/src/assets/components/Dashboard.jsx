// import React from "react";

//  import { Link,Route,Routes} from 'react-router-dom';
// import "../styles/Dashboard.css";

// const Dashboard = () => {
//   return (
//     <div className="dashboard">

//       <div className="hero">
//         <div>
//           <h1>Forest Fire Prediction & Simulation</h1>
//           <p>
//             Advanced AI-powered system for predicting and simulating forest fire
//             behavior, helping emergency responders and forest management teams
//             make informed decisions.
//           </p>
//           <div className="hero-buttons">
//             <button className="btn-primary">Start Prediction</button>
//             <button className="btn-secondary">View Tutorial</button>
//           </div>
//         </div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-card high">
//           <h2>HIGH</h2>
//           <p>Fire Risk Level</p>
//           <span>+12%</span>
//         </div>
//         <div className="stat-card green">
//           <h2>847</h2>
//           <p>Protected Areas</p>
//           <span>+5.2%</span>
//         </div>
//         <div className="stat-card blue">
//           <h2>234</h2>
//           <p>Active Monitors</p>
//           <span>-1.8%</span>
//         </div>
//         <div className="stat-card purple">
//           <h2>94.2%</h2>
//           <p>Prediction Accuracy</p>
//           <span>+2.1%</span>
//         </div>
//       </div>

//       <div className="content-grid">
     
//         <div className="card fire-map">
//           <h3>Fire Risk Map</h3>
//           <div className="map-placeholder">[Map Placeholder]</div>
//         </div>

       
//         <div className="card weather">
//           <h3>Current Weather</h3>
//           <p>🌡️ Temperature: <b>28°C</b></p>
//           <p>💨 Wind: <b>15 km/h</b></p>
//           <p>💧 Humidity: <b>35%</b></p>
//           <p>☁️ Conditions: <b>Partly Cloudy</b></p>
//           <div className="risk-index">Fire Risk Index: <b>8.2</b></div>
//         </div>
//       </div>

    
//       <div className="card alerts">
//         <h3>Recent Alerts</h3>
//         <div className="alert red">
//           <strong>Critical Fire Risk</strong>
//           <p>Extreme weather conditions detected in Sector 7</p>
//           <span>2m ago</span>
//         </div>
//         <div className="alert orange">
//           <strong>Weather Alert</strong>
//           <p>High winds expected in next 3 hours (Eastern Valley)</p>
//           <span>15m ago</span>
//         </div>
//         <div className="alert blue">
//           <strong>System Update</strong>
//           <p>Fire suppression systems activated successfully</p>
//           <span>1h ago</span>
//         </div>
//       </div>

  
//       <div className="card quick-actions">
//         <h3>Quick Actions</h3>
//         <button className="btn-danger">Emergency Alert</button>
//         <button className="btn-primary">Start Simulation</button>
//         <button className="btn-secondary">Deploy Resources</button>
//       </div>
//     </div>
//   );
// }
// export default Dashboard;


import React from "react";
import "../styles/Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">
      {/* Hero Section */}
      <div className="hero">
        <div>
          <h1>Forest Fire Prediction & Simulation</h1>
          <p>
            Advanced AI-powered system for predicting and simulating forest fire
            behavior, helping emergency responders and forest management teams
            make informed decisions.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Start Prediction</button>
            <button className="btn-secondary">View Tutorial</button>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="main-grid">
        {/* LEFT SIDE */}
        <div className="left-col">
          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card high">
              <h2>HIGH</h2>
              <p>Fire Risk Level</p>
              <span>+12%</span>
            </div>
            <div className="stat-card green">
              <h2>847</h2>
              <p>Protected Areas</p>
              <span>+5.2%</span>
            </div>
            <div className="stat-card blue">
              <h2>234</h2>
              <p>Active Monitors</p>
              <span>-1.8%</span>
            </div>
            <div className="stat-card purple">
              <h2>94.2%</h2>
              <p>Prediction Accuracy</p>
              <span>+2.1%</span>
            </div>
          </div>

          {/* Fire Risk Map + Weather */}
          <div className="content-grid">
            <div className="card fire-map">
              <h3>Fire Risk Map</h3>
              <div className="map-placeholder">[Map Placeholder]</div>
            </div>

            <div className="card weather">
              <h3>Current Weather</h3>
              <p>🌡️ Temperature: <b>28°C</b></p>
              <p>💨 Wind: <b>15 km/h</b></p>
              <p>💧 Humidity: <b>35%</b></p>
              <p>☁️ Conditions: <b>Partly Cloudy</b></p>
              <div className="risk-index">Fire Risk Index: <b>8.2</b></div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right-col">
          {/* System Status */}
          <div className="card system-status">
            <h3>System Status</h3>
            <ul>
              <li>✅ Prediction Engine - <span className="online">Online</span></li>
              <li>🌐 Weather Sensors - <span className="active">234 Active</span></li>
              <li>🔄 Data Sync - <span className="updating">Updating</span></li>
            </ul>
          </div>

          {/* Alerts */}
          <div className="card alerts">
            <h3>Recent Alerts</h3>
            <div className="alert red">
              <strong>Critical Fire Risk</strong>
              <p>Extreme weather conditions detected in Sector 7</p>
              <span>2m ago</span>
            </div>
            <div className="alert orange">
              <strong>Weather Alert</strong>
              <p>High winds expected in next 3 hours (Eastern Valley)</p>
              <span>15m ago</span>
            </div>
            <div className="alert blue">
              <strong>System Update</strong>
              <p>Fire suppression systems activated successfully</p>
              <span>1h ago</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card quick-actions">
            <h3>Quick Actions</h3>
            <button className="btn-danger">Emergency Alert</button>
            <button className="btn-primary">Start Simulation</button>
            <button className="btn-secondary">Deploy Resources</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
