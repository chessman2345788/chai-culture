import { useState, useEffect } from 'react';
import './App.css';

const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitterIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-12.7 12.5S7 2.8 12 5.4c.5-1 1.8-1.5 2.5-1.5 1.2 0 3 .8 3 2.5 0 0 .5-1.2 1.5-1.9z"></path>
  </svg> 
); 

const ShareIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3"></circle>
      <circle cx="6" cy="12" r="3"></circle>
      <circle cx="18" cy="19" r="3"></circle>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
    </svg>
);

const FacebookIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
)

function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <>
      <div className={`splash-screen ${!loading ? 'fade-out' : ''}`}>
        <div className="splash-logo">
           <div className="logo-icon-large">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--color-royal-gold)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                <line x1="6" y1="1" x2="6" y2="4"></line>
                <line x1="10" y1="1" x2="10" y2="4"></line>
                <line x1="14" y1="1" x2="14" y2="4"></line>
              </svg>
           </div>
           <h1 className="splash-title">Chai Culture</h1>
        </div>
      </div>

      <div className={`landing-page ${loading ? 'hidden' : 'visible'}`}>
        <div className="overlay"></div>
        
        <header className="header">
          <div className="logo-container">
             <span className="logo-text">Chai Culture</span>
          </div>
        </header>

        <main className="main-content">
          <div className="hero-section">
            <div className="badge">Launching Soon</div>
            <h1 className="hero-title">Brew the Royal Tradition</h1>
            <p className="hero-description">
              Experience the authentic taste of royal Indian households. 
              Premium instant chai, crafted for the modern connoisseur.
            </p>

            <form className="signup-form" onSubmit={handleSubmit}>
              {!submitted ? (
                <>
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="email-input"
                  />
                  <button type="submit" className="cta-button">Notify Me</button>
                </>
              ) : (
                <div className="success-message">Thank you! You're on the list.</div>
              )}
            </form>
          </div>
        </main>

        <footer className="footer">
          <div className="social-links">
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" aria-label="Share"><ShareIcon /></a>
          </div>
          <p className="copyright">&copy; {new Date().getFullYear()} Chai Culture. All rights reserved.</p>
        </footer>
      </div>
    </>
  )
}

export default App
