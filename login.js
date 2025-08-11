<script>
  document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // LOGIN
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        if (username === '' || password === '') {
          alert('Please fill in all fields.');
          return;
        }
        try {
          const res = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
          });
          const data = await res.json();
          if (res.ok) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', username);
            alert('Login successful!');
            window.location.href = 'resume.html';
          } else {
            alert(data.message || 'Login failed.');
          }
        } catch (err) {
          alert('Error connecting to server.');
        }
      });
    }

    // REGISTER
    if (registerForm) {
      registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value.trim();
        if (username === '' || password === '') {
          alert('Please fill in all fields.');
          return;
        }
        try {
          const res = await fetch('http://localhost:3000/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
          });
          const data = await res.json();
          if (res.ok) {
            alert('Registration successful! You can now log in.');
            // Optionally, auto-fill login form
            document.getElementById('email').value = username;
            document.getElementById('password').value = '';
          } else {
            alert(data.message || 'Registration failed.');
          }
        } catch (err) {
          alert('Error connecting to server.');
        }
      });
    }
  });
</script>
