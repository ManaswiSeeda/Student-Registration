// Form validation and submission
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.btn-primary');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Submitting...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Generate registration ID
        const registrationId = generateRegistrationId();
        
        // Collect form data
        const formData = collectFormData();
        
        // In a real application, you would send this data to a server
        console.log('Form Data:', formData);
        
        // Show success message
        showSuccessMessage(registrationId);
        
        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Validate form fields
function validateForm() {
    let isValid = true;
    const requiredFields = document.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showError(field, 'This field is required');
            isValid = false;
        } else {
            clearError(field);
        }
    });
    
    // Validate email
    const email = document.getElementById('email');
    if (!isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone number
    const phone = document.getElementById('phone');
    if (!isValidPhone(phone.value)) {
        showError(phone, 'Please enter a valid 10-digit phone number');
        isValid = false;
    }
    
    // Validate file sizes
    const photoInput = document.getElementById('photo');
    if (photoInput.files.length > 0 && photoInput.files[0].size > 2 * 1024 * 1024) {
        showError(photoInput, 'Photo size must be less than 2MB');
        isValid = false;
    }
    
    const idProofInput = document.getElementById('idProof');
    if (idProofInput.files.length > 0 && idProofInput.files[0].size > 5 * 1024 * 1024) {
        showError(idProofInput, 'ID proof size must be less than 5MB');
        isValid = false;
    }
    
    return isValid;
}

// Show error message
function showError(field, message) {
    // Remove existing error message
    clearError(field);
    
    // Create error element
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    
    // Insert error message after field
    field.parentNode.appendChild(errorElement);
    field.style.borderColor = '#e74c3c';
}

// Clear error message
function clearError(field) {
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
    field.style.borderColor = '';
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone number format
function isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
}

// Collect form data
function collectFormData() {
    const formData = new FormData(document.getElementById('registrationForm'));
    const data = {};
    
    // Convert FormData to object
    for (let [key, value] of formData.entries()) {
        if (formData.get(key) instanceof File) {
            data[key] = {
                name: value.name,
                size: value.size,
                type: value.type
            };
        } else {
            data[key] = value;
        }
    }
    
    // Add timestamp
    data.submittedAt = new Date().toISOString();
    
    return data;
}

// Generate unique registration ID
function generateRegistrationId() {
    const timestamp = Date.now().toString(36);
    const randomStr = Math.random().toString(36).substr(2, 5);
    return `REG-${timestamp}-${randomStr}`.toUpperCase();
}

// Show success message
function showSuccessMessage(registrationId) {
    // Hide form
    document.querySelector('.form-container').style.display = 'none';
    
    // Show success message
    const successMessage = document.getElementById('successMessage');
    document.getElementById('registrationId').textContent = registrationId;
    successMessage.style.display = 'block';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Reset form
function resetForm() {
    if (confirm('Are you sure you want to clear all fields?')) {
        document.getElementById('registrationForm').reset();
        // Clear all error messages
        document.querySelectorAll('.error-message').forEach(error => error.remove());
        document.querySelectorAll('input, select, textarea').forEach(field => {
            field.style.borderColor = '';
        });
    }
}

// Real-time validation for specific fields
document.getElementById('email').addEventListener('blur', function() {
    if (this.value && !isValidEmail(this.value)) {
        showError(this, 'Please enter a valid email address');
    } else {
        clearError(this);
    }
});

document.getElementById('phone').addEventListener('blur', function() {
    if (this.value && !isValidPhone(this.value)) {
        showError(this, 'Please enter a valid 10-digit phone number');
    } else {
        clearError(this);
    }
});

// File input validation
document.getElementById('photo').addEventListener('change', function() {
    if (this.files.length > 0) {
        const file = this.files[0];
        if (file.size > 2 * 1024 * 1024) {
            showError(this, 'Photo size must be less than 2MB');
            this.value = '';
        } else if (!file.type.startsWith('image/')) {
            showError(this, 'Please upload an image file');
            this.value = '';
        } else {
            clearError(this);
        }
    }
});

document.getElementById('idProof').addEventListener('change', function() {
    if (this.files.length > 0) {
        const file = this.files[0];
        const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
        if (file.size > 5 * 1024 * 1024) {
            showError(this, 'ID proof size must be less than 5MB');
            this.value = '';
        } else if (!validTypes.includes(file.type)) {
            showError(this, 'Please upload a PDF, JPG, or PNG file');
            this.value = '';
        } else {
            clearError(this);
        }
    }
});

// Auto-format phone number
document.getElementById('phone').addEventListener('input', function() {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
});

document.getElementById('emergencyPhone').addEventListener('input', function() {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
});

// Enhanced date validation (prevent future dates for DOB)
document.getElementById('dateOfBirth').addEventListener('change', function() {
    const selectedDate = new Date(this.value);
    const today = new Date();
    
    if (selectedDate > today) {
        showError(this, 'Date of birth cannot be in the future');
        this.value = '';
    } else {
        clearError(this);
    }
});