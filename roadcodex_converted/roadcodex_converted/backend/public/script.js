document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded");

  const welcomeScreen     = document.getElementById("welcome-screen");
  const authModal         = document.getElementById("authModal");
  const loginForm         = document.getElementById("loginForm");
  const registerForm      = document.getElementById("registerForm");
  const goRegister        = document.getElementById("goRegister");
  const goLogin           = document.getElementById("goLogin");
  const loginBtn          = document.getElementById("loginBtn");
  const registerBtn       = document.getElementById("registerBtn");
  const mainContent       = document.getElementById("main-content");
  const vehicleCards      = document.querySelectorAll("#vehicle-section .card");
  const levelCards        = document.querySelectorAll("#level-section .card");
  const confirmationBox   = document.getElementById("confirmation-box");
  const confirmationText  = document.getElementById("confirmation-text");
  const startGameBtn      = document.getElementById("startGameBtn");
  const testSenseBtn      = document.getElementById("testSenseBtn"); // NEW
  
  console.log("registerBtn is:", registerBtn);
  console.log("loginBtn is:", loginBtn);
  console.log("testSenseBtn is:", testSenseBtn); // NEW

  let selectedVehicle = null;
  let selectedLevel   = null;

  function showLogin() {
    console.log("Switching to login form");
    if (registerForm) registerForm.classList.add("hidden");
    if (loginForm) loginForm.classList.remove("hidden");
  }
  
  function showRegister() {
    console.log("Switching to register form");
    if (loginForm) loginForm.classList.add("hidden");
    if (registerForm) registerForm.classList.remove("hidden");
  }
  
  function closeModal() {
    console.log("Closing auth modal");
    if (authModal) authModal.classList.add("hidden");
  }
  
  if (welcomeScreen) {
    welcomeScreen.addEventListener("click", () => {
      console.log("Welcome screen clicked");
      welcomeScreen.classList.add("hidden");
      if (authModal) authModal.classList.remove("hidden");
    });
  } else {
    console.error("welcomeScreen element not found");
  }

  if (goRegister) {
    goRegister.addEventListener("click", (e) => {
      e.preventDefault();
      showRegister();
    });
  } else {
    console.error("goRegister link not found");
  }

  if (goLogin) {
    goLogin.addEventListener("click", (e) => {
      e.preventDefault();
      showLogin();
    });
  } else {
    console.error("goLogin link not found");
  }

  // Register button
  if (registerBtn) {
    registerBtn.addEventListener("click", (e) => {
      e.preventDefault();
      console.log("Register button clicked");

      const name     = document.getElementById("regName")?.value.trim();
      const username = document.getElementById("regUsername")?.value.trim();
      const email    = document.getElementById("regEmail")?.value.trim();
      const age      = document.getElementById("regAge")?.value;
      const password = document.getElementById("regPassword")?.value;

      console.log({ name, username, email, age, password });

      if (!name || !username || !email || !age || !password) {
        alert("⚠ Please fill all fields");
        return;
      }
      if (parseInt(age) < 15) {
        alert("❌ You must be at least 15 years old.");
        return;
      }

      fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password, age })
      })
      .then(response => response.json())
      .then(data => {
        console.log("Register response:", data);
        if (data.error) {
          alert("❌ " + data.error);
        } else {
          alert("✅ Registration successful! Please login.");
          showLogin();
        }
      })
      .catch(err => {
        console.error("Register error (network/server):", err);
        alert("❌ Registration failed (server error)");
      });
    });
  } else {
    console.error("registerBtn element not found");
  }

  // Login button
  if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
      e.preventDefault();
      console.log("Login button clicked");

      const userInput = document.getElementById("loginUser")?.value.trim();
      const password  = document.getElementById("loginPassword")?.value;

      console.log({ userInput, password });

      if (!userInput || !password) {
        alert("⚠ Please enter username/email and password");
        return;
      }

      fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ usernameOrEmail: userInput, password })
      })
      .then(response => response.json())
      .then(data => {
        console.log("Login response:", data);
        if (data.error) {
          alert("❌ " + data.error);
        } else {
          if (data.token && data.user) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
          }
          alert("✅ Login successful! Welcome " + data.user.username);
          closeModal();
          if (mainContent) mainContent.classList.remove("hidden");
        }
      })
      .catch(err => {
        console.error("Login error (network/server):", err);
        alert("❌ Login failed (server error)");
      });
    });
  } else {
    console.error("loginBtn element not found");
  }
  
  // Vehicle & level selection
  vehicleCards.forEach(card => {
    card.addEventListener("click", () => {
      vehicleCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      selectedVehicle = card.dataset.vehicle;
      tryShowConfirmation();
    });
  });

  levelCards.forEach(card => {
    card.addEventListener("click", () => {
      levelCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      selectedLevel = card.dataset.level;
      tryShowConfirmation();
    });
  });

  function tryShowConfirmation() {
    if (selectedVehicle && selectedLevel) {
      confirmationText.innerHTML = `🚗 You chose <strong>${selectedVehicle}</strong> on <strong>${selectedLevel}</strong> level. Ready to start?`;
      confirmationBox.classList.remove("hidden");
    }
  }

  // Start Game button
  if (startGameBtn) {
    startGameBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (selectedVehicle && selectedLevel) {
        alert(`🚀 Game Starting with ${selectedVehicle} on ${selectedLevel} level!`);
        // Put next logic here (redirect / load game / etc.)
      } else {
        alert("Please select both vehicle and level first");
      }
    });
  }
  
  // ===== NEW: Test Your Sense Button =====
  if (testSenseBtn) {
    testSenseBtn.addEventListener("click", (e) => {
      e.preventDefault();
      console.log("Test Your Sense button clicked");
      openQuizModal();
    });
  } else {
    console.error("testSenseBtn element not found");
  }

  // ===== QUIZ MODAL FUNCTIONS =====
  const quizModal = document.getElementById('quizModal');
  
  // Close modal when clicking outside (on dark overlay)
  if (quizModal) {
    quizModal.addEventListener('click', function(e) {
      if (e.target === quizModal) {
        closeQuizModal();
      }
    });
  }

});

// ===== QUIZ MODAL FUNCTIONS (Global scope for onclick) =====

function openQuizModal() {
  const modal = document.getElementById('quizModal');
  const iframe = document.getElementById('quizFrame');
  
  if (!modal || !iframe) {
    console.error('Quiz modal elements not found');
    alert('Quiz modal not properly configured. Check console for errors.');
    return;
  }
  
  // Set iframe source to quiz app URL
  iframe.src = 'http://localhost:5173';
  
  // Show modal
  modal.classList.remove('hidden');
  
  // Prevent body scroll
  document.body.classList.add('modal-open');
  
  console.log('Quiz modal opened successfully');
}

function closeQuizModal() {
  const modal = document.getElementById('quizModal');
  const iframe = document.getElementById('quizFrame');
  
  if (!modal || !iframe) return;
  
  // Hide modal
  modal.classList.add('hidden');
  
  // Clear iframe to stop quiz
  iframe.src = '';
  
  // Restore body scroll
  document.body.classList.remove('modal-open');
  
  console.log('Quiz modal closed');
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const modal = document.getElementById('quizModal');
    if (modal && !modal.classList.contains('hidden')) {
      closeQuizModal();
    }
  }
});