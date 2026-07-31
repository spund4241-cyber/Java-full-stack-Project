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
            alert('कृपया १० अंकांचा वैध मोबाईल नंबर प्रविष्ट करा.');
            return;
        }

        // Condition 2: Email must contain '@' and '.com'
        if (!email.includes('@') || !email.includes('.com')) {
            alert('ईमेलमध्ये "@" आणि ".com" असणे अनिवार्य आहे.');
            return;
        }

        // Condition 3: Password must contain both characters (letters) and numbers
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
        if (!passwordRegex.test(password)) {
            alert('पासवर्ड किमान ६ अंकी असावा आणि त्यात अक्षरे (letters) व अंक (numbers) दोन्ही असणे आवश्यक आहे.');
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

        alert('नोंदणी यशस्वी! आता OTP पडताळणी पेजवर जात आहे.');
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
            alert('कोणतेही खाते आढळले नाही! कृपया आधी साइन अप करा.');
            window.location.href = 'signup.html';
            return;
        }

        // Check if identifier matches email or mobile, and password matches
        const isEmailOrMobileMatch = (identifier === storedUser.email || identifier === storedUser.mobile);
        const isPasswordMatch = (password === storedUser.password);

        if (isEmailOrMobileMatch && isPasswordMatch) {
            alert('लॉगिन यशस्वी झाले!');
            window.location.href = 'learn.html';
        } else {
            alert('चुकीचा ईमेल/मोबाईल किंवा पासवर्ड. कृपया पुन्हा प्रयत्न करा.');
        }
    });
}
function validateLoginInput(identifier, password) {
    // 1. Check for valid Email or 10-digit Mobile Number
    const isEmail = identifier.includes('@') && identifier.includes('.com');
    const isMobile = /^\d{10}$/.test(identifier);

    if (!isEmail && !isMobile) {
        alert("Please enter a valid email (e.g., test@gmail.com) or a 10-digit mobile number!");
        return false;
    }

    // 2. Check if the password contains a mix of letters and numbers
    const hasLetters = /[a-zA-Z]/.test(password);
    const hasNumbers = /\d/.test(password);

    if (!hasLetters || !hasNumbers) {
        alert("Password must contain a mix of letters and numbers for security!");
        return false;
    }

    // Returns true if all conditions pass
    return true;
}
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the form from refreshing the page

    const userInput = document.getElementById('emailOrPhone').value; // Input field for email/mobile
    const userPass = document.getElementById('password').value;     // Input field for password

    // Call the validation function
    if (validateLoginInput(userInput, userPass)) {
        console.log("Validation successful!");
        // Add your code here to save data to localStorage or proceed further
    }
});