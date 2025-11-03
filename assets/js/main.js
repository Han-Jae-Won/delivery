/* ============================================
   배달의기수 웹사이트 리뉴얼 - Main Utilities
   ============================================ */

// Toast Notifications
let toastTimeout = null;

function showToast(message, type = 'info', duration = 3000) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Auto-hide after duration
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        hideToast();
    }, duration);

    return toast;
}

function hideToast() {
    const toast = document.querySelector('.toast');
    if (toast) {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }
}

// Modal Controls
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        console.warn(`Modal with id "${modalId}" not found`);
        return;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focus trap
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusableElements.length > 0) {
        focusableElements[0].focus();
    }

    // Close on Escape key
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            closeModal(modalId);
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modalId);
        }
    });
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Initialize modal close buttons
function initModals() {
    document.querySelectorAll('.modal-close').forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
}

// Loading States
function showLoading(element) {
    if (typeof element === 'string') {
        element = document.querySelector(element);
    }
    if (element) {
        element.classList.add('loading');
    }
}

function hideLoading(element) {
    if (typeof element === 'string') {
        element = document.querySelector(element);
    }
    if (element) {
        element.classList.remove('loading');
    }
}

// Form Validation
function validateForm(formElement) {
    if (typeof formElement === 'string') {
        formElement = document.querySelector(formElement);
    }

    if (!formElement) {
        console.warn('Form element not found');
        return false;
    }

    let isValid = true;
    const requiredFields = formElement.querySelectorAll('[required]');

    // Clear previous errors
    formElement.querySelectorAll('.form-error').forEach(error => error.remove());
    formElement.querySelectorAll('.error').forEach(field => field.classList.remove('error'));

    requiredFields.forEach(field => {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name') || 'This field';

        if (!value) {
            showFieldError(field, `${fieldName}을(를) 입력해주세요.`);
            isValid = false;
        } else if (field.type === 'email' && !isValidEmail(value)) {
            showFieldError(field, '올바른 이메일 주소를 입력해주세요.');
            isValid = false;
        } else if (field.type === 'tel' && !isValidPhone(value)) {
            showFieldError(field, '올바른 전화번호를 입력해주세요.');
            isValid = false;
        } else if (field.minLength && value.length < field.minLength) {
            showFieldError(field, `최소 ${field.minLength}자 이상 입력해주세요.`);
            isValid = false;
        }
    });

    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');

    const errorElement = document.createElement('span');
    errorElement.className = 'form-error';
    errorElement.textContent = message;

    field.parentNode.appendChild(errorElement);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/;
    return phoneRegex.test(phone.replace(/-/g, ''));
}

// Tab Controls
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-list button');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetPanel = button.getAttribute('data-tab');

            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(panel => {
                panel.classList.remove('active');
            });

            // Add active class to clicked button and target panel
            button.classList.add('active');
            const panel = document.getElementById(targetPanel);
            if (panel) {
                panel.classList.add('active');
            }
        });
    });
}

// Format currency (KRW)
function formatCurrency(amount) {
    return new Intl.NumberFormat('ko-KR', {
        style: 'currency',
        currency: 'KRW'
    }).format(amount);
}

// Format number with commas
function formatNumber(number) {
    return new Intl.NumberFormat('ko-KR').format(number);
}

// Format date
function formatDate(dateString, format = 'YYYY-MM-DD') {
    const date = new Date(dateString);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    if (format === 'YYYY-MM-DD') {
        return `${year}-${month}-${day}`;
    } else if (format === 'YYYY-MM-DD HH:mm') {
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    } else if (format === 'MM/DD') {
        return `${month}/${day}`;
    }

    return dateString;
}

// Status badge helper
function getStatusBadge(status) {
    const statusMap = {
        '배송대기': 'warning',
        '배송중': 'info',
        '배송완료': 'success',
        '취소': 'error',
        '회원': 'info',
        '법인': 'neutral'
    };

    const badgeType = statusMap[status] || 'neutral';
    return `<span class="badge badge-${badgeType}">${status}</span>`;
}

// Copy to clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('클립보드에 복사되었습니다.', 'success', 2000);
        }).catch(err => {
            console.error('Failed to copy:', err);
            showToast('복사에 실패했습니다.', 'error', 2000);
        });
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            showToast('클립보드에 복사되었습니다.', 'success', 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
            showToast('복사에 실패했습니다.', 'error', 2000);
        }
        document.body.removeChild(textarea);
    }
}

// Debounce function
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Table search functionality
function initTableSearch() {
    const searchInputs = document.querySelectorAll('.table-search input');

    searchInputs.forEach(input => {
        const tableId = input.getAttribute('data-table');
        const table = document.getElementById(tableId);

        if (!table) return;

        input.addEventListener('input', debounce((e) => {
            const searchTerm = e.target.value.toLowerCase();
            const rows = table.querySelectorAll('tbody tr');

            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        }));
    });
}

// Initialize all utilities
function initUtilities() {
    initModals();
    initTabs();
    initTableSearch();
}

// Run on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUtilities);
} else {
    initUtilities();
}

// Export functions for external use
window.utils = {
    showToast,
    hideToast,
    openModal,
    closeModal,
    showLoading,
    hideLoading,
    validateForm,
    formatCurrency,
    formatNumber,
    formatDate,
    getStatusBadge,
    copyToClipboard,
    debounce
};

console.log('✅ Main utilities initialized');
