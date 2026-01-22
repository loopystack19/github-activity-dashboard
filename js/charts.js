/**
 * CHARTS.JS
 * Data visualization using Chart.js
 * Phase 5: Interactive charts and graphs
 */

/**
 * Initialize Chart.js configuration defaults
 */
function initChartDefaults() {
    if (typeof Chart === 'undefined') {
        console.error('Chart.js library not loaded');
        return;
    }
    
    // Set global defaults
    Chart.defaults.font.family = 'var(--font-family)';
    Chart.defaults.color = '#586069';
    Chart.defaults.plugins.legend.labels.padding = 15;
    Chart.defaults.plugins.legend.labels.font.size = 13;
}

/**
 * Render language distribution pie chart
 * @param {Object} languageStats - Language statistics data
 */
function renderLanguagePieChart(languageStats) {
    if (!languageStats || !languageStats.languages || languageStats.languages.length === 0) {
        return;
    }
    
    // Create canvas element
    const canvasId = 'languagePieChart';
    let canvas = document.getElementById(canvasId);
    
    if (!canvas) {
        const languagesSection = document.querySelector('.languages-section');
        if (!languagesSection) return;
        
        const chartContainer = document.createElement('div');
        chartContainer.className = 'chart-container';
        chartContainer.innerHTML = `
            <h3 class="chart-title">Language Distribution</h3>
            <canvas id="${canvasId}"></canvas>
        `;
        
        // Insert after languages list
        const languagesList = document.getElementById('languagesList');
        languagesList.parentNode.insertBefore(chartContainer, languagesList.nextSibling);
        
        canvas = document.getElementById(canvasId);
    }
    
    const ctx = canvas.getContext('2d');
    
    // Destroy existing chart if present
    if (window.languagePieChartInstance) {
        window.languagePieChartInstance.destroy();
    }
    
    // Prepare data (top 5 languages)
    const topLanguages = languageStats.languages.slice(0, 5);
    const labels = topLanguages.map(lang => lang.language);
    const data = topLanguages.map(lang => parseFloat(lang.percentage));
    
    // Color palette
    const colors = [
        '#0366d6', // Blue
        '#28a745', // Green
        '#ffd33d', // Yellow
        '#f66a0a', // Orange
        '#6f42c1'  // Purple
    ];
    
    // Create chart
    window.languagePieChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 13
                        },
                        generateLabels: function(chart) {
                            const data = chart.data;
                            return data.labels.map((label, i) => ({
                                text: `${label} (${data.datasets[0].data[i]}%)`,
                                fillStyle: data.datasets[0].backgroundColor[i],
                                hidden: false,
                                index: i
                            }));
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const lang = topLanguages[context.dataIndex];
                            return `${label}: ${value}% (${lang.count} repos)`;
                        }
                    }
                }
            }
        }
    });
    
    logSuccess('renderLanguagePieChart', `Chart rendered with ${topLanguages.length} languages`);
}

/**
 * Render repository stars bar chart
 * @param {Array} topRepos - Top repositories data
 */
function renderRepoStarsChart(topRepos) {
    if (!topRepos || topRepos.length === 0) {
        return;
    }
    
    const canvasId = 'repoStarsChart';
    let canvas = document.getElementById(canvasId);
    
    if (!canvas) {
        const reposSection = document.querySelector('.repos-section');
        if (!reposSection) return;
        
        const chartContainer = document.createElement('div');
        chartContainer.className = 'chart-container';
        chartContainer.innerHTML = `
            <h3 class="chart-title">Top Repositories by Stars</h3>
            <canvas id="${canvasId}"></canvas>
        `;
        
        // Insert before repos list
        const reposList = document.getElementById('reposList');
        reposSection.insertBefore(chartContainer, reposList);
        
        canvas = document.getElementById(canvasId);
    }
    
    const ctx = canvas.getContext('2d');
    
    // Destroy existing chart if present
    if (window.repoStarsChartInstance) {
        window.repoStarsChartInstance.destroy();
    }
    
    // Prepare data (top 5 repos)
    const top5Repos = topRepos.slice(0, 5);
    const labels = top5Repos.map(repo => repo.name.length > 20 ? repo.name.substring(0, 20) + '...' : repo.name);
    const data = top5Repos.map(repo => repo.stargazers_count);
    
    // Create chart
    window.repoStarsChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Stars',
                data: data,
                backgroundColor: 'rgba(3, 102, 214, 0.6)',
                borderColor: '#0366d6',
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y', // Horizontal bars
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const repo = top5Repos[context.dataIndex];
                            return [
                                `Stars: ${formatNumber(context.parsed.x)}`,
                                `Forks: ${formatNumber(repo.forks_count)}`,
                                `Language: ${repo.language || 'N/A'}`
                            ];
                        },
                        title: function(context) {
                            return top5Repos[context[0].dataIndex].name;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
    
    logSuccess('renderRepoStarsChart', `Chart rendered with ${top5Repos.length} repositories`);
}

/**
 * Destroy all chart instances
 */
function destroyAllCharts() {
    if (window.languagePieChartInstance) {
        window.languagePieChartInstance.destroy();
        window.languagePieChartInstance = null;
    }
    
    if (window.repoStarsChartInstance) {
        window.repoStarsChartInstance.destroy();
        window.repoStarsChartInstance = null;
    }
    
    // Remove chart containers
    const chartContainers = document.querySelectorAll('.chart-container');
    chartContainers.forEach(container => container.remove());
}

/**
 * Render all charts for dashboard
 * @param {Object} data - Complete dashboard data
 */
function renderAllCharts(data) {
    // Initialize Chart.js defaults
    initChartDefaults();
    
    // Render language pie chart
    if (data.languageStats) {
        renderLanguagePieChart(data.languageStats);
    }
    
    // Render repository stars chart
    if (data.metrics && data.metrics.topRepos) {
        renderRepoStarsChart(data.metrics.topRepos);
    }
    
    logSuccess('renderAllCharts', 'All charts rendered');
}
