import React, { useState, useEffect } from 'react';
import { ArrowRight, Users, BookOpen, Award, Mail, Phone, MapPin, Menu, X } from 'lucide-react';
import "../css/landingPage.css"; // Ensure you have the correct path to your CSS file

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className={`navbar`}>
        <div className="nav-container">
          <div className="nav-logo">
            <img 
              src="../../public/img/mtu logo.png" 
              alt="Alumni Network Logo" 
              className="logo-image"
              style={{width:70,height:55}}
            />
          </div>

          <div className={`nav-menu ${isMenuOpen ? 'nav-menu-active' : ''}`}>
            <a href="/login" className="nav-link">Login</a>
            <a href="/signup" className="nav-link">Sign Up</a>
            <a href="/gallery" className="nav-link">Gallery</a>
            <a href="/about" className="nav-link">About</a>
            <a href="/contact" className="nav-link">Contact</a>
          </div>

          <button className="nav-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <img 
            src="/placeholder.svg?height=800&width=1200" 
            alt="Alumni Network" 
            className="hero-image"
          />
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <h1 style={{marginTop:85}} className="hero-title">
              <span className="title-line">Connect.</span>
              <span className="title-line">Grow.</span>
              <span className="title-line">Excel.</span>
            </h1>
            <p className="hero-motto">Empowered to Excel</p>
            <p className="hero-description">
              Join our vibrant alumni community where connections turn into opportunities, 
              experiences become wisdom, and together we shape the future.
            </p>
            <div className="hero-buttons">
              <a href="/signup" className="btn-primary">
                Join Our Network
                <ArrowRight size={20} />
              </a>
              <a href="/login" className="btn-secondary" style={{color: "white"}}>
                Sign In
              </a>
            </div>
          </div>
          
          <div className="hero-stats" style={{marginBottom: 40}}>
            <div  className="stat-item">
              <div style={{color:"white"}} className="stat-number">5,000+</div>
              <div style={{color:"white"}}  className="stat-label">Alumni Members</div>
            </div>
            <div className="stat-item">
              <div style={{color:"white"}}  className="stat-number">50+</div>
              <div style={{color:"white"}}  className="stat-label">Countries</div>
            </div>
            <div className="stat-item">
              <div style={{color:"white"}}  className="stat-number">100+</div>
              <div style={{color:"white"}}  className="stat-label">Companies</div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator" style={{marginBottom:40}}>
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" style={{borderRadius:5}}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Join Our Alumni Network?</h2>
            <p className="section-subtitle">
              Discover the benefits of staying connected with your alma mater
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Users size={32} />
              </div>
              <h3 className="feature-title">Connect & Network</h3>
              <p className="feature-description">
                Build meaningful relationships with fellow alumni across industries and generations.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <BookOpen size={32} />
              </div>
              <h3 className="feature-title">Share Knowledge</h3>
              <p className="feature-description">
                Exchange insights, experiences, and expertise to help each other grow professionally.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Award size={32} />
              </div>
              <h3 className="feature-title">Career Growth</h3>
              <p className="feature-description">
                Access exclusive job opportunities and mentorship programs from successful alumni.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="gallery-preview-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Memories & Moments</h2>
            <p className="section-subtitle">
              Relive the best moments from our alumni events and gatherings
            </p>
          </div>

          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="/placeholder.svg?height=300&width=400" alt="Alumni Event 1" />
              <div className="gallery-overlay">
                <h4>Annual Reunion 2023</h4>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/placeholder.svg?height=300&width=400" alt="Alumni Event 2" />
              <div className="gallery-overlay">
                <h4>Networking Mixer</h4>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/placeholder.svg?height=300&width=400" alt="Alumni Event 3" />
              <div className="gallery-overlay">
                <h4>Career Fair 2023</h4>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/placeholder.svg?height=300&width=400" alt="Alumni Event 4" />
              <div className="gallery-overlay">
                <h4>Graduation Ceremony</h4>
              </div>
            </div>
          </div>

          <div className="gallery-cta">
            <a href="/gallery" className="btn-outline">
              View Full Gallery
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2 className="section-title">Get In Touch</h2>
              <p className="section-subtitle">
                Have questions? We'd love to hear from you.
              </p>

              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon">
                    <Mail size={24} />
                  </div>
                  <div className="contact-details">
                    <h4>Email</h4>
                    <p>alumni@university.edu</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <Phone size={24} />
                  </div>
                  <div className="contact-details">
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <MapPin size={24} />
                  </div>
                  <div className="contact-details">
                    <h4>Address</h4>
                    <p>123 University Ave, Campus City, ST 12345</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form">
              <form className="form">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" className="new-form-input" />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" className="new-form-input" />
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows="5" className="new-form-textarea"></textarea>
                </div>
                <button type="submit" className="btn-primary">
                  Send Message
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <img 
                src="/placeholder.svg?height=40&width=120" 
                alt="Alumni Network Logo" 
                className="logo-image"
              />
              <p className="footer-motto">Empowered to Excel</p>
            </div>

            <div className="footer-links">
              <div className="footer-section">
                <h4>Quick Links</h4>
                <a href="/about">About Us</a>
                <a href="/gallery">Gallery</a>
                <a href="/contact">Contact</a>
              </div>

              <div className="footer-section">
                <h4>Account</h4>
                <a href="/login">Login</a>
                <a href="/signup">Sign Up</a>
                <a href="/profile">Profile</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 Alumni Network. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}