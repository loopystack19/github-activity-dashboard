/**
 * API.JS
 * GitHub API integration module
 * Phase 2: Complete API functionality with pagination and rate limit handling
 */

// GitHub API base URL
const GITHUB_API_BASE = 'https://api.github.com';

// Rate limit tracking
let rateLimitRemaining = null;
let rateLimitReset = null;

/**
 * Fetch user profile data from GitHub API
 * @param {string} username - GitHub username to fetch
 * @returns {Promise<Object>} - User profile data
 */
async function fetchUserProfile(username) {
    const url = `${GITHUB_API_BASE}/users/${username}`;
    
    try {
        logSuccess('fetchUserProfile', `Fetching profile for: ${username}`);
        
        const response = await fetch(url);
        
        // Update rate limit info
        updateRateLimitInfo(response);
        
        // Check if request was successful
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        logSuccess('fetchUserProfile', 'Profile data received');
        
        return {
            login: data.login,
            name: data.name,
            avatar_url: data.avatar_url,
            bio: data.bio,
            public_repos: data.public_repos,
            followers: data.followers,
            following: data.following,
            location: data.location,
            blog: data.blog,
            twitter_username: data.twitter_username,
            created_at: data.created_at,
            updated_at: data.updated_at,
            html_url: data.html_url
        };
        
    } catch (error) {
        logError('fetchUserProfile', error);
        throw error;
    }
}

/**
 * Fetch all repositories for a user with pagination handling
 * @param {string} username - GitHub username
 * @returns {Promise<Array>} - Array of repository objects
 */
async function fetchUserRepos(username) {
    try {
        logSuccess('fetchUserRepos', `Fetching repositories for: ${username}`);
        
        let allRepos = [];
        let page = 1;
        const perPage = 100; // Max allowed by GitHub API
        
        while (true) {
            const url = `${GITHUB_API_BASE}/users/${username}/repos?page=${page}&per_page=${perPage}&sort=updated`;
            
            const response = await fetch(url);
            
            // Update rate limit info
            updateRateLimitInfo(response);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const repos = await response.json();
            
            // If no repos returned, we've reached the end
            if (repos.length === 0) {
                break;
            }
            
            allRepos = allRepos.concat(repos);
            
            // If we got less than perPage, we've got all repos
            if (repos.length < perPage) {
                break;
            }
            
            page++;
        }
        
        logSuccess('fetchUserRepos', `Fetched ${allRepos.length} repositories`);
        
        // Return formatted repository data
        return allRepos.map(repo => ({
            name: repo.name,
            description: repo.description,
            html_url: repo.html_url,
            stargazers_count: repo.stargazers_count,
            forks_count: repo.forks_count,
            language: repo.language,
            created_at: repo.created_at,
            updated_at: repo.updated_at,
            size: repo.size,
            default_branch: repo.default_branch,
            topics: repo.topics || [],
            is_fork: repo.fork,
            homepage: repo.homepage
        }));
        
    } catch (error) {
        logError('fetchUserRepos', error);
        throw error;
    }
}

/**
 * Calculate language statistics from repository data
 * @param {Array} repos - Array of repository objects
 * @returns {Object} - Language statistics with counts and percentages
 */
function calculateLanguageStats(repos) {
    try {
        logSuccess('calculateLanguageStats', 'Processing language data');
        
        const languageCounts = {};
        let totalReposWithLanguage = 0;
        
        // Count repositories per language
        repos.forEach(repo => {
            if (repo.language) {
                languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
                totalReposWithLanguage++;
            }
        });
        
        // Convert to array and calculate percentages
        const languageStats = Object.entries(languageCounts)
            .map(([language, count]) => ({
                language,
                count,
                percentage: ((count / totalReposWithLanguage) * 100).toFixed(1)
            }))
            .sort((a, b) => b.count - a.count); // Sort by count descending
        
        logSuccess('calculateLanguageStats', `Processed ${languageStats.length} languages`);
        
        return {
            languages: languageStats,
            totalLanguages: languageStats.length,
            totalReposWithLanguage
        };
        
    } catch (error) {
        logError('calculateLanguageStats', error);
        return {
            languages: [],
            totalLanguages: 0,
            totalReposWithLanguage: 0
        };
    }
}

/**
 * Update rate limit information from response headers
 * @param {Response} response - Fetch API response object
 */
function updateRateLimitInfo(response) {
    const remaining = response.headers.get('X-RateLimit-Remaining');
    const reset = response.headers.get('X-RateLimit-Reset');
    
    if (remaining !== null) {
        rateLimitRemaining = parseInt(remaining);
    }
    
    if (reset !== null) {
        rateLimitReset = parseInt(reset);
    }
    
    // Log warning if approaching rate limit
    if (rateLimitRemaining !== null && rateLimitRemaining < 10) {
        console.warn(`⚠️ API Rate Limit Warning: ${rateLimitRemaining} requests remaining`);
        
        if (rateLimitReset !== null) {
            const resetDate = new Date(rateLimitReset * 1000);
            console.warn(`Rate limit resets at: ${resetDate.toLocaleTimeString()}`);
        }
    }
}

/**
 * Get current rate limit status
 * @returns {Object} - Rate limit information
 */
function getRateLimitStatus() {
    return {
        remaining: rateLimitRemaining,
        reset: rateLimitReset,
        resetDate: rateLimitReset ? new Date(rateLimitReset * 1000) : null
    };
}

/**
 * Calculate total stars across all repositories
 * @param {Array} repos - Array of repository objects
 * @returns {number} - Total star count
 */
function calculateTotalStars(repos) {
    return repos.reduce((total, repo) => total + (repo.stargazers_count || 0), 0);
}

/**
 * Calculate total forks across all repositories
 * @param {Array} repos - Array of repository objects
 * @returns {number} - Total fork count
 */
function calculateTotalForks(repos) {
    return repos.reduce((total, repo) => total + (repo.forks_count || 0), 0);
}

/**
 * Get top N repositories by stars
 * @param {Array} repos - Array of repository objects
 * @param {number} limit - Number of repos to return (default: 10)
 * @returns {Array} - Top repositories
 */
function getTopRepos(repos, limit = 10) {
    return repos
        .filter(repo => !repo.is_fork) // Exclude forked repos
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, limit);
}
