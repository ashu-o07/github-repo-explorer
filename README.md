# 🔍 GitHub Repo Explorer

A React-based frontend application that consumes GitHub’s public API to search and display user repositories with proper pagination, loading, error, and empty-state handling. The app is production-ready using Docker and Nginx.

✨ What this project demonstrates
- API integration using Fetch
- Async state handling (loading, error, empty states)
- Pagination with edge-case handling
- Component-based React architecture
- Environment variable usage with Vite
- Production deployment using Docker and Nginx

🛠️ Tech Stack
- React (Vite)
- JavaScript (ES6+)
- Tailwind CSS
- GitHub Public API
- Docker
- Nginx

⚙️ Run Locally
npm install
npm run dev

🐳 Run with Docker
docker build -t github-repo-explorer .
docker run -p 8080:80 github-repo-explorer

📌 Notes
- Frontend-only project
- No backend involved
- Built for learning and portfolio demonstration
