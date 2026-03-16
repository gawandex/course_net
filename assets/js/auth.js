// Authentication JavaScript

// Toggle Password Visibility
document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', function() {
        const input = this.previousElementSibling;
        const icon = this.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('bi-eye');
            icon.classList.add('bi-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('bi-eye-slash');
            icon.classList.add('bi-eye');
        }
    });
});

// Login Form Validation
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!loginForm.checkValidity()) {
            e.stopPropagation();
            loginForm.classList.add('was-validated');
            return;
        }
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Email validation
        if (!isValidEmail(email)) {
            showError('email', 'Please enter a valid email address.');
            return;
        }
        
        // Simulate login (in real app, this would be an API call)
        showSuccessMessage('Login successful! Redirecting...');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// Sign Up Form Validation
const signupForm = document.getElementById('signupForm');

if (signupForm) {
    const signupPassword = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset validation
        signupForm.classList.remove('was-validated');
        
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = signupPassword.value;
        const confirm = confirmPassword.value;
        const termsChecked = document.getElementById('termsCheck').checked;
        
        let isValid = true;
        
        // First name validation
        if (!firstName) {
            showError('firstName', 'First name is required.');
            isValid = false;
        }
        
        // Last name validation
        if (!lastName) {
            showError('lastName', 'Last name is required.');
            isValid = false;
        }
        
        // Email validation
        if (!email || !isValidEmail(email)) {
            showError('signupEmail', 'Please enter a valid email address.');
            isValid = false;
        }
        
        // Password validation
        if (password.length < 8) {
            showError('signupPassword', 'Password must be at least 8 characters long.');
            isValid = false;
        }
        
        // Password match validation
        if (password !== confirm) {
            showError('confirmPassword', 'Passwords do not match.');
            isValid = false;
        }
        
        // Terms validation
        if (!termsChecked) {
            showError('termsCheck', 'You must agree to the terms and conditions.');
            isValid = false;
        }
        
        if (!isValid) {
            signupForm.classList.add('was-validated');
            return;
        }
        
        // Simulate sign up (in real app, this would be an API call)
        showSuccessMessage('Account created successfully! Redirecting...');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
    
    // Real-time password match validation
    confirmPassword.addEventListener('input', function() {
        if (this.value && this.value !== signupPassword.value) {
            this.setCustomValidity('Passwords do not match');
            this.classList.add('is-invalid');
        } else {
            this.setCustomValidity('');
            this.classList.remove('is-invalid');
        }
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show error message
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const feedback = field.parentElement.querySelector('.invalid-feedback') || 
                    field.parentElement.parentElement.querySelector('.invalid-feedback');
    
    if (feedback) {
        feedback.textContent = message;
    }
    
    field.classList.add('is-invalid');
}

// Clear error
function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    field.classList.remove('is-invalid');
}

// Show success message
function showSuccessMessage(message) {
    // Check if success message element exists
    let successDiv = document.querySelector('.success-message');
    
    if (!successDiv) {
        successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        const form = document.querySelector('form');
        form.insertBefore(successDiv, form.firstChild);
    }
    
    successDiv.innerHTML = `
        <i class="bi bi-check-circle-fill"></i>
        ${message}
    `;
    successDiv.classList.add('show');
    
    // Scroll to top of form
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Clear validation on input
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        this.classList.remove('is-invalid');
    });
});

// Social login buttons (placeholder functionality)
document.querySelectorAll('.btn-social').forEach(button => {
    button.addEventListener('click', function() {
        const provider = this.textContent.trim();
        alert(`${provider} authentication is not implemented in this demo.`);
    });
});

// Password strength indicator for signup
const signupPassword = document.getElementById('signupPassword');

if (signupPassword) {
    signupPassword.addEventListener('input', function() {
        const password = this.value;
        const requirements = this.parentElement.parentElement.querySelector('.password-requirements small');
        
        if (password.length === 0) {
            requirements.textContent = 'Password must be at least 8 characters long';
            requirements.style.color = 'var(--text-light)';
            return;
        }
        
        if (password.length < 8) {
            requirements.textContent = `${8 - password.length} more character${8 - password.length > 1 ? 's' : ''} needed`;
            requirements.style.color = '#f59e0b';
        } else {
            const strength = getPasswordStrength(password);
            requirements.textContent = `Password strength: ${strength}`;
            
            if (strength === 'Weak') {
                requirements.style.color = '#ef4444';
            } else if (strength === 'Medium') {
                requirements.style.color = '#f59e0b';
            } else {
                requirements.style.color = '#22c55e';
            }
        }
    });
}

// Calculate password strength
function getPasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;
    
    if (strength <= 2) return 'Weak';
    if (strength <= 4) return 'Medium';
    return 'Strong';
}
