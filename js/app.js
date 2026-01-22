/**
 * APP.JS
 * Main application controller
 * Phase 2: Complete data fetching and state management
 */

// DOM Elements
let searchForm;
let usernameInput;
let errorMessage;
let loadingSpinner;
let dashboardContent;

/**
 * Initialize the application
 */
function initApp() {
    logSuccess('initApp', 'Application initializing...');
    
    // Get DOM elements
    searchForm = document.getElementById('searchForm');
    usernameInput = document.getElementById('usernameInput');
    errorMessage = document.getElementById('errorMessage');
    loadingSpinner = document.getElementById('loadingSpinner');
    dashboardContent = document.getElementById('dashboardContent');
    
    // Add event listeners
    searchForm.addEventListener('submit', handleFormSubmit);
    
    // Initialize Phase 6 features
    if (typeof initTheme === 'function') {
        initTheme();
    }
    
    if (typeof initSearchHistory === 'function') {
        initSearchHistory();
    }
    
    if (typeof initControls === 'function') {
        initControls();
    }
    
    logSuccess('initApp', 'Application initialized successfully');
    console.log('='.repeat(50));
    console.log('DEVELOPER DASHBOARD - Phase 6');
    console.log('Polish & User Experience');
    console.log('='.repeat(50));
}

/**
 * Handle form submission
 * @param {Event} event - The form submit event
 */
async function handleFormSubmit(event) {
    event.preventDefault();
    
    // Clear previous error and state
    hideError();
    clearState();
    
    // Get username from input
    const username = usernameInput.value.trim();
    
    // Validate username
    if (!username) {
        showError('Please enter a GitHub username');
        return;
    }
    
    if (!isValidUsername(username)) {
        showError('Invalid GitHub username format');
        return;
    }
    
    // Check cache first
    const cacheKey = getCacheKey(username);
    const cachedData = loadFromCache(cacheKey);
    
    if (cachedData) {
        console.log('='.repeat(50));
        console.log('📦 LOADING FROM CACHE');
        console.log(`User: ${username}`);
        console.log('='.repeat(50));
        
        displayCachedData(cachedData);
        return;
    }
    
    // Show loading state
    showLoading();
    setLoadingState(true);
    
    try {
        console.log('='.repeat(50));
        console.log('🌐 FETCHING FROM GITHUB API');
        console.log(`User: ${username}`);
        console.log('='.repeat(50));
        
        // Fetch user profile
        const userProfile = await fetchUserProfile(username);
        updateUserProfile(userProfile);
        
        console.log('✅ Profile fetched:', userProfile.name);
        
        // Fetch repositories
        const repositories = await fetchUserRepos(username);
        updateRepositories(repositories);
        
        console.log('✅ Repositories fetched:', repositories.length);
        
        // Calculate language statistics
        const languageStats = calculateLanguageStats(repositories);
        updateLanguageStats(languageStats);
        
        console.log('✅ Language stats calculated:', languageStats.totalLanguages, 'languages');
        
        // Calculate additional metrics
        const totalStars = calculateTotalStars(repositories);
        const totalForks = calculateTotalForks(repositories);
        const topRepos = getTopRepos(repositories, 10);
        
        // Prepare complete data object
        const completeData = {
            profile: userProfile,
            repositories: repositories,
            languageStats: languageStats,
            metrics: {
                totalStars,
                totalForks,
                topRepos
            },
            timestamp: new Date().toISOString()
        };
        
        // Save to cache
        saveToCache(cacheKey, completeData);
        
        // Add to search history (Phase 6)
        if (typeof addToHistory === 'function') {
            addToHistory(username);
        }
        
        // Hide loading
        hideLoading();
        setLoadingState(false);
        
        // Display data
        displayData(completeData);
        
        // Log rate limit status
        const rateLimit = getRateLimitStatus();
        if (rateLimit.remaining !== null) {
            console.log(`\n⚡ API Rate Limit: ${rateLimit.remaining} requests remaining`);
        }
        
        console.log('='.repeat(50));
        console.log('✅ PHASE 2 COMPLETE');
        console.log(`All data fetched and cached for: ${username}`);
        console.log('='.repeat(50));
        
    } catch (error) {
        hideLoading();
        setLoadingState(false);
        
        // Determine error message
        let errorMsg = 'Failed to fetch GitHub data';
        
        if (error.message.includes('404')) {
            errorMsg = `User "${username}" not found`;
        } else if (error.message.includes('403')) {
            errorMsg = 'API rate limit exceeded. Please try again later.';
        } else if (!navigator.onLine) {
            errorMsg = 'No internet connection';
        }
        
        showError(errorMsg);
        setErrorState(errorMsg);
    }
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

/**
 * Hide error message
 */
function hideError() {
    errorMessage.style.display = 'none';
    errorMessage.textContent = '';
}

/**
 * Show loading spinner
 */
function showLoading() {
    loadingSpinner.style.display = 'block';
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    loadingSpinner.style.display = 'none';
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);

/**
 * Display cached data
 * @param {Object} data - Cached data object
 */
function displayCachedData(data) {
    console.log('📦 Loading from cache:', data.profile.login);
    console.log('Cache age:', formatRelativeTime(data.timestamp));
    
    displayData(data);
}

/**
 * Display fetched data
 * @param {Object} data - Complete data object
 */
function displayData(data) {
    // Clear previous dashboard
    clearDashboard();
    
    // Render all components
    renderProfileCard(data.profile);
    renderStatsGrid(data.metrics);
    renderLanguageStats(data.languageStats);
    renderReposList(data.metrics.topRepos);
    
    // Show dashboard
    showDashboard();
    
    // Show refresh button (Phase 6)
    if (typeof showRefreshButton === 'function') {
        showRefreshButton();
    }
    
    // Render charts (Phase 5)
    if (typeof renderAllCharts === 'function') {
        // Small delay to ensure DOM is ready
        setTimeout(() => renderAllCharts(data), 100);
    }
    
    // Also log to console for debugging
    console.group('📊 Dashboard Rendered');
    console.log('User:', data.profile.login);
    console.log('Repositories:', data.repositories.length);
    console.log('Languages:', data.languageStats.totalLanguages);
    console.log('Total Stars:', formatNumber(data.metrics.totalStars));
    console.groupEnd();
}
