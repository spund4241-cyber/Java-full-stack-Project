// =========================================
// AUTHENTICATION LOGIC WITH VALIDATION
// =========================================

// 1. Sign Up Logic
const signupForm = document.querySelector('#signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent page refresh

        const name = document.getElementById('signup-name').value.trim();
        const mobile = document.getElementById('signup-mobile').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value.trim();

        // Condition 1: Mobile number must be exactly 10 digits
        const mobileRegex = /^[0-9]{10}$/;
        if (!mobileRegex.test(mobile)) {
            alert('Please enter a valid 10-digit mobile number.');
            return;
        }

        // Condition 2: Email must contain '@' and '.com'
        if (!email.includes('@') || !email.includes('.com')) {
            alert('Email must contain "@" and ".com".');
            return;
        }

        // Condition 3: Password must contain both characters (letters) and numbers
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
        if (!passwordRegex.test(password)) {
            alert('Password must be at least 6 characters long and contain both letters and numbers.');
            return;
        }

        // Create user object if all validations pass
        const userData = {
            name: name,
            mobile: mobile,
            email: email,
            password: password
        };

        // Save user data to localStorage
        localStorage.setItem('adultifyUser', JSON.stringify(userData));

        alert('Registration successful! Redirecting to OTP verification page.');
        window.location.href = 'otp-verification.html';
    });
}

// 2. Login Logic
const loginForm = document.querySelector('#login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent page refresh

        const identifier = document.getElementById('login-identifier').value.trim();
        const password = document.getElementById('login-password').value.trim();

        // Get stored user data from localStorage
        const storedUser = JSON.parse(localStorage.getItem('adultifyUser'));

        if (!storedUser) {
            alert('No account found! Please sign up first.');
            window.location.href = 'signup.html';
            return;
        }

        // Check if identifier matches email or mobile, and password matches
        const isEmailOrMobileMatch = (identifier === storedUser.email || identifier === storedUser.mobile);
        const isPasswordMatch = (password === storedUser.password);

        if (isEmailOrMobileMatch && isPasswordMatch) {
            alert('Login successful!');
            window.location.href = 'learn.html';
        } else {
            alert('Invalid email/mobile or password. Please try again.');
        }
    });
}





// 2. Updated Login Logic
const loginForm = document.querySelector('#login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent page refresh

        const identifier = document.getElementById('login-identifier').value.trim();
        const password = document.getElementById('login-password').value.trim();

        // Get stored user data from localStorage
        const storedUser = JSON.parse(localStorage.getItem('adultifyUser'));

        if (!storedUser) {
            alert('No account found! Please sign up first.');
            window.location.href = 'signup.html';
            return;
        }

        // Check if identifier matches email or mobile, and password matches
        const isEmailOrMobileMatch = (identifier === storedUser.email || identifier === storedUser.mobile);
        const isPasswordMatch = (password === storedUser.password);

        if (isEmailOrMobileMatch && isPasswordMatch) {
            // Save login status and username temporarily for the session
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUserName', storedUser.name);

            // Redirect smoothly without alert popups
            window.location.href = 'learn.html';
        } else {
            alert('Invalid email/mobile or password. Please try again.');
        }
    });
}