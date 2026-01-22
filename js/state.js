/**
 * STATE.JS
 * Application state management and localStorage caching
 * Phase 2: State management with caching
 */

// Cache expiry time (1 hour in milliseconds)
const CACHE_EXPIRY = 60 * 60 * 1000;

// Application state
const appState = {
    currentUser: null,
    userProfile: null,
    repositories: [],
    languageStats: null,
    isLoading: false,
    error: null,
    lastUpdated: null
};

/**
 * Update user profile in state
 * @param {Object} profile - User profile data
 */
function updateUserProfile(profile) {
    appState.userProfile = profile;
    appState.currentUser = profile.login;
    appState.lastUpdated = new Date().toISOString();
    
    logSuccess('updateUserProfile', `Profile updated for ${profile.login}`);
}

/**
 * Update repositories in state
 * @param {Array} repos - Repository data
 */
function updateRepositories(repos) {
    appState.repositories = repos;
    appState.lastUpdated = new Date().toISOString();
    
    logSuccess('updateRepositories', `${repos.length} repositories updated`);
}

/**
 * Update language statistics in state
 * @param {Object} stats - Language statistics
 */
function updateLanguageStats(stats) {
    appState.languageStats = stats;
    
    logSuccess('updateLanguageStats', `${stats.totalLanguages} languages processed`);
}

/**
 * Set loading state
 * @param {boolean} isLoading - Loading status
 */
function setLoadingState(isLoading) {
    appState.isLoading = isLoading;
}

/**
 * Set error state
 * @param {string|null} error - Error message
 */
function setErrorState(error) {
    appState.error = error;
}

/**
 * Get current application state
 * @returns {Object} - Current state
 */
function getState() {
    return { ...appState };
}

/**
 * Clear all state
 */
function clearState() {
    appState.currentUser = null;
    appState.userProfile = null;
    appState.repositories = [];
    appState.languageStats = null;
    appState.isLoading = false;
    appState.error = null;
    appState.lastUpdated = null;
    
    logSuccess('clearState', 'Application state cleared');
}

// ============================================
// LOCALSTORAGE CACHING FUNCTIONS
// ============================================

/**
 * Save data to localStorage with timestamp
 * @param {string} key - Storage key
 * @param {*} data - Data to store
 */
function saveToCache(key, data) {
    try {
        const cacheData = {
            data: data,
            timestamp: Date.now()
        };
        
        localStorage.setItem(key, JSON.stringify(cacheData));
        logSuccess('saveToCache', `Data saved to cache: ${key}`);
        
    } catch (error) {
        logError('saveToCache', error);
    }
}

/**
 * Load data from localStorage
 * @param {string} key - Storage key
 * @returns {*|null} - Cached data or null if expired/not found
 */
function loadFromCache(key) {
    try {
        const cached = localStorage.getItem(key);
        
        if (!cached) {
            logSuccess('loadFromCache', `No cache found for: ${key}`);
            return null;
        }
        
        const cacheData = JSON.parse(cached);
        const age = Date.now() - cacheData.timestamp;
        
        // Check if cache is expired
        if (age > CACHE_EXPIRY) {
            logSuccess('loadFromCache', `Cache expired for: ${key} (age: ${Math.floor(age / 1000 / 60)} minutes)`);
            localStorage.removeItem(key);
            return null;
        }
        
        logSuccess('loadFromCache', `Cache hit for: ${key} (age: ${Math.floor(age / 1000 / 60)} minutes)`);
        return cacheData.data;
        
    } catch (error) {
        logError('loadFromCache', error);
        return null;
    }
}

/**
 * Clear cache for specific key
 * @param {string} key - Storage key
 */
function clearCache(key) {
    try {
        localStorage.removeItem(key);
        logSuccess('clearCache', `Cache cleared for: ${key}`);
    } catch (error) {
        logError('clearCache', error);
    }
}

/**
 * Clear all cached data
 */
function clearAllCache() {
    try {
        localStorage.clear();
        logSuccess('clearAllCache', 'All cache cleared');
    } catch (error) {
        logError('clearAllCache', error);
    }
}

/**
 * Get cache key for user data
 * @param {string} username - GitHub username
 * @returns {string} - Cache key
 */
function getCacheKey(username) {
    return `github_user_${username.toLowerCase()}`;
}

/**
 * Check if cache exists and is valid for user
 * @param {string} username - GitHub username
 * @returns {boolean} - True if valid cache exists
 */
function hasCachedData(username) {
    const key = getCacheKey(username);
    const cached = loadFromCache(key);
    return cached !== null;
}
