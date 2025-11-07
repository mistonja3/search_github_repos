# GitHub Repository Search App

A React + TypeScript + Vite application for searching GitHub repositories using the GitHub Search API.

## Features

- Search GitHub repositories by keyword
- Display repository information including:
  - Repository name and owner
  - Description
  - Star and fork counts
  - Primary programming language
  - Last update date
- Pagination support (10 results per page)
- Responsive design

## Technologies Used

- React 19
- TypeScript
- Vite
- Vanilla CSS3
- GitHub REST API


## Setup Instructions (local)

### Prerequisites

**For Local Development:**
- Node.js 20.19+ or 22.12+
- npm 10+

### Installation

```bash
cd search_github_repos
npm install
```

### Running the Application

#### Option 1: Development Mode (requires Node.js 20.19+)
```bash
npm run dev
```

#### Option 2: Build for Production and preview Build
```bash
npm run build
npm run preview
```

## Usage

1. Enter a search term in the search bar (e.g., "react", "typescript", "machine-learning")
2. Click the "Search" button or press Enter
3. Browse the results displayed as cards
4. Use the pagination controls at the bottom to navigate through results
5. Click on repository names to visit them on GitHub
