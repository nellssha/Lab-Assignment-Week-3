// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Theme management
    const themeBtn = document.getElementById('themeBtn');
    const body = document.body;
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.classList.add(savedTheme + '-mode');
    updateThemeButton(savedTheme);
    
    // Theme toggle functionality
    themeBtn.addEventListener('click', function() {
        if (body.classList.contains('light-mode')) {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
            updateThemeButton('dark');
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
            updateThemeButton('light');
        }
    });
    
    function updateThemeButton(theme) {
        themeBtn.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
    
    // Product Card Functionality
    const productImg = document.getElementById('productImg');
    const imageFallback = document.getElementById('imageFallback');
    const addToCartBtn = document.getElementById('addToCartBtn');
    const cartMessage = document.getElementById('cartMessage');
    
    // Image error handling
    productImg.addEventListener('error', function() {
        productImg.style.display = 'none';
        imageFallback.style.display = 'block';
    });
    
    // Add to cart functionality
    addToCartBtn.addEventListener('click', function() {
        cartMessage.textContent = '✅ Product added to cart successfully!';
        cartMessage.className = 'cart-message cart-success';
        cartMessage.style.display = 'block';
        
        // Hide message after 3 seconds
        setTimeout(() => {
            cartMessage.style.display = 'none';
        }, 3000);
    });
    
    // Form Validation
    const form = document.getElementById('registrationForm');
    const inputs = form.querySelectorAll('input[required]');
    const successMessage = document.getElementById('successMessage');
    
    // Real-time validation on blur
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
    });
    
    // Password toggle functionality
    document.getElementById('togglePassword').addEventListener('click', function() {
        togglePasswordVisibility('password');
    });
    
    document.getElementById('toggleConfirmPassword').addEventListener('click', function() {
        togglePasswordVisibility('confirmPassword');
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Clear form
            form.reset();
            clearErrors();
            
            // Show success message
            successMessage.textContent = '🎉 Registration successful! Welcome aboard!';
            successMessage.style.display = 'block';
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        }
    });
    
    function validateField(e) {
        const field = e.target;
        const fieldName = field.name;
        const errorElement = document.getElementById(fieldName + 'Error');
        const formGroup = field.closest('.form-group');
        
        let isValid = true;
        let errorMessage = '';
        
        switch(fieldName) {
            case 'fullName':
                if (!field.value.trim()) {
                    errorMessage = 'Full name is required';
                    isValid = false;
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(field.value)) {
                    errorMessage = 'Please enter a valid email address';
                    isValid = false;
                }
                break;
                
            case 'password':
                if (field.value.length < 8) {
                    errorMessage = 'Password must be at least 8 characters long';
                    isValid = false;
                }
                break;
                
            case 'confirmPassword':
                const password = document.getElementById('password').value;
                if (field.value !== password) {
                    errorMessage = 'Passwords do not match';
                    isValid = false;
                }
                break;
        }
        
        if (isValid) {
            clearError(field, formGroup, errorElement);
        } else {
            showError(field, formGroup, errorElement, errorMessage);
        }
    }
    
    function validateForm() {
        let isValid = true;
        inputs.forEach(input => {
            validateField({ target: input });
            if (input.closest('.form-group').classList.contains('error')) {
                isValid = false;
            }
        });
        return isValid;
    }
    
    function showError(input, formGroup, errorElement, message) {
        input.closest('.form-group').classList.add('error');
        errorElement.textContent = message;
    }
    
    function clearError(input, formGroup, errorElement) {
        formGroup.classList.remove('error');
        errorElement.textContent = '';
    }
    
    function clearErrors() {
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('.form-group').forEach(group => group.classList.remove('error'));
    }
    
    function togglePasswordVisibility(fieldId) {
        const field = document.getElementById(fieldId);
        const toggleBtn = document.getElementById('toggle' + fieldId.charAt(0).toUpperCase() + fieldId.slice(1));
        
        if (field.type === 'password') {
            field.type = 'text';
            toggleBtn.textContent = '🙈';
        } else {
            field.type = 'password';
            toggleBtn.textContent = '👁️';
        }
    }
});
