/**
 * Main App Component
 * 
 * This is the root component of the React application that sets up routing
 * and navigation between different pages.
 */

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import FetchConfig from './FetchConfig'
import UpdateRemark from './UpdateRemark'

/**
 * Main App Component
 * 
 * Sets up the router and defines routes for the application:
 * - "/" : Hero/Home page with navigation
 * - "/fetch-config" : Page to fetch configuration data
 * - "/update-remark" : Page to update configuration remarks
 * 
 * @returns {JSX.Element} The main app component with routing
 */
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/fetch-config" element={<FetchConfig />} />
        <Route path="/update-remark" element={<UpdateRemark />} />
      </Routes>
    </BrowserRouter>
  )
}

/**
 * Hero Page Component
 * 
 * The landing page component that provides navigation to other pages.
 * 
 * @returns {JSX.Element} The hero page with navigation cards
 */
const HeroPage = () => {
  return (
    <div className="hero-container">
      <div className="hero-content">

        {/* Main title of the application */}
        <h1 className="hero-title">Configuration Manager</h1>

        {/* Navigation cards for different features */}
        <div className="hero-nav">
          {/* Fetch Configuration Navigation Card */}
          <div className="hero-nav-item">
            <div className="hero-nav-title">
              <Link to={"/fetch-config"}>📋 Fetch Configuration</Link>
            </div>
            <div className="hero-nav-url">Retrieve configuration data by ID</div>
          </div>

          {/* Update Remark Navigation Card */}
          <div className="hero-nav-item">
            <div className="hero-nav-title">
              <Link to={"/update-remark"}>✏️ Update Remark</Link>
            </div>
            <div className="hero-nav-url">Modify configuration remarks</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
