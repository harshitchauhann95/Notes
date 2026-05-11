import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch subjects from our new backend API
    fetch('http://localhost:5001/api/subjects')
      .then(res => res.json())
      .then(data => {
        setSubjects(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching subjects:", err);
        setLoading(false);
      });
  }, []);

  const filteredSubjects = subjects.filter(sub => 
    sub.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    sub.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-brand">
          <span style={{ color: 'var(--primary)' }}>LPU</span>
          <span>NotesHub</span>
        </div>
        <div className="nav-links hidden-mobile">
          <a href="#home">Home</a>
          <a href="#subjects">Subjects</a>
          <a href="#about">About</a>
          <button className="btn btn-outline">Log In</button>
          <button className="btn btn-primary">Sign Up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Ace your Exams with <br/>
            <span className="gradient-text">Top LPU Notes</span>
          </h1>
          <p className="hero-subtitle">
            Access thousands of verified study materials, assignments, and previous year question papers curated by LPU toppers and professors.
          </p>
          
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Search for subjects, course codes (e.g. CSE326)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="btn btn-primary">Search</button>
          </div>
        </div>
        <div className="hero-image-container">
          <img src="/hero.png" alt="LPU Notes Hub 3D Illustration" className="hero-image" />
        </div>
      </section>

      {/* Subjects Section */}
      <section id="subjects" className="section">
        <div className="section-header">
          <h2 className="section-title">Semester 1 <span className="gradient-text">Subjects</span></h2>
          <p style={{ color: 'var(--text-muted)' }}>Browse study materials based on your curriculum.</p>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--accent)' }}>Loading subjects from backend...</p>
        ) : (
          <div className="grid">
            {filteredSubjects.map(subject => (
              <div className="card" key={subject.id}>
                {/* We use a generic image for subjects now or just nice CSS */}
                <div style={{ height: '120px', background: 'linear-gradient(135deg, var(--surface-light), var(--surface))', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--glass-border)' }}>
                  <h1 style={{ color: 'var(--primary)', opacity: 0.5, margin: 0 }}>{subject.id}</h1>
                </div>
                <div className="card-content">
                  <h3 className="card-title" style={{ fontSize: '1.1rem' }}>{subject.title}</h3>
                  <p className="card-desc">Credits: {subject.credits} • Type: {subject.type} • Units: {subject.units}</p>
                  <div className="card-meta">
                    <span>{subject.units * 3}+ Notes Available</span>
                    <span style={{ cursor: 'pointer' }}>Browse →</span>
                  </div>
                </div>
              </div>
            ))}
            {filteredSubjects.length === 0 && (
              <p style={{ textAlign: 'center', gridColumn: '1 / -1' }}>No subjects found matching your search.</p>
            )}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-col" style={{ flex: 2 }}>
            <h3 className="nav-brand"><span style={{ color: 'var(--primary)' }}>LPU</span> NotesHub</h3>
            <p style={{ color: 'var(--text-muted)', maxWidth: '300px', marginTop: '1rem' }}>
              Empowering Lovely Professional University students with quality study resources. Study smarter, not harder.
            </p>
          </div>
          <div className="footer-col">
            <h3>Resources</h3>
            <ul>
              <li><a href="#">B.Tech Notes</a></li>
              <li><a href="#">MBA Notes</a></li>
              <li><a href="#">Question Papers</a></li>
              <li><a href="#">Assignments</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Company</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} LPU NotesHub. Developed by your AI Assistant.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
