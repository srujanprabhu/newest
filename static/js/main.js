// Main JavaScript file for interactive features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize form validation
    initializeFormValidation();
    
    // Initialize smooth scrolling for anchor links
    initializeSmoothScrolling();
    
    // Initialize tooltips if Bootstrap tooltips are used
    initializeTooltips();
    
    // Add loading states to buttons
    initializeLoadingStates();
});

/**
 * Initialize form validation for contact form
 */
function initializeFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            // Get form elements
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            const submitBtn = document.getElementById('submitBtn');
            
            // Reset previous validation states
            contactForm.classList.remove('was-validated');
            clearCustomValidation();
            
            // Validate form
            let isValid = true;
            
            // Name validation
            if (!name.value.trim()) {
                showFieldError(name, 'Name is required');
                isValid = false;
            }
            
            // Email validation
            if (!email.value.trim()) {
                showFieldError(email, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email.value.trim())) {
                showFieldError(email, 'Please enter a valid email address');
                isValid = false;
            }
            
            // Subject validation
            if (!subject.value.trim()) {
                showFieldError(subject, 'Subject is required');
                isValid = false;
            }
            
            // Message validation
            if (!message.value.trim()) {
                showFieldError(message, 'Message is required');
                isValid = false;
            }
            
            if (isValid) {
                // Show loading state
                showButtonLoading(submitBtn);
                
                // Submit form
                submitContactForm(contactForm, submitBtn);
            } else {
                // Show validation errors
                contactForm.classList.add('was-validated');
            }
        });
    }
}

/**
 * Submit contact form via AJAX
 */
function submitContactForm(form, button) {
    const formData = new FormData(form);
    
    fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
            'X-Requested-With': 'XMLHttpRequest'
        }
    })
    .then(response => {
        if (response.ok) {
            return response.text();
        }
        throw new Error('Network response was not ok');
    })
    .then(data => {
        // Check if response contains success message
        if (data.includes('alert-success')) {
            // Form submitted successfully
            form.reset();
            form.classList.remove('was-validated');
            showSuccessMessage('Thank you for your message! We will get back to you soon.');
        } else {
            // There were validation errors, reload the page to show them
            window.location.reload();
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showErrorMessage('Sorry, there was an error submitting your message. Please try again.');
    })
    .finally(() => {
        hideButtonLoading(button);
    });
}

/**
 * Show field-specific error
 */
function showFieldError(field, message) {
    field.classList.add('is-invalid');
    
    let feedback = field.parentNode.querySelector('.invalid-feedback');
    if (feedback) {
        feedback.textContent = message;
    }
}

/**
 * Clear custom validation states
 */
function clearCustomValidation() {
    const invalidFields = document.querySelectorAll('.is-invalid');
    invalidFields.forEach(field => {
        field.classList.remove('is-invalid');
    });
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show button loading state
 */
function showButtonLoading(button) {
    const buttonText = button.querySelector('.button-text');
    const buttonLoading = button.querySelector('.button-loading');
    
    if (buttonText && buttonLoading) {
        buttonText.classList.add('d-none');
        buttonLoading.classList.remove('d-none');
    }
    
    button.disabled = true;
}

/**
 * Hide button loading state
 */
function hideButtonLoading(button) {
    const buttonText = button.querySelector('.button-text');
    const buttonLoading = button.querySelector('.button-loading');
    
    if (buttonText && buttonLoading) {
        buttonText.classList.remove('d-none');
        buttonLoading.classList.add('d-none');
    }
    
    button.disabled = false;
}

/**
 * Show success message
 */
function showSuccessMessage(message) {
    showAlert(message, 'success');
}

/**
 * Show error message
 */
function showErrorMessage(message) {
    showAlert(message, 'danger');
}

/**
 * Show alert message
 */
function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.alert-temp');
    existingAlerts.forEach(alert => alert.remove());
    
    // Create new alert
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show alert-temp`;
    alertDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'danger' ? 'exclamation-triangle' : 'info-circle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Insert after navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        const container = document.createElement('div');
        container.className = 'container mt-3';
        container.appendChild(alertDiv);
        navbar.insertAdjacentElement('afterend', container);
    }
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        if (alertDiv && alertDiv.parentNode) {
            alertDiv.parentNode.remove();
        }
    }, 5000);
}

/**
 * Initialize smooth scrolling for anchor links
 */
function initializeSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Initialize Bootstrap tooltips
 */
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

/**
 * Initialize loading states for buttons
 */
function initializeLoadingStates() {
    const buttons = document.querySelectorAll('.btn[data-loading]');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.disabled) {
                showButtonLoading(this);
                
                // Auto-hide loading after 3 seconds if not manually hidden
                setTimeout(() => {
                    hideButtonLoading(this);
                }, 3000);
            }
        });
    });
}

/**
 * Utility function to debounce rapid function calls
 */
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        
        if (callNow) func.apply(context, args);
    };
}

/**
 * Handle navbar collapse on mobile when clicking links
 */
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link')) {
        const navbar = document.querySelector('.navbar-collapse');
        if (navbar && navbar.classList.contains('show')) {
            const toggleButton = document.querySelector('.navbar-toggler');
            if (toggleButton) {
                toggleButton.click();
            }
        }
    }
});

/**
 * Add scroll-based effects
 */
window.addEventListener('scroll', debounce(function() {
    const scrolled = window.pageYOffset;
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        if (scrolled > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
}, 10));
