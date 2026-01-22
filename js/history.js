/**
 * HISTORY.JS
 * Search history management
 * Phase 6: User experience enhancements
 */

// History constants
const HISTORY_KEY = 'github-dashboard-history';
const MAX_HISTORY = 5;

/**
 * Initialize search history
 */
function initSearchHistory() {
    renderHistoryButtons();
    logSuccess('initSearchHistory', 'Search history initialized');
}

/**
 * Add username to search history
 * @param {string} username - GitHub username to add
 */
function addToHistory(username) {
    let history = getHistory();
    
    // Remove if already exists (move to front)
    history = history.filter(u => u.toLowerCase() !== username.toLowerCase());
    
    // Add to front
    history.unshift(username);
    
    // Keep only MAX_HISTORY items
    history = history.slice(0, MAX_HISTORY);
    
    // Save to localStorage
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    
    // Update UI
    renderHistoryButtons();
    
    logSuccess('addToHistory', `Added ${username} to history`);
}

/**
 * Get search history
 * @returns {Array} - Array of usernames
 */
function getHistory() {
    try {
        const history = localStorage.getItem(HISTORY_KEY);
        return history ? JSON.parse(history) : [];
    } catch (error) {
        logError('getHistory', error);
        return [];
    }
}

/**
 * Clear search history
 */
function clearHistory() {
    localStorage.removeItem(HISTORY_KEY);
    renderHistoryButtons();
    logSuccess('clearHistory', 'Search history cleared');
}

/**
 * Render history buttons in UI
 */
function renderHistoryButtons() {
    const searchSection = document.querySelector('.search-section');
    if (!searchSection) return;
    
    // Remove existing history section
    let historySection = document.getElementById('searchHistory');
    if (historySection) {
        historySection.remove();
    }
    
    const history = getHistory();
    
    if (history.length === 0) return;
    
    // Create history section
    historySection = document.createElement('div');
    historySection.id = 'searchHistory';
    historySection.className = 'search-history';
    
    const title = document.createElement('p');
    title.className = 'history-title';
    title.textContent = 'Recent searches:';
    
    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'history-buttons';
    
    history.forEach(username => {
        const button = document.createElement('button');
        button.className = 'history-button';
        button.textContent = username;
        button.onclick = () => searchFromHistory(username);
        button.setAttribute('aria-label', `Search for ${username}`);
        buttonsContainer.appendChild(button);
    });
    
    // Add clear button
    const clearButton = document.createElement('button');
    clearButton.className = 'history-clear';
    clearButton.textContent = '✕ Clear';
    clearButton.onclick = clearHistory;
    clearButton.setAttribute('aria-label', 'Clear search history');
    buttonsContainer.appendChild(clearButton);
    
    historySection.appendChild(title);
    historySection.appendChild(buttonsContainer);
    
    // Insert after error message
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.parentNode.insertBefore(historySection, errorMessage.nextSibling);
}

/**
 * Search for username from history
 * @param {string} username - Username to search
 */
function searchFromHistory(username) {
    const usernameInput = document.getElementById('usernameInput');
    if (usernameInput) {
        usernameInput.value = username;
        
        // Trigger form submission
        const searchForm = document.getElementById('searchForm');
        if (searchForm) {
            searchForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        }
    }
}
