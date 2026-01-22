/**
 * CONTROLS.JS
 * UI control enhancements
 * Phase 6: User experience enhancements
 */

/**
 * Initialize UI controls
 */
function initControls() {
    addRefreshButton();
    addFadeInAnimations();
    logSuccess('initControls', 'UI controls initialized');
}

/**
 * Add refresh button to dashboard
 */
function addRefreshButton() {
    // Button will be added dynamically when dashboard is shown
}

/**
 * Create and show refresh button in dashboard
 */
function showRefreshButton() {
    const dashboardContent = document.getElementById('dashboardContent');
    if (!dashboardContent) return;
    
    // Check if button already exists
    let refreshBtn = document.getElementById('refreshButton');
    if (refreshBtn) return;
    
    // Create refresh button
    refreshBtn = document.createElement('button');
    refreshBtn.id = 'refreshButton';
    refreshBtn.className = 'refresh-button';
    refreshBtn.innerHTML = '🔄 Refresh Data';
    refreshBtn.onclick = refreshCurrentUser;
    refreshBtn.setAttribute('aria-label', 'Refresh current user data');
    refreshBtn.title = 'Bypass cache and fetch fresh data';
    
    // Insert at top of dashboard
    dashboardContent.insertBefore(refreshBtn, dashboardContent.firstChild);
}

/**
 * Refresh current user data (bypass cache)
 */
function refreshCurrentUser() {
    const state = getState();
    if (!state.currentUser) return;
    
    const username = state.currentUser;
    
    // Clear cache for this user
    const cacheKey = getCacheKey(username);
    clearCache(cacheKey);
    
    // Re-submit form
    const usernameInput = document.getElementById('usernameInput');
    const searchForm = document.getElementById('searchForm');
    
    if (usernameInput && searchForm) {
        usernameInput.value = username;
        searchForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    }
    
    logSuccess('refreshCurrentUser', `Refreshing data for ${username}`);
}

/**
 * Add fade-in animations to dashboard sections
 */
function addFadeInAnimations() {
    // Animations applied via CSS classes
    // This function can be expanded for more complex animations
}

/**
 * Scroll to dashboard smoothly
 */
function smoothScrollToDashboard() {
    const dashboardContent = document.getElementById('dashboardContent');
    if (dashboardContent) {
        dashboardContent.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
}

/**
 * Add tooltip to element
 * @param {HTMLElement} element - Element to add tooltip to
 * @param {string} text - Tooltip text
 */
function addTooltip(element, text) {
    element.setAttribute('title', text);
    element.setAttribute('data-tooltip', text);
}

/**
 * Show notification message
 * @param {string} message - Message to display
 * @param {string} type - 'success', 'info', 'warning', 'error'
 */
function showNotification(message, type = 'info') {
    // Simple implementation using existing error message div
    // Can be expanded with custom notification system
    const errorMessage = document.getElementById('errorMessage');
    if (!errorMessage) return;
    
    errorMessage.textContent = message;
    errorMessage.className = `error-message notification-${type}`;
    errorMessage.style.display = 'block';
    
    // Auto-hide after 3 seconds for success/info
    if (type === 'success' || type === 'info') {
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 3000);
    }
}
