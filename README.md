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
- Docker


## Setup Instructions (Docker and Local available)

### Prerequisites

**For Docker (Recommended):**
- Docker
- Docker Compose (optional)

**For Local Development:**
- Node.js 20.19+ or 22.12+
- npm 10+

### Installation

**If using Docker:**
No installation needed! Just internet connection and Docker! 
Just run following inside the project folder: `docker-compose up -d`

**If using Node.js:**
```bash
cd search_github_repos
npm install
```

### Running the Application

#### Option 1: Docker

**Using Docker Compose:**
```bash
docker-compose up -d
```
The app will be available at http://localhost:3000

**Using Docker build:**
```bash
# Build the image
docker build -t github-search-app .

# Run it
docker run -d -p 3000:80 --name github-search-app github-search-app
```

**Stop and  delete the container:**
```bash
# Stop the container
docker stop github-search-app
# Remove the container
docker rm github-search-app
```

#### Option 2: Development Mode (requires Node.js 20.19+)
```bash
npm run dev
```

#### Option 3: Build for Production
```bash
npm run build
```

#### Option 4: Preview Production Build
```bash
npm run preview
```

## Usage

1. Enter a search term in the search bar (e.g., "react", "typescript", "machine-learning")
2. Click the "Search" button or press Enter
3. Browse the results displayed as cards
4. Use the pagination controls at the bottom to navigate through results
5. Click on repository names to visit them on GitHub
