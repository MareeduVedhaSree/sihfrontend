// import { useState } from 'react'
//  import { BrowserRouter } from "react-router-dom";

// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'


// import Dashboard from './assets/components/Dashboard'
// import Prediction from './assets/components/Prediction'
// import Simulation from './assets/components/Simulation'
// import Analytics from './assets/components/Analytics'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <BrowserRouter>
//       <nav>
//         <Link to="/dashboard">Dashboard</Link> |{" "}
//         <Link to="/prediction">Prediction</Link> |{" "}
//         <Link to="/simulation">Simulation</Link> |{" "}
//         <Link to="/analytics">Analytics</Link>
//       </nav>
// <Routes>
// <Route path="/dashboard" element={<Dashboard />} />
// <Route path="/prediction" element={< Prediction/>} />
// <Route path="/simulation" element={<Simulation />} />
// <Route path="/analytics" element={<Analytics />} />
// </Routes>
//   </BrowserRouter>
//     </>
//   )
// }

// export default App


import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import "./App.css";

import Dashboard from "./assets/components/Dashboard";
import Prediction from "./assets/components/Prediction";
import Simulation from "./assets/components/Simulation";
import Analytics from "./assets/components/Analytics";

function App() {
  return (
    <BrowserRouter>
    
         <nav className="navbar">
      <div className="header-container">
     <img src="/images/Screenshot 2025-08-23 222705.png" alt='error' height="95px" width="150px" />
  <div className="header-text">
    <h1>INCENDIO INTEL</h1>
    <p>PREDICTION & SIMULATION</p>
  </div>
</div>

        <ul className="nav-links">
                   <Link to="/dashboard">Dashboard</Link>
  <Link to="/prediction">Prediction</Link>
          <Link to="/simulation">Simulation</Link>
          <Link to="/analytics">Analytics</Link>
         
        </ul>
        <div className="status">🟢 System Online</div>
     
       
        </nav>
   
      <main>
        <Routes>
        
          <Route path="/" element={<Navigate to="/dashboard" />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/prediction" element={<Prediction />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
