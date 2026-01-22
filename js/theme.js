/**
 * THEME.JS
 * Dark/Light theme management
 * Phase 6: User experience enhancements
 */

// Theme constants
const THEME_KEY = 'github-dashboard-theme';
const THEME_DARK = 'dark';
const THEME_LIGHT = 'light';

/**
 * Initialize theme system
 */
function initTheme() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem(THEME_KEY);
    
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        // Default to light theme
        setTheme(THEME_LIGHT);
    }
    
    // Add theme toggle button
    createThemeToggle();
    
    logSuccess('initTheme', `Theme initialized: ${savedTheme || THEME_LIGHT}`);
}

/**
 * Set theme
 * @param {string} theme - 'light' or 'dark'
 */
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    
    // Update toggle button icon if exists
    updateThemeToggleIcon(theme);
}

/**
 * Toggle between light and dark theme
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
    
    setTheme(newTheme);
    logSuccess('toggleTheme', `Theme changed to: ${newTheme}`);
}

/**
 * Create theme toggle button
 */
function createThemeToggle() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    const toggleButton = document.createElement('button');
    toggleButton.id = 'themeToggle';
    toggleButton.className = 'theme-toggle';
    toggleButton.setAttribute('aria-label', 'Toggle dark mode');
    toggleButton.onclick = toggleTheme;
    
    header.appendChild(toggleButton);
    
    // Set initial icon
    const currentTheme = document.documentElement.getAttribute('data-theme');
    updateThemeToggleIcon(currentTheme);
}

/**
 * Update theme toggle button icon
 * @param {string} theme - Current theme
 */
function updateThemeToggleIcon(theme) {
    const toggleButton = document.getElementById('themeToggle');
    if (!toggleButton) return;
    
    if (theme === THEME_DARK) {
        toggleButton.innerHTML = '☀️'; // Sun icon for switching to light
        toggleButton.title = 'Switch to light mode';
    } else {
        toggleButton.innerHTML = '🌙'; // Moon icon for switching to dark
        toggleButton.title = 'Switch to dark mode';
    }
}

/**
 * Get current theme
 * @returns {string} - Current theme ('light' or 'dark')
 */
function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || THEME_LIGHT;
}
