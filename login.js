document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const usernameError = document.getElementById('usernameError');
    const passwordError = document.getElementById('passwordError');
    const togglePassword = document.getElementById('togglePassword');

    // Prevent numbers from being typed directly in username
    usernameInput.addEventListener('keydown', function(e) {
        // Allow: backspace, tab, left/right arrows, delete, home, end
        if (
            [8, 9, 37, 39, 46, 35, 36].indexOf(e.keyCode) !== -1 ||
            (e.ctrlKey && (e.key === 'a' || e.key === 'c' || e.key === 'v' || e.key === 'x'))
        ) {
            return;
        }
        // Block number keys
        if ((e.key >= '0' && e.key <= '9')) {
            e.preventDefault();
        }
    });

    // Also prevent numbers from being pasted in username
    usernameInput.addEventListener('input', function(e) {
        let newValue = usernameInput.value.replace(/[0-9]/g, '');
        if (usernameInput.value !== newValue) {
            usernameInput.value = newValue;
        }
    });

    togglePassword.addEventListener('click', function() {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            togglePassword.textContent = 'Hide';
        } else {
            passwordInput.type = 'password';
            togglePassword.textContent = 'Show';
        }
    });

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let valid = true;
        usernameError.textContent = '';
        passwordError.textContent = '';

        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        // Username validation
        if (username === '') {
            usernameError.textContent = 'Username is required.';
            valid = false;
        } else if (!/^[a-zA-Z]+$/.test(username)) {
            usernameError.textContent = 'Username must only contain letters (no numbers or special characters).';
            valid = false;
        }

        // Password validation
        if (password === '') {
            passwordError.textContent = 'Password is required.';
            valid = false;
        }

        if (valid) {
            // Do login logic here (this is just a placeholder)
            alert('Login successful!\nWelcome, ' + username + '!');
            loginForm.reset();
            passwordInput.type = "password";
            togglePassword.textContent = "Show";
        }
    });
});