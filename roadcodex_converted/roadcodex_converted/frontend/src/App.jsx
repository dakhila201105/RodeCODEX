import React, { useState, useEffect } from 'react';
import './style.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showMainContent, setShowMainContent] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [showGameModal, setShowGameModal] = useState(false); // NEW: Game modal state

  // Handle welcome screen click
  const handleWelcomeClick = () => {
    setShowAuthModal(true);
  };

  // Toggle between login and register forms
  const toggleForm = () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm.classList.contains('hidden')) {
      loginForm.classList.remove('hidden');
      registerForm.classList.add('hidden');
    } else {
      loginForm.classList.add('hidden');
      registerForm.classList.remove('hidden');
    }
  };

  // Handle login
  const handleLogin = () => {
    setIsAuthenticated(true);
    setShowAuthModal(false);
    setShowMainContent(true);
  };

  // Handle registration
  const handleRegister = () => {
    setIsAuthenticated(true);
    setShowAuthModal(false);
    setShowMainContent(true);
  };

  // Handle vehicle selection
  const handleVehicleSelect = (e) => {
    document.querySelectorAll('#vehicle-section .card').forEach(card => {
      card.classList.remove('selected');
    });
    e.currentTarget.classList.add('selected');
    updateConfirmation();
  };

  // Handle level selection
  const handleLevelSelect = (e) => {
    document.querySelectorAll('#level-section .card').forEach(card => {
      card.classList.remove('selected');
    });
    e.currentTarget.classList.add('selected');
    updateConfirmation();
  };

  // Update confirmation box
  const updateConfirmation = () => {
    const vehicle = document.querySelector('#vehicle-section .card.selected')?.getAttribute('data-vehicle');
    const level = document.querySelector('#level-section .card.selected')?.getAttribute('data-level');
    
    if (vehicle && level) {
      document.getElementById('confirmation-text').textContent = `Ready to start with ${vehicle} on ${level} level?`;
      document.getElementById('confirmation-box').classList.remove('hidden');
    }
  };

  // NEW: Handle start game button click
  const handleStartGame = () => {
    const vehicle = document.querySelector('#vehicle-section .card.selected')?.getAttribute('data-vehicle');
    const level = document.querySelector('#level-section .card.selected')?.getAttribute('data-level');
    
    if (vehicle && level) {
      console.log(`Starting game with ${vehicle} on ${level} level`);
      openGameModal();
    } else {
      alert('Please select both vehicle and level first');
    }
  };

  // Open quiz modal
  const openQuizModal = () => {
    setShowQuizModal(true);
    document.body.classList.add('modal-open');
  };

  // Close quiz modal
  const closeQuizModal = () => {
    setShowQuizModal(false);
    document.body.classList.remove('modal-open');
  };

  // NEW: Open game modal
  const openGameModal = () => {
    setShowGameModal(true);
    document.body.classList.add('modal-open');
  };

  // NEW: Close game modal
  const closeGameModal = () => {
    setShowGameModal(false);
    document.body.classList.remove('modal-open');
  };

  // Close quiz modal when clicking outside
  const handleQuizModalOverlayClick = (e) => {
    if (e.target.id === 'quizModal') {
      closeQuizModal();
    }
  };

  // NEW: Close game modal when clicking outside
  const handleGameModalOverlayClick = (e) => {
    if (e.target.id === 'gameModal') {
      closeGameModal();
    }
  };

  // Close modals with Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        if (showQuizModal) closeQuizModal();
        if (showGameModal) closeGameModal();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showQuizModal, showGameModal]);

  return (
    <div className="App">
      {/* Background Video */}
      <video autoPlay muted loop playsInline id="background-video">
        <source src="/background.mp4" type="video/mp4" />
        Your browser doesn't support HTML5 video.
      </video>
  
      {/* Welcome Screen */}
      <div id="welcome-screen" onClick={handleWelcomeClick} className={showAuthModal || isAuthenticated ? 'hidden' : ''}>
        <h1>🚦 RoadCODEX 🚗</h1>
        <p>Click anywhere to start</p>
      </div>
  
      {/* Auth Modal */}
      <div id="authModal" className={`modal ${showAuthModal ? '' : 'hidden'}`}>
        <div className="modal-content">
          <div id="loginForm">
            <h2>Login</h2>
            <input type="text" id="loginUser" placeholder="Email or Username" />
            <input type="password" id="loginPassword" placeholder="Password" />
            <button id="loginBtn" onClick={handleLogin}>Login</button>
            <div className="toggle">
              Don't have an account? <a id="goRegister" onClick={toggleForm}>Register</a>
            </div>
          </div>
          <div id="registerForm" className="hidden">
            <h2>Register</h2>
            <input type="text" id="regName" placeholder="Full Name" />
            <input type="text" id="regUsername" placeholder="Username" />
            <input type="email" id="regEmail" placeholder="Email" />
            <input type="number" id="regAge" placeholder="Age" />
            <input type="password" id="regPassword" placeholder="Password" />
            <button id="registerBtn" onClick={handleRegister}>Register</button>
            <div className="toggle">
              Already have an account? <a id="goLogin" onClick={toggleForm}>Login</a>
            </div>
          </div>
        </div>
      </div>
  
      {/* Main content */}
      <div id="main-content" className={showMainContent ? '' : 'hidden'}>
        <header>
          <h1>RoadCODEX</h1>
          <h2>The Code Behind Every Turn</h2>
          <p>Choose your car, master different levels, and discover the rider</p>
        </header>
        <div className="container">
          <section>
            <h2>Choose Your Vehicle</h2>
            <div className="flex" id="vehicle-section">
              <div className="card" data-vehicle="Fury Car" onClick={handleVehicleSelect}>
                <img src="https://images.squarespace-cdn.com/content/v1/6598c8e83ff0af0197ff19f9/1709361592073-3NVJFIX9TJTEKS2KVEAQ/1958-Plymouth-Fury-Christine_0014_15.jpg" alt="Fury Car" />
                <p><b>Fury Car</b></p>
              </div>
              <div className="card" data-vehicle="Lagoon Car" onClick={handleVehicleSelect}>
                <img src="https://cache2.arabwheels.ae/system/car_generation_pictures/26037/original/Cover.?1729747160" alt="Lagoon Car" />
                <p><b>Lagoon Car</b></p>
              </div>
            </div>
          </section>
  
          <section>
            <h2>Select Your Level</h2>
            <div className="flex" id="level-section">
              <div className="card" data-level="Beginner" onClick={handleLevelSelect}>
                <h3>Beginner</h3>
                <span className="tag easy">Easy</span>
                <p>Parking & basics</p>
              </div>
              <div className="card" data-level="Intermediate" onClick={handleLevelSelect}>
                <h3>Intermediate</h3>
                <span className="tag medium">Medium</span>
                <p>City traffic</p>
              </div>
              <div className="card" data-level="Advanced" onClick={handleLevelSelect}>
                <h3>Advanced</h3>
                <span className="tag hard">Hard</span>
                <p>Highway & night</p>
              </div>
              <div className="card" data-level="Free Drive" onClick={handleLevelSelect}>
                <h3>Free Drive</h3>
                <span className="tag chill">Chill</span>
                <p>Explore freely</p>
              </div>
            </div>
          </section>
  
          <div className="confirmation-box hidden" id="confirmation-box">
            <h3 id="confirmation-text"></h3>
            <div className="button-group">
              <button id="startGameBtn" className="btn btn-primary" onClick={handleStartGame}>✅ Start Game</button>
              <button id="testSenseBtn" className="btn btn-secondary" onClick={openQuizModal}>🧠 Test Your Sense</button>
            </div>
          </div>
        </div>
      </div>

      {/* Quiz Modal */}
      {showQuizModal && (
        <div id="quizModal" className="quiz-modal" onClick={handleQuizModalOverlayClick}>
          <div className="quiz-modal-content">
            <button className="quiz-close-btn" onClick={closeQuizModal}>✕</button>
            <iframe 
              id="quizFrame" 
              src="http://localhost:5173" 
              title="Indian Driving Rules Quiz"
              frameBorder="0"
            />
          </div>
        </div>
      )}

      {/* Unity Game Modal */}
{showGameModal && (
  <div id="gameModal" className="game-modal" onClick={handleGameModalOverlayClick}>
    <div className="game-modal-content">
      <button className="game-close-btn" onClick={closeGameModal}>✕</button>
      <div className="game-info">
        <span className="game-level-badge">🏆 {document.querySelector('#level-section .card.selected')?.getAttribute('data-level')} Level</span>
        <span className="game-vehicle-badge">🚗 {document.querySelector('#vehicle-section .card.selected')?.getAttribute('data-vehicle')}</span>
      </div>
      {/* REMOVED: game-click-to-focus div */}
      <iframe 
        id="gameFrame" 
        src="/unity-game/index.html" 
        title="RoadCODEX Driving Game"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; fullscreen; gamepad; microphone; camera"
        tabIndex="0"
      />
    </div>
  </div>
)}
    </div>
  );
}

export default App;