import React, { useState } from "react";
 import { Link,Route,Routes} from 'react-router-dom';
import "../styles/Analytics.css";

const Analytics = () => {

  return (
    <div className="app">
      {/* 🔥 Navbar */}
      {/* <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">🔥</span> FireGuard AI
          <p className="subtitle">Prediction & Simulation</p>
        </div>
        <ul className="nav-links">
          <li>Dashboard</li>
          <li>Prediction</li>
          <li>Simulation</li>
          <li className="active">Analytics</li>
        </ul>
        <div className="status">🟢 System Online</div>
      </nav> */}

      <div className="content">
        {/* 📊 Data Analytics */}
        <div className="card analytics">
          <div className="analytics-header">
            <h2>Data Analytics</h2>
            <div className="filters">
              <select>
                <option>Fire Risk Level</option>
                <option>Incidents</option>
                <option>Resources</option>
              </select>
              <select>
                <option>This Week</option>
                <option>Last Week</option>
                <option>This Month</option>
              </select>
              <button className="export">⬇ Export</button>
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="chart-placeholder">
            Fire Risk Level Trends
            <div className="trend-note">+12.5% from last period</div>
          </div>

          {/* KPI Stats */}
          <div className="kpi-row">
            <div className="kpi red">
              <h3>7.8/10</h3>
              <p>Average Risk Level</p>
              <span>↗ +8.2% from last week</span>
            </div>
            <div className="kpi orange">
              <h3>42</h3>
              <p>Total Incidents</p>
              <span>↘ -12.5% from last week</span>
            </div>
            <div className="kpi yellow">
              <h3>15,847 ha</h3>
              <p>Area Monitored</p>
              <span>↗ +3.1% from last week</span>
            </div>
            <div className="kpi green">
              <h3>94.2%</h3>
              <p>Prediction Accuracy</p>
              <span>↗ +2.3% from last week</span>
            </div>
          </div>

          {/* Detailed Analysis */}
          <div className="detailed-analysis">
            <h3>Detailed Analysis</h3>
            <p className="section-title">Risk Distribution by Region</p>
            <div className="region">
              <strong>Northern Forest</strong>
              <span>12 incidents</span>
              <span className="percent">85%</span>
            </div>
            <div className="region">
              <strong>Eastern Valley</strong>
              <span>8 incidents</span>
              <span className="percent">72%</span>
            </div>
            <div className="region">
              <strong>Southern Ridge</strong>
              <span>15 incidents</span>
              <span className="percent">91%</span>
            </div>
            <div className="region">
              <strong>Western Plains</strong>
              <span>3 incidents</span>
              <span className="percent">45%</span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="sidebar">
          {/* System Status */}
          <div className="card status-card">
            <h3>System Status</h3>
            <p className="status-item green">✔ Prediction Engine – Online</p>
            <p className="status-item green">✔ Weather Sensors – 234 Active</p>
            <p className="status-item orange">⚠ Data Sync – Updating</p>
          </div>

          {/* Recent Alerts */}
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

          {/* Quick Actions */}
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

export default Analytics;
