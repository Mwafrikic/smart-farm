// ========================================
// SmartFarm - Main Application
// ========================================

// App State
const AppState = {
    currentPage: 'dashboard',
    theme: 'light',
    data: {
        phReadings: [],
        tasks: [],
        scans: [],
        chatHistory: []
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    initializeUI();
    initializeNavigation();
    initializeTheme();
    initializeToast();
});

// Load State from LocalStorage
function loadState() {
    const savedState = localStorage.getItem('smartFarmState');
    if (savedState) {
        const parsed = JSON.parse(savedState);
        AppState.data = parsed.data || AppState.data;
        AppState.theme = parsed.theme || 'light';
    }
}

// Save State to LocalStorage
function saveState() {
    localStorage.setItem('smartFarmState', JSON.stringify({
        data: AppState.data,
        theme: AppState.theme
    }));
}

// Initialize UI
function initializeUI() {
    // Set initial theme
    if (AppState.theme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        updateThemeIcon();
    }
}

// Initialize Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateTo(page);
        });
    });
    
    // Handle URL hash navigation
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.slice(1);
        if (hash) {
            navigateTo(hash);
        }
    });
    
    // Check initial hash
    const initialHash = window.location.hash.slice(1);
    if (initialHash) {
        navigateTo(initialHash);
    }
}

// Navigate to Page
function navigateTo(pageId) {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    // Update nav links
    navLinks.forEach(link => {
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Update pages
    pages.forEach(page => {
        if (page.id === pageId) {
            page.classList.add('active');
        } else {
            page.classList.remove('active');
        }
    });
    
    AppState.currentPage = pageId;
    window.location.hash = pageId;
    
    // Close mobile menu if open
    const nav = document.getElementById('mainNav');
    nav.classList.remove('open');
}

// Initialize Theme Toggle
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', toggleTheme);
    
    const menuToggle = document.getElementById('menuToggle');
    menuToggle.addEventListener('click', toggleMobileMenu);
}

// Toggle Theme
function toggleTheme() {
    AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
    
    if (AppState.theme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    } else {
        document.body.removeAttribute('data-theme');
    }
    
    updateThemeIcon();
    saveState();
}

// Update Theme Icon
function updateThemeIcon() {
    const themeIcon = document.querySelector('#themeToggle i');
    if (AppState.theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const nav = document.getElementById('mainNav');
    nav.classList.toggle('open');
}

// Initialize Toast
function initializeToast() {
    // Close toast on click
    document.getElementById('toast').addEventListener('click', hideToast);
}

// Show Toast
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = toast.querySelector('i');
    
    toastMessage.textContent = message;
    
    // Set color based on type
    switch(type) {
        case 'success':
            toast.style.background = 'var(--success)';
            toastIcon.className = 'fas fa-check-circle';
            break;
        case 'error':
            toast.style.background = 'var(--danger)';
            toastIcon.className = 'fas fa-exclamation-circle';
            break;
        case 'warning':
            toast.style.background = 'var(--warning)';
            toastIcon.className = 'fas fa-exclamation-triangle';
            break;
    }
    
    toast.classList.add('show');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        hideToast();
    }, 3000);
}

// Hide Toast
function hideToast() {
    const toast = document.getElementById('toast');
    toast.classList.remove('show');
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Format DateTime
function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Get Category Icon
function getCategoryIcon(category) {
    const icons = {
        watering: 'fa-tint',
        fertilizing: 'fa-seedling',
        harvesting: 'fa-shopping-basket',
        pest: 'fa-bug',
        other: 'fa-cog'
    };
    return icons[category] || 'fa-cog';
}

// Get Priority Class
function getPriorityClass(priority) {
    const classes = {
        high: 'high-priority',
        medium: 'medium-priority',
        low: ''
    };
    return classes[priority] || '';
}

// Export for use in other modules
window.AppState = AppState;
window.navigateTo = navigateTo;
window.showToast = showToast;
window.formatDate = formatDate;
window.formatDateTime = formatDateTime;
window.getCategoryIcon = getCategoryIcon;
window.getPriorityClass = getPriorityClass;
window.saveState = saveState;
