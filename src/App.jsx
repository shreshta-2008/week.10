import React, { useState, useEffect } from 'react';
import './App.css';

// Navbar with optimized rendering
const Navbar = React.memo(({ isLoggedIn, onLogout }) => (
  <nav className="nav-container">
    <div className="nav-links">
      <a href="#home">Great Hall</a>
      <a href="#products">Diagon Alley</a>
      <a href="#contact">Owl Post</a>
    </div>
    {isLoggedIn ? (
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    ) : (
      <span className="auth-status">Lumos to send Owls</span>
    )}
  </nav>
));

const Home = () => (
  <div className="magic-card">
    <h1>The Great Hall</h1>
    <p>Welcome to Hogwarts. Your journey begins at the click of a Portkey.</p>
  </div>
);

const Products = ({ subRoute }) => {
  if (subRoute === 'wand') {
    return (
      <div className="magic-card">
        <h3>Ollivanders Wand Shop</h3>
        <p>11" Holly, Phoenix feather core. Very supple.</p>
        <a href="#products" className="back-link">Back to Shops</a>
      </div>
    );
  }
  return (
    <div className="magic-card">
      <h2>Diagon Alley</h2>
      <a href="#products/wand" className="wand-link">Visit Ollivanders</a>
    </div>
  );
};

const ContactForm = () => {
  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem('pensieve_draft');
    return saved ? JSON.parse(saved) : { name: '', email: '', message: '' };
  });

  useEffect(() => {
    localStorage.setItem('pensieve_draft', JSON.stringify(form));
  }, [form]);

  const handleSend = (e) => {
    e.preventDefault();
    alert("Expecto Patronum! Your owl is on its way.");
    localStorage.removeItem('pensieve_draft');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="magic-card">
      <h2>Owl Post</h2>
      <form onSubmit={handleSend}>
        <input 
          placeholder="Wizard Name" 
          value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})} 
        />
        <input 
          placeholder="Owl-mail" 
          value={form.email} 
          onChange={e => setForm({...form, email: e.target.value})} 
        />
        <textarea 
          placeholder="Your Message..." 
          value={form.message} 
          onChange={e => setForm({...form, message: e.target.value})} 
        />
        <button type="submit">Cast Message</button>
      </form>
    </div>
  );
};

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleHash = () => setCurrentHash(window.location.hash);
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const renderContent = () => {
    const [root, sub] = currentHash.split('/');
    switch (root) {
      case '#products': return <Products subRoute={sub} />;
      case '#contact': return isLoggedIn ? <ContactForm /> : (
        <div className="magic-card">
          <h2>Access Denied</h2>
          <button onClick={() => setIsLoggedIn(true)}>Alohomora (Login)</button>
        </div>
      );
      default: return <Home />;
    }
  };

  return (
    <>
      <div className="stars"></div>
      <Navbar isLoggedIn={isLoggedIn} onLogout={() => setIsLoggedIn(false)} />
      <main>{renderContent()}</main>
    </>
  );
}