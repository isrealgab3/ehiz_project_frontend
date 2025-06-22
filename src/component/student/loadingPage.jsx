import React from 'react';
import "../../css/student/loadingPage.css";

export default function LoadingPage() {
  return (
    <div className="loading-page">
      <div className="loading-container">
        {/* Animated Background */}
        <div className="animated-background">
          <div className="floating-circle circle-1"></div>
          <div className="floating-circle circle-2"></div>
          <div className="floating-circle circle-3"></div>
          <div className="floating-circle circle-4"></div>
          <div className="floating-circle circle-5"></div>
        </div>

        {/* Main Content */}
        <div className="loading-content">
          {/* Logo Animation */}
          <div className="logo-container">
            <div className="logo-circle">
              <div className="logo-inner">
                <span className="logo-text">GL</span>
              </div>
            </div>
            <div className="logo-ripple ripple-1"></div>
            <div className="logo-ripple ripple-2"></div>
            <div className="logo-ripple ripple-3"></div>
          </div>

          {/* App Name */}
          <div className="app-name">
            <h1 className="app-title">
              <span className="letter" style={{'--delay': '0s'}}>G</span>
              <span className="letter" style={{'--delay': '0.1s'}}>r</span>
              <span className="letter" style={{'--delay': '0.2s'}}>a</span>
              <span className="letter" style={{'--delay': '0.3s'}}>d</span>
              <span className="letter" style={{'--delay': '0.4s'}}>L</span>
              <span className="letter" style={{'--delay': '0.5s'}}>i</span>
              <span className="letter" style={{'--delay': '0.6s'}}>n</span>
              <span className="letter" style={{'--delay': '0.7s'}}>k</span>
            </h1>
          </div>

          {/* Motto */}
          <div className="motto-container">
            <p className="motto-text">Empowered to Excel</p>
            <div className="motto-underline"></div>
          </div>

          {/* Loading Animation */}
          <div className="loading-animation">
            <div className="loading-dots">
              <div className="dot dot-1"></div>
              <div className="dot dot-2"></div>
              <div className="dot dot-3"></div>
            </div>
            <p className="loading-text">Connecting you to opportunities...</p>
          </div>

          {/* Progress Bar */}
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
        </div>

        {/* Particle System */}
        <div className="particles">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
          <div className="particle particle-4"></div>
          <div className="particle particle-5"></div>
          <div className="particle particle-6"></div>
          <div className="particle particle-7"></div>
          <div className="particle particle-8"></div>
        </div>
      </div>
    </div>
  );
}