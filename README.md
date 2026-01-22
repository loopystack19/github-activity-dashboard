# GitHub User Dashboard

A browser-based application that retrieves and displays GitHub user data using the GitHub REST API. This project was built as part of a web development course to practice frontend fundamentals

## Project Overview

The application allows a user to enter a GitHub username and view profile information, repository statistics, and language usage. It uses client-side JavaScript to fetch public data from the GitHub API, processes the results, and displays them using simple UI components and charts.
The main focus of the project was to work with real-world APIs, manage application state, and render dynamic content using vanilla JavaScript (ES6+), standard HTML5, and CSS3.

## Problem Context

The assignment required building a functional web application that:
- Integrates with a third-party REST API
- Processes and transforms real-world data
- Implements client-side caching to reduce redundant requests
- Provides a responsive interface across device sizes
- Handles edge cases and API failures gracefully

The GitHub API was selected because it provides public data without authentication requirements, supports pagination for large datasets, and returns structured JSON responses suitable for visualization.

## System Scope

**Included:**
- User profile lookup by username
- Repository statistics (stars, forks, language breakdown)
- Visual charts using Chart.js
- 1-hour data cache using localStorage
- Dark and light color themes
- Search history for recently viewed profiles
- Responsive layout for mobile and desktop

**Excluded:**
- User authentication or private repository access
- Real-time data updates or webhooks
- Backend server or database
- Commit history analysis or contribution graphs
- Multi-user comparison features

## High-Level Design

The application follows a modular architecture with clear separation between API interaction, state management, and rendering:

1. **User Input**: Form submission triggers validation of the username format
2. **Cache Check**: The system checks localStorage for recent data (< 1 hour old)
3. **API Fetching**: If no valid cache exists, sequential requests fetch:
   - User profile data (`/users/{username}`)
   - All public repositories with automatic pagination (`/users/{username}/repos`)
4. **Data Processing**: Repository data is analyzed to calculate language statistics and sort by popularity
5. **State Update**: All fetched data is stored in a central state object and saved to localStorage
6. **Rendering**: UI components render the profile card, statistics grid, language breakdown, and repository list
7. **Visualization**: Chart.js renders a pie chart for languages and a bar chart for top repositories

The codebase is organized into nine JavaScript modules:
- `api.js` handles all GitHub API requests and pagination
- `state.js` manages application state and localStorage caching
- `render.js` updates the DOM with fetched data
- `charts.js` initializes and updates Chart.js visualizations
- `theme.js`, `history.js`, `controls.js` manage UI features
- `utils.js` provides formatting and validation helpers
- `app.js` coordinates the overall workflow

## Key Features

- **Profile Display**: Shows avatar, name, bio, location, and follower counts
- **Repository Analysis**: Lists top repositories sorted by stars with metadata
- **Language Statistics**: Calculates percentage distribution of programming languages used
- **Interactive Charts**: Pie chart for language breakdown, horizontal bar chart for repository stars
- **Smart Caching**: Stores API responses for one hour to respect rate limits (60 requests/hour unauthenticated)
- **Theme Toggle**: Switch between light and dark modes with persistent preference
- **Search History**: Quick access to the last five searched usernames
- **Error Handling**: Displays user-friendly messages for invalid usernames, network failures, and API rate limits
- **Responsive Design**: Adapts layout for screens from 375px to 1920px wide

## Project Structure
```
developer-dashboard/
├── index.html              # Main HTML entry point
├── css/
│   └── style.css          # All styles including dark theme
├── js/
│   ├── app.js             # Main controller
│   ├── api.js             # GitHub API integration
│   ├── state.js           # State management and caching
│   ├── render.js          # DOM manipulation
│   ├── charts.js          # Chart.js integration
│   ├── theme.js           # Theme system
│   ├── history.js         # Search history
│   ├── controls.js        # UI controls
│   └── utils.js           # Helper functions
├── README.md
```

## Setup and Usage

**Prerequisites:**
- Modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Internet connection for GitHub API and Chart.js CDN

**Running the Application:**

1. Clone the repository:
```bash
   git clone https://github.com/yourusername/github-user-dashboard.git
   cd github-user-dashboard
```

2. Open `index.html` in a browser, or serve via local HTTP server:
```bash
   python -m http.server 8000
```

3. Enter a GitHub username (e.g., "octocat") and click Search

**Testing Different Scenarios:**
- Valid user with many repos: `microsoft`
- Valid user with few repos: `octocat`
- Invalid username: `thisuserdoesnotexist999`
- Cached data: Search the same user twice within one hour


**Known Issues:**
- Chart.js requires internet connection (loaded via CDN)
- Language colors are assigned by index rather than being language-specific

## Limitations

**API Constraints:**
- Unauthenticated requests are limited to 60 per hour per IP address
- Only public repositories are accessible
- No access to private data or commit history

**Technical Constraints:**
- Client-side only (no backend or database)
- 1-hour cache expiry is fixed (not configurable by users)
- Requires internet for Chart.js library and API calls
- No offline functionality

**Scope Constraints:**
- Limited to single-user lookup (no comparison features)
- No unit or integration test framework (manual testing only)
- No build process or code minification

## Learning Objectives

This project demonstrates:

1. **API Integration**: Handling REST API requests, pagination, rate limits, and error responses
2. **State Management**: Implementing a centralized state system without framework dependencies
3. **Data Processing**: Aggregating and transforming API data into meaningful statistics
4. **DOM Manipulation**: Efficiently rendering UI components with vanilla JavaScript
5. **Caching Strategy**: Using localStorage to reduce redundant network requests
6. **Responsive Design**: Creating layouts that adapt to different screen sizes
7. **Accessibility**: Implementing keyboard navigation and WCAG 2.1 AA compliance
8. **Code Organization**: Structuring a moderately complex application with clear module boundaries
9. **Error Handling**: Anticipating and managing failure cases at multiple levels
10. **Documentation**: Writing technical documentation for code review and handoff

**Live Demo:** https://loopystack19.github.io/github-activity-dashboard/


