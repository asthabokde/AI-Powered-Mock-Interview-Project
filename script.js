// generate sparkles
const sparkleContainer = document.querySelector(".sparkles");
for (let i = 0; i < 100; i++) {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.style.top = `${Math.random() * 100}%`;
  sparkle.style.left = `${Math.random() * 100}%`;
  sparkleContainer.appendChild(sparkle);
}

// Navigation Features Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Feature navigation
  const featureItems = document.querySelectorAll('.feature-item');
  
  featureItems.forEach(item => {
    item.addEventListener('click', function() {
      // Remove active class from all items
      featureItems.forEach(f => f.classList.remove('active'));
      // Add active class to clicked item
      this.classList.add('active');
      
      // Get the feature name
      const featureName = this.querySelector('span').textContent;
      console.log(`Selected feature: ${featureName}`);
      
      // Handle different feature clicks
      switch(featureName) {
        case 'Interview Copilot':
          showNotification('Interview Copilot feature coming soon!');
          break;
        case 'Mock Interview':
          // Already on mock interview page
          showNotification('You are already on the Mock Interview page!');
          break;
        case 'Preparation Hub':
          showNotification('Preparation Hub feature coming soon!');
          break;
        case 'AI Resume Builder':
          showNotification('AI Resume Builder feature coming soon!');
          break;
      }
    });
  });

  // Company logos hover effects
  const companyLogos = document.querySelectorAll('.logo-item');
  companyLogos.forEach(logo => {
    logo.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.1)';
      this.style.transition = 'transform 0.3s ease';
    });
    
    logo.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });

  // Sign Up button functionality
  const signupBtn = document.querySelector('.signup-btn');
  if (signupBtn) {
    signupBtn.addEventListener('click', function() {
      const isLoggedIn = localStorage.getItem("isLoggedIn");
      if (isLoggedIn === "true") {
        showNotification('Welcome back! Redirecting to dashboard...');
        setTimeout(() => {
          window.location.href = "skills.html";
        }, 1500);
      } else {
        showNotification('Redirecting to login page...');
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1000);
      }
    });
  }

  // Start Interview button functionality
  const startInterviewBtn = document.getElementById("start-interview-btn");
  if (startInterviewBtn) {
    startInterviewBtn.addEventListener("click", function(e) {
      e.preventDefault();
      const isLoggedIn = localStorage.getItem("isLoggedIn");
      if (isLoggedIn === "true") {
        showNotification('Starting your mock interview...');
        setTimeout(() => {
          window.location.href = "skills.html";
        }, 1500);
      } else {
        showNotification('Please login first to start interview');
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1500);
      }
    });
  }

  // Add smooth scrolling for better UX
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Add loading animation for buttons
  const buttons = document.querySelectorAll('.cta-button, .signup-btn');
  buttons.forEach(button => {
    button.addEventListener('click', function() {
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  });

  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', function() {
      const item = this.parentElement;
      item.classList.toggle('active');
      // Optionally close others:
      document.querySelectorAll('.faq-item').forEach(other => {
        if (other !== item) other.classList.remove('active');
      });
    });
  });
});

// Notification system
function showNotification(message) {
  // Remove existing notification
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.innerHTML = `
    <div class="notification-content">
      <span>${message}</span>
      <button class="notification-close">&times;</button>
    </div>
  `;

  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(45deg, #ff6b35, #ff4757);
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
    z-index: 1000;
    transform: translateX(400px);
    transition: transform 0.3s ease;
    max-width: 300px;
  `;

  notification.querySelector('.notification-content').style.cssText = `
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  `;

  notification.querySelector('.notification-close').style.cssText = `
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    padding: 0;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  // Add to page
  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);

  // Close button functionality
  notification.querySelector('.notification-close').addEventListener('click', () => {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
      notification.remove();
    }, 300);
  });

  // Auto remove after 4 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 300);
    }
  }, 4000);
}

// Add sparkle animation
function createSparkle() {
  const sparkle = document.createElement('div');
  sparkle.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    background: white;
    border-radius: 50%;
    pointer-events: none;
    animation: sparkle 2s linear infinite;
  `;
  
  sparkle.style.left = Math.random() * 100 + '%';
  sparkle.style.top = Math.random() * 100 + '%';
  
  document.body.appendChild(sparkle);
  
  setTimeout(() => {
    sparkle.remove();
  }, 2000);
}

// Add sparkle animation CSS
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
  @keyframes sparkle {
    0% {
      opacity: 0;
      transform: scale(0);
    }
    50% {
      opacity: 1;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(0);
    }
  }
`;
document.head.appendChild(sparkleStyle);

// Create random sparkles
setInterval(createSparkle, 300);

// Add page load animation
window.addEventListener('load', function() {
  const elements = document.querySelectorAll('.hero, .nav-features, .community-section');
  elements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    setTimeout(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }, index * 200);
  });
});
