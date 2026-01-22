/**
 * UTILS.JS
 * Utility functions for data formatting and validation
 * Phase 1: Basic error logging
 */

/**
 * Log errors to console with timestamp
 * @param {string} context - Where the error occurred
 * @param {Error|string} error - The error object or message
 */
function logError(context, error) {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] Error in ${context}:`, error);
}

/**
 * Log success messages to console
 * @param {string} context - Where the success occurred
 * @param {*} data - Optional data to log
 */
function logSuccess(context, data = null) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] Success in ${context}`, data ? data : '');
}

/**
 * Validate GitHub username format
 * @param {string} username - The username to validate
 * @returns {boolean} - True if valid
 */
function isValidUsername(username) {
    // GitHub usernames can contain alphanumeric characters and hyphens
    // Cannot start or end with hyphen, max 39 characters
    const usernameRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
    return usernameRegex.test(username);
}

/**
 * Format date to readable string
 * @param {string} dateString - ISO date string
 * @returns {string} - Formatted date
 */
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

/**
 * Format date to relative time (e.g., "2 days ago")
 * @param {string} dateString - ISO date string
 * @returns {string} - Relative time string
 */
function formatRelativeTime(dateString) {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
}

/**
 * Format number with commas (e.g., 1000 -> 1,000)
 * @param {number} num - Number to format
 * @returns {string} - Formatted number string
 */
function formatNumber(num) {
    if (num === null || num === undefined) return '0';
    return num.toLocaleString('en-US');
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text
 */
function truncateText(text, maxLength = 100) {
    if (!text || text.length <= maxLength) return text || '';
    return text.substring(0, maxLength) + '...';
}

/**
 * Validate if data exists and is not empty
 * @param {*} data - Data to validate
 * @returns {boolean} - True if valid
 */
function isValidData(data) {
    if (data === null || data === undefined) return false;
    if (Array.isArray(data)) return data.length > 0;
    if (typeof data === 'object') return Object.keys(data).length > 0;
    if (typeof data === 'string') return data.trim().length > 0;
    return true;
}
