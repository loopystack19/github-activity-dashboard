/**
 * RENDER.JS
 * UI rendering and DOM manipulation
 * Phase 4: Visual dashboard interface
 */

/**
 * Render user profile card
 * @param {Object} profile - User profile data
 */
function renderProfileCard(profile) {
    const profileCard = document.getElementById('profileCard');
    
    const avatarUrl = profile.avatar_url || 'https://github.com/identicons/default.png';
    const name = profile.name || profile.login;
    const bio = profile.bio || 'No bio available';
    const location = profile.location || 'Unknown';
    const blog = profile.blog || null;
    
    profileCard.innerHTML = `
        <div class="profile-header">
            <img src="${avatarUrl}" alt="${name}" class="profile-avatar">
            <div class="profile-info">
                <h2 class="profile-name">${name}</h2>
                <p class="profile-username">@${profile.login}</p>
                <a href="${profile.html_url}" target="_blank" class="profile-link">
                    View on GitHub →
                </a>
            </div>
        </div>
        <div class="profile-details">
            <p class="profile-bio">${bio}</p>
            <div class="profile-meta">
                <span class="meta-item">
                    <svg class="meta-icon" viewBox="0 0 16 16" width="16" height="16">
                        <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0z"></path>
                    </svg>
                    ${location}
                </span>
                ${blog ? `
                <span class="meta-item">
                    <svg class="meta-icon" viewBox="0 0 16 16" width="16" height="16">
                        <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0z"></path>
                    </svg>
                    <a href="${blog.startsWith('http') ? blog : 'https://' + blog}" target="_blank">${blog}</a>
                </span>
                ` : ''}
            </div>
            <div class="profile-stats">
                <div class="stat-item">
                    <span class="stat-value">${formatNumber(profile.followers)}</span>
                    <span class="stat-label">Followers</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${formatNumber(profile.following)}</span>
                    <span class="stat-label">Following</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${formatNumber(profile.public_repos)}</span>
                    <span class="stat-label">Repositories</span>
                </div>
            </div>
        </div>
    `;
    
    logSuccess('renderProfileCard', `Profile rendered for ${profile.login}`);
}

/**
 * Render statistics grid
 * @param {Object} metrics - Calculated metrics
 */
function renderStatsGrid(metrics) {
    const statsGrid = document.getElementById('statsGrid');
    
    statsGrid.innerHTML = `
        <div class="stat-card">
            <div class="stat-card-icon">⭐</div>
            <div class="stat-card-content">
                <h3 class="stat-card-value">${formatNumber(metrics.totalStars)}</h3>
                <p class="stat-card-label">Total Stars</p>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-card-icon">🔱</div>
            <div class="stat-card-content">
                <h3 class="stat-card-value">${formatNumber(metrics.totalForks)}</h3>
                <p class="stat-card-label">Total Forks</p>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-card-icon">📦</div>
            <div class="stat-card-content">
                <h3 class="stat-card-value">${metrics.topRepos.length}</h3>
                <p class="stat-card-label">Top Repositories</p>
            </div>
        </div>
    `;
    
    logSuccess('renderStatsGrid', 'Statistics grid rendered');
}

/**
 * Render repository list
 * @param {Array} repos - Top repositories
 */
function renderReposList(repos) {
    const reposList = document.getElementById('reposList');
    
    if (!repos || repos.length === 0) {
        reposList.innerHTML = '<p class="empty-state">No repositories found</p>';
        return;
    }
    
    const reposHTML = repos.map(repo => `
        <div class="repo-card">
            <div class="repo-header">
                <h3 class="repo-name">
                    <a href="${repo.html_url}" target="_blank">${repo.name}</a>
                </h3>
                ${repo.language ? `<span class="repo-language">${repo.language}</span>` : ''}
            </div>
            <p class="repo-description">${truncateText(repo.description || 'No description', 150)}</p>
            <div class="repo-stats">
                <span class="repo-stat">
                    ⭐ ${formatNumber(repo.stargazers_count)}
                </span>
                <span class="repo-stat">
                    🔱 ${formatNumber(repo.forks_count)}
                </span>
                <span class="repo-updated">
                    Updated ${formatRelativeTime(repo.updated_at)}
                </span>
            </div>
        </div>
    `).join('');
    
    reposList.innerHTML = reposHTML;
    
    logSuccess('renderReposList', `${repos.length} repositories rendered`);
}

/**
 * Render language statistics
 * @param {Object} languageStats - Language statistics data
 */
function renderLanguageStats(languageStats) {
    const languagesSection = document.createElement('section');
    languagesSection.className = 'languages-section';
    languagesSection.innerHTML = '<h2>Top Languages</h2><div id="languagesList" class="languages-list"></div>';
    
    // Insert before repos section
    const reposSection = document.querySelector('.repos-section');
    reposSection.parentNode.insertBefore(languagesSection, reposSection);
    
    const languagesList = document.getElementById('languagesList');
    
    if (!languageStats || !languageStats.languages || languageStats.languages.length === 0) {
        languagesList.innerHTML = '<p class="empty-state">No language data available</p>';
        return;
    }
    
    const topLanguages = languageStats.languages.slice(0, 5);
    
    const languagesHTML = topLanguages.map((lang, index) => `
        <div class="language-item">
            <div class="language-info">
                <span class="language-name">${lang.language}</span>
                <span class="language-percentage">${lang.percentage}%</span>
            </div>
            <div class="language-bar">
                <div class="language-bar-fill" style="width: ${lang.percentage}%; background-color: ${getLanguageColor(index)}"></div>
            </div>
            <span class="language-count">${lang.count} ${lang.count === 1 ? 'repository' : 'repositories'}</span>
        </div>
    `).join('');
    
    languagesList.innerHTML = languagesHTML;
    
    logSuccess('renderLanguageStats', `${topLanguages.length} languages rendered`);
}

/**
 * Get color for language bar based on index
 * @param {number} index - Language index
 * @returns {string} - Color hex code
 */
function getLanguageColor(index) {
    const colors = [
        '#0366d6', // Blue
        '#28a745', // Green
        '#ffd33d', // Yellow
        '#f66a0a', // Orange
        '#6f42c1'  // Purple
    ];
    return colors[index % colors.length];
}

/**
 * Show dashboard content and hide loading
 */
function showDashboard() {
    const dashboardContent = document.getElementById('dashboardContent');
    dashboardContent.style.display = 'block';
    
    // Smooth scroll to dashboard
    dashboardContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Hide dashboard content
 */
function hideDashboard() {
    const dashboardContent = document.getElementById('dashboardContent');
    dashboardContent.style.display = 'none';
}

/**
 * Clear all rendered content
 */
function clearDashboard() {
    const profileCard = document.getElementById('profileCard');
    const statsGrid = document.getElementById('statsGrid');
    const reposList = document.getElementById('reposList');
    
    if (profileCard) profileCard.innerHTML = '';
    if (statsGrid) statsGrid.innerHTML = '';
    if (reposList) reposList.innerHTML = '';
    
    // Remove language section if exists
    const languagesSection = document.querySelector('.languages-section');
    if (languagesSection) {
        languagesSection.remove();
    }
    
    // Destroy all charts
    if (typeof destroyAllCharts === 'function') {
        destroyAllCharts();
    }
    
    hideDashboard();
}
